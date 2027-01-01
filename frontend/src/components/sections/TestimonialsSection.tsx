"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const REVIEWS = [
  {
    id: "r1",
    name: "Ali Raza",
    role: "Business Owner",
    quote:
      "Tradify International helped us build a strong brand presence and generate real growth for our business.",
    accent: "from-[#1649b8] to-[#5b1fa0]",
  },
  {
    id: "r2",
    name: "Sara Khan",
    role: "E-Commerce Brand",
    quote:
      "Their digital marketing strategy was practical, well-executed and delivered great results.",
    accent: "from-[#5b1fa0] to-[#c9157f]",
  },
  {
    id: "r3",
    name: "Hamza Malik",
    role: "Startup Founder",
    quote:
      "A professional and reliable team. They understand the market and always focus on real business growth.",
    accent: "from-[#7a198d] to-[#1649b8]",
  },
  {
    id: "r4",
    name: "Bilal Ahmed",
    role: "Retail Director",
    quote:
      "From our Shopify store setup to paid ad campaigns, everything was handled professionally with clear WhatsApp updates.",
    accent: "from-[#1649b8] to-[#c9157f]",
  },
  {
    id: "r5",
    name: "Zainab Tariq",
    role: "Course Graduate",
    quote:
      "The Digital Marketing with AI course gave me hands-on campaign experience instead of just classroom slides.",
    accent: "from-[#c9157f] to-[#5b1fa0]",
  },
  {
    id: "r6",
    name: "Usman Farooq",
    role: "Export Manager",
    quote:
      "Our new website immediately improved how international buyers perceive our brand and reach out for quotes.",
    accent: "from-[#0d1020] to-[#1649b8]",
  },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(1);
  const total = REVIEWS.length;

  const handlePrev = () => setActive((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActive((prev) => (prev + 1) % total);

  const getPosition = (idx: number): "center" | "left" | "right" | "hidden" => {
    const diff = (idx - active + total) % total;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    if (diff === total - 1) return "left";
    return "hidden";
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full overflow-x-clip border-t border-black/[0.07] bg-white pt-11 pb-0 sm:pt-14"
    >
      <div className="mx-auto max-w-[640px] px-4 text-center sm:px-6">
        <h2
          id="testimonials-heading"
          className="text-[clamp(1.85rem,3.6vw,2.7rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0d1020]"
        >
          What Our <span className="tradify-word-gradient">Clients Say</span>
        </h2>
        <p className="mt-2 text-[14px] text-[#454152] sm:text-[15px]">
          Real feedback from businesses and individuals who have worked with
          Tradify International.
        </p>
      </div>

      {/* Compact 3D Fanned Cards Stage — Subtle darker tint + About-style purple corner wave */}
      <div className="relative mt-4 sm:mt-5">
        <div
          className="relative z-10 mx-auto flex h-[325px] w-full max-w-[1120px] items-center justify-center px-4 sm:h-[345px]"
          style={{ perspective: "1200px" }}
        >
          {REVIEWS.map((review, idx) => {
            const pos = getPosition(idx);
            const isCenter = pos === "center";
            const isLeft = pos === "left";
            const isRight = pos === "right";

            return (
              <article
                key={review.id}
                onClick={() => {
                  if (isLeft) handlePrev();
                  if (isRight) handleNext();
                }}
                aria-hidden={pos === "hidden"}
                className={cn(
                  "absolute flex h-[248px] w-[256px] flex-col justify-between overflow-hidden rounded-[22px] border p-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[264px] sm:w-[298px] sm:p-6",
                  isCenter &&
                    "z-30 border-[#6d28d9]/45 bg-gradient-to-br from-[#140e28] via-[#1c1438] to-[#27164d] text-white opacity-100 shadow-[0_20px_48px_rgba(32,14,72,0.28)] [transform:translate3d(0,0,60px)_rotateY(0deg)]",
                  isLeft &&
                    "z-20 cursor-pointer border-[#5b1fa0]/25 bg-gradient-to-br from-[#1b1334] to-[#2a1950] text-white opacity-85 shadow-[0_12px_28px_rgba(24,14,52,0.18)] [transform:translate3d(-104%,18px,-60px)_rotateY(18deg)_rotate(-6.5deg)] hover:opacity-95 sm:[transform:translate3d(-110%,18px,-60px)_rotateY(18deg)_rotate(-6.5deg)]",
                  isRight &&
                    "z-20 cursor-pointer border-[#5b1fa0]/25 bg-gradient-to-br from-[#1b1334] to-[#2a1950] text-white opacity-85 shadow-[0_12px_28px_rgba(24,14,52,0.18)] [transform:translate3d(104%,18px,-60px)_rotateY(-18deg)_rotate(6.5deg)] hover:opacity-95 sm:[transform:translate3d(110%,18px,-60px)_rotateY(-18deg)_rotate(6.5deg)]",
                  pos === "hidden" &&
                    "pointer-events-none z-10 border-transparent opacity-0 [transform:translate3d(0,20px,-160px)_scale(0.8)]"
                )}
              >
                {/* About-page style soft purple organic accent shape bottom-right */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -bottom-12 h-36 w-48 rounded-[60%_40%_50%_50%/60%_50%_50%_40%] bg-gradient-to-tl from-[#9333ea]/38 via-[#c9157f]/18 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#7c3aed]/20 blur-2xl"
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="font-serif text-[62px] leading-[0.58] font-bold text-[#a855f7] drop-shadow-[0_4px_14px_rgba(168,85,247,0.45)]"
                    >
                      &ldquo;
                    </span>
                    <span
                      aria-label="5 out of 5 stars"
                      className="pt-1 text-[13px] tracking-[0.1em] text-[#fbbf24]"
                    >
                      ★★★★★
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.64] text-white/88 sm:text-[14px]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="relative z-10 border-t border-white/14 pt-3">
                  <p className="text-[14.5px] font-bold text-white">
                    {review.name}
                  </p>
                  <p className="text-[11.5px] text-white/65">{review.role}</p>
                  <div
                    aria-hidden="true"
                    className={cn(
                      "mt-2.5 h-[3px] w-12 rounded-full bg-gradient-to-r",
                      review.accent
                    )}
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="relative z-40 flex flex-col items-center gap-3 pt-1 pb-12 sm:pb-14">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#4c1d95]/25 bg-white text-[#140e28] shadow-sm transition hover:-translate-x-0.5 hover:bg-[#140e28] hover:text-white"
            >
              <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#4c1d95]/25 bg-white text-[#140e28] shadow-sm transition hover:translate-x-0.5 hover:bg-[#140e28] hover:text-white"
            >
              <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            {REVIEWS.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                aria-label={`View review by ${r.name}`}
                onClick={() => setActive(idx)}
                className={cn(
                  "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                  active === idx ? "w-6 bg-[#4c1d95]" : "w-1.5 bg-black/18"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
