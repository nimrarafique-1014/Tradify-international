"use client";

import { useState } from "react";
import { GraduationCap, MessageCircle, Plus, X } from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

const FAQS = [
  {
    q: "What services does Tradify International offer?",
    a: "We deliver Branding, Content Creation & Video Production, Social Media Marketing & Paid Ads, Shopify Store Designing, and Website Design & Development (including custom-coded sites, web apps, and CRMs).",
    isCourse: false,
  },
  {
    q: "How do your digital marketing services help grow my business?",
    a: "We combine clear content planning, profile optimization, targeted Facebook/Instagram campaigns, and ongoing performance monitoring to improve visibility and turn attention into real inquiries.",
    isCourse: false,
  },
  {
    q: "Do you also offer website development services?",
    a: "Yes. We design and build responsive business websites, custom-coded Next.js platforms, full-stack web applications, client portals, and tailored CRM systems.",
    isCourse: false,
  },
  {
    q: "What is your process to start a project?",
    a: "Simply click Start a Project or message us on WhatsApp with your goals. We review your brief, align on scope and timeline, and move directly into strategy and execution.",
    isCourse: false,
  },
  {
    q: "How can I get a proposal or quote?",
    a: "Use the Get a quote button on any service or submit the project brief form on our Services page. Our team responds quickly with a tailored proposal for your exact scope.",
    isCourse: false,
  },
  {
    q: "Do you offer training courses?",
    a: "Yes! Our institute offers 9 practical tracks — Digital Marketing with AI, Shopify, Generative AI, Amazon, eBay, Etsy, Forex Trading, Office Management, and YouTube AI Automation.",
    isCourse: true,
  },
];

/** Clean executive speech-bubble '?' + white '•••' bubble styled in Tradify brand colors */
function FaqSpeechIllustration() {
  return (
    <svg
      viewBox="0 0 260 160"
      fill="none"
      aria-hidden="true"
      className="mt-6 mx-auto h-auto w-[178px] sm:w-[205px] lg:mx-0 lg:mt-7 lg:w-[220px]"
    >
      <defs>
        <linearGradient id="faqBrandBubble" x1="20" y1="16" x2="155" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1649b8" />
          <stop offset="52%" stopColor="#5b1fa0" />
          <stop offset="100%" stopColor="#c9157f" />
        </linearGradient>
        <linearGradient id="faqSheen" x1="30" y1="20" x2="130" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <filter id="faqDropDark" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000000" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Crisp minimal accent strokes */}
      <path d="M162 28L169 12" stroke="#c9157f" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M177 40L195 28" stroke="#8b5cf6" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M184 58L202 56" stroke="#3b82f6" strokeWidth="4.8" strokeLinecap="round" />

      {/* Brand gradient '?' speech bubble */}
      <g filter="url(#faqDropDark)">
        <path
          d="M28 52C28 34.3269 42.3269 20 60 20H126C143.673 20 158 34.3269 158 52V92C158 109.673 143.673 124 126 124H68L42 146V124H60C42.3269 124 28 109.673 28 92V52Z"
          fill="url(#faqBrandBubble)"
        />
        <path
          d="M36 53C36 39.7452 46.7452 29 60 29H124C135.5 29 145 36.8 147.4 47.4C118 42 78 52 38 78V53Z"
          fill="url(#faqSheen)"
        />
        <path
          d="M78 59C78 49.6 85.2 43 95 43C104.8 43 112 49 112 57.6C112 65.2 106.5 69.6 100.8 72.8C96.8 75.1 95 77.8 95 82.2V84"
          stroke="#ffffff"
          strokeWidth="11.5"
          strokeLinecap="round"
        />
        <circle cx="95" cy="102" r="6.5" fill="#ffffff" />
      </g>

      {/* Overlapping crisp white '•••' bubble */}
      <g filter="url(#faqDropDark)">
        <path
          d="M132 102C132 86.536 144.536 74 160 74H208C223.464 74 236 86.536 236 102V114C236 129.464 223.464 142 208 142H199L214 156L184 142H160C144.536 142 132 129.464 132 114V102Z"
          fill="#ffffff"
        />
        <circle cx="163" cy="108" r="6" fill="#1649b8" />
        <circle cx="184" cy="108" r="6" fill="#5b1fa0" />
        <circle cx="205" cy="108" r="6" fill="#c9157f" />
      </g>
    </svg>
  );
}

export function V2FaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const waHref = buildWhatsAppUrl(
    "Hello Tradify International Team,\n\nI have a question regarding your services and courses. Could someone from your team assist me?\n\nThank you."
  );

  return (
    <section
      id="faqs"
      aria-labelledby="v2-faq-heading"
      className="v2-dark-band relative z-10 overflow-hidden bg-gradient-to-br from-[#140e28] via-[#1c1438] to-[#27164d] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Subtle quiet radial hint matching Testimonials dark purple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#9333ea]/18 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#6d28d9]/22 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1220px] items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="text-center lg:col-span-5 lg:border-r lg:border-white/10 lg:pr-12 lg:text-left">
          <p className="inline-flex items-center justify-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-[#f472b6] uppercase lg:justify-start">
            <span className="h-[2px] w-5 rounded-full bg-[#f472b6]" />
            FAQ
            <span className="h-[2px] w-5 rounded-full bg-[#f472b6] lg:hidden" />
          </p>

          <h2
            id="v2-faq-heading"
            className="mt-3.5 text-[clamp(2rem,8vw,3.45rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-white lg:mt-4"
          >
            Quick Answers
            <span className="tradify-word-gradient block pb-[0.08em]">
              to Our Services
            </span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-[380px] text-[14px] leading-[1.68] text-white/65 sm:text-[14.5px] lg:mx-0 lg:mt-4 lg:leading-[1.7]">
            Find clear and simple answers to the most common questions about our
            services, process and training courses.
          </p>

          <FaqSpeechIllustration />

          <div className="mt-5 flex justify-center lg:mt-6 lg:justify-start">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#22c55e] px-6 py-3 text-[14px] font-bold text-[#08130c] transition hover:bg-[#1fb356]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
              <span>Ask a question</span>
            </a>
          </div>
        </div>

        {/* Right Clean Glass-Bordered Rows on Executive Dark Slate */}
        <div className="space-y-2.5 lg:col-span-7">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-all duration-300",
                  isOpen
                    ? "border-white/25 bg-white/[0.08]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5"
                >
                  <span className="flex items-center gap-3 text-[15px] leading-snug font-bold tracking-[-0.01em] text-white sm:text-[16.5px]">
                    {faq.isCourse && (
                      <GraduationCap
                        className="h-5 w-5 shrink-0 text-[#f472b6]"
                        strokeWidth={2}
                      />
                    )}
                    <span>{faq.q}</span>
                  </span>

                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                      isOpen
                        ? "tradify-btn-gradient text-white shadow-[0_6px_18px_rgba(201,21,127,0.35)]"
                        : "bg-white/[0.08] text-[#f472b6]"
                    )}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <X className="h-4 w-4" strokeWidth={2.4} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.4} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <p className="px-5 pb-5 text-[14px] leading-[1.7] text-white/68 sm:px-6">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
