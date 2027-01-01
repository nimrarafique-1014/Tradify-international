import nodemailer, { type Transporter } from "nodemailer";
import { env } from "../config/env.js";

const SITE_URL = "https://tradifyinternationalagency.com";
const LOGO_URL = `${SITE_URL}/images/tradify-logo.jpeg`;
const WHATSAPP_NUMBER = "923218883447";

interface SendEmailInput {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface EmailSendResult {
  sent: boolean;
  provider?: "smtp" | "resend";
  reason?: string;
  id?: string;
}

let cachedTransporter: Transporter | null = null;

function getSmtpTransporter(): Transporter {
  if (cachedTransporter) return cachedTransporter;

  const isSecure =
    typeof env.SMTP_SECURE === "boolean"
      ? env.SMTP_SECURE
      : env.SMTP_PORT === 465;

  cachedTransporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: isSecure,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
    connectionTimeout: 12_000,
    greetingTimeout: 12_000,
    socketTimeout: 15_000,
  });

  return cachedTransporter;
}

function getFromHeader(): string {
  if (env.EMAIL_FROM && !env.EMAIL_FROM.includes("your_email@")) {
    return env.EMAIL_FROM;
  }
  if (env.SMTP_USER && !env.SMTP_USER.includes("your_email@")) {
    return `Tradify International <${env.SMTP_USER}>`;
  }
  return "Tradify International <onboarding@resend.dev>";
}

function getAdminEmail(): string {
  if (env.EMAIL_NOTIFY_TO && !env.EMAIL_NOTIFY_TO.includes("your_email@")) {
    return env.EMAIL_NOTIFY_TO;
  }
  return "";
}

function getAdminPanelUrl(): string {
  const origin = env.allowedOrigins[0] || SITE_URL;
  return `${origin.replace(/\/+$/, "")}/admin`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanPhoneForWa(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 11) {
    return `92${digits.slice(1)}`;
  }
  return digits;
}

function formatCode(prefix: "P" | "C", id: number): string {
  return `${prefix}${id}`;
}

/* ---------- Email UI Primitives (Table-Safe for Gmail, Outlook, Apple Mail) ---------- */

function buttonHtml(
  label: string,
  href: string,
  variant: "primary" | "whatsapp" | "dark" | "outline" = "primary"
): string {
  const style =
    variant === "whatsapp"
      ? "background:#16a34a;color:#ffffff;border:1px solid #16a34a;"
      : variant === "dark"
        ? "background:#111114;color:#ffffff;border:1px solid #111114;"
        : variant === "outline"
          ? "background:#ffffff;color:#111114;border:1px solid #d7d0e8;"
          : "background:#5b1fa0;background-image:linear-gradient(120deg,#1649b8,#5b1fa0,#c9157f);color:#ffffff;border:1px solid #5b1fa0;";

  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:700;text-decoration:none;margin:4px 8px 4px 0;${style}">${escapeHtml(label)}</a>`;
}

function detailRow(label: string, value?: string | null): string {
  if (!value || !value.trim()) return "";
  return `<tr>
    <td style="padding:8px 14px 8px 0;font-size:11.5px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;white-space:nowrap;border-bottom:1px solid #f0ecf8;">${escapeHtml(label)}</td>
    <td style="padding:8px 0;font-size:14px;font-weight:600;color:#111114;vertical-align:top;border-bottom:1px solid #f0ecf8;">${escapeHtml(value)}</td>
  </tr>`;
}

function statusPill(label: string, color: string, bg: string): string {
  return `<span style="display:inline-block;padding:4px 11px;border-radius:999px;background:${bg};color:${color};font-size:11px;font-weight:800;letter-spacing:0.07em;text-transform:uppercase;">${escapeHtml(label)}</span>`;
}

interface TrackerStep {
  key: string;
  label: string;
}

function renderTracker(steps: TrackerStep[], activeKey: string, accentColor = "#5b1fa0"): string {
  const activeIdx = Math.max(
    0,
    steps.findIndex((s) => s.key === activeKey)
  );
  const colWidth = `${Math.floor(100 / steps.length)}%`;

  const cells = steps
    .map((step, idx) => {
      const done = idx < activeIdx;
      const current = idx === activeIdx;
      const dotBg = done
        ? "#16a34a"
        : current
          ? accentColor
          : "#e9e5f3";
      const dotColor = done || current ? "#ffffff" : "#8b849b";
      const dotText = done ? "&#10003;" : String(idx + 1);
      const labelColor = current
        ? "#111114"
        : done
          ? "#15803d"
          : "#8b849b";
      const labelWeight = current ? "800" : done ? "700" : "600";
      const ring = current
        ? "box-shadow:0 0 0 4px rgba(91,31,160,0.16);"
        : "";

      return `<td width="${colWidth}" align="center" valign="top" style="padding:4px 2px;">
        <div style="width:28px;height:28px;line-height:28px;border-radius:50%;background:${dotBg};color:${dotColor};font-size:12px;font-weight:800;text-align:center;margin:0 auto;${ring}">${dotText}</div>
        <div style="margin-top:6px;font-size:10px;line-height:1.25;font-weight:${labelWeight};color:${labelColor};text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(step.label)}</div>
      </td>`;
    })
    .join("");

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:18px 0;background:#faf8ff;border:1px solid #e6def7;border-radius:14px;padding:12px 6px;">
    <tr>${cells}</tr>
  </table>`;
}

/**
 * Shared minimal footer — strictly single line as requested.
 */
const MINIMAL_FOOTER = `
  <tr>
    <td style="padding:16px 28px;background:#faf8ff;border-top:1px solid #ece6f8;text-align:center;">
      <p style="margin:0;font-size:12px;font-weight:600;color:#4a4459;">Tradify International &middot; Digital Agency, Institute &amp; Trade</p>
    </td>
  </tr>`;

/**
 * ADMIN SHELL — Crisp dark slate minimal header with thin brand accent bar.
 * Instantly distinguishable from customer/student emails.
 */
function renderAdminShell(opts: {
  badge: string;
  title: string;
  subtitle?: string;
  code?: string;
  bodyHtml: string;
}): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(opts.title)}</title>
  </head>
  <body style="margin:0;padding:24px 12px;background:#f3f4f8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111114;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e4ec;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="height:4px;background:#5b1fa0;background-image:linear-gradient(90deg,#1649b8,#5b1fa0,#c9157f);font-size:0;line-height:0;">&nbsp;</td>
      </tr>
      <tr>
        <td style="padding:20px 28px;background:#0f172a;color:#ffffff;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td width="48" valign="middle" style="padding-right:12px;">
                <img src="${LOGO_URL}" width="40" height="40" alt="Tradify International" style="display:block;width:40px;height:40px;border-radius:50%;background:#ffffff;border:1.5px solid rgba(255,255,255,0.75);object-fit:cover;" />
              </td>
              <td valign="middle">
                <span style="display:inline-block;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,0.14);color:#e2e8f0;font-size:10px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${escapeHtml(opts.badge)}</span>
                <p style="margin:4px 0 0;font-size:11.5px;color:#94a3b8;">Admin Notification</p>
              </td>
              ${
                opts.code
                  ? `<td align="right" valign="middle" style="white-space:nowrap;">
                      <span style="display:inline-block;padding:5px 12px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#f8fafc;font-size:13px;font-weight:800;letter-spacing:0.04em;">${escapeHtml(opts.code)}</span>
                     </td>`
                  : ""
              }
            </tr>
          </table>
          <h1 style="margin:16px 0 0;font-size:20px;line-height:1.25;font-weight:800;color:#ffffff;">${escapeHtml(opts.title)}</h1>
          ${
            opts.subtitle
              ? `<p style="margin:6px 0 0;font-size:13px;line-height:1.45;color:#cbd5e1;">${escapeHtml(opts.subtitle)}</p>`
              : ""
          }
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;font-size:14px;line-height:1.65;color:#2f2a3b;">
          ${opts.bodyHtml}
        </td>
      </tr>
      ${MINIMAL_FOOTER}
    </table>
  </body>
</html>`;
}

/**
 * USER SHELL (Client / Student / Subscriber) — Warm Tradify gradient header.
 * Clearly friendly, inviting, and distinct from internal admin emails.
 */
function renderUserShell(opts: {
  badge: string;
  title: string;
  subtitle?: string;
  code?: string;
  bodyHtml: string;
}): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(opts.title)}</title>
  </head>
  <body style="margin:0;padding:24px 12px;background:#f4f1fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111114;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5dcf7;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(24,16,48,0.07);">
      <tr>
        <td style="padding:26px 28px;background:#5b1fa0;background-image:linear-gradient(125deg,#1649b8 0%,#5b1fa0 54%,#c9157f 100%);color:#ffffff;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td width="52" valign="middle" style="padding-right:13px;">
                <img src="${LOGO_URL}" width="44" height="44" alt="Tradify International" style="display:block;width:44px;height:44px;border-radius:50%;background:#ffffff;border:2px solid rgba(255,255,255,0.88);object-fit:cover;" />
              </td>
              <td valign="middle">
                <span style="display:inline-block;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,0.2);color:#ffffff;font-size:10px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;">${escapeHtml(opts.badge)}</span>
                <p style="margin:4px 0 0;font-size:14px;font-weight:700;color:#ffffff;">Tradify International</p>
              </td>
              ${
                opts.code
                  ? `<td align="right" valign="middle" style="white-space:nowrap;">
                      <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,0.22);color:#ffffff;font-size:13px;font-weight:800;letter-spacing:0.05em;">${escapeHtml(opts.code)}</span>
                     </td>`
                  : ""
              }
            </tr>
          </table>
          <h1 style="margin:18px 0 0;font-size:22px;line-height:1.25;font-weight:800;letter-spacing:-0.015em;color:#ffffff;">${escapeHtml(opts.title)}</h1>
          ${
            opts.subtitle
              ? `<p style="margin:7px 0 0;font-size:13.5px;line-height:1.5;color:rgba(255,255,255,0.92);">${escapeHtml(opts.subtitle)}</p>`
              : ""
          }
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;font-size:14px;line-height:1.68;color:#332d40;">
          ${opts.bodyHtml}
        </td>
      </tr>
      ${MINIMAL_FOOTER}
    </table>
  </body>
</html>`;
}

/* ---------- Core Transport (GoDaddy SMTP Primary + Optional Resend Fallback) ---------- */

export async function sendEmail(input: SendEmailInput): Promise<EmailSendResult> {
  const from = getFromHeader();

  if (env.isSmtpConfigured) {
    try {
      const transporter = getSmtpTransporter();
      const info = await transporter.sendMail({
        from,
        to: input.to,
        subject: input.subject,
        html: input.html,
        text: input.text,
        ...(input.replyTo ? { replyTo: input.replyTo } : {}),
      });
      return { sent: true, provider: "smtp", id: info.messageId };
    } catch (err) {
      return {
        sent: false,
        provider: "smtp",
        reason: err instanceof Error ? err.message : "SMTP_SEND_FAILED",
      };
    }
  }

  if (env.RESEND_API_KEY && !env.RESEND_API_KEY.includes("your_resend_api_key")) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: Array.isArray(input.to) ? input.to : [input.to],
          subject: input.subject,
          html: input.html,
          text: input.text,
          ...(input.replyTo ? { reply_to: input.replyTo } : {}),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        id?: string;
        message?: string;
      };

      if (!res.ok) {
        return {
          sent: false,
          provider: "resend",
          reason: data.message ?? `RESEND_HTTP_${res.status}`,
        };
      }

      return { sent: true, provider: "resend", id: data.id };
    } catch (err) {
      return {
        sent: false,
        provider: "resend",
        reason: err instanceof Error ? err.message : "EMAIL_SEND_FAILED",
      };
    }
  }

  return { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
}

function isTransportReady(): boolean {
  return (
    env.isSmtpConfigured ||
    Boolean(env.RESEND_API_KEY && !env.RESEND_API_KEY.includes("your_resend_api_key"))
  );
}

/* ---------- Status Tracker Config ---------- */

const PROJECT_STEPS: TrackerStep[] = [
  { key: "new", label: "Received" },
  { key: "contacted", label: "Contacted" },
  { key: "qualified", label: "In Progress" },
  { key: "closed", label: "Closed" },
];

const PROJECT_STATUS_META: Record<
  string,
  { label: string; color: string; bg: string; headline: string; message: string }
> = {
  new: {
    label: "Received",
    color: "#1d4ed8",
    bg: "#dbeafe",
    headline: "Your project brief is received",
    message:
      "We've got your details and our team will review everything carefully.",
  },
  contacted: {
    label: "Contacted",
    color: "#5b1fa0",
    bg: "#f3e8ff",
    headline: "Our team has reached out",
    message:
      "We reviewed your brief and reached out to discuss scope, timeline, and next steps. Feel free to reply right here or message us on WhatsApp.",
  },
  qualified: {
    label: "In Progress",
    color: "#c9157f",
    bg: "#fce7f3",
    headline: "Your project is moving forward",
    message:
      "Your inquiry is now actively in progress. We're putting together clear recommendations and delivery milestones for you.",
  },
  closed: {
    label: "Closed",
    color: "#15803d",
    bg: "#dcfce7",
    headline: "Your inquiry is now closed",
    message:
      "This request has been marked as completed/closed. Anytime you need follow-up support or a new project, just reply to this email.",
  },
};

const COURSE_STEPS: TrackerStep[] = [
  { key: "new", label: "Received" },
  { key: "contacted", label: "Contacted" },
  { key: "enrolled", label: "Enrolled" },
  { key: "closed", label: "Closed" },
];

const COURSE_STATUS_META: Record<
  string,
  { label: string; color: string; bg: string; headline: string; message: string }
> = {
  new: {
    label: "Received",
    color: "#1d4ed8",
    bg: "#dbeafe",
    headline: "Your course inquiry is received",
    message:
      "Thanks for reaching out! Our admissions team will review your request and share details shortly.",
  },
  contacted: {
    label: "Contacted",
    color: "#5b1fa0",
    bg: "#f3e8ff",
    headline: "Our team has contacted you",
    message:
      "We've shared batch timing, fee details, and course guidance. Reply directly if you have any questions.",
  },
  enrolled: {
    label: "Enrolled",
    color: "#15803d",
    bg: "#dcfce7",
    headline: "You're officially enrolled!",
    message:
      "Welcome to Tradify International! Your seat is confirmed — we'll share your class schedule and orientation details shortly.",
  },
  closed: {
    label: "Closed",
    color: "#475569",
    bg: "#f1f5f9",
    headline: "Your course inquiry is closed",
    message:
      "This inquiry has been closed. Whenever you're ready to join an upcoming batch, reach out anytime.",
  },
};

/* ---------- 1. PROJECT INQUIRY: ADMIN (DARK) + CLIENT (GRADIENT) ---------- */

export async function sendProjectInquiryEmails(inquiry: {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  company?: string | null;
  service: string;
  budget?: string | null;
  timeline?: string | null;
  message: string;
}): Promise<{ admin: EmailSendResult; client: EmailSendResult }> {
  const code = formatCode("P", inquiry.id);

  if (!isTransportReady()) {
    const skipped: EmailSendResult = { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
    return { admin: skipped, client: skipped };
  }

  const clientWaHref = `https://wa.me/${cleanPhoneForWa(inquiry.phone)}?text=${encodeURIComponent(
    `Hello ${inquiry.fullName},\n\nThank you for reaching out regarding *${inquiry.service}* (${code}). Let's discuss your project!\n\nBest regards,\nTradify International`
  )}`;
  const officeWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Tradify International Team,\n\nI submitted project request ${code} for *${inquiry.service}*.\n\nName: ${inquiry.fullName}`
  )}`;

  const detailsHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:12px 0;border-top:1px solid #f0ecf8;">
      ${detailRow("Project ID", code)}
      ${detailRow("Client", inquiry.fullName)}
      ${detailRow("Email", inquiry.email)}
      ${detailRow("Phone / WA", inquiry.phone)}
      ${detailRow("Company", inquiry.company)}
      ${detailRow("Service", inquiry.service)}
      ${detailRow("Budget", inquiry.budget)}
      ${detailRow("Timeline", inquiry.timeline)}
    </table>
    <p style="margin:14px 0 6px;font-size:11px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.08em;">Message</p>
    <div style="white-space:pre-wrap;background:#f8f9fc;border:1px solid #e6e8f0;border-radius:10px;padding:12px 14px;font-size:14px;color:#1f1a2b;">${escapeHtml(inquiry.message)}</div>
  `;

  const adminHtml = renderAdminShell({
    badge: "New Lead",
    title: `${inquiry.fullName} — ${inquiry.service}`,
    subtitle: "Saved to your Admin Panel and ready for follow-up.",
    code,
    bodyHtml: `
      ${detailsHtml}
      <div style="margin-top:20px;">
        ${buttonHtml("Reply on WhatsApp", clientWaHref, "whatsapp")}
        ${buttonHtml("View in Admin Panel", getAdminPanelUrl(), "dark")}
      </div>
    `,
  });

  const clientHtml = renderUserShell({
    badge: "Project Received",
    title: "Thanks for reaching out!",
    subtitle: `Hi ${inquiry.fullName}, we have your request for ${inquiry.service}.`,
    code,
    bodyHtml: `
      <p style="margin:0 0 10px;">Your project request <strong>${escapeHtml(code)}</strong> is now with our team. Here's where things stand:</p>
      ${renderTracker(PROJECT_STEPS, "new", "#1649b8")}
      ${detailsHtml}
      <p style="margin:18px 0 16px;font-size:13.5px;color:#524e5e;">We'll review your brief and follow up within 24 business hours. You'll also get an automatic email here every time your status moves forward.</p>
      <div>
        ${buttonHtml("Chat on WhatsApp", officeWaHref, "whatsapp")}
        ${buttonHtml("Visit Website", SITE_URL, "outline")}
      </div>
    `,
  });

  const adminTo = getAdminEmail();
  const [admin, client] = await Promise.all([
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `[${code}] New Lead: ${inquiry.service} — ${inquiry.fullName}`,
          html: adminHtml,
          text: `New Lead (${code})\nClient: ${inquiry.fullName}\nEmail: ${inquiry.email}\nPhone: ${inquiry.phone}\nService: ${inquiry.service}\nBudget: ${inquiry.budget ?? "N/A"}\n\n${inquiry.message}`,
          replyTo: inquiry.email,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
    sendEmail({
      to: inquiry.email,
      subject: `We got your project request (${code}) — Tradify International`,
      html: clientHtml,
      text: `Hi ${inquiry.fullName},\n\nThanks for contacting Tradify International! Your project request (${code}) for ${inquiry.service} has been received.\n\nWe'll follow up within 24 business hours and keep you updated by email whenever your status changes.\n\nTradify International`,
      replyTo: adminTo || undefined,
    }),
  ]);

  return { admin, client };
}

/* ---------- 2. COURSE INQUIRY: ADMIN (DARK) + STUDENT (GRADIENT) ---------- */

export async function sendCourseEnrollmentEmails(enrollment: {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  courseTitle: string;
  mode: string;
  background?: string | null;
}): Promise<{ admin: EmailSendResult; student: EmailSendResult }> {
  const code = formatCode("C", enrollment.id);

  if (!isTransportReady()) {
    const skipped: EmailSendResult = { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
    return { admin: skipped, student: skipped };
  }

  const studentWaHref = `https://wa.me/${cleanPhoneForWa(enrollment.phone)}?text=${encodeURIComponent(
    `Hello ${enrollment.fullName},\n\nThank you for your interest in *${enrollment.courseTitle}* (${code}). Let's help you get started!\n\nBest regards,\nTradify International`
  )}`;
  const officeWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Tradify International Team,\n\nI submitted course inquiry ${code} for *${enrollment.courseTitle}* (${enrollment.mode}).\n\nName: ${enrollment.fullName}`
  )}`;

  const detailsHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:12px 0;border-top:1px solid #f0ecf8;">
      ${detailRow("Course ID", code)}
      ${detailRow("Student", enrollment.fullName)}
      ${detailRow("Email", enrollment.email)}
      ${detailRow("Phone / WA", enrollment.phone)}
      ${detailRow("Course", enrollment.courseTitle)}
      ${detailRow("Mode", enrollment.mode)}
    </table>
    ${
      enrollment.background
        ? `<p style="margin:14px 0 6px;font-size:11px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.08em;">Notes</p>
           <div style="white-space:pre-wrap;background:#f8f9fc;border:1px solid #e6e8f0;border-radius:10px;padding:12px 14px;font-size:14px;color:#1f1a2b;">${escapeHtml(enrollment.background)}</div>`
        : ""
    }
  `;

  const adminHtml = renderAdminShell({
    badge: "New Course Query",
    title: `${enrollment.fullName} — ${enrollment.courseTitle}`,
    subtitle: `${enrollment.mode} · Saved to your Admin Panel.`,
    code,
    bodyHtml: `
      ${detailsHtml}
      <div style="margin-top:20px;">
        ${buttonHtml("Message Student on WhatsApp", studentWaHref, "whatsapp")}
        ${buttonHtml("View in Admin Panel", getAdminPanelUrl(), "dark")}
      </div>
    `,
  });

  const studentHtml = renderUserShell({
    badge: "Course Inquiry",
    title: "We've got your enrollment request!",
    subtitle: `Hi ${enrollment.fullName}, excited to have you interested in ${enrollment.courseTitle}.`,
    code,
    bodyHtml: `
      <p style="margin:0 0 10px;">Your inquiry <strong>${escapeHtml(code)}</strong> has been received. Track your progress below:</p>
      ${renderTracker(COURSE_STEPS, "new", "#1649b8")}
      ${detailsHtml}
      <p style="margin:18px 0 16px;font-size:13.5px;color:#524e5e;">Our team will share the upcoming batch schedule, syllabus, and fee details shortly. You'll also get email updates here as your enrollment status changes.</p>
      <div>
        ${buttonHtml("Chat on WhatsApp", officeWaHref, "whatsapp")}
        ${buttonHtml("View All Courses", `${SITE_URL}/courses`, "outline")}
      </div>
    `,
  });

  const adminTo = getAdminEmail();
  const [admin, student] = await Promise.all([
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `[${code}] New Course Query: ${enrollment.courseTitle} — ${enrollment.fullName}`,
          html: adminHtml,
          text: `New Course Query (${code})\nStudent: ${enrollment.fullName}\nEmail: ${enrollment.email}\nPhone: ${enrollment.phone}\nCourse: ${enrollment.courseTitle}\nMode: ${enrollment.mode}\n\n${enrollment.background ?? ""}`,
          replyTo: enrollment.email,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
    sendEmail({
      to: enrollment.email,
      subject: `Course Inquiry Received (${code}): ${enrollment.courseTitle} — Tradify International`,
      html: studentHtml,
      text: `Hi ${enrollment.fullName},\n\nWe received your inquiry (${code}) for ${enrollment.courseTitle} (${enrollment.mode}) at Tradify International.\n\nOur team will share batch details shortly and notify you here whenever your status changes.\n\nTradify International`,
      replyTo: adminTo || undefined,
    }),
  ]);

  return { admin, student };
}

/* ---------- 3. STATUS TRACKER EMAILS (USER + ADMIN) ---------- */

export async function sendProjectStatusUpdateEmails(input: {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  previousStatus: string;
  newStatus: string;
}): Promise<{ client: EmailSendResult; admin: EmailSendResult }> {
  const code = formatCode("P", input.id);
  if (!isTransportReady()) {
    const skipped: EmailSendResult = { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
    return { client: skipped, admin: skipped };
  }

  const prev = PROJECT_STATUS_META[input.previousStatus] ?? {
    label: input.previousStatus,
    color: "#475569",
    bg: "#f1f5f9",
    headline: "",
    message: "",
  };
  const next = PROJECT_STATUS_META[input.newStatus] ?? {
    label: input.newStatus,
    color: "#5b1fa0",
    bg: "#f3e8ff",
    headline: "Project status updated",
    message: `Your project status is now ${input.newStatus}.`,
  };

  const officeWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Tradify International Team,\n\nI saw the update (${next.label}) for my project ${code} — *${input.service}*.\n\nName: ${input.fullName}`
  )}`;

  const transitionHtml = `<p style="margin:0 0 12px;">
    ${statusPill(prev.label, prev.color, prev.bg)}
    <span style="display:inline-block;padding:0 8px;font-weight:800;color:#8b849b;">&rarr;</span>
    ${statusPill(next.label, next.color, next.bg)}
  </p>`;

  const clientHtml = renderUserShell({
    badge: "Project Update",
    title: next.headline,
    subtitle: `${input.service} (${code})`,
    code,
    bodyHtml: `
      <p style="margin:0 0 12px;">Hi <strong>${escapeHtml(input.fullName)}</strong>,</p>
      ${transitionHtml}
      ${renderTracker(PROJECT_STEPS, input.newStatus, next.color)}
      <p style="margin:0 0 18px;font-size:14px;color:#332d40;">${escapeHtml(next.message)}</p>
      <div style="margin-top:18px;">
        ${buttonHtml("Message Us on WhatsApp", officeWaHref, "whatsapp")}
        ${buttonHtml("Visit Website", SITE_URL, "outline")}
      </div>
    `,
  });

  const adminTo = getAdminEmail();
  const adminHtml = renderAdminShell({
    badge: "Status Updated",
    title: `${code} moved to ${next.label}`,
    subtitle: `${input.fullName} · ${input.service}`,
    code,
    bodyHtml: `
      ${transitionHtml}
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:12px 0;border-top:1px solid #f0ecf8;">
        ${detailRow("Project ID", code)}
        ${detailRow("Client", input.fullName)}
        ${detailRow("Email", input.email)}
        ${detailRow("Phone / WA", input.phone)}
        ${detailRow("Service", input.service)}
      </table>
      <p style="margin:12px 0 18px;font-size:13px;color:#5e596a;">Client has also been emailed at <strong>${escapeHtml(input.email)}</strong>.</p>
      <div>${buttonHtml("Open Admin Panel", getAdminPanelUrl(), "dark")}</div>
    `,
  });

  const [client, admin] = await Promise.all([
    sendEmail({
      to: input.email,
      subject: `[${code}] Project Update: ${next.label} — Tradify International`,
      html: clientHtml,
      text: `Hi ${input.fullName},\n\nYour project ${code} (${input.service}) status changed: ${prev.label} → ${next.label}.\n\n${next.message}\n\nTradify International`,
      replyTo: adminTo || undefined,
    }),
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `[${code}] Status Updated: ${prev.label} → ${next.label}`,
          html: adminHtml,
          text: `Project ${code} (${input.fullName} - ${input.service}) updated: ${prev.label} → ${next.label}. Client notified at ${input.email}.`,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
  ]);

  return { client, admin };
}

export async function sendCourseStatusUpdateEmails(input: {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  courseTitle: string;
  mode: string;
  previousStatus: string;
  newStatus: string;
}): Promise<{ student: EmailSendResult; admin: EmailSendResult }> {
  const code = formatCode("C", input.id);
  if (!isTransportReady()) {
    const skipped: EmailSendResult = { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
    return { student: skipped, admin: skipped };
  }

  const prev = COURSE_STATUS_META[input.previousStatus] ?? {
    label: input.previousStatus,
    color: "#475569",
    bg: "#f1f5f9",
    headline: "",
    message: "",
  };
  const next = COURSE_STATUS_META[input.newStatus] ?? {
    label: input.newStatus,
    color: "#5b1fa0",
    bg: "#f3e8ff",
    headline: "Course status updated",
    message: `Your enrollment status is now ${input.newStatus}.`,
  };

  const officeWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Tradify International Team,\n\nI saw the update (${next.label}) for my course inquiry ${code} — *${input.courseTitle}*.\n\nName: ${input.fullName}`
  )}`;

  const transitionHtml = `<p style="margin:0 0 12px;">
    ${statusPill(prev.label, prev.color, prev.bg)}
    <span style="display:inline-block;padding:0 8px;font-weight:800;color:#8b849b;">&rarr;</span>
    ${statusPill(next.label, next.color, next.bg)}
  </p>`;

  const studentHtml = renderUserShell({
    badge: "Course Update",
    title: next.headline,
    subtitle: `${input.courseTitle} (${code})`,
    code,
    bodyHtml: `
      <p style="margin:0 0 12px;">Hi <strong>${escapeHtml(input.fullName)}</strong>,</p>
      ${transitionHtml}
      ${renderTracker(COURSE_STEPS, input.newStatus, next.color)}
      <p style="margin:0 0 18px;font-size:14px;color:#332d40;">${escapeHtml(next.message)}</p>
      <div style="margin-top:18px;">
        ${buttonHtml("Message Us on WhatsApp", officeWaHref, "whatsapp")}
        ${buttonHtml("Browse Courses", `${SITE_URL}/courses`, "outline")}
      </div>
    `,
  });

  const adminTo = getAdminEmail();
  const adminHtml = renderAdminShell({
    badge: "Status Updated",
    title: `${code} moved to ${next.label}`,
    subtitle: `${input.fullName} · ${input.courseTitle}`,
    code,
    bodyHtml: `
      ${transitionHtml}
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:12px 0;border-top:1px solid #f0ecf8;">
        ${detailRow("Course ID", code)}
        ${detailRow("Student", input.fullName)}
        ${detailRow("Email", input.email)}
        ${detailRow("Phone / WA", input.phone)}
        ${detailRow("Course", input.courseTitle)}
        ${detailRow("Mode", input.mode)}
      </table>
      <p style="margin:12px 0 18px;font-size:13px;color:#5e596a;">Student has also been emailed at <strong>${escapeHtml(input.email)}</strong>.</p>
      <div>${buttonHtml("Open Admin Panel", getAdminPanelUrl(), "dark")}</div>
    `,
  });

  const [student, admin] = await Promise.all([
    sendEmail({
      to: input.email,
      subject: `[${code}] Course Update: ${next.label} — Tradify International`,
      html: studentHtml,
      text: `Hi ${input.fullName},\n\nYour course inquiry ${code} (${input.courseTitle} · ${input.mode}) status changed: ${prev.label} → ${next.label}.\n\n${next.message}\n\nTradify International`,
      replyTo: adminTo || undefined,
    }),
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `[${code}] Status Updated: ${prev.label} → ${next.label}`,
          html: adminHtml,
          text: `Course ${code} (${input.fullName} - ${input.courseTitle}) updated: ${prev.label} → ${next.label}. Student notified at ${input.email}.`,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
  ]);

  return { student, admin };
}

/* ---------- 4. NEWSLETTER SUBSCRIBER: ADMIN (DARK) + SUBSCRIBER (GRADIENT) ---------- */

export async function sendSubscriberEmails(
  subscriberEmail: string,
  source = "contact"
): Promise<{ subscriber: EmailSendResult; admin: EmailSendResult }> {
  if (!isTransportReady()) {
    const skipped: EmailSendResult = { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
    return { subscriber: skipped, admin: skipped };
  }

  const adminTo = getAdminEmail();

  const welcomeHtml = renderUserShell({
    badge: "Welcome",
    title: "You're subscribed!",
    subtitle: "Thanks for joining Tradify International updates.",
    bodyHtml: `
      <p style="margin:0 0 14px;">We'll send occasional notes when new digital solutions, workshops, or training batches open — never spam.</p>
      <div style="margin-top:18px;">
        ${buttonHtml("Explore Services", `${SITE_URL}/services`, "primary")}
        ${buttonHtml("Browse Courses", `${SITE_URL}/courses`, "outline")}
      </div>
    `,
  });

  const adminHtml = renderAdminShell({
    badge: "New Subscriber",
    title: subscriberEmail,
    subtitle: `Subscribed via ${source}.`,
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:8px 0 18px;border-top:1px solid #f0ecf8;">
        ${detailRow("Email", subscriberEmail)}
        ${detailRow("Page", source)}
      </table>
      <div>${buttonHtml("Open Admin Panel", getAdminPanelUrl(), "dark")}</div>
    `,
  });

  const [subscriber, admin] = await Promise.all([
    sendEmail({
      to: subscriberEmail,
      subject: "Welcome to Tradify International",
      html: welcomeHtml,
      text: "Thanks for subscribing to Tradify International! We'll share occasional updates on digital solutions, workshops, and upcoming course batches.\n\nTradify International",
      replyTo: adminTo || undefined,
    }),
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `New Subscriber: ${subscriberEmail}`,
          html: adminHtml,
          text: `New subscriber: ${subscriberEmail} (via ${source})`,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
  ]);

  return { subscriber, admin };
}
