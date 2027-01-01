import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../config/env.js";
import * as schema from "./schema.js";

const needsSsl =
  env.isDatabaseConfigured &&
  /sslmode=|neon\.tech|supabase\.co|render\.com|railway/i.test(env.DATABASE_URL);

function normalizeDbUrl(rawUrl: string): string {
  if (!rawUrl) return "postgresql://postgres:postgres@localhost:5432/tradify_db";
  // Explicitly upgrade deprecated pg sslmode aliases to verify-full so Node emits zero warnings
  // and keeps strict TLS verification enabled against Neon/cloud Postgres.
  try {
    const parsed = new URL(rawUrl);
    const mode = parsed.searchParams.get("sslmode");
    if (mode === "require" || mode === "prefer" || mode === "verify-ca") {
      parsed.searchParams.set("sslmode", "verify-full");
    }
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

export const pool = new Pool({
  connectionString: env.isDatabaseConfigured
    ? normalizeDbUrl(env.DATABASE_URL)
    : "postgresql://postgres:postgres@localhost:5432/tradify_db",
  ssl: needsSsl ? { rejectUnauthorized: true } : undefined,
  max: 25,
  // Recycle idle sockets quickly (Neon pooler drops stale idle connections)
  idleTimeoutMillis: 20_000,
  // Allow enough time for Neon serverless cold-start wakeups (~6-12s)
  connectionTimeoutMillis: 20_000,
  keepAlive: true,
  keepAliveInitialDelayMillis: 10_000,
  allowExitOnIdle: false,
});

// Prevent idle client errors from crashing the Node process under load
pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL pool error:", err.message);
});

export const db = drizzle(pool, { schema });

const TRANSIENT_CODES = new Set([
  "ECONNRESET",
  "ETIMEDOUT",
  "EPIPE",
  "57P01", // admin_shutdown
  "57P02", // crash_shutdown
  "57P03", // cannot_connect_now
  "08000", // connection_exception
  "08003", // connection_does_not_exist
  "08006", // connection_failure
]);

function isTransientDbError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as { code?: string; message?: string; cause?: { code?: string; message?: string } };
  const code = e.code ?? e.cause?.code;
  const msg = `${e.message ?? ""} ${e.cause?.message ?? ""}`;
  if (code && TRANSIENT_CODES.has(code)) return true;
  return /Connection terminated unexpectedly|connection timeout|socket hang up|terminated due to connection timeout/i.test(
    msg
  );
}

/**
 * Retries transient Neon serverless cold-start or idle socket-drop errors
 * automatically so the Admin Panel never flashes false "Database unavailable".
 */
export async function withDbRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (attempt < retries && isTransientDbError(err)) {
        await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

let schemaReadyPromise: Promise<boolean> | null = null;

/**
 * Ensures tables & indexes exist once per process (cached promise so
 * high-traffic requests never spam DDL statements).
 */
export async function ensureDatabaseSchema(): Promise<boolean> {
  if (!env.isDatabaseConfigured) return false;

  if (!schemaReadyPromise) {
    schemaReadyPromise = withDbRetry(() =>
      pool.query(`
        CREATE TABLE IF NOT EXISTS inquiries (
          id SERIAL PRIMARY KEY,
          full_name VARCHAR(120) NOT NULL,
          email VARCHAR(180) NOT NULL,
          phone VARCHAR(40) NOT NULL,
          company VARCHAR(140),
          service VARCHAR(100) NOT NULL,
          budget VARCHAR(60),
          timeline VARCHAR(60),
          message TEXT NOT NULL,
          status VARCHAR(30) NOT NULL DEFAULT 'new',
          notes TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS timeline VARCHAR(60);
        ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS notes TEXT;
        ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
        CREATE INDEX IF NOT EXISTS inquiries_created_at_idx ON inquiries (created_at);
        CREATE INDEX IF NOT EXISTS inquiries_status_idx ON inquiries (status);
        CREATE INDEX IF NOT EXISTS inquiries_email_idx ON inquiries (email);

        CREATE TABLE IF NOT EXISTS course_enrollments (
          id SERIAL PRIMARY KEY,
          full_name VARCHAR(120) NOT NULL,
          email VARCHAR(180) NOT NULL,
          phone VARCHAR(40) NOT NULL,
          course_title VARCHAR(140) NOT NULL,
          mode VARCHAR(40) NOT NULL,
          background TEXT,
          status VARCHAR(30) NOT NULL DEFAULT 'new',
          notes TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        ALTER TABLE course_enrollments ADD COLUMN IF NOT EXISTS notes TEXT;
        ALTER TABLE course_enrollments ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
        CREATE INDEX IF NOT EXISTS enrollments_created_at_idx ON course_enrollments (created_at);
        CREATE INDEX IF NOT EXISTS enrollments_status_idx ON course_enrollments (status);
        CREATE INDEX IF NOT EXISTS enrollments_course_idx ON course_enrollments (course_title);

        CREATE TABLE IF NOT EXISTS subscribers (
          id SERIAL PRIMARY KEY,
          email VARCHAR(180) NOT NULL UNIQUE,
          source VARCHAR(40) NOT NULL DEFAULT 'contact',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS subscribers_created_at_idx ON subscribers (created_at);

        CREATE TABLE IF NOT EXISTS admin_users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(180) NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `)
    )
      .then(() => true)
      .catch((err) => {
        // Reset cached promise so next request can retry once DB recovers
        schemaReadyPromise = null;
        throw err;
      });
  }

  return schemaReadyPromise;
}
