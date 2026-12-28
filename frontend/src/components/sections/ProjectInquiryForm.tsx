"use client";

import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { getApiUrl } from "@/lib/env";
import { PageHeroSquares, V2PageHeroSquares } from "@/components/ui/PageHeroSquares";

const projectFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter your WhatsApp / phone number"),
  company: z.string().trim().max(120).optional(),
  service: z.string().trim().min(2, "Please select a service"),
  budget: z.string().trim().optional(),
  timeline: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please share a short project summary"),
});

export const PROJECT_SERVICES = [
  "Branding & Ads",
  "Web Design",
  "E-Commerce",
  "UI/UX Design",
  "Digital Marketing",
  "SEO & Growth",
  "Trading Consultation",
  "Custom Development",
] as const;

const BUDGETS = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+"];

const TIMELINES = [
  "Immediate (Within 2 weeks)",
  "1 Month",
  "1 – 3 Months",
  "Flexible",
];

function MinimalArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

const inputBase =
  "w-full border-0 border-b border-black/16 bg-transparent px-0 py-3 text-[15px] text-[#111114] placeholder:text-[#a29cae] outline-none transition-colors focus:border-[#5b1fa0]";

interface ProjectInquiryFormProps {
  variant?: "v1" | "v2";
  embedded?: boolean;
  selectedService?: string;
  onServiceChange?: (value: string) => void;
}

export function ProjectInquiryForm({
  variant = "v1",
  embedded = false,
  selectedService,
  onServiceChange,
}: ProjectInquiryFormProps) {
  const isV2 = variant === "v2";
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [internalService, setInternalService] = useState<string>(PROJECT_SERVICES[0]);
  const [budget, setBudget] = useState(BUDGETS[1]!);
  const [timeline, setTimeline] = useState(TIMELINES[1]!);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [savedToDb, setSavedToDb] = useState<boolean>(false);

  const service = selectedService ?? internalService;
  const setService = (value: string) => {
    setInternalService(value);
    onServiceChange?.(value);
  };

  useEffect(() => {
    if (selectedService) {
      setInternalService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmittedUrl(null);
    setSavedToDb(false);

    const parsed = projectFormSchema.safeParse({
      fullName,
      email,
      phone,
      company,
      service,
      budget,
      timeline,
      message,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please review the fields.");
      return;
    }

    setSubmitting(true);
    const data = parsed.data;
    const apiUrl = getApiUrl();

    let persisted = false;
    try {
      const res = await fetch(`${apiUrl}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          company: data.company,
          service: data.service,
          budget: data.budget,
          timeline: data.timeline,
          message: data.message,
        }),
      });
      persisted = res.ok;
    } catch {
      persisted = false;
    }

    const waMessage = [
      `Hello Tradify International Team,`,
      ``,
      `I would like to submit a new project inquiry.`,
      ``,
      `*Name:* ${data.fullName}`,
      `*Email:* ${data.email}`,
      `*Phone:* ${data.phone}`,
      data.company ? `*Company / Brand:* ${data.company}` : null,
      `*Service:* ${data.service}`,
      data.budget ? `*Estimated Budget:* ${data.budget}` : null,
      data.timeline ? `*Timeline:* ${data.timeline}` : null,
      ``,
      `*Project Brief:*`,
      `${data.message}`,
      ``,
      `Looking forward to your response.`,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const waUrl = buildWhatsAppUrl(waMessage);
    setSavedToDb(persisted);
    setSubmittedUrl(waUrl);
    setSubmitting(false);

    const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(waUrl);
    }
  };

  return (
    <>
      {!embedded && (
        <section
          className={cn(
            "relative overflow-hidden px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-8",
            isV2 ? "v2-page-hero" : "tradify-airy-hero-bg"
          )}
        >
          {isV2 ? <V2PageHeroSquares /> : <PageHeroSquares />}
          <div className="relative z-10 mx-auto max-w-[780px] text-center">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#5e596a] uppercase">
              Project Inquiry
            </p>
            <h1 className="mt-2.5 font-[var(--font-editorial)] text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[#111114]">
              Start a{" "}
              <em className="tradify-word-gradient font-normal italic">Project.</em>
            </h1>
            <p className="mx-auto mt-3 max-w-[460px] text-[14px] text-[#5e596a] sm:text-[15px]">
              Share your project details below to continue directly on WhatsApp.
            </p>
          </div>
        </section>
      )}

      {/* Sleek Framed Editorial Form (clean single-line dropdowns) */}
      <section
        id="project-inquiry-form"
        aria-labelledby="project-form-heading"
        className={cn(
          "scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8",
          embedded ? "border-t border-black/[0.07]" : "bg-white py-12 sm:py-16"
        )}
      >
        <div className="mx-auto max-w-[780px]">
          {embedded && (
            <div className="mb-8 text-center">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#5e596a] uppercase">
                Project Inquiry
              </p>
              <h2
                id="project-form-heading"
                className="mt-2 font-[var(--font-editorial)] text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[#111114]"
              >
                Start a{" "}
                <em className="tradify-word-gradient font-normal italic">Project.</em>
              </h2>
              <p className="mx-auto mt-2.5 max-w-[480px] text-[14px] text-[#5e596a] sm:text-[15px]">
                Submit your project brief below — it saves directly to our team
                and opens WhatsApp.
              </p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative overflow-hidden rounded-[24px] border border-black/[0.08] bg-white p-6 shadow-[0_24px_64px_rgba(24,16,48,0.06)] sm:p-10 md:p-12"
          >
            <div
              aria-hidden="true"
              className="tradify-btn-gradient absolute inset-x-0 top-0 h-[3px]"
            />

            <div className="grid gap-7 sm:grid-cols-2 sm:gap-8">
              <div>
                <label
                  htmlFor="proj-name"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
                >
                  01 / Full Name *
                </label>
                <input
                  id="proj-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className={inputBase}
                />
              </div>

              <div>
                <label
                  htmlFor="proj-email"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
                >
                  02 / Email Address *
                </label>
                <input
                  id="proj-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className={inputBase}
                />
              </div>

              <div>
                <label
                  htmlFor="proj-phone"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
                >
                  03 / WhatsApp / Phone *
                </label>
                <input
                  id="proj-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 000 0000"
                  className={inputBase}
                />
              </div>

              <div>
                <label
                  htmlFor="proj-company"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
                >
                  04 / Brand or Company
                </label>
                <input
                  id="proj-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className={inputBase}
                />
              </div>
            </div>

            <div className="mt-8 grid gap-7 sm:grid-cols-3 sm:gap-8">
              <div>
                <label
                  htmlFor="proj-service"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
                >
                  05 / Service Needed *
                </label>
                <select
                  id="proj-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={`${inputBase} cursor-pointer`}
                >
                  {PROJECT_SERVICES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="proj-budget"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
                >
                  06 / Budget Range
                </label>
                <select
                  id="proj-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className={`${inputBase} cursor-pointer`}
                >
                  {BUDGETS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="proj-timeline"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
                >
                  07 / Timeline
                </label>
                <select
                  id="proj-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className={`${inputBase} cursor-pointer`}
                >
                  {TIMELINES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8">
              <label
                htmlFor="proj-message"
                className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
              >
                08 / Project Brief *
              </label>
              <textarea
                id="proj-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Outline your goals, deliverables or reference links..."
                className={`${inputBase} resize-none`}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="mt-6 border-l-2 border-rose-600 pl-3 text-sm font-medium text-rose-700"
              >
                {error}
              </p>
            )}

            {submittedUrl && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#15803d]/25 bg-[#f0fdf4] px-4 py-3 text-sm text-[#111114]">
                <span>
                  {savedToDb
                    ? "Project brief saved and redirecting to WhatsApp."
                    : "Project brief ready — continue directly on WhatsApp."}
                </span>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-[#22c55e] px-4 py-1.5 text-[12.5px] font-bold text-[#08130c] transition hover:bg-[#1fb356]"
                >
                  Open WhatsApp
                </a>
              </div>
            )}

            <div className="mt-9 flex flex-col items-center justify-between gap-4 border-t border-black/[0.07] pt-7 sm:flex-row">
              <p className="text-[12px] text-[#6d677a]">
                Direct WhatsApp handoff &middot; Reply within 24 hours
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#111114] px-8 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#3f1a96] disabled:opacity-60 sm:w-auto"
              >
                <span>{submitting ? "Preparing WhatsApp..." : "Send Project Brief"}</span>
                <MinimalArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
