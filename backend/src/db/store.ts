import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { and, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { env } from "../config/env.js";
import { db, ensureDatabaseSchema, withDbRetry } from "./index.js";
import {
  ENROLLMENT_STATUSES,
  INQUIRY_STATUSES,
  courseEnrollments,
  inquiries,
  type CourseEnrollment,
  type Inquiry,
} from "./schema.js";

const LOCAL_DATA_DIR = path.resolve(process.cwd(), "data");
const LOCAL_DB_FILE = path.join(LOCAL_DATA_DIR, "local-db.json");

interface LocalInquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  budget: string | null;
  timeline: string | null;
  message: string;
  status: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

interface LocalEnrollment {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  courseTitle: string;
  mode: string;
  background: string | null;
  status: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

interface LocalDbShape {
  nextInquiryId: number;
  nextEnrollmentId: number;
  inquiries: LocalInquiry[];
  enrollments: LocalEnrollment[];
}

// In-memory write-through cache + serialized flush queue so concurrent local
// requests never lose data or hit Windows rename EPERM races.
let localCache: LocalDbShape | null = null;
let flushChain: Promise<void> = Promise.resolve();

function getLocalCache(): LocalDbShape {
  if (localCache) return localCache;
  try {
    if (fs.existsSync(LOCAL_DB_FILE)) {
      const raw = fs.readFileSync(LOCAL_DB_FILE, "utf8");
      const parsed = JSON.parse(raw) as Partial<LocalDbShape>;
      localCache = {
        nextInquiryId: parsed.nextInquiryId ?? 1,
        nextEnrollmentId: parsed.nextEnrollmentId ?? 1,
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        enrollments: Array.isArray(parsed.enrollments) ? parsed.enrollments : [],
      };
      return localCache;
    }
  } catch {
    // Fallback to clean state if file is unreadable
  }
  localCache = {
    nextInquiryId: 1,
    nextEnrollmentId: 1,
    inquiries: [],
    enrollments: [],
  };
  return localCache;
}

function enqueuePersist(snapshot: string): Promise<void> {
  flushChain = flushChain
    .then(async () => {
      await fsp.mkdir(LOCAL_DATA_DIR, { recursive: true });
      const tmpFile = `${LOCAL_DB_FILE}.${process.pid}.${Date.now()}.tmp`;
      await fsp.writeFile(tmpFile, snapshot, "utf8");
      try {
        await fsp.rename(tmpFile, LOCAL_DB_FILE);
      } catch {
        // Windows fallback if target file is momentarily held open
        await fsp.writeFile(LOCAL_DB_FILE, snapshot, "utf8");
        await fsp.unlink(tmpFile).catch(() => {});
      }
    })
    .catch((err) => {
      console.error("Failed to persist local store snapshot:", err);
    });
  return flushChain;
}

function persistLocalCache(): Promise<void> {
  const snapshot = JSON.stringify(getLocalCache(), null, 2);
  return enqueuePersist(snapshot);
}

function matches(value: string | null | undefined, needle: string): boolean {
  return Boolean(value && value.toLowerCase().includes(needle));
}

function computeCounts(
  items: { status: string }[],
  statuses: readonly string[]
): Record<string, number> {
  const counts: Record<string, number> = { total: items.length };
  for (const s of statuses) counts[s] = 0;
  for (const item of items) {
    counts[item.status] = (counts[item.status] ?? 0) + 1;
  }
  return counts;
}

export const isUsingLocalStore = (): boolean =>
  !env.isDatabaseConfigured && !env.isProduction;

// -------------------- INQUIRIES --------------------

export async function createInquiryRecord(input: {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
}): Promise<{ id: number; createdAt: Date | string }> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    const now = new Date().toISOString();
    const row: LocalInquiry = {
      id: store.nextInquiryId++,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      company: input.company || null,
      service: input.service,
      budget: input.budget || null,
      timeline: input.timeline || null,
      message: input.message,
      status: "new",
      notes: null,
      createdAt: now,
      updatedAt: now,
    };
    store.inquiries.unshift(row);
    await persistLocalCache();
    return { id: row.id, createdAt: row.createdAt };
  }

  await ensureDatabaseSchema();
  const [created] = await withDbRetry(() =>
    db
      .insert(inquiries)
      .values({
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        company: input.company || null,
        service: input.service,
        budget: input.budget || null,
        timeline: input.timeline || null,
        message: input.message,
      })
      .returning({ id: inquiries.id, createdAt: inquiries.createdAt })
  );

  if (!created) throw new Error("Insert failed");
  return created;
}

export async function listInquiryRecords(opts: {
  q?: string;
  status?: string;
  limit: number;
}): Promise<{ inquiries: (Inquiry | LocalInquiry)[]; counts: Record<string, number> }> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    const counts = computeCounts(store.inquiries, INQUIRY_STATUSES);
    const needle = opts.q?.trim().toLowerCase() ?? "";

    const filtered = store.inquiries
      .filter((row) => {
        if (opts.status && row.status !== opts.status) return false;
        if (!needle) return true;
        return (
          matches(row.fullName, needle) ||
          matches(row.email, needle) ||
          matches(row.phone, needle) ||
          matches(row.service, needle) ||
          matches(row.company, needle) ||
          matches(row.message, needle)
        );
      })
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .slice(0, opts.limit);

    return { inquiries: filtered, counts };
  }

  await ensureDatabaseSchema();
  const conditions: (SQL | undefined)[] = [];
  if (opts.status) conditions.push(eq(inquiries.status, opts.status));
  if (opts.q) {
    const pattern = `%${opts.q}%`;
    conditions.push(
      or(
        ilike(inquiries.fullName, pattern),
        ilike(inquiries.email, pattern),
        ilike(inquiries.phone, pattern),
        ilike(inquiries.service, pattern),
        ilike(inquiries.company, pattern),
        ilike(inquiries.message, pattern)
      )
    );
  }

  const [rows, countRows] = await withDbRetry(() =>
    Promise.all([
      db
        .select()
        .from(inquiries)
        .where(conditions.length ? and(...conditions) : undefined)
        .orderBy(desc(inquiries.createdAt))
        .limit(opts.limit),
      db
        .select({ status: inquiries.status, count: sql<number>`count(*)::int` })
        .from(inquiries)
        .groupBy(inquiries.status),
    ])
  );

  let total = 0;
  const counts: Record<string, number> = { total: 0 };
  for (const s of INQUIRY_STATUSES) counts[s] = 0;
  for (const row of countRows) {
    counts[row.status] = row.count;
    total += row.count;
  }
  counts.total = total;

  return { inquiries: rows, counts };
}

export async function getInquiryById(
  id: number
): Promise<Inquiry | LocalInquiry | null> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    return store.inquiries.find((r) => r.id === id) ?? null;
  }

  await ensureDatabaseSchema();
  const [row] = await withDbRetry(() =>
    db.select().from(inquiries).where(eq(inquiries.id, id)).limit(1)
  );
  return row ?? null;
}

export async function updateInquiryRecord(
  id: number,
  patch: { status?: string; notes?: string | null }
): Promise<Inquiry | LocalInquiry | null> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    const target = store.inquiries.find((r) => r.id === id);
    if (!target) return null;
    if (patch.status !== undefined) target.status = patch.status;
    if (patch.notes !== undefined) target.notes = patch.notes;
    target.updatedAt = new Date().toISOString();
    await persistLocalCache();
    return target;
  }

  await ensureDatabaseSchema();
  const data: Partial<typeof inquiries.$inferInsert> = { updatedAt: new Date() };
  if (patch.status !== undefined) data.status = patch.status;
  if (patch.notes !== undefined) data.notes = patch.notes;

  const [updated] = await withDbRetry(() =>
    db
      .update(inquiries)
      .set(data)
      .where(eq(inquiries.id, id))
      .returning()
  );
  return updated ?? null;
}

export async function deleteInquiryRecord(id: number): Promise<boolean> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    const before = store.inquiries.length;
    store.inquiries = store.inquiries.filter((r) => r.id !== id);
    if (store.inquiries.length === before) return false;
    await persistLocalCache();
    return true;
  }

  await ensureDatabaseSchema();
  const [deleted] = await withDbRetry(() =>
    db
      .delete(inquiries)
      .where(eq(inquiries.id, id))
      .returning({ id: inquiries.id })
  );
  return Boolean(deleted);
}

// -------------------- COURSE ENROLLMENTS --------------------

export async function createEnrollmentRecord(input: {
  fullName: string;
  email: string;
  phone: string;
  courseTitle: string;
  mode: string;
  background?: string;
}): Promise<{ id: number; createdAt: Date | string }> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    const now = new Date().toISOString();
    const row: LocalEnrollment = {
      id: store.nextEnrollmentId++,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      courseTitle: input.courseTitle,
      mode: input.mode,
      background: input.background || null,
      status: "new",
      notes: null,
      createdAt: now,
      updatedAt: now,
    };
    store.enrollments.unshift(row);
    await persistLocalCache();
    return { id: row.id, createdAt: row.createdAt };
  }

  await ensureDatabaseSchema();
  const [created] = await withDbRetry(() =>
    db
      .insert(courseEnrollments)
      .values({
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        courseTitle: input.courseTitle,
        mode: input.mode,
        background: input.background || null,
      })
      .returning({
        id: courseEnrollments.id,
        createdAt: courseEnrollments.createdAt,
      })
  );

  if (!created) throw new Error("Insert failed");
  return created;
}

export async function listEnrollmentRecords(opts: {
  q?: string;
  status?: string;
  limit: number;
}): Promise<{
  enrollments: (CourseEnrollment | LocalEnrollment)[];
  counts: Record<string, number>;
}> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    const counts = computeCounts(store.enrollments, ENROLLMENT_STATUSES);
    const needle = opts.q?.trim().toLowerCase() ?? "";

    const filtered = store.enrollments
      .filter((row) => {
        if (opts.status && row.status !== opts.status) return false;
        if (!needle) return true;
        return (
          matches(row.fullName, needle) ||
          matches(row.email, needle) ||
          matches(row.phone, needle) ||
          matches(row.courseTitle, needle) ||
          matches(row.mode, needle) ||
          matches(row.background, needle)
        );
      })
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .slice(0, opts.limit);

    return { enrollments: filtered, counts };
  }

  await ensureDatabaseSchema();
  const conditions: (SQL | undefined)[] = [];
  if (opts.status) conditions.push(eq(courseEnrollments.status, opts.status));
  if (opts.q) {
    const pattern = `%${opts.q}%`;
    conditions.push(
      or(
        ilike(courseEnrollments.fullName, pattern),
        ilike(courseEnrollments.email, pattern),
        ilike(courseEnrollments.phone, pattern),
        ilike(courseEnrollments.courseTitle, pattern),
        ilike(courseEnrollments.mode, pattern),
        ilike(courseEnrollments.background, pattern)
      )
    );
  }

  const [rows, countRows] = await withDbRetry(() =>
    Promise.all([
      db
        .select()
        .from(courseEnrollments)
        .where(conditions.length ? and(...conditions) : undefined)
        .orderBy(desc(courseEnrollments.createdAt))
        .limit(opts.limit),
      db
        .select({
          status: courseEnrollments.status,
          count: sql<number>`count(*)::int`,
        })
        .from(courseEnrollments)
        .groupBy(courseEnrollments.status),
    ])
  );

  let total = 0;
  const counts: Record<string, number> = { total: 0 };
  for (const s of ENROLLMENT_STATUSES) counts[s] = 0;
  for (const row of countRows) {
    counts[row.status] = row.count;
    total += row.count;
  }
  counts.total = total;

  return { enrollments: rows, counts };
}

export async function getEnrollmentById(
  id: number
): Promise<CourseEnrollment | LocalEnrollment | null> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    return store.enrollments.find((r) => r.id === id) ?? null;
  }

  await ensureDatabaseSchema();
  const [row] = await withDbRetry(() =>
    db.select().from(courseEnrollments).where(eq(courseEnrollments.id, id)).limit(1)
  );
  return row ?? null;
}

export async function updateEnrollmentRecord(
  id: number,
  patch: { status?: string; notes?: string | null }
): Promise<CourseEnrollment | LocalEnrollment | null> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    const target = store.enrollments.find((r) => r.id === id);
    if (!target) return null;
    if (patch.status !== undefined) target.status = patch.status;
    if (patch.notes !== undefined) target.notes = patch.notes;
    target.updatedAt = new Date().toISOString();
    await persistLocalCache();
    return target;
  }

  await ensureDatabaseSchema();
  const data: Partial<typeof courseEnrollments.$inferInsert> = { updatedAt: new Date() };
  if (patch.status !== undefined) data.status = patch.status;
  if (patch.notes !== undefined) data.notes = patch.notes;

  const [updated] = await withDbRetry(() =>
    db
      .update(courseEnrollments)
      .set(data)
      .where(eq(courseEnrollments.id, id))
      .returning()
  );
  return updated ?? null;
}

export async function deleteEnrollmentRecord(id: number): Promise<boolean> {
  if (isUsingLocalStore()) {
    const store = getLocalCache();
    const before = store.enrollments.length;
    store.enrollments = store.enrollments.filter((r) => r.id !== id);
    if (store.enrollments.length === before) return false;
    await persistLocalCache();
    return true;
  }

  await ensureDatabaseSchema();
  const [deleted] = await withDbRetry(() =>
    db
      .delete(courseEnrollments)
      .where(eq(courseEnrollments.id, id))
      .returning({ id: courseEnrollments.id })
  );
  return Boolean(deleted);
}
