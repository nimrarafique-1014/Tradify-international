"use client";

import { useState } from "react";
import { MessageCircle, Plus, X } from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How do we start a project with Tradify International?",
    a: "Open Start a Project, share your brief in under two minutes, and continue directly on WhatsApp with our team for scope and timelines.",
  },
  {
    q: "Do you work with international clients outside Pakistan?",
    a: "Yes. Based in Faisalabad, our branding, web design, e-commerce and marketing workflows are built for international time zones and standards.",
  },
  {
    q: "Are institute courses separate from agency services?",
    a: "Yes. Tradify Institute runs mentor-led practical tracks inside our agency ecosystem, with its own dedicated registration form on the Courses page.",
  },
  {
    q: "Can we combine branding, web and marketing in one project?",
    a: "Yes. Most clients combine identity, website or storefront development and growth campaigns into one aligned roadmap.",
  },
  {
    q: "How do we get a quote or fee details?",
    a: "Every service and course links straight to WhatsApp so you get a clear, tailored quote or batch fee without waiting days for emails.",
  },
];

export function V2FaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const waHref = buildWhatsAppUrl(
    "Hello Tradify International Team,\n\nI have a question regarding your services and courses. Could someone from your team assist me?\n\nThank you."
  );

  return (
    <section
      id="faqs"
      aria-labelledby="v2-faq-heading"
      className="v2-dark-band relative z-10 overflow-hidden bg-[#0d1020] px-4 py-20 text-white sm:px-6 sm:py-26 lg:px-8"
    >
      {/* Subtle quiet radial hint matching Tradify logo colors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#c9157f]/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#1649b8]/14 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1220px] gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Fixed Editorial Heading + Green WhatsApp Button (exact reference layout) */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-[#f472b6] uppercase">
            <span className="h-[2px] w-5 rounded-full bg-[#f472b6]" />
            FAQ
          </p>

          <h2
            id="v2-faq-heading"
            className="mt-4 text-[clamp(2.5rem,5vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-white"
          >
            Quick
            <span className="tradify-word-gradient block">answers.</span>
          </h2>

          <p className="mt-5 max-w-[360px] text-[14.5px] leading-[1.7] text-white/62">
            Projects, timelines, courses and international onboarding. Still
            have a question? Our team replies fast on WhatsApp.
          </p>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#22c55e] px-6 py-3 text-[14px] font-bold text-[#08130c] transition hover:bg-[#1fb356]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            <span>Ask a question</span>
          </a>
        </div>

        {/* Right Clean Hairline Accordion with Circular + / × Controls */}
        <div className="divide-y divide-white/10 border-t border-white/10 lg:col-span-7 lg:border-t-0">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left"
                >
                  <span className="text-[16px] leading-snug font-bold tracking-[-0.015em] text-white sm:text-[18px]">
                    {faq.q}
                  </span>

                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                      isOpen
                        ? "tradify-btn-gradient text-white shadow-[0_6px_18px_rgba(201,21,127,0.35)]"
                        : "bg-white/[0.08] text-[#f472b6] hover:bg-white/[0.14]"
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
                  <p className="max-w-[600px] pb-6 text-[14.5px] leading-[1.72] text-white/65">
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
