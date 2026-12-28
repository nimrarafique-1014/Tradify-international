"use client";

import { useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { COURSES_DATA } from "@/lib/courses-data";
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

export function CoursesCatalog({ variant = "v1" }: { variant?: "v1" | "v2" }) {
  const isV2 = variant === "v2";
  const [selectedCourse, setSelectedCourse] = useState<string>(
    COURSES_DATA[0]?.title ?? "Web Engineering"
  );

  const handleEnrollClick = (courseTitle: string) => {
    setSelectedCourse(courseTitle);
    const el = document.getElementById("course-enrollment-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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

      {/* Full Detailed Course List — Compact on Mobile so 1 FULL card fits comfortably in 1 viewport */}
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1160px] space-y-5 sm:space-y-8">
          {COURSES_DATA.map((course) => (
            <article
              key={course.id}
              id={course.slug}
              className="scroll-mt-24 grid gap-4 rounded-2xl border border-black/[0.08] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,20,0.04)] sm:gap-6 sm:p-6 md:grid-cols-12 md:items-center md:p-8"
            >
              {/* Course Image Frame — prominent animated spinning gradient border on V2 */}
              <div className="md:col-span-4">
                <div className={cn(isV2 && "v2-card-ring")}>
                  <div
                    className={cn(
                      "relative flex aspect-[16/7] flex-col items-center justify-center overflow-hidden bg-[#faf9fc] sm:aspect-[4/2.4] md:aspect-[4/2.7]",
                      !isV2 && "rounded-xl border border-black/[0.06]"
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br",
                        isV2 ? "opacity-[0.16]" : "opacity-[0.09]",
                        course.accent
                      )}
                    />
                    <BrandMark
                      size={40}
                      className="relative z-10 ring-black/[0.06] sm:h-14 sm:w-14"
                    />
                    <span className="relative z-10 mt-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#5e596a] sm:mt-2.5 sm:text-[11px]">
                      COURSE {course.code}
                    </span>
                  </div>
                </div>
              </div>

              {/* Full Details — tight balanced mobile typography */}
              <div className="md:col-span-8">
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
                <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#5e596a] sm:mt-2.5 sm:text-[14.5px] sm:leading-[1.7]">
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
                    onClick={() => handleEnrollClick(course.title)}
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111114] px-5 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-[#3f1a96] sm:w-auto sm:text-[13.5px]"
                  >
                    <span>Enroll in {course.title}</span>
                    <MinimalArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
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
