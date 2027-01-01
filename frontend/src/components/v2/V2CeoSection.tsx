import { BrandMark } from "@/components/ui/BrandMark";

/**
 * Version 2 Executive CEO Section — matched deep dark #0d1020 tone
 * echoing the FAQ band & Tradify logo palette (zero AI vibe).
 * Mobile & Tablet (< lg): Text & signature FIRST, photo BELOW.
 */
export function V2CeoSection() {
  return (
    <section
      id="ceo"
      aria-labelledby="v2-ceo-heading"
      className="v2-dark-band relative z-10 overflow-hidden bg-gradient-to-br from-[#140e28] via-[#1c1438] to-[#27164d] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Subtle quiet corner brand tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#6d28d9]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#9333ea]/18 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1140px] items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Copy + Signature FIRST on Mobile & Tablet, RIGHT on Desktop */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <h2
            id="v2-ceo-heading"
            className="text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.04] font-extrabold tracking-[-0.03em] text-white"
          >
            Meet Our{" "}
            <span className="tradify-word-gradient">CEO</span>
          </h2>

          <blockquote className="mt-5 font-[var(--font-editorial)] text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.36] font-normal italic text-white/90">
            &ldquo;We built Tradify International with one belief: brands from
            Pakistan deserve global design standards, honest execution and
            talent trained for the real world.&rdquo;
          </blockquote>

          <p className="mt-4 max-w-[540px] text-[15px] leading-[1.72] text-white/62">
            From brand systems and high-converting platforms to trading insight
            and our practical institute cohorts, our focus stays the same —
            clarity, craft and long-term partnerships.
          </p>

          {/* Animated Handwritten Gradient Signature */}
          <div className="mt-7 border-t border-white/12 pt-5">
            <svg
              viewBox="0 0 260 64"
              fill="none"
              aria-label="CEO signature"
              className="h-14 w-auto"
            >
              <defs>
                <linearGradient id="v2DarkSigGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="52%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              <path
                d="M12 46C24 22 36 10 42 18C48 26 28 52 38 48C48 44 62 20 70 22C78 24 62 46 74 44C86 42 98 28 106 30C114 32 104 44 118 42C132 40 144 14 150 18C156 22 138 50 152 44C166 38 178 26 190 32C202 38 220 26 246 28"
                stroke="url(#v2DarkSigGrad)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="v2-sig-path"
              />
              <path
                d="M18 54C78 48 164 44 238 46"
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-1.5 text-lg font-bold text-white">CEO Name</p>
            <p className="text-xs tracking-[0.14em] text-white/55 uppercase">
              Chief Executive Officer &middot; Tradify International
            </p>
          </div>
        </div>

        {/* Portrait SECOND on Mobile & Tablet, LEFT on Desktop */}
        <div className="order-2 flex justify-center lg:order-1 lg:col-span-5">
          <div className="relative w-full max-w-[330px] lg:max-w-[350px]">
            <div className="relative flex aspect-[4/4.5] w-full flex-col items-center justify-center overflow-hidden rounded-[26px] border border-white/12 bg-white/[0.04] shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm">
              <BrandMark size={102} className="ring-white/20" />
              <span className="mt-4 text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">
                CEO Photo
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
