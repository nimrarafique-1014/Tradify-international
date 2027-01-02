"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { COURSES_DATA, type CourseDetail } from "@/lib/courses-data";
import { CourseEnrollmentForm } from "@/components/sections/CourseEnrollmentForm";
import { PageHeroSquares, V2PageHeroSquares } from "@/components/ui/PageHeroSquares";
import { cn } from "@/lib/utils";

function MinimalArrowDownRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 4.5L11.5 11.5M11.5 11.5H5.75M11.5 11.5V5.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function MinimalDash({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className={className}>
      <path d="M1 7H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

function CourseDetailCard({
  course,
  isV2,
  onEnroll,
}: {
  course: CourseDetail;
  isV2: boolean;
  onEnroll: (title: string) => void;
}) {
  return (
    <article
      id={course.slug}
      className="scroll-mt-24 grid gap-4 rounded-2xl border border-black/[0.08] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,20,0.04)] sm:gap-6 sm:p-6 md:grid-cols-12 md:items-center md:p-8"
    >
      {/* Course Image Frame — gentle animated gradient border on V2, exact 3:2 ratio so zero cropping */}
      <div className="md:col-span-5 lg:col-span-4">
        <div className={cn(isV2 && "v2-card-ring")}>
          <div
            className={cn(
              "relative aspect-[3/2] w-full overflow-hidden bg-[#140e28]",
              !isV2 && "rounded-xl border border-black/[0.06]"
            )}
          >
            <Image
              src={course.imageUrl}
              alt={`${course.title} — Tradify International Course`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 340px, 380px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Full Details */}
      <div className="md:col-span-7 lg:col-span-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10.5px] font-medium tracking-[0.04em] text-[#5e596a] uppercase sm:gap-x-4 sm:text-xs">
          <span>{course.duration}</span>
          <span className="text-black/20">/</span>
          <span>{course.level}</span>
          <span className="text-black/20">/</span>
          <span>{course.mode}</span>
        </div>

        <h2 className="mt-1.5 text-[19px] font-bold tracking-[-0.025em] text-[#111114] sm:mt-3 sm:text-2xl lg:text-[28px]">
          {course.title}
        </h2>
        <p className="mt-1.5 text-[13px] leading-[1.6] text-[#5e596a] sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.7]">
          {course.fullDesc}
        </p>

        <ul className="mt-3 grid gap-1.5 text-[12px] text-[#353140] sm:mt-5 sm:grid-cols-2 sm:gap-2.5 sm:text-[13.5px]">
          {course.modules.map((mod) => (
            <li key={mod} className="flex items-center gap-2">
              <MinimalDash className="h-3 w-3 shrink-0 text-[#5b1fa0] sm:h-3.5 sm:w-3.5" />
              <span>{mod}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 sm:mt-6">
          <button
            type="button"
            onClick={() => onEnroll(course.title)}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111114] px-5 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-[#3f1a96] sm:w-auto sm:text-[13.5px]"
          >
            <span>Enroll in {course.title}</span>
            <MinimalArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

function MobileCourseCard({
  course,
  isV2,
  onEnroll,
}: {
  course: CourseDetail;
  isV2: boolean;
  onEnroll: (title: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      id={`${course.slug}-mobile`}
      className="rounded-2xl border border-black/[0.08] bg-white p-3.5 shadow-[0_10px_26px_rgba(17,17,20,0.05)]"
    >
      {/* Compact 3:2 image — zero cropping, sized so the entire card fits in 1 mobile screen */}
      <div className="mx-auto max-w-[260px]">
        <div className={cn(isV2 && "v2-card-ring")}>
          <div
            className={cn(
              "relative aspect-[3/2] w-full overflow-hidden bg-[#140e28]",
              !isV2 && "rounded-xl border border-black/[0.06]"
            )}
          >
            <Image
              src={course.imageUrl}
              alt={`${course.title} — Tradify International Course`}
              fill
              sizes="260px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-3">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[9.5px] font-medium tracking-[0.03em] text-[#5e596a] uppercase">
          <span>{course.duration}</span>
          <span className="text-black/20">/</span>
          <span>{course.level}</span>
          <span className="text-black/20">/</span>
          <span>{course.mode}</span>
        </div>

        <h2 className="mt-1 text-[17.5px] leading-tight font-bold tracking-[-0.025em] text-[#111114]">
          {course.title}
        </h2>

        <p
          className={cn(
            "mt-1 text-[11.5px] leading-[1.48] text-[#5e596a]",
            !expanded && "line-clamp-3"
          )}
        >
          {course.fullDesc}
        </p>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-0.5 cursor-pointer text-[11px] font-semibold text-[#5b1fa0] hover:underline"
        >
          {expanded ? "Show less" : "Read more"}
        </button>

        <ul className="mt-2.5 grid grid-cols-2 gap-x-2.5 gap-y-1.5 text-[10.5px] leading-snug text-[#353140]">
          {course.modules.map((mod) => (
            <li key={mod} className="flex items-start gap-1.5">
              <MinimalDash className="mt-[3px] h-2.5 w-2.5 shrink-0 text-[#5b1fa0]" />
              <span className="line-clamp-2">{mod}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onEnroll(course.title)}
          className="group mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#111114] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#3f1a96]"
        >
          <span>Enroll in {course.title}</span>
          <MinimalArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}

export function CoursesCatalog({ variant = "v1" }: { variant?: "v1" | "v2" }) {
  const isV2 = variant === "v2";
  const total = COURSES_DATA.length;
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedCourse, setSelectedCourse] = useState<string>(
    COURSES_DATA[0]?.title ?? "Web Engineering"
  );

  // Sync mobile slider when arriving via hash link (e.g. /courses#shopify)
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const found = COURSES_DATA.findIndex((c) => c.slug === hash);
    const matched = COURSES_DATA[found];
    if (found >= 0 && matched) {
      setActiveIdx(found);
      setSelectedCourse(matched.title);
    }
  }, []);

  const handleEnrollClick = (courseTitle: string) => {
    setSelectedCourse(courseTitle);
    const el = document.getElementById("course-enrollment-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const activeCourse = COURSES_DATA[activeIdx] ?? COURSES_DATA[0];

  return (
    <>
      {/* Compact Dedicated Courses Hero with Squares */}
      <section
        className={cn(
          "relative overflow-hidden px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-8",
          isV2 ? "v2-page-hero" : "tradify-airy-hero-bg"
        )}
      >
        {isV2 ? <V2PageHeroSquares /> : <PageHeroSquares />}
        <div className="relative z-10 mx-auto max-w-[1160px] text-center">
          <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.05] font-bold tracking-[-0.04em] text-[#111114]">
            Our{" "}
            <span className={isV2 ? "tradify-word-gradient" : ""}>Courses</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[520px] text-[14px] leading-relaxed text-[#5e596a] sm:text-[16px]">
            Detailed curriculum tracks taught inside Tradify International. Pick
            any program below and register directly using our student form.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-6 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Mobile Slider (< md): Compact single card fits in 1 viewport, ONE bottom Prev/Next bar, zero counter */}
        <div className="mx-auto max-w-[440px] md:hidden">
          {activeCourse && (
            <div key={activeCourse.id} className="transition-opacity duration-300">
              <MobileCourseCard
                course={activeCourse}
                isV2={isV2}
                onEnroll={handleEnrollClick}
              />
            </div>
          )}

          {/* Single Clean Bottom Slider Controls: Prev / Dots / Next */}
          <div className="mt-3.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous course"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-black/12 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#111114] shadow-xs transition active:scale-95 hover:border-[#5b1fa0]/40"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-1.5">
              {COURSES_DATA.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`View ${c.title}`}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                    activeIdx === idx ? "w-5 bg-[#5b1fa0]" : "w-1.5 bg-black/18"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next course"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-black/12 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#111114] shadow-xs transition active:scale-95 hover:border-[#5b1fa0]/40"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop & Tablet (>= md): Full Detailed Course List unchanged */}
        <div className="mx-auto hidden max-w-[1160px] space-y-8 md:block">
          {COURSES_DATA.map((course) => (
            <CourseDetailCard
              key={course.id}
              course={course}
              isV2={isV2}
              onEnroll={handleEnrollClick}
            />
          ))}
        </div>
      </section>

      {/* Separate Student Course Enrollment Form */}
      <CourseEnrollmentForm
        selectedCourse={selectedCourse}
        onCourseChange={setSelectedCourse}
      />
    </>
  );
}
