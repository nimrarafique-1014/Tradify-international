"use client";

import { useState, type FormEvent } from "react";
import { COURSES_DATA } from "@/lib/courses-data";
import { buildWhatsAppUrl } from "@/lib/utils";
import { getApiUrl } from "@/lib/env";
import { z } from "zod";

const enrollmentSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter your WhatsApp / phone number"),
  courseTitle: z.string().trim().min(2, "Please choose a course"),
  mode: z.enum(["On-Campus", "Live Online"]),
  background: z.string().trim().max(1200).optional(),
});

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

interface CourseEnrollmentFormProps {
  selectedCourse: string;
  onCourseChange: (value: string) => void;
}

export function CourseEnrollmentForm({
  selectedCourse,
  onCourseChange,
}: CourseEnrollmentFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<"On-Campus" | "Live Online">("On-Campus");
  const [background, setBackground] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [savedToDb, setSavedToDb] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmittedUrl(null);
    setSavedToDb(false);

    const parsed = enrollmentSchema.safeParse({
      fullName,
      email,
      phone,
      courseTitle: selectedCourse,
      mode,
      background,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    setSubmitting(true);
    const data = parsed.data;
    const apiUrl = getApiUrl();

    let persisted = false;
    try {
      const res = await fetch(`${apiUrl}/api/enrollments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      persisted = res.ok;
    } catch {
      // Continue cleanly to WhatsApp if backend/DB is offline locally
      persisted = false;
    }

    const message = [
      `Hello Tradify Institute Team,`,
      ``,
      `I would like to inquire about enrolling in the following program.`,
      ``,
      `*Full Name:* ${data.fullName}`,
      `*Email:* ${data.email}`,
      `*Phone:* ${data.phone}`,
      `*Course:* ${data.courseTitle}`,
      `*Preferred Mode:* ${data.mode}`,
      data.background ? `*Notes:* ${data.background}` : null,
      ``,
      `Please share the upcoming batch schedule, fee structure, and enrollment steps.`,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const waUrl = buildWhatsAppUrl(message);
    setSavedToDb(persisted);
    setSubmittedUrl(waUrl);
    setSubmitting(false);

    const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(waUrl);
    }
  };

  return (
    <section
      id="course-enrollment-form"
      aria-labelledby="course-form-heading"
      className="tradify-airy-hero-bg border-t border-black/[0.07] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-[740px]">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#5e596a] uppercase">
            Student Registration
          </p>
          <h2
            id="course-form-heading"
            className="mt-2 font-[var(--font-editorial)] text-[clamp(2.3rem,5vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[#111114]"
          >
            Enroll in a{" "}
            <em className="tradify-word-gradient font-normal italic">Course.</em>
          </h2>
        </div>

        {/* Clean Sleek Centered Form (unified dropdown rhythm — zero clunky wrapped pills) */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative mt-8 overflow-hidden rounded-[24px] border border-black/[0.08] bg-white p-6 shadow-[0_24px_64px_rgba(24,16,48,0.06)] sm:p-10 md:p-12"
        >
          <div
            aria-hidden="true"
            className="tradify-btn-gradient absolute inset-x-0 top-0 h-[3px]"
          />

          <div className="grid gap-7 sm:grid-cols-2 sm:gap-8">
            <div>
              <label
                htmlFor="enroll-name"
                className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
              >
                01 / Full Name *
              </label>
              <input
                id="enroll-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Student name"
                className={inputBase}
              />
            </div>

            <div>
              <label
                htmlFor="enroll-email"
                className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
              >
                02 / Email Address *
              </label>
              <input
                id="enroll-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className={inputBase}
              />
            </div>

            <div>
              <label
                htmlFor="enroll-phone"
                className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
              >
                03 / WhatsApp / Phone *
              </label>
              <input
                id="enroll-phone"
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
                htmlFor="enroll-mode"
                className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
              >
                04 / Preferred Mode *
              </label>
              <select
                id="enroll-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value as "On-Campus" | "Live Online")}
                className={`${inputBase} cursor-pointer`}
              >
                <option value="On-Campus">On-Campus</option>
                <option value="Live Online">Live Online</option>
              </select>
            </div>
          </div>

          <div className="mt-8 grid gap-7 sm:grid-cols-2 sm:gap-8">
            <div>
              <label
                htmlFor="enroll-course"
                className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
              >
                05 / Select Course *
              </label>
              <select
                id="enroll-course"
                value={selectedCourse}
                onChange={(e) => onCourseChange(e.target.value)}
                className={`${inputBase} cursor-pointer`}
              >
                {COURSES_DATA.map((course) => (
                  <option key={course.slug} value={course.title}>
                    {course.title} ({course.duration})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enroll-notes"
                className="block text-[11px] font-semibold tracking-[0.14em] text-[#5e596a] uppercase"
              >
                06 / Questions (Optional)
              </label>
              <input
                id="enroll-notes"
                type="text"
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                placeholder="Batch timing or fee note..."
                className={inputBase}
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-6 border-l-2 border-rose-600 pl-3 text-sm font-medium text-rose-700">
              {error}
            </p>
          )}

          {submittedUrl && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#15803d]/25 bg-[#f0fdf4] px-4 py-3 text-sm text-[#111114]">
              <span>
                {savedToDb
                  ? "Course query saved and redirecting to WhatsApp."
                  : "Enrollment request ready — continue directly on WhatsApp."}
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
              Direct student WhatsApp admissions desk
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#111114] px-8 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#3f1a96] disabled:opacity-60 sm:w-auto"
            >
              <span>{submitting ? "Submitting..." : "Submit Enrollment"}</span>
              <MinimalArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
