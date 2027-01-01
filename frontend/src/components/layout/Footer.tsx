import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/site-data";

const FOOTER_HEADLINE_ITEMS = [
  { text: "Tradify", style: "solid" },
  { text: "International", style: "outline" },
  { text: "logo-dark" },
  { text: "Global", style: "outline" },
  { text: "Digital Agency", style: "solid" },
  { text: "logo-light" },
  { text: "Career", style: "outline" },
  { text: "Institute", style: "gradient" },
  { text: "logo-dark" },
  { text: "Branding", style: "solid" },
  { text: "Web & Trade", style: "outline" },
  { text: "logo-light" },
] as const;

export function Footer() {
  return (
    <footer className="relative bg-white pt-24 sm:pt-28 md:pt-24">
      {/* Dark Purple Footer matching Testimonials + Tight Overlapping Client Inquiry Card */}
      <div className="relative bg-gradient-to-br from-[#140e28] via-[#1c1438] to-[#27164d] text-white">
        <div className="mx-auto max-w-[960px] -translate-y-1/2 px-4 sm:px-6">
          <div
            className="relative overflow-hidden rounded-2xl px-6 py-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] sm:px-10 sm:py-9"
            style={{
              backgroundImage:
                "linear-gradient(115deg, #1649b8 0%, #5b1fa0 52%, #c9157f 100%)",
            }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -bottom-8 left-6 h-24 w-20 rounded-t-lg bg-white/[0.08]" />
              <div className="absolute right-8 -bottom-6 h-28 w-24 rounded-t-lg bg-white/[0.07]" />
            </div>

            <div className="relative z-10 mx-auto max-w-[540px]">
              <h2 className="text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.14] font-bold tracking-[-0.025em] text-white">
                Start Your Project With Us
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/85 sm:text-[14px]">
                Fill out our quick project brief and continue directly on
                WhatsApp with our team.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <Link
                  href="/services#project-inquiry-form"
                  className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#140e28] transition hover:bg-[#f2f2f5]"
                >
                  <span>Fill Project Form</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Black Bar — Centered on Mobile & Tablet, Horizontal on Desktop */}
        <div className="mx-auto -mt-12 max-w-[1260px] px-4 pt-2 sm:-mt-14 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 border-b border-white/10 pb-5 text-center lg:flex-row lg:items-center lg:text-left">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark size={32} className="ring-white/20" />
              <span className="text-[15px] font-bold tracking-[-0.02em] text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-end"
            >
              <Link href="/" className="text-[13px] text-white/70 transition hover:text-white">
                Home
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[13px] text-white/70 transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Continuous Seamless Full-Width Headline Loop with Tradify Logo (zero AI icons) */}
        <div
          aria-hidden="true"
          className="marquee-wrap relative flex w-full overflow-hidden border-b border-white/10 py-6 select-none sm:py-8"
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="marquee-group marquee-group-slow gap-7 pr-7 sm:gap-10 sm:pr-10"
            >
              {FOOTER_HEADLINE_ITEMS.map((item, idx) => {
                if (item.text === "logo-dark") {
                  return (
                    <span
                      key={`${dup}-ld-${idx}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/18 bg-[#1c1438] p-1 shadow-[0_0_20px_rgba(124,58,237,0.3)] sm:h-12 sm:w-12"
                    >
                      <BrandMark
                        size={36}
                        className="h-full w-full opacity-90 ring-0 brightness-95 contrast-110"
                      />
                    </span>
                  );
                }

                if (item.text === "logo-light") {
                  return (
                    <span
                      key={`${dup}-ll-${idx}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-[0_0_22px_rgba(201,21,127,0.24)] sm:h-12 sm:w-12"
                    >
                      <BrandMark size={36} className="h-full w-full ring-0" />
                    </span>
                  );
                }

                return (
                  <span
                    key={`${dup}-${item.text}-${idx}`}
                    className={
                      item.style === "outline"
                        ? "footer-headline-outline whitespace-nowrap text-[clamp(2rem,4.6vw,3.6rem)] leading-none font-extrabold tracking-[-0.03em]"
                        : item.style === "gradient"
                        ? "tradify-word-gradient whitespace-nowrap text-[clamp(2rem,4.6vw,3.6rem)] leading-none font-extrabold tracking-[-0.03em]"
                        : "whitespace-nowrap text-[clamp(2rem,4.6vw,3.6rem)] leading-none font-extrabold tracking-[-0.03em] text-white"
                    }
                  >
                    {item.text}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom Copyright Row */}
        <div className="mx-auto max-w-[1260px] px-4 pt-4 pb-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-2 text-center text-[11.5px] text-white/50 lg:flex-row lg:items-center lg:text-left">
            <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <span>Faisalabad, Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
