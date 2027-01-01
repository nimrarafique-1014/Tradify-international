import crypto from "node:crypto";
import type { FastifyReply, FastifyRequest } from "fastify";
import { eq } from "drizzle-orm";
import { env } from "../config/env.js";
import { db, ensureDatabaseSchema, withDbRetry } from "../db/index.js";
import { adminUsers } from "../db/schema.js";

export const SESSION_COOKIE_NAME = "tradify_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface SessionPayload {
  email: string;
  iat: number;
  exp: number;
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

function safeEqual(a: string, b: string): boolean {
  const hashA = sha256(a);
  const hashB = sha256(b);
  return crypto.timingSafeEqual(hashA, hashB);
}

export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(password, salt, 64);
  return `${salt.toString("hex")}:${derived.toString("hex")}`;
}

export function verifyScryptHash(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [saltHex, keyHex] = storedHash.split(":");
  if (!saltHex || !keyHex) return false;
  try {
    const salt = Buffer.from(saltHex, "hex");
    const expectedKey = Buffer.from(keyHex, "hex");
    const derivedKey = crypto.scryptSync(password, salt, expectedKey.length);
    return (
      derivedKey.length === expectedKey.length &&
      crypto.timingSafeEqual(derivedKey, expectedKey)
    );
  } catch {
    return false;
  }
}

/**
 * Verify plaintext password against:
 *  1) PostgreSQL `admin_users` scrypt hash (persists across password changes & redeploys), OR
 *  2) Fallback to env `ADMIN_PASSWORD_HASH` / `ADMIN_PASSWORD`.
 */
export async function verifyAdminCredentialsWithDb(
  email: string,
  password: string
): Promise<boolean> {
  const normalizedEmail = email.trim().toLowerCase();

  if (env.isDatabaseConfigured) {
    try {
      await ensureDatabaseSchema();
      const [dbAdmin] = await withDbRetry(() =>
        db
          .select({ email: adminUsers.email, passwordHash: adminUsers.passwordHash })
          .from(adminUsers)
          .where(eq(adminUsers.email, normalizedEmail))
          .limit(1)
      );
      if (dbAdmin) {
        return verifyScryptHash(password, dbAdmin.passwordHash);
      }
    } catch {
      // Fall back to env credentials if DB check fails transiently
    }
  }

  return verifyAdminCredentials(email, password);
}

/**
 * Synchronous env-based verification helper.
 */
export function verifyAdminCredentials(email: string, password: string): boolean {
  const normalizedEmail = email.trim().toLowerCase();
  const expectedEmail = env.ADMIN_EMAIL.trim().toLowerCase();
  if (!safeEqual(normalizedEmail, expectedEmail)) {
    return false;
  }

  if (env.ADMIN_PASSWORD_HASH && env.ADMIN_PASSWORD_HASH.includes(":")) {
    return verifyScryptHash(password, env.ADMIN_PASSWORD_HASH);
  }

  if (!env.ADMIN_PASSWORD) {
    return false;
  }
  return safeEqual(password, env.ADMIN_PASSWORD);
}

function sign(data: string): string {
  return crypto
    .createHmac("sha256", env.SESSION_SECRET)
    .update(data)
    .digest("base64url");
}

export function createSessionToken(email: string): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    email,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = sign(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = sign(encoded);
  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!parsed?.email || typeof parsed.exp !== "number") return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (key) {
      out[key] = decodeURIComponent(value);
    }
  }
  return out;
}

export function setSessionCookie(reply: FastifyReply, token: string): void {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    `Max-Age=${SESSION_TTL_SECONDS}`,
    env.isProduction ? "SameSite=None" : "SameSite=Lax",
  ];
  if (env.isProduction) {
    parts.push("Secure");
  }
  reply.header("Set-Cookie", parts.join("; "));
}

export function clearSessionCookie(reply: FastifyReply): void {
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "Max-Age=0",
    env.isProduction ? "SameSite=None" : "SameSite=Lax",
  ];
  if (env.isProduction) {
    parts.push("Secure");
  }
  reply.header("Set-Cookie", parts.join("; "));
}

export function getAuthenticatedAdmin(request: FastifyRequest): { email: string } | null {
  // 1. Check HttpOnly signed session cookie
  const cookies = parseCookies(request.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME];
  if (cookieToken) {
    const session = verifySessionToken(cookieToken);
    if (session) return { email: session.email };
  }

  // 2. Check Authorization: Bearer <token>
  const authHeader = request.headers.authorization;
  if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    const bearer = authHeader.slice(7).trim();
    const session = verifySessionToken(bearer);
    if (session) return { email: session.email };
  }

  // 3. Optional server-to-server x-admin-key fallback
  const apiKey = request.headers["x-admin-key"];
  if (
    env.ADMIN_API_KEY &&
    typeof apiKey === "string" &&
    apiKey.length > 0 &&
    safeEqual(apiKey, env.ADMIN_API_KEY)
  ) {
    return { email: "api-key" };
  }

  return null;
}

export async function requireAdmin(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<boolean> {
  const admin = getAuthenticatedAdmin(request);
  if (!admin) {
    reply.status(401).send({ error: "Unauthorized. Please sign in." });
    return false;
  }
  return true;
}
