"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cpu,
  Globe,
  Megaphone,
  MessageCircle,
  Package,
  PlaySquare,
  ShoppingBag,
  Store,
  TrendingUp,
} from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { COURSES_DATA, type CourseDetail } from "@/lib/courses-data";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

const COURSE_ICONS = [
  Megaphone,
  ShoppingBag,
  Cpu,
  Package,
  Globe,
  Store,
  TrendingUp,
  Briefcase,
  PlaySquare,
];
const ICON_COLORS = [
  "text-[#60a5fa]",
  "text-[#f472b6]",
  "text-[#c084fc]",
  "text-[#60a5fa]",
  "text-[#f472b6]",
  "text-[#c084fc]",
  "text-[#60a5fa]",
  "text-[#c084fc]",
  "text-[#f472b6]",
];

function CourseCardInner({
  course,
  idx,
  theme,
}: {
  course: CourseDetail;
  idx: number;
  theme: "light" | "gradient";
}) {
  const Icon = COURSE_ICONS[idx % COURSE_ICONS.length]!;
  const iconColor = ICON_COLORS[idx % ICON_COLORS.length]!;
  const isGrad = theme === "gradient";
  const waHref = buildWhatsAppUrl(
    `Hello Tradify Institute Team,\n\nCould you please share the fee structure, syllabus overview, and upcoming batch schedule for *${course.title}*?\n\nThank you.`
  );

  return (
    <div className="flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          {isGrad ? (
            <span className="v2-icon-ring v2-icon-ring-light h-16 w-16 shrink-0">
              <span className="bg-[#0d1020]/35 backdrop-blur-sm">
                <Icon className="h-7 w-7 text-white" strokeWidth={1.9} />
              </span>
            </span>
          ) : (
            <span className="v2-icon-ring h-16 w-16 shrink-0">
              <span className="bg-[#0d1020]">
                <Icon className={cn("h-7 w-7", iconColor)} strokeWidth={1.9} />
              </span>
            </span>
          )}
          <span
            className={cn(
              "font-mono text-xs font-semibold tracking-[0.12em]",
              isGrad ? "text-white/80" : "text-[#9e98ab]"
            )}
          >
            {course.code}
          </span>
        </div>

        <Link
          href={`/courses#${course.slug}`}
          tabIndex={isGrad ? -1 : undefined}
          className={cn(
            "mt-4 block text-[20px] leading-tight font-bold tracking-[-0.025em] sm:text-[22px]",
            isGrad ? "text-white" : "text-[#0d1020]"
          )}
        >
          {course.title}
        </Link>

        <p
          className={cn(
            "mt-2 line-clamp-2 text-[12.5px] leading-[1.58] sm:text-[13px]",
            isGrad ? "text-white/88" : "text-[#5e596a]"
          )}
        >
          {course.shortDesc}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {[course.duration, course.mode].map((meta) => (
            <span
              key={meta}
              className={cn(
                "rounded-md border px-2 py-0.5 text-[10.5px] font-medium",
                isGrad
                  ? "border-white/25 bg-white/14 text-white"
                  : "border-black/[0.08] bg-[#faf9fc] text-[#4e495c]"
              )}
            >
              {meta}
            </span>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "mt-4 border-t border-dashed pt-4",
          isGrad ? "border-white/25" : "border-black/12"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isGrad ? -1 : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-[12px] font-semibold transition",
              isGrad
                ? "border-white/30 bg-white/15 text-white hover:bg-white/25"
                : "border-black/12 bg-white text-[#0d1020] hover:border-[#5b1fa0]/40"
            )}
          >
            <span
              className={cn(
                "inline-flex h-6 w-6 items-center justify-center rounded-full",
                isGrad ? "bg-white/20 text-white" : "bg-[#5b1fa0]/10 text-[#5b1fa0]"
              )}
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            <span>Ask fee</span>
          </a>

          <Link
            href={`/courses#${course.slug}`}
            tabIndex={isGrad ? -1 : undefined}
            className={cn(
              "inline-flex items-center gap-1 text-[12px] font-semibold",
              isGrad ? "text-white" : "text-[#0d1020]"
            )}
          >
            <span>Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Dual-Layer Synchronized Clip Reveal:
 * Dark text stays 100% readable on the white unfilled portion, while the white text + Tradify gradient
 * layer rises smoothly from bottom -> top using clip-path inset(). ZERO blank/white-on-white frame EVER!
 */
export function V2CoursesSection() {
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
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));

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
    const linear = Math.max(
      0,
      Math.min(1, 1 - Math.max(0, distance - span * 0.14) / (span * 0.56))
    );
    return Math.pow(linear, 0.72);
  };

  const activeDotIndex = Math.min(
    count - 1,
    Math.max(0, Math.round(progress * (count - 1)))
  );

  return (
    <section
      ref={wrapperRef}
      id="courses"
      aria-labelledby="v2-courses-heading"
      className="relative h-[360vh] w-full border-t border-black/[0.07] sm:h-[390vh] lg:h-[440vh]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-12">
        <div className="mx-auto flex w-full min-w-0 max-w-[1320px] flex-col">
          <div className="flex items-end justify-between gap-4">
            <div className="flex items-center gap-2.5 lg:ml-[24%]">
              <BrandMark size={34} className="ring-black/[0.06] lg:hidden" />
              <h2
                id="v2-courses-heading"
                className="text-[clamp(1.7rem,4vw,3.1rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-[#0d1020]"
              >
                Our <span className="tradify-word-gradient">Courses</span>
              </h2>
            </div>

            <Link
              href="/courses"
              className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-[#0d1020] transition hover:text-[#5b1fa0] sm:text-[13.5px]"
            >
              <span>View all</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid min-w-0 items-center gap-6 sm:mt-10 lg:mt-12 lg:grid-cols-12">
            {/* Left Rotating Halo Logo Stage */}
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

            <div ref={trackWrapRef} className="w-full min-w-0 overflow-hidden lg:col-span-9">
              <div
                ref={trackRef}
                className="flex w-max gap-4 pr-2 will-change-transform sm:gap-5"
              >
                {COURSES_DATA.map((course, idx) => {
                  const fill = getCardFill(idx);
                  const topClipPct = ((1 - fill) * 100).toFixed(2);

                  return (
                    <article
                      key={course.id}
                      className="group relative h-[325px] w-[262px] shrink-0 overflow-hidden rounded-[22px] border border-black/[0.09] bg-white sm:h-[348px] sm:w-[295px] lg:h-[372px] lg:w-[330px]"
                      style={{
                        boxShadow:
                          fill > 0.2
                            ? `0 22px 54px rgba(63, 26, 150, ${0.2 * fill})`
                            : "0 12px 32px rgba(13,16,32,0.05)",
                      }}
                    >
                      {/* BASE LAYER: Always 100% readable dark text on crisp white */}
                      <div className="relative z-10 h-full w-full">
                        <CourseCardInner course={course} idx={idx} theme="light" />
                      </div>

                      {/* RISING GRADIENT OVERLAY: Clipped synchronously from bottom -> top so text slices cleanly from dark -> white! */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 will-change-[clip-path]"
                        style={{
                          backgroundImage:
                            "linear-gradient(155deg, #1649b8 0%, #5b1fa0 54%, #c9157f 100%)",
                          clipPath: `inset(${topClipPct}% 0 0 0)`,
                        }}
                      >
                        <CourseCardInner course={course} idx={idx} theme="gradient" />
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-center gap-1.5 lg:justify-start">
                {COURSES_DATA.map((course, idx) => (
                  <span
                    key={course.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeDotIndex === idx ? "w-6 bg-[#5b1fa0]" : "w-1.5 bg-black/15"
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
