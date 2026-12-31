import Image from "next/image";
import Link from "next/link";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8"
    >
      <div className="relative z-10 mx-auto max-w-[1120px] text-center">
        {/* Eyebrow Pill with Flanking Hairlines (exact match to /about Hero) */}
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

        <h2
          id="about-heading"
          className="mx-auto mt-4 max-w-[920px] overflow-visible text-[clamp(2rem,4.9vw,3.75rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#111114]"
        >
          <span className="block">Built for growth.</span>
          <span className="mt-0.5 inline-block overflow-visible bg-gradient-to-r from-[#d60a7b] via-[#7a198d] to-[#2e3192] bg-clip-text px-[0.12em] pt-[0.04em] pb-[0.18em] -mb-[0.18em] italic text-transparent">
            Designed for impact.
          </span>
        </h2>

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

        <div className="mt-7">
          <Link
            href="/about"
            className="inline-flex items-center rounded-full bg-[#111114] px-8 py-3 text-[12.5px] font-semibold tracking-[0.08em] text-white uppercase transition hover:bg-[#5b1fa0]"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
