"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { cn } from "@/lib/utils";

const REVIEWS = [
  {
    id: "r1",
    name: "Client Name",
    role: "Founder · E-Commerce",
    quote:
      "Clean strategy, fast WhatsApp communication and a website that feels genuinely built for global buyers.",
    accent: "from-[#1649b8] to-[#3f1a96]",
  },
  {
    id: "r2",
    name: "Client Name",
    role: "Director · Export Brand",
    quote:
      "Tradify International shaped our entire brand direction with sharp design clarity and reliable delivery.",
    accent: "from-[#3f1a96] to-[#7a198d]",
  },
  {
    id: "r3",
    name: "Client Name",
    role: "CEO · Retail Store",
    quote:
      "Thoughtful layouts, smooth execution and strong attention to every detail from kickoff through launch.",
    accent: "from-[#7a198d] to-[#c9157f]",
  },
  {
    id: "r4",
    name: "Client Name",
    role: "Lead · Digital Brand",
    quote:
      "Responsive communication and high-standard design that immediately elevated how international clients view us.",
    accent: "from-[#1649b8] to-[#c9157f]",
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
      className="relative w-full overflow-x-clip border-t border-black/[0.07] bg-white pt-16 pb-0 sm:pt-20"
    >
      {/* Static Fixed Header (does NOT change when rotating cards) */}
      <div className="mx-auto max-w-[640px] px-4 text-center sm:px-6">
        <h2
          id="testimonials-heading"
          className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#111114]"
        >
          What Our Clients Say
        </h2>
        <p className="mt-2.5 text-[14.5px] text-[#5e596a]">
          Feedback from founders and teams we have built with.
        </p>
      </div>

      {/* 3D Fanned Cards Stage — full vertical clearance so tilted corners NEVER clip! */}
      <div className="relative mt-6 sm:mt-8">
        <div
          className="relative z-10 mx-auto flex h-[395px] w-full max-w-[1160px] items-center justify-center px-4 sm:h-[425px]"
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
                  "absolute flex h-[285px] w-[260px] flex-col justify-between rounded-2xl border border-black/[0.09] bg-white p-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[305px] sm:w-[300px]",
                  isCenter &&
                    "z-30 opacity-100 shadow-[0_14px_34px_rgba(17,17,20,0.06)] [transform:translate3d(0,0,60px)_rotateY(0deg)]",
                  isLeft &&
                    "z-20 cursor-pointer opacity-80 shadow-[0_8px_22px_rgba(17,17,20,0.04)] [transform:translate3d(-105%,22px,-60px)_rotateY(18deg)_rotate(-7deg)] hover:opacity-95 sm:[transform:translate3d(-112%,22px,-60px)_rotateY(18deg)_rotate(-7deg)]",
                  isRight &&
                    "z-20 cursor-pointer opacity-80 shadow-[0_8px_22px_rgba(17,17,20,0.04)] [transform:translate3d(105%,22px,-60px)_rotateY(-18deg)_rotate(7deg)] hover:opacity-95 sm:[transform:translate3d(112%,22px,-60px)_rotateY(-18deg)_rotate(7deg)]",
                  pos === "hidden" &&
                    "pointer-events-none z-10 opacity-0 [transform:translate3d(0,24px,-160px)_scale(0.8)]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <BrandMark size={40} className="ring-black/[0.08]" />
                    <span className="text-[11px] tracking-[0.08em] text-[#c9157f]">
                      ★★★★★
                    </span>
                  </div>
                  <p className="mt-5 text-[14px] leading-[1.68] text-[#454150]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="border-t border-black/[0.07] pt-3.5">
                  <p className="text-[14px] font-bold text-[#111114]">
                    {review.name}
                  </p>
                  <p className="text-[12px] text-[#6d677a]">{review.role}</p>
                  <div
                    aria-hidden="true"
                    className={cn(
                      "mt-3 h-[3px] w-12 rounded-full bg-gradient-to-r",
                      review.accent
                    )}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean White Arrow Controls — generous bottom clearance above Footer overlap card */}
        <div className="relative z-40 flex items-center justify-center gap-3 pt-2 pb-16 sm:pb-20 md:pb-14">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous review"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/14 bg-white text-[#111114] shadow-sm transition hover:-translate-x-0.5 hover:bg-[#111114] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next review"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/14 bg-white text-[#111114] shadow-sm transition hover:translate-x-0.5 hover:bg-[#111114] hover:text-white"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
