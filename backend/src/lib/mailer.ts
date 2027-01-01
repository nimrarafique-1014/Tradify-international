import nodemailer, { type Transporter } from "nodemailer";
import { env } from "../config/env.js";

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
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 20_000,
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderEmailShell(title: string, badge: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f7f5fc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#111114;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e6dff5;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;background:linear-gradient(120deg,#1649b8,#5b1fa0,#c9157f);color:#ffffff;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;opacity:0.9;">${escapeHtml(badge)}</p>
          <h1 style="margin:0;font-size:21px;line-height:1.25;font-weight:800;">${escapeHtml(title)}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;font-size:14px;line-height:1.65;color:#2f2a3b;">
          ${bodyHtml}
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;border-top:1px solid #eeebf5;font-size:12px;color:#6d677a;">
          Tradify International · Faisalabad, Pakistan
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function row(label: string, value?: string | null): string {
  if (!value || !value.trim()) return "";
  return `<tr>
    <td style="padding:8px 12px 8px 0;font-size:12px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</td>
    <td style="padding:8px 0;font-size:14px;color:#111114;vertical-align:top;">${escapeHtml(value)}</td>
  </tr>`;
}

export async function sendEmail(input: SendEmailInput): Promise<EmailSendResult> {
  const from = getFromHeader();

  // 1. Primary: GoDaddy Mailbox / Standard SMTP (nodemailer)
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

  // 2. Optional fallback: Resend HTTP API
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

function canSendAdminEmail(): boolean {
  return (
    env.isEmailConfigured &&
    Boolean(env.EMAIL_NOTIFY_TO) &&
    !env.EMAIL_NOTIFY_TO.includes("your_email@")
  );
}

export async function sendProjectInquiryNotification(inquiry: {
  fullName: string;
  email: string;
  phone: string;
  company?: string | null;
  service: string;
  budget?: string | null;
  timeline?: string | null;
  message: string;
}): Promise<EmailSendResult> {
  if (!canSendAdminEmail()) {
    return { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
  }

  const bodyHtml = `
    <p style="margin:0 0 14px;">A new project inquiry has been submitted through the website.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #eeebf5;border-bottom:1px solid #eeebf5;padding:8px 0;">
      ${row("Client", inquiry.fullName)}
      ${row("Email", inquiry.email)}
      ${row("Phone / WA", inquiry.phone)}
      ${row("Company", inquiry.company)}
      ${row("Service", inquiry.service)}
      ${row("Budget", inquiry.budget)}
      ${row("Timeline", inquiry.timeline)}
    </table>
    <p style="margin:16px 0 6px;font-size:12px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.06em;">Project Details</p>
    <p style="margin:0;white-space:pre-wrap;background:#faf9fc;border:1px solid #eeebf5;border-radius:10px;padding:12px 14px;">${escapeHtml(inquiry.message)}</p>
  `;

  const text = [
    "New Project Inquiry — Tradify International",
    `Client: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    `Phone / WA: ${inquiry.phone}`,
    inquiry.company ? `Company: ${inquiry.company}` : null,
    `Service: ${inquiry.service}`,
    inquiry.budget ? `Budget: ${inquiry.budget}` : null,
    inquiry.timeline ? `Timeline: ${inquiry.timeline}` : null,
    "",
    inquiry.message,
  ]
    .filter(Boolean)
    .join("\n");

  return sendEmail({
    to: env.EMAIL_NOTIFY_TO,
    subject: `New Project Inquiry: ${inquiry.service} — ${inquiry.fullName}`,
    html: renderEmailShell("New Project Inquiry", "Agency Desk", bodyHtml),
    text,
    replyTo: inquiry.email,
  });
}

export async function sendCourseEnrollmentNotification(enrollment: {
  fullName: string;
  email: string;
  phone: string;
  courseTitle: string;
  mode: string;
  background?: string | null;
}): Promise<EmailSendResult> {
  if (!canSendAdminEmail()) {
    return { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
  }

  const bodyHtml = `
    <p style="margin:0 0 14px;">A new course enrollment inquiry has been received.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #eeebf5;border-bottom:1px solid #eeebf5;padding:8px 0;">
      ${row("Student", enrollment.fullName)}
      ${row("Email", enrollment.email)}
      ${row("Phone / WA", enrollment.phone)}
      ${row("Course", enrollment.courseTitle)}
      ${row("Mode", enrollment.mode)}
    </table>
    ${
      enrollment.background
        ? `<p style="margin:16px 0 6px;font-size:12px;font-weight:700;color:#6d677a;text-transform:uppercase;letter-spacing:0.06em;">Background / Questions</p>
           <p style="margin:0;white-space:pre-wrap;background:#faf9fc;border:1px solid #eeebf5;border-radius:10px;padding:12px 14px;">${escapeHtml(enrollment.background)}</p>`
        : ""
    }
  `;

  const text = [
    "New Course Inquiry — Tradify International",
    `Student: ${enrollment.fullName}`,
    `Email: ${enrollment.email}`,
    `Phone / WA: ${enrollment.phone}`,
    `Course: ${enrollment.courseTitle}`,
    `Mode: ${enrollment.mode}`,
    enrollment.background ? `\n${enrollment.background}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return sendEmail({
    to: env.EMAIL_NOTIFY_TO,
    subject: `New Course Inquiry: ${enrollment.courseTitle} — ${enrollment.fullName}`,
    html: renderEmailShell("New Course Inquiry", "Institute Desk", bodyHtml),
    text,
    replyTo: enrollment.email,
  });
}

export async function sendSubscriberWelcomeEmail(
  subscriberEmail: string
): Promise<EmailSendResult> {
  if (!env.isSmtpConfigured && (!env.RESEND_API_KEY || env.RESEND_API_KEY.includes("your_resend_api_key"))) {
    return { sent: false, reason: "EMAIL_NOT_CONFIGURED" };
  }

  const bodyHtml = `
    <p style="margin:0 0 12px;">Thank you for subscribing to <strong>Tradify International</strong>.</p>
    <p style="margin:0 0 12px;">You will receive occasional updates on new digital solutions, upcoming training batches, workshops, and practical insights — zero spam.</p>
    <p style="margin:0;">Best regards,<br/><strong>Tradify International Team</strong></p>
  `;

  return sendEmail({
    to: subscriberEmail,
    subject: "Welcome to Tradify International",
    html: renderEmailShell("You're Subscribed", "Tradify Updates", bodyHtml),
    text: "Thank you for subscribing to Tradify International. You will receive occasional updates on new digital solutions, upcoming training batches, and workshops. Best regards, Tradify International Team.",
  });
}
