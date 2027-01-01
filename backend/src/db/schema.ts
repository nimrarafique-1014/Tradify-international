import { pgTable, serial, text, timestamp, varchar, index } from "drizzle-orm/pg-core";

export const INQUIRY_STATUSES = ["new", "contacted", "qualified", "closed"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const ENROLLMENT_STATUSES = ["new", "contacted", "enrolled", "closed"] as const;
export type EnrollmentStatus = (typeof ENROLLMENT_STATUSES)[number];

export const inquiries = pgTable(
  "inquiries",
  {
    id: serial("id").primaryKey(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 180 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    company: varchar("company", { length: 140 }),
    service: varchar("service", { length: 100 }).notNull(),
    budget: varchar("budget", { length: 60 }),
    timeline: varchar("timeline", { length: 60 }),
    message: text("message").notNull(),
    status: varchar("status", { length: 30 }).notNull().default("new"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("inquiries_created_at_idx").on(table.createdAt),
    index("inquiries_status_idx").on(table.status),
    index("inquiries_email_idx").on(table.email),
  ]
);

export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;

export const courseEnrollments = pgTable(
  "course_enrollments",
  {
    id: serial("id").primaryKey(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 180 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    courseTitle: varchar("course_title", { length: 140 }).notNull(),
    mode: varchar("mode", { length: 40 }).notNull(),
    background: text("background"),
    status: varchar("status", { length: 30 }).notNull().default("new"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("enrollments_created_at_idx").on(table.createdAt),
    index("enrollments_status_idx").on(table.status),
    index("enrollments_course_idx").on(table.courseTitle),
  ]
);

export type CourseEnrollment = typeof courseEnrollments.$inferSelect;
export type NewCourseEnrollment = typeof courseEnrollments.$inferInsert;

export const subscribers = pgTable(
  "subscribers",
  {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 180 }).notNull().unique(),
    source: varchar("source", { length: 40 }).notNull().default("contact"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("subscribers_created_at_idx").on(table.createdAt)]
);

export type Subscriber = typeof subscribers.$inferSelect;

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 180 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type AdminUser = typeof adminUsers.$inferSelect;
