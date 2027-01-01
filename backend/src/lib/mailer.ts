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

function formatRef(prefix: "PRJ" | "CRS", id: number): string {
  return `#${prefix}-${String(id).padStart(4, "0")}`;
}

function formatDate(d: Date = new Date()): string {
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/* ---------- Email UI Primitives (Table-Safe for Gmail, Outlook, Apple Mail) ---------- */

function buttonHtml(
  label: string,
  href: string,
  variant: "primary" | "whatsapp" | "outline" = "primary"
): string {
  const style =
    variant === "whatsapp"
      ? "background:#16a34a;color:#ffffff;border:1px solid #16a34a;"
      : variant === "outline"
        ? "background:#ffffff;color:#0f0d15;border:1px solid #d7d0e8;"
        : "background:#5b1fa0;background-image:linear-gradient(120deg,#1649b8,#5b1fa0,#c9157f);color:#ffffff;border:1px solid #5b1fa0;";

  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:11px 20px;border-radius:999px;font-size:13px;font-weight:700;text-decoration:none;letter-spacing:0.01em;margin:4px 8px 4px 0;${style}">${escapeHtml(label)}</a>`;
}

function detailRow(label: string, value?: string | null): string {
  if (!value || !value.trim()) return "";
  return `<tr>
    <td style="padding:9px 14px 9px 0;font-size:11px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.08em;vertical-align:top;white-space:nowrap;border-bottom:1px solid #f0ecf8;">${escapeHtml(label)}</td>
    <td style="padding:9px 0;font-size:14px;font-weight:600;color:#111114;vertical-align:top;border-bottom:1px solid #f0ecf8;">${escapeHtml(value)}</td>
  </tr>`;
}

function statusPill(label: string, color: string, bg: string): string {
  return `<span style="display:inline-block;padding:5px 12px;border-radius:999px;background:${bg};color:${color};font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">${escapeHtml(label)}</span>`;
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
        ? `box-shadow:0 0 0 4px rgba(91,31,160,0.16);`
        : "";

      return `<td width="${colWidth}" align="center" valign="top" style="padding:4px 2px;">
        <div style="width:30px;height:30px;line-height:30px;border-radius:50%;background:${dotBg};color:${dotColor};font-size:12px;font-weight:800;text-align:center;margin:0 auto;${ring}">${dotText}</div>
        <div style="margin-top:7px;font-size:10.5px;line-height:1.25;font-weight:${labelWeight};color:${labelColor};text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(step.label)}</div>
      </td>`;
    })
    .join("");

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:18px 0;background:#faf8ff;border:1px solid #e6def7;border-radius:14px;padding:14px 8px;">
    <tr>${cells}</tr>
  </table>`;
}

function renderEmailShell(opts: {
  badge: string;
  title: string;
  subtitle?: string;
  refCode?: string;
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
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5dcf7;border-radius:20px;overflow:hidden;box-shadow:0 12px 36px rgba(24,16,48,0.08);">
      <!-- Brand Header -->
      <tr>
        <td style="padding:26px 28px;background:#5b1fa0;background-image:linear-gradient(125deg,#1649b8 0%,#5b1fa0 54%,#c9157f 100%);color:#ffffff;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td width="56" valign="middle" style="padding-right:14px;">
                <img src="${LOGO_URL}" width="48" height="48" alt="Tradify International" style="display:block;width:48px;height:48px;border-radius:50%;background:#ffffff;border:2px solid rgba(255,255,255,0.85);object-fit:cover;" />
              </td>
              <td valign="middle">
                <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.88);">${escapeHtml(opts.badge)}</p>
                <p style="margin:2px 0 0;font-size:16px;font-weight:800;letter-spacing:-0.01em;color:#ffffff;">Tradify International</p>
              </td>
              ${
                opts.refCode
                  ? `<td align="right" valign="middle" style="white-space:nowrap;">
                      <span style="display:inline-block;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,0.2);color:#ffffff;font-size:11px;font-weight:800;letter-spacing:0.06em;">${escapeHtml(opts.refCode)}</span>
                     </td>`
                  : ""
              }
            </tr>
          </table>
          <h1 style="margin:20px 0 0;font-size:23px;line-height:1.22;font-weight:800;letter-spacing:-0.02em;color:#ffffff;">${escapeHtml(opts.title)}</h1>
          ${
            opts.subtitle
              ? `<p style="margin:8px 0 0;font-size:13.5px;line-height:1.5;color:rgba(255,255,255,0.9);">${escapeHtml(opts.subtitle)}</p>`
              : ""
          }
        </td>
      </tr>

      <!-- Content Body -->
      <tr>
        <td style="padding:26px 28px;font-size:14.5px;line-height:1.68;color:#332d40;">
          ${opts.bodyHtml}
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding:20px 28px;background:#faf8ff;border-top:1px solid #ece6f8;text-align:center;">
          <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#111114;">Tradify International &middot; Digital Agency, Institute &amp; Trade</p>
          <p style="margin:0 0 10px;font-size:11.5px;color:#6d677a;">Faisalabad, Pakistan &middot; Serving Worldwide &middot; ${formatDate()}</p>
          <p style="margin:0;font-size:11.5px;">
            <a href="${SITE_URL}" style="color:#5b1fa0;text-decoration:none;font-weight:600;">Website</a>
            &nbsp;&middot;&nbsp;
            <a href="${SITE_URL}/services" style="color:#5b1fa0;text-decoration:none;font-weight:600;">Services</a>
            &nbsp;&middot;&nbsp;
            <a href="${SITE_URL}/courses" style="color:#5b1fa0;text-decoration:none;font-weight:600;">Courses</a>
            &nbsp;&middot;&nbsp;
            <a href="${SITE_URL}/contact" style="color:#5b1fa0;text-decoration:none;font-weight:600;">Contact</a>
          </p>
        </td>
      </tr>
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

/* ---------- Tracker Metadata ---------- */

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
    headline: "Your project brief is in our queue",
    message:
      "Our agency team has received your inquiry and will review your goals and requirements shortly.",
  },
  contacted: {
    label: "Contacted",
    color: "#5b1fa0",
    bg: "#f3e8ff",
    headline: "Our team has reached out",
    message:
      "We have reviewed your project brief and initiated contact to discuss scope, timeline, and next steps. Feel free to reply directly to this email or continue on WhatsApp.",
  },
  qualified: {
    label: "In Progress / Qualified",
    color: "#c9157f",
    bg: "#fce7f3",
    headline: "Your project inquiry is actively progressing",
    message:
      "Great news — your brief has been qualified by our leadership team. We are preparing tailored recommendations, scope, and delivery milestones for you.",
  },
  closed: {
    label: "Completed / Closed",
    color: "#15803d",
    bg: "#dcfce7",
    headline: "Your inquiry status is now closed",
    message:
      "This inquiry has been marked as completed/closed in our system. If you need any follow-up, revisions, or a new project brief, simply reply to this email anytime.",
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
      "Thank you for your interest in Tradify International Institute. Our admissions advisor will review your details and reach out shortly.",
  },
  contacted: {
    label: "Contacted",
    color: "#5b1fa0",
    bg: "#f3e8ff",
    headline: "Our admissions desk has reached out",
    message:
      "We have contacted you with batch timing, fee details, and syllabus guidance. Reply directly to this email or message us on WhatsApp if you have any questions.",
  },
  enrolled: {
    label: "Enrolled",
    color: "#15803d",
    bg: "#dcfce7",
    headline: "Congratulations — you are officially enrolled!",
    message:
      "Welcome to Tradify International Institute! Your seat is confirmed. Our team will share your schedule, orientation guidance, and class details shortly.",
  },
  closed: {
    label: "Closed",
    color: "#475569",
    bg: "#f1f5f9",
    headline: "Your course inquiry is now closed",
    message:
      "This enrollment inquiry has been marked as closed. Whenever you're ready to join an upcoming batch, reach out anytime — we would love to welcome you.",
  },
};

/* ---------- 1. PROJECT INQUIRY: SUBMISSION (ADMIN + CLIENT) ---------- */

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
  const ref = formatRef("PRJ", inquiry.id);

  if (!isTransportReady()) {
    const skipped: EmailSendResult = { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
    return { admin: skipped, client: skipped };
  }

  const clientWaHref = `https://wa.me/${cleanPhoneForWa(inquiry.phone)}?text=${encodeURIComponent(
    `Hello ${inquiry.fullName},\n\nThank you for contacting Tradify International regarding *${inquiry.service}* (${ref}). Our team would love to discuss your project.\n\nBest regards,\nTradify International`
  )}`;
  const officeWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Tradify International Team,\n\nI am following up on my project inquiry ${ref} for *${inquiry.service}*.\n\nName: ${inquiry.fullName}`
  )}`;

  const summaryTable = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:14px 0;border-top:1px solid #f0ecf8;">
      ${detailRow("Reference", ref)}
      ${detailRow("Client", inquiry.fullName)}
      ${detailRow("Email", inquiry.email)}
      ${detailRow("Phone / WA", inquiry.phone)}
      ${detailRow("Company", inquiry.company)}
      ${detailRow("Service", inquiry.service)}
      ${detailRow("Budget", inquiry.budget)}
      ${detailRow("Timeline", inquiry.timeline)}
    </table>
    <p style="margin:14px 0 6px;font-size:11px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.08em;">Project Brief</p>
    <div style="white-space:pre-wrap;background:#faf9fc;border:1px solid #ece6f8;border-radius:12px;padding:14px 16px;font-size:14px;color:#1f1a2b;">${escapeHtml(inquiry.message)}</div>
  `;

  const adminHtml = renderEmailShell({
    badge: "Agency Desk · New Lead",
    title: `New Project Inquiry — ${inquiry.service}`,
    subtitle: `${inquiry.fullName} just submitted a brief. It is already saved in your Admin Panel.`,
    refCode: ref,
    bodyHtml: `
      <p style="margin:0 0 8px;">${statusPill("New", "#1d4ed8", "#dbeafe")}</p>
      ${summaryTable}
      <div style="margin-top:22px;">
        ${buttonHtml("Reply on WhatsApp", clientWaHref, "whatsapp")}
        ${buttonHtml("Open Admin Panel", getAdminPanelUrl(), "primary")}
      </div>
    `,
  });

  const clientHtml = renderEmailShell({
    badge: "Project Confirmation",
    title: "We've received your project brief",
    subtitle: `Hi ${inquiry.fullName}, thank you for connecting with Tradify International.`,
    refCode: ref,
    bodyHtml: `
      <p style="margin:0 0 12px;">Your inquiry for <strong>${escapeHtml(inquiry.service)}</strong> has been logged with our team. Here is your live request progress:</p>
      ${renderTracker(PROJECT_STEPS, "new", "#1649b8")}
      ${summaryTable}
      <p style="margin:18px 0 8px;font-size:13px;font-weight:700;color:#111114;">What happens next?</p>
      <p style="margin:0 0 18px;font-size:13.5px;color:#524e5e;">A specialist will review your goals and get back to you within 24 business hours. You will also receive automatic email updates every time your project status changes.</p>
      <div>
        ${buttonHtml("Continue on WhatsApp", officeWaHref, "whatsapp")}
        ${buttonHtml("Explore Services", `${SITE_URL}/services`, "outline")}
      </div>
    `,
  });

  const adminTo = getAdminEmail();
  const [admin, client] = await Promise.all([
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `[${ref}] New Project Inquiry: ${inquiry.service} — ${inquiry.fullName}`,
          html: adminHtml,
          text: `New Project Inquiry ${ref}\nClient: ${inquiry.fullName}\nEmail: ${inquiry.email}\nPhone: ${inquiry.phone}\nService: ${inquiry.service}\nBudget: ${inquiry.budget ?? "N/A"}\n\n${inquiry.message}`,
          replyTo: inquiry.email,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
    sendEmail({
      to: inquiry.email,
      subject: `We received your project brief (${ref}) — Tradify International`,
      html: clientHtml,
      text: `Hello ${inquiry.fullName},\n\nThank you for contacting Tradify International. We have received your project inquiry (${ref}) for ${inquiry.service}.\n\nOur team will review your brief and follow up shortly. You will receive automatic email updates as your status progresses.\n\nBest regards,\nTradify International`,
      replyTo: adminTo || undefined,
    }),
  ]);

  return { admin, client };
}

/* ---------- 2. COURSE ENROLLMENT: SUBMISSION (ADMIN + STUDENT) ---------- */

export async function sendCourseEnrollmentEmails(enrollment: {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  courseTitle: string;
  mode: string;
  background?: string | null;
}): Promise<{ admin: EmailSendResult; student: EmailSendResult }> {
  const ref = formatRef("CRS", enrollment.id);

  if (!isTransportReady()) {
    const skipped: EmailSendResult = { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
    return { admin: skipped, student: skipped };
  }

  const studentWaHref = `https://wa.me/${cleanPhoneForWa(enrollment.phone)}?text=${encodeURIComponent(
    `Hello ${enrollment.fullName},\n\nThank you for inquiring about *${enrollment.courseTitle}* (${ref}) at Tradify International Institute. Our admissions team is here to assist you.\n\nBest regards,\nTradify International`
  )}`;
  const officeWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Tradify Institute Team,\n\nI am following up on my course inquiry ${ref} for *${enrollment.courseTitle}* (${enrollment.mode}).\n\nName: ${enrollment.fullName}`
  )}`;

  const summaryTable = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:14px 0;border-top:1px solid #f0ecf8;">
      ${detailRow("Reference", ref)}
      ${detailRow("Student", enrollment.fullName)}
      ${detailRow("Email", enrollment.email)}
      ${detailRow("Phone / WA", enrollment.phone)}
      ${detailRow("Course", enrollment.courseTitle)}
      ${detailRow("Mode", enrollment.mode)}
    </table>
    ${
      enrollment.background
        ? `<p style="margin:14px 0 6px;font-size:11px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.08em;">Background / Notes</p>
           <div style="white-space:pre-wrap;background:#faf9fc;border:1px solid #ece6f8;border-radius:12px;padding:14px 16px;font-size:14px;color:#1f1a2b;">${escapeHtml(enrollment.background)}</div>`
        : ""
    }
  `;

  const adminHtml = renderEmailShell({
    badge: "Institute Desk · New Query",
    title: `New Course Inquiry — ${enrollment.courseTitle}`,
    subtitle: `${enrollment.fullName} requested admissions info (${enrollment.mode}). Saved in Admin Panel.`,
    refCode: ref,
    bodyHtml: `
      <p style="margin:0 0 8px;">${statusPill("New", "#1d4ed8", "#dbeafe")}</p>
      ${summaryTable}
      <div style="margin-top:22px;">
        ${buttonHtml("Message on WhatsApp", studentWaHref, "whatsapp")}
        ${buttonHtml("Open Admin Panel", getAdminPanelUrl(), "primary")}
      </div>
    `,
  });

  const studentHtml = renderEmailShell({
    badge: "Admissions Confirmation",
    title: "Your course inquiry is confirmed",
    subtitle: `Hi ${enrollment.fullName}, welcome to Tradify International Institute.`,
    refCode: ref,
    bodyHtml: `
      <p style="margin:0 0 12px;">We have received your request for <strong>${escapeHtml(enrollment.courseTitle)}</strong> (${escapeHtml(enrollment.mode)}). Track your enrollment progress below:</p>
      ${renderTracker(COURSE_STEPS, "new", "#1649b8")}
      ${summaryTable}
      <p style="margin:18px 0 8px;font-size:13px;font-weight:700;color:#111114;">What happens next?</p>
      <p style="margin:0 0 18px;font-size:13.5px;color:#524e5e;">Our admissions advisor will share the syllabus overview, fee details, and upcoming batch schedule. Every time your enrollment status updates, we'll notify you right here by email.</p>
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
          subject: `[${ref}] New Course Inquiry: ${enrollment.courseTitle} — ${enrollment.fullName}`,
          html: adminHtml,
          text: `New Course Inquiry ${ref}\nStudent: ${enrollment.fullName}\nEmail: ${enrollment.email}\nPhone: ${enrollment.phone}\nCourse: ${enrollment.courseTitle}\nMode: ${enrollment.mode}\n\n${enrollment.background ?? ""}`,
          replyTo: enrollment.email,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
    sendEmail({
      to: enrollment.email,
      subject: `Course Inquiry Received: ${enrollment.courseTitle} (${ref}) — Tradify International`,
      html: studentHtml,
      text: `Hello ${enrollment.fullName},\n\nWe have received your inquiry (${ref}) for ${enrollment.courseTitle} (${enrollment.mode}) at Tradify International Institute.\n\nOur admissions team will follow up shortly with batch details, and you will receive automatic email updates as your status progresses.\n\nBest regards,\nTradify International`,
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
  const ref = formatRef("PRJ", input.id);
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
    headline: "Your project status has been updated",
    message: `Your inquiry status is now ${input.newStatus}.`,
  };

  const officeWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Tradify International Team,\n\nI received the status update (${next.label}) for my project inquiry ${ref} — *${input.service}*.\n\nName: ${input.fullName}`
  )}`;

  const transitionHtml = `<p style="margin:0 0 14px;">
    ${statusPill(prev.label, prev.color, prev.bg)}
    <span style="display:inline-block;padding:0 8px;font-weight:800;color:#8b849b;">&rarr;</span>
    ${statusPill(next.label, next.color, next.bg)}
  </p>`;

  const clientHtml = renderEmailShell({
    badge: "Project Status Tracker",
    title: next.headline,
    subtitle: `Update for ${input.service} (${ref})`,
    refCode: ref,
    bodyHtml: `
      <p style="margin:0 0 14px;">Hi <strong>${escapeHtml(input.fullName)}</strong>,</p>
      ${transitionHtml}
      ${renderTracker(PROJECT_STEPS, input.newStatus, next.color)}
      <p style="margin:0 0 18px;font-size:14.5px;color:#332d40;">${escapeHtml(next.message)}</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:14px 0;border-top:1px solid #f0ecf8;">
        ${detailRow("Reference", ref)}
        ${detailRow("Service", input.service)}
        ${detailRow("Current Status", next.label)}
      </table>
      <div style="margin-top:20px;">
        ${buttonHtml("Message Us on WhatsApp", officeWaHref, "whatsapp")}
        ${buttonHtml("Visit Website", SITE_URL, "outline")}
      </div>
    `,
  });

  const adminTo = getAdminEmail();
  const adminHtml = renderEmailShell({
    badge: "Admin Status Log · Project",
    title: `Status Updated: ${next.label}`,
    subtitle: `${input.fullName} · ${input.service}`,
    refCode: ref,
    bodyHtml: `
      ${transitionHtml}
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:14px 0;border-top:1px solid #f0ecf8;">
        ${detailRow("Reference", ref)}
        ${detailRow("Client", input.fullName)}
        ${detailRow("Client Email", input.email)}
        ${detailRow("Phone / WA", input.phone)}
        ${detailRow("Service", input.service)}
        ${detailRow("Change", `${prev.label} → ${next.label}`)}
      </table>
      <p style="margin:12px 0 18px;font-size:13px;color:#5e596a;">A status tracker notification email has also been sent to <strong>${escapeHtml(input.email)}</strong>.</p>
      <div>${buttonHtml("Open Admin Panel", getAdminPanelUrl(), "primary")}</div>
    `,
  });

  const [client, admin] = await Promise.all([
    sendEmail({
      to: input.email,
      subject: `Status Update (${ref}): ${next.label} — Tradify International`,
      html: clientHtml,
      text: `Hello ${input.fullName},\n\nYour project inquiry ${ref} (${input.service}) has been updated:\n${prev.label} → ${next.label}\n\n${next.message}\n\nBest regards,\nTradify International`,
      replyTo: adminTo || undefined,
    }),
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `[Admin Log] ${ref} Project Status: ${prev.label} → ${next.label}`,
          html: adminHtml,
          text: `Project ${ref} (${input.fullName} - ${input.service}) status changed: ${prev.label} → ${next.label}. Client notified at ${input.email}.`,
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
  const ref = formatRef("CRS", input.id);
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
    headline: "Your enrollment status has been updated",
    message: `Your course inquiry status is now ${input.newStatus}.`,
  };

  const officeWaHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Tradify Institute Team,\n\nI received the status update (${next.label}) for my course inquiry ${ref} — *${input.courseTitle}*.\n\nName: ${input.fullName}`
  )}`;

  const transitionHtml = `<p style="margin:0 0 14px;">
    ${statusPill(prev.label, prev.color, prev.bg)}
    <span style="display:inline-block;padding:0 8px;font-weight:800;color:#8b849b;">&rarr;</span>
    ${statusPill(next.label, next.color, next.bg)}
  </p>`;

  const studentHtml = renderEmailShell({
    badge: "Enrollment Status Tracker",
    title: next.headline,
    subtitle: `Update for ${input.courseTitle} (${ref})`,
    refCode: ref,
    bodyHtml: `
      <p style="margin:0 0 14px;">Hi <strong>${escapeHtml(input.fullName)}</strong>,</p>
      ${transitionHtml}
      ${renderTracker(COURSE_STEPS, input.newStatus, next.color)}
      <p style="margin:0 0 18px;font-size:14.5px;color:#332d40;">${escapeHtml(next.message)}</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:14px 0;border-top:1px solid #f0ecf8;">
        ${detailRow("Reference", ref)}
        ${detailRow("Course", input.courseTitle)}
        ${detailRow("Mode", input.mode)}
        ${detailRow("Current Status", next.label)}
      </table>
      <div style="margin-top:20px;">
        ${buttonHtml("Message Admissions", officeWaHref, "whatsapp")}
        ${buttonHtml("Explore Courses", `${SITE_URL}/courses`, "outline")}
      </div>
    `,
  });

  const adminTo = getAdminEmail();
  const adminHtml = renderEmailShell({
    badge: "Admin Status Log · Course",
    title: `Status Updated: ${next.label}`,
    subtitle: `${input.fullName} · ${input.courseTitle}`,
    refCode: ref,
    bodyHtml: `
      ${transitionHtml}
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:14px 0;border-top:1px solid #f0ecf8;">
        ${detailRow("Reference", ref)}
        ${detailRow("Student", input.fullName)}
        ${detailRow("Student Email", input.email)}
        ${detailRow("Phone / WA", input.phone)}
        ${detailRow("Course", input.courseTitle)}
        ${detailRow("Mode", input.mode)}
        ${detailRow("Change", `${prev.label} → ${next.label}`)}
      </table>
      <p style="margin:12px 0 18px;font-size:13px;color:#5e596a;">A status tracker notification email has also been sent to <strong>${escapeHtml(input.email)}</strong>.</p>
      <div>${buttonHtml("Open Admin Panel", getAdminPanelUrl(), "primary")}</div>
    `,
  });

  const [student, admin] = await Promise.all([
    sendEmail({
      to: input.email,
      subject: `Course Update (${ref}): ${next.label} — Tradify International`,
      html: studentHtml,
      text: `Hello ${input.fullName},\n\nYour course inquiry ${ref} (${input.courseTitle} · ${input.mode}) has been updated:\n${prev.label} → ${next.label}\n\n${next.message}\n\nBest regards,\nTradify International`,
      replyTo: adminTo || undefined,
    }),
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `[Admin Log] ${ref} Course Status: ${prev.label} → ${next.label}`,
          html: adminHtml,
          text: `Course ${ref} (${input.fullName} - ${input.courseTitle}) status changed: ${prev.label} → ${next.label}. Student notified at ${input.email}.`,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
  ]);

  return { student, admin };
}

/* ---------- 4. NEWSLETTER SUBSCRIBER (WELCOME + ADMIN ALERT) ---------- */

export async function sendSubscriberEmails(
  subscriberEmail: string,
  source = "contact"
): Promise<{ subscriber: EmailSendResult; admin: EmailSendResult }> {
  if (!isTransportReady()) {
    const skipped: EmailSendResult = { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
    return { subscriber: skipped, admin: skipped };
  }

  const adminTo = getAdminEmail();

  const welcomeHtml = renderEmailShell({
    badge: "Welcome aboard",
    title: "You're subscribed to Tradify International",
    subtitle: "Practical insights, new course batches & agency highlights — zero spam.",
    bodyHtml: `
      <p style="margin:0 0 14px;">Thank you for subscribing! You are now connected with <strong>Tradify International</strong> across our digital agency, practical training institute, and global trade desk.</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:16px 0;background:#faf8ff;border:1px solid #e6def7;border-radius:14px;padding:14px 16px;">
        <tr><td style="padding:5px 0;font-size:13.5px;color:#2e283b;"><strong style="color:#5b1fa0;">&#8226;</strong>&nbsp; Announcements for new branding, web &amp; marketing solutions</td></tr>
        <tr><td style="padding:5px 0;font-size:13.5px;color:#2e283b;"><strong style="color:#5b1fa0;">&#8226;</strong>&nbsp; Early alerts for upcoming institute batches &amp; workshops</td></tr>
        <tr><td style="padding:5px 0;font-size:13.5px;color:#2e283b;"><strong style="color:#5b1fa0;">&#8226;</strong>&nbsp; Curated updates from our digital &amp; trading teams</td></tr>
      </table>
      <div style="margin-top:20px;">
        ${buttonHtml("Explore Services", `${SITE_URL}/services`, "primary")}
        ${buttonHtml("Browse Courses", `${SITE_URL}/courses`, "outline")}
      </div>
    `,
  });

  const adminHtml = renderEmailShell({
    badge: "Newsletter · New Subscriber",
    title: "New Newsletter Subscriber",
    subtitle: "Someone just subscribed from the website.",
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:8px 0 16px;border-top:1px solid #f0ecf8;">
        ${detailRow("Email", subscriberEmail)}
        ${detailRow("Source", source)}
        ${detailRow("Subscribed", formatDate())}
      </table>
      <div>${buttonHtml("Open Admin Panel", getAdminPanelUrl(), "primary")}</div>
    `,
  });

  const [subscriber, admin] = await Promise.all([
    sendEmail({
      to: subscriberEmail,
      subject: "Welcome to Tradify International",
      html: welcomeHtml,
      text: "Thank you for subscribing to Tradify International! You will receive occasional updates on digital solutions, upcoming course batches, and workshops — zero spam.\n\nVisit: https://tradifyinternationalagency.com",
      replyTo: adminTo || undefined,
    }),
    adminTo
      ? sendEmail({
          to: adminTo,
          subject: `New Subscriber: ${subscriberEmail}`,
          html: adminHtml,
          text: `New newsletter subscriber: ${subscriberEmail} (source: ${source})`,
        })
      : Promise.resolve<EmailSendResult>({ sent: false, reason: "ADMIN_EMAIL_MISSING" }),
  ]);

  return { subscriber, admin };
}
