"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { COURSES_DATA } from "@/lib/courses-data";

function MinimalArrowUpRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Sticky vertical-scroll -> horizontal-scroll Courses section.
 * Works identically on Mobile, Tablet AND Desktop with ZERO GSAP pin-spacer blank gaps!
 * Vertical scrolling slides ALL 6 courses horizontally & fills each card smoothly from bottom to top,
 * then releases cleanly into Meet Our CEO.
 */
export function CoursesSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      const wrap = trackWrapRef.current;
      if (!wrapper || !track || !wrap) return;

      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const p = Math.max(0, Math.min(1, raw));

      const maxShift = Math.max(0, track.scrollWidth - wrap.clientWidth);
      track.style.transform = `translate3d(${-p * maxShift}px, 0, 0)`;
      setProgress(p);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const count = COURSES_DATA.length;

  const getCardFill = (idx: number): number => {
    if (count <= 1) return 1;
    const center = idx / (count - 1);
    const distance = Math.abs(progress - center);
    const span = 1 / (count - 1);
    const linear = Math.max(0, Math.min(1, 1 - Math.max(0, distance - span * 0.16) / (span * 0.54)));
    // Slight ease-out curve so active card fills cleanly from bottom to top without splitting text slowly
    return Math.pow(linear, 0.65);
  };

  const activeDotIndex = Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))));

  return (
    <section
      ref={wrapperRef}
      id="courses"
      aria-labelledby="courses-heading"
      className="relative h-[280vh] w-full border-t border-black/[0.07] bg-white sm:h-[300vh] lg:h-[340vh]"
    >
      {/* Native sticky viewport — ZERO pin-spacer glitch, ZERO blank gap on mobile/tablet/desktop */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden bg-white px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-12">
        <div className="mx-auto flex w-full min-w-0 max-w-[1320px] flex-col">
          {/* Top Row */}
          <div className="flex items-end justify-between gap-4">
            <div className="flex items-center gap-2.5 lg:ml-[24%]">
              <BrandMark size={34} className="ring-black/[0.06] lg:hidden" />
              <h2
                id="courses-heading"
                className="text-[clamp(1.7rem,4vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#111114]"
              >
                Our Courses
              </h2>
            </div>

            <Link
              href="/courses"
              className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-[#111114] transition hover:text-[#3f1a96] sm:text-[13.5px]"
            >
              <span>View all</span>
              <MinimalArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>

          {/* Main Row: Animated Logo (Desktop) + Horizontal Card Track (ALL viewports) */}
          <div className="mt-8 grid min-w-0 items-center gap-6 sm:mt-10 lg:mt-12 lg:grid-cols-12">
            {/* Left Animated Logo Stage (Desktop) */}
            <div className="hidden items-center justify-center lg:col-span-3 lg:flex">
              <div className="relative flex h-56 w-56 items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full p-[2px] opacity-65"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(22,73,184,0.45), rgba(122,25,141,0.12), rgba(201,21,127,0.45), rgba(22,73,184,0.45))",
                    animation: "spin 14s linear infinite",
                  }}
                >
                  <div className="h-full w-full rounded-full bg-white" />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full bg-[#3f1a96]/[0.05] blur-2xl"
                />
                <div className="relative z-10 animate-[pulse_4s_ease-in-out_infinite]">
                  <BrandMark
                    size={128}
                    className="shadow-[0_18px_48px_rgba(63,26,150,0.14)] ring-black/[0.06]"
                  />
                </div>
              </div>
            </div>

            {/* Horizontal Scroll Track driven by vertical scroll on ALL viewports */}
            <div ref={trackWrapRef} className="w-full min-w-0 overflow-hidden lg:col-span-9">
              <div
                ref={trackRef}
                className="flex w-max gap-4 pr-2 will-change-transform sm:gap-5"
              >
                {COURSES_DATA.map((course, idx) => {
                  const fill = getCardFill(idx);
                  const inverted = fill > 0.36;

                  return (
                    <Link
                      key={course.id}
                      href={`/courses#${course.slug}`}
                      className="group relative flex h-[305px] w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-[#faf9fc] p-5 transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(63,26,150,0.16)] sm:h-[340px] sm:w-[295px] sm:p-6 lg:h-[360px] lg:w-[330px]"
                      style={{
                        boxShadow:
                          fill > 0.2
                            ? `0 22px 54px rgba(63, 26, 150, ${0.18 * fill})`
                            : undefined,
                      }}
                    >
                      {/* Smooth Bottom-to-Top Liquid Gradient Fill */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-bottom will-change-transform"
                        style={{
                          backgroundImage:
                            "linear-gradient(155deg, #1649b8 0%, #5b1fa0 54%, #c9157f 100%)",
                          transform: `scaleY(${fill})`,
                        }}
                      />

                      <div className="relative z-10 flex h-full flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span
                              className="font-mono text-xs font-semibold tracking-[0.14em] transition-colors duration-300"
                              style={{
                                color: inverted ? "rgba(255,255,255,0.8)" : "#7c7688",
                              }}
                            >
                              {course.code}
                            </span>
                            <MinimalArrowUpRight
                              className={`h-4 w-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                inverted ? "text-white" : "text-[#6d677a]"
                              }`}
                            />
                          </div>

                          <h3
                            className="mt-2.5 text-[19px] leading-tight font-bold tracking-[-0.025em] transition-colors duration-300 sm:text-[22px]"
                            style={{ color: inverted ? "#ffffff" : "#111114" }}
                          >
                            {course.title}
                          </h3>
                        </div>

                        <div
                          className="my-3 flex h-[104px] items-center justify-center rounded-xl border transition-colors duration-300 sm:h-[120px] lg:h-[126px]"
                          style={{
                            backgroundColor: inverted
                              ? "rgba(255,255,255,0.14)"
                              : "#ffffff",
                            borderColor: inverted
                              ? "rgba(255,255,255,0.22)"
                              : "rgba(17,17,20,0.06)",
                          }}
                        >
                          <BrandMark
                            size={44}
                            className={inverted ? "ring-white/30" : "ring-black/[0.06]"}
                          />
                        </div>

                        <div>
                          <p
                            className="line-clamp-2 text-[12.5px] leading-[1.55] transition-colors duration-300 sm:text-[13px]"
                            style={{
                              color: inverted ? "rgba(255,255,255,0.88)" : "#5e596a",
                            }}
                          >
                            {course.shortDesc}
                          </p>
                          <span
                            className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-semibold transition-colors duration-300 sm:text-[12.5px]"
                            style={{ color: inverted ? "#ffffff" : "#111114" }}
                          >
                            <span>View details</span>
                            <MinimalArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Clean slim progress indicator */}
              <div className="mt-5 flex items-center justify-center gap-1.5 lg:justify-start">
                {COURSES_DATA.map((course, idx) => (
                  <span
                    key={course.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeDotIndex === idx ? "w-6 bg-[#3f1a96]" : "w-1.5 bg-black/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
