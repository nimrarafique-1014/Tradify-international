import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4001),
  HOST: z.string().default("0.0.0.0"),
  FRONTEND_ORIGIN: z.string().default("http://localhost:3000"),
  DATABASE_URL: z.string().optional().default(""),
  ADMIN_EMAIL: z.string().email().default("admin@tradifyinternational.com"),
  ADMIN_PASSWORD: z.string().min(6).optional().default(""),
  ADMIN_PASSWORD_HASH: z.string().optional().default(""),
  SESSION_SECRET: z
    .string()
    .min(16)
    .default("tradify-dev-session-secret-change-in-production-32chars"),
  ADMIN_API_KEY: z.string().min(12).optional().default(""),
  CLOUDINARY_CLOUD_NAME: z.string().optional().default(""),
  CLOUDINARY_API_KEY: z.string().optional().default(""),
  CLOUDINARY_API_SECRET: z.string().optional().default(""),
  CLOUDINARY_FOLDER: z.string().default("tradify"),
  SMTP_HOST: z.string().optional().default(""),
  SMTP_PORT: z.coerce.number().int().positive().optional().default(465),
  SMTP_SECURE: z
    .enum(["true", "false"])
    .optional()
    .transform((v) => v === "true"),
  SMTP_USER: z.string().optional().default(""),
  SMTP_PASS: z.string().optional().default(""),
  RESEND_API_KEY: z.string().optional().default(""),
  EMAIL_FROM: z
    .string()
    .optional()
    .default(""),
  EMAIL_NOTIFY_TO: z.string().optional().default(""),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace"])
    .default("info"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const details = JSON.stringify(parsed.error.flatten().fieldErrors);
  if (process.env.VERCEL) {
    throw new Error(`Invalid backend environment variables: ${details}`);
  }
  console.error("Invalid backend environment variables:", details);
  process.exit(1);
}

const raw = parsed.data;
const isVercel = Boolean(process.env.VERCEL);

if (raw.NODE_ENV === "production") {
  const fatal = (msg: string) => {
    if (isVercel) throw new Error(msg);
    console.error(msg);
    process.exit(1);
  };

  if (!raw.DATABASE_URL || raw.DATABASE_URL.includes("USER:PASSWORD@HOST")) {
    fatal("FATAL: Set a valid DATABASE_URL in production.");
  }
  if (!raw.ADMIN_PASSWORD && !raw.ADMIN_PASSWORD_HASH) {
    fatal("FATAL: Set ADMIN_PASSWORD or ADMIN_PASSWORD_HASH in production.");
  }
  if (raw.SESSION_SECRET.includes("dev-session-secret")) {
    fatal("FATAL: Change SESSION_SECRET to a strong random value in production.");
  }
}

const isPlaceholder = (value: string, marker: string) =>
  !value || value.trim().length === 0 || value.includes(marker);

const normalizeOrigin = (origin: string) => origin.trim().replace(/\/+$/, "");

const OFFICIAL_PRODUCTION_ORIGINS = [
  "https://tradifyinternationalagency.com",
  "https://www.tradifyinternationalagency.com",
];

export const env = {
  ...raw,
  isProduction: raw.NODE_ENV === "production",
  isVercel,
  allowedOrigins: Array.from(
    new Set([
      ...raw.FRONTEND_ORIGIN.split(",").map(normalizeOrigin).filter(Boolean),
      ...OFFICIAL_PRODUCTION_ORIGINS,
    ])
  ),
  isDatabaseConfigured:
    Boolean(raw.DATABASE_URL) &&
    !raw.DATABASE_URL.includes("USER:PASSWORD@HOST"),
  isCloudinaryConfigured:
    !isPlaceholder(raw.CLOUDINARY_CLOUD_NAME, "your_cloud_name") &&
    !isPlaceholder(raw.CLOUDINARY_API_KEY, "your_api_key") &&
    !isPlaceholder(raw.CLOUDINARY_API_SECRET, "your_api_secret"),
  isSmtpConfigured:
    !isPlaceholder(raw.SMTP_HOST, "your_smtp_host") &&
    !isPlaceholder(raw.SMTP_USER, "your_email@") &&
    !isPlaceholder(raw.SMTP_PASS, "your_mailbox_password"),
  isEmailConfigured:
    ((!isPlaceholder(raw.SMTP_HOST, "your_smtp_host") &&
      !isPlaceholder(raw.SMTP_USER, "your_email@") &&
      !isPlaceholder(raw.SMTP_PASS, "your_mailbox_password")) ||
      !isPlaceholder(raw.RESEND_API_KEY, "your_resend_api_key")) &&
    !isPlaceholder(raw.EMAIL_NOTIFY_TO, "your_email"),
};
