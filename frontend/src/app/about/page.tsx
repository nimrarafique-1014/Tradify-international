import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Handshake } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { V2Backdrop } from "@/components/v2/V2Backdrop";
import { V2Navbar } from "@/components/v2/V2Navbar";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Tradify International — digital agency and practical training institute based in Faisalabad, Pakistan. Built for growth, designed for impact.",
};

function GrowthBarsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Rising diagonal trend arrow */}
      <path
        d="M5 17L12.5 11.5L17.5 14L26 6.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 6.5H26V11"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 3 ascending rounded bar columns */}
      <rect
        x="6.5"
        y="21"
        width="4.2"
        height="6"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <rect
        x="13.9"
        y="17.5"
        width="4.2"
        height="9.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <rect
        x="21.3"
        y="13.5"
        width="4.2"
        height="13.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="2.1"
      />
    </svg>
  );
}

const PILLARS = [
  {
    code: "01",
    title: "Results That Matter",
    copy: "Every project starts with a clear goal. We combine creative thinking, smart strategies, and the right technology to deliver meaningful results for businesses.",
    icon: GrowthBarsIcon,
  },
  {
    code: "02",
    title: "Skills for the Future",
    copy: "Learn what the industry actually demands. Our practical training programs focus on real-world projects, hands-on experience, and skills you can put to work.",
    icon: GraduationCap,
  },
  {
    code: "03",
    title: "Your Growth Partner",
    copy: "Whether you're building a brand or building your career, we work alongside you with transparency, dedication, and solutions designed around your goals.",
    icon: Handshake,
  },
];

export default function AboutPage() {
  return (
    <div className="v2-canvas relative min-h-screen w-full overflow-x-clip bg-white">
      <V2Backdrop />
      <V2Navbar />

      <main id="main-content" className="relative z-10 overflow-x-clip">
        {/* ---------- 1. HERO SECTION ---------- */}
        <section className="relative px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-12 lg:px-8 lg:pt-30 lg:pb-14">
          <div className="relative z-10 mx-auto max-w-[1120px] text-center">
            {/* Eyebrow Pill with Flanking Hairlines */}
            <div className="mx-auto flex max-w-[300px] items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c084fc]/60"
              />
              <span className="inline-flex items-center rounded-full border border-[#d8ccf2]/80 bg-white/95 px-4 py-1 text-[10.5px] font-bold tracking-[0.18em] text-[#2c2540] uppercase shadow-[0_2px_10px_rgba(91,31,160,0.08)] sm:text-[11px]">
                About Us
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c084fc]/60"
              />
            </div>

            <h1 className="mx-auto mt-4 max-w-[920px] overflow-visible text-[clamp(2rem,4.9vw,3.75rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#111114]">
              <span className="block">Built for growth.</span>
              <span className="mt-0.5 inline-block overflow-visible bg-gradient-to-r from-[#d60a7b] via-[#7a198d] to-[#2e3192] bg-clip-text px-[0.12em] pt-[0.04em] pb-[0.18em] -mb-[0.18em] italic text-transparent">
                Designed for impact.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[580px] text-[13.5px] leading-[1.62] text-[#453f52] sm:text-[15px]">
              We turn ideas into brands, brands into businesses, and ambitions into
              skills. Based in Faisalabad, Pakistan, we deliver creative digital
              solutions and practical professional training to help you grow in a
              digital-first world.
            </p>

            {/* 3-Frame Fanned Stage (Left Photo · Center Video · Right Photo) */}
            <div className="relative mx-auto mt-8 flex max-w-[820px] items-end justify-center px-2 pt-3 pb-4 sm:mt-10">
              {/* Prominent Soft Pastel Lavender/Pink Organic Blob Shapes Behind Frames */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[2%] bottom-[6%] -z-10 h-[82%] w-[44%] -rotate-12 rounded-[58%_42%_48%_52%/62%_44%_56%_38%] bg-[#e5d9ff]/80 blur-[1px] sm:left-[2%] sm:w-[38%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[1%] top-[2%] -z-10 h-[88%] w-[42%] rotate-10 rounded-[48%_52%_58%_42%/44%_62%_38%_56%] bg-gradient-to-bl from-[#f9dff3]/85 via-[#fce7f3]/75 to-[#ede9fe]/65 blur-[1px] sm:right-[2%] sm:w-[36%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[84%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#ddd6fe]/50 via-[#f5d0fe]/40 to-[#fbcfe8]/50 blur-2xl"
              />

              {/* Purple/Magenta Playful Accent Strokes Right Above Top-Right of Collage */}
              <svg
                aria-hidden="true"
                viewBox="0 0 42 42"
                fill="none"
                className="pointer-events-none absolute -top-1 right-[4%] hidden h-9 w-9 sm:block lg:right-[7%] lg:h-11 lg:w-11"
              >
                <path
                  d="M11 19L16 8"
                  stroke="#9333ea"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
                <path
                  d="M20 24L32 16"
                  stroke="#a855f7"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
                <path
                  d="M23 32L34 30"
                  stroke="#c026d3"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
              </svg>

              {/* Left Angled Image */}
              <div className="relative -mr-4 aspect-[4/3.1] w-[108px] shrink-0 translate-y-2 -rotate-6 overflow-hidden rounded-[14px] border-[3px] border-white bg-[#f1f0f6] shadow-[0_14px_34px_rgba(38,20,74,0.14)] transition-all duration-500 ease-out hover:z-20 hover:translate-y-0 hover:rotate-0 hover:scale-[1.03] sm:-mr-6 sm:w-[178px] sm:rounded-[18px] sm:border-[5px] lg:-mr-8 lg:w-[238px] lg:translate-y-3 lg:rounded-[20px] lg:border-[6px]">
                <Image
                  src="/images/about-left.jpg"
                  alt="Tradify International client consultation"
                  fill
                  sizes="(max-width: 640px) 108px, (max-width: 1024px) 178px, 238px"
                  className="object-cover"
                />
              </div>

              {/* Center Prominent Upright Video Frame */}
              <div className="relative z-10 aspect-[4/3.2] w-[146px] shrink-0 overflow-hidden rounded-[16px] border-[4px] border-white bg-[#faf9fc] shadow-[0_22px_54px_rgba(38,20,74,0.2)] transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.02] sm:w-[240px] sm:rounded-[22px] sm:border-[6px] lg:w-[300px] lg:rounded-[24px] lg:border-[7px]">
                <video
                  src="/videos/about-center.mp4"
                  poster="/images/about-center.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Tradify International studio video"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Right Angled Image */}
              <div className="relative -ml-4 aspect-[4/3.1] w-[108px] shrink-0 translate-y-2 rotate-6 overflow-hidden rounded-[14px] border-[3px] border-white bg-[#f1f0f6] shadow-[0_14px_34px_rgba(38,20,74,0.14)] transition-all duration-500 ease-out hover:z-20 hover:translate-y-0 hover:rotate-0 hover:scale-[1.03] sm:-ml-6 sm:w-[178px] sm:rounded-[18px] sm:border-[5px] lg:-ml-8 lg:w-[238px] lg:translate-y-3 lg:rounded-[20px] lg:border-[6px]">
                <Image
                  src="/images/about-right.jpg"
                  alt="Tradify International team workshop"
                  fill
                  sizes="(max-width: 640px) 108px, (max-width: 1024px) 178px, 238px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 2. WHO WE ARE SECTION ---------- */}
        <section className="relative px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto grid max-w-[1120px] items-center gap-8 md:grid-cols-12 md:gap-0">
            {/* Left Heading Column — Strictly 3 balanced lines */}
            <div className="md:col-span-5 md:pr-8 lg:pr-10">
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#ede9fe] to-[#f3e8ff] px-4 py-1.5 text-[10.5px] font-bold tracking-[0.16em] text-[#2e1065] uppercase shadow-[0_2px_8px_rgba(91,31,160,0.06)]">
                Who We Are
              </span>

              <h2 className="mt-4 overflow-visible text-[clamp(1.7rem,2.95vw,2.35rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#111114]">
                <span className="block">Your Partner in</span>
                <span className="block">Digital Growth &amp;</span>
                <span className="inline-block overflow-visible bg-gradient-to-r from-[#d60a7b] via-[#7a198d] to-[#2e3192] bg-clip-text pr-[0.12em] pt-[0.02em] pb-[0.16em] -mb-[0.16em] italic text-transparent md:whitespace-nowrap">
                  Professional Success.
                </span>
              </h2>

              {/* Angled Magenta Brush Underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 130 14"
                fill="none"
                className="mt-2 h-3 w-28 sm:w-32"
              >
                <path
                  d="M3 11C38 5.5 82 3.5 127 5"
                  stroke="#d60a7b"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.88"
                />
              </svg>
            </div>

            {/* Right Copy Column with Crisp Vertical Divider */}
            <div className="space-y-4 text-[14.5px] leading-[1.68] text-[#353042] sm:text-[15.5px] md:col-span-7 md:border-l md:border-black/14 md:pl-10">
              <p>
                We are a digital agency and training institute bringing creativity,
                technology, and strategy together. From branding and content
                creation to web development and performance marketing, we help
                businesses build a powerful digital presence.
              </p>
              <p>
                Through our training institute, we equip aspiring professionals with
                practical, industry-relevant skills in Digital Marketing, AI,
                Shopify, and other in-demand digital fields.
              </p>
              <p>
                Our approach is simple: deliver meaningful results for businesses
                and create real opportunities for the next generation.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- 3. TAGLINE + 3 STATIC PILLAR CARDS (NO REDIRECTS) ---------- */}
        <section className="relative px-4 pt-6 pb-20 sm:px-6 sm:pt-10 sm:pb-24 lg:px-8">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-center">
              <h2 className="overflow-visible text-[clamp(1.95rem,4.4vw,3.35rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#111114]">
                <span className="block">Think Bigger. Build Smarter.</span>
                <span className="relative mt-0.5 block overflow-visible">
                  <span className="inline-block overflow-visible bg-gradient-to-r from-[#d60a7b] via-[#7a198d] to-[#2e3192] bg-clip-text px-[0.12em] pt-[0.03em] pb-[0.18em] -mb-[0.18em] italic text-transparent">
                    Grow Beyond Limits.
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 14"
                    fill="none"
                    className="mx-auto mt-0.5 h-3 w-36 translate-x-2 sm:w-44 sm:translate-x-4"
                  >
                    <path
                      d="M4 10C48 4 112 3 176 5.5"
                      stroke="#ec4899"
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity="0.78"
                    />
                  </svg>
                </span>
              </h2>

              <div className="mx-auto mt-3 flex max-w-[580px] items-center justify-center gap-4">
                <span aria-hidden="true" className="h-px flex-1 bg-black/14" />
                <span className="text-[10.5px] font-bold tracking-[0.22em] text-[#2c2540] uppercase sm:text-[11.5px]">
                  Creativity Meets Opportunity
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-black/14" />
              </div>
            </div>

            {/* 3 Equal-Height Non-Interactive Cards (Zero Redirects) */}
            <div className="mt-9 grid gap-5 sm:mt-11 md:grid-cols-3 lg:gap-6">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.code}
                    className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#e7dff8]/95 bg-white p-6 shadow-[0_14px_40px_rgba(63,26,150,0.08)] sm:p-7"
                  >
                    {/* Soft Organic Bottom-Right Corner Wave */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -bottom-12 h-40 w-52 rounded-[60%_40%_50%_50%/60%_50%_50%_40%] bg-gradient-to-tl from-[#d8c8fb]/60 via-[#f3e8ff]/45 to-transparent"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f3e8ff] to-[#e9ddff] text-[#6d28d9] shadow-[0_6px_18px_rgba(109,40,217,0.12)] ring-1 ring-[#ddd6fe]/90">
                          <Icon className="h-8 w-8" strokeWidth={2} />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[14.5px] font-bold tracking-[0.04em] text-[#5b1fa0]">
                            {pillar.code}
                          </span>
                          <h3 className="mt-0.5 text-[19px] leading-snug font-extrabold tracking-[-0.02em] text-[#111114] sm:text-[20px]">
                            {pillar.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-5 text-[13.5px] leading-[1.7] text-[#453f52] sm:text-[14.5px]">
                        {pillar.copy}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
