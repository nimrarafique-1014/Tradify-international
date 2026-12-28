import { BrandMark } from "@/components/ui/BrandMark";

export function CeoSection() {
  return (
    <section
      id="ceo"
      aria-labelledby="ceo-heading"
      className="relative border-t border-black/[0.07] bg-[#f4f3f7] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto flex max-w-[1020px] flex-col-reverse items-center gap-8 md:flex-row md:items-center md:justify-center md:gap-10">
        {/* Left: Balanced CEO Portrait Frame */}
        <div className="shrink-0">
          <div className="relative flex aspect-[4/4.3] w-[260px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_18px_46px_rgba(30,26,46,0.08)] sm:w-[285px]">
            <BrandMark size={80} className="ring-black/[0.06]" />
            <p className="mt-4 text-[11px] font-medium tracking-[0.16em] text-[#7c7688] uppercase">
              CEO Photo
            </p>
          </div>
        </div>

        {/* Center Vertical Brand Accent Bar */}
        <div
          aria-hidden="true"
          className="hidden h-[220px] w-[8px] shrink-0 rounded-full bg-gradient-to-b from-[#1649b8] via-[#7a198d] to-[#c9157f] md:block"
        />

        {/* Right: Clean Editorial Copy (NO button on CEO section) */}
        <div className="max-w-[460px] text-center md:text-left">
          <h2
            id="ceo-heading"
            className="text-[clamp(2.1rem,4.2vw,3.1rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#111114]"
          >
            Meet Our CEO
          </h2>

          <p className="tradify-word-gradient mt-3 inline-block text-lg font-bold tracking-[-0.01em] sm:text-xl">
            CEO Name
          </p>

          <p className="mt-4 text-[15px] leading-[1.72] text-[#524e5e]">
            Leading Tradify International with a clear focus on global digital
            standards, long-term client partnerships and practical skill
            development across our agency and institute.
          </p>
        </div>
      </div>
    </section>
  );
}
