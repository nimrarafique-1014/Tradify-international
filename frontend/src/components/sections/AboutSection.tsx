import Image from "next/image";
import Link from "next/link";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-white px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8"
    >
      <div className="mx-auto max-w-[1160px] text-center">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5e596a] uppercase">
          About Us
        </p>

        <h2
          id="about-heading"
          className="mx-auto mt-2.5 max-w-[760px] font-[var(--font-editorial)] text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[0.98] font-medium tracking-[-0.02em] text-[#111114]"
        >
          Built for brands,{" "}
          <em className="tradify-word-gradient font-normal italic">
            thoughtfully.
          </em>
        </h2>

        <p className="mx-auto mt-3.5 max-w-[500px] text-[14px] leading-[1.65] text-[#5e596a] sm:text-[15.5px]">
          Tradify International combines digital agency execution, global
          trading insight and practical institute training under one roof.
        </p>

        {/* SAME 3-Photo Fanned Tilted Style scaled cleanly across Mobile, Tablet & Desktop */}
        <div className="mx-auto mt-9 flex max-w-[880px] items-end justify-center pt-2 pb-2 sm:mt-10">
          {/* Left Angled Photo */}
          <div className="relative -mr-4 aspect-[4/3.2] w-[112px] shrink-0 translate-y-2.5 -rotate-7 overflow-hidden rounded-xl border-[3px] border-white bg-[#f1f0f6] shadow-[0_14px_34px_rgba(17,17,20,0.12)] transition-all duration-500 ease-out hover:z-20 hover:translate-y-0 hover:rotate-0 hover:scale-[1.03] sm:-mr-6 sm:w-[195px] sm:rounded-[20px] sm:border-[5px] lg:-mr-9 lg:w-[275px] lg:translate-y-4 lg:rounded-[22px] lg:border-[6px]">
            <Image
              src="/images/about-left.jpg"
              alt="Tradify International client consultation"
              fill
              sizes="(max-width: 640px) 112px, (max-width: 1024px) 195px, 275px"
              className="object-cover"
            />
          </div>

          {/* Center Prominent Upright Video Slot (poster fallback until about-center.mp4 is added) */}
          <div className="relative z-10 aspect-[4/3.6] w-[152px] shrink-0 overflow-hidden rounded-2xl border-[4px] border-white bg-[#faf9fc] shadow-[0_22px_54px_rgba(24,16,48,0.18)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.02] sm:w-[255px] sm:rounded-[24px] sm:border-[6px] lg:w-[325px] lg:rounded-[28px] lg:border-[7px]">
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

          {/* Right Angled Photo */}
          <div className="relative -ml-4 aspect-[4/3.2] w-[112px] shrink-0 translate-y-2.5 rotate-7 overflow-hidden rounded-xl border-[3px] border-white bg-[#f1f0f6] shadow-[0_14px_34px_rgba(17,17,20,0.12)] transition-all duration-500 ease-out hover:z-20 hover:translate-y-0 hover:rotate-0 hover:scale-[1.03] sm:-ml-6 sm:w-[195px] sm:rounded-[20px] sm:border-[5px] lg:-ml-9 lg:w-[275px] lg:translate-y-4 lg:rounded-[22px] lg:border-[6px]">
            <Image
              src="/images/about-right.jpg"
              alt="Tradify International collaborative session"
              fill
              sizes="(max-width: 640px) 112px, (max-width: 1024px) 195px, 275px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/about"
            className="inline-flex items-center rounded-full bg-[#111114] px-8 py-3 text-[12.5px] font-semibold tracking-[0.08em] text-white uppercase transition hover:bg-[#3f1a96]"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
