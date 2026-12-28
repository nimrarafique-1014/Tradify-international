"use client";

import { useMemo, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { PageHeroSquares, V2PageHeroSquares } from "@/components/ui/PageHeroSquares";
import { cn } from "@/lib/utils";

type TeamFilter =
  | "All"
  | "CEO"
  | "Tech Team"
  | "Graphics Designers"
  | "Digital Marketing"
  | "Trading Team";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: Exclude<TeamFilter, "All">;
  bio: string;
  color: string;
}

const FILTER_META: Record<TeamFilter, { label: string; color: string }> = {
  All: { label: "All", color: "#1e1a2e" },
  CEO: { label: "CEO", color: "#15803d" },
  "Tech Team": { label: "Tech Team", color: "#2d235c" },
  "Graphics Designers": { label: "Graphics Designers", color: "#c9157f" },
  "Digital Marketing": { label: "Digital Marketing", color: "#7a198d" },
  "Trading Team": { label: "Trading Team", color: "#1649b8" },
};

const FILTERS: TeamFilter[] = [
  "All",
  "CEO",
  "Tech Team",
  "Graphics Designers",
  "Digital Marketing",
  "Trading Team",
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ceo-1",
    name: "CEO Name",
    role: "Chief Executive Officer",
    department: "CEO",
    bio: "Leading Tradify International's global vision, client partnerships and agency growth.",
    color: FILTER_META.CEO.color,
  },
  {
    id: "tech-1",
    name: "Tech Lead",
    role: "Full-Stack Developer",
    department: "Tech Team",
    bio: "Architecting fast, SEO-friendly Next.js websites, APIs and scalable web platforms.",
    color: FILTER_META["Tech Team"].color,
  },
  {
    id: "tech-2",
    name: "Developer Name",
    role: "Frontend Engineer",
    department: "Tech Team",
    bio: "Crafting responsive interfaces, clean motion choreography and reliable UI systems.",
    color: FILTER_META["Tech Team"].color,
  },
  {
    id: "gfx-1",
    name: "Lead Designer",
    role: "Graphic Designer",
    department: "Graphics Designers",
    bio: "Creating memorable brand identities, packaging and visual systems for global brands.",
    color: FILTER_META["Graphics Designers"].color,
  },
  {
    id: "gfx-2",
    name: "Designer Name",
    role: "UI/UX & Brand Artist",
    department: "Graphics Designers",
    bio: "Shaping clean layouts, digital creatives and polished brand collateral.",
    color: FILTER_META["Graphics Designers"].color,
  },
  {
    id: "mkt-1",
    name: "Marketing Lead",
    role: "Digital Marketing Manager",
    department: "Digital Marketing",
    bio: "Driving qualified international demand through SEO, social and performance campaigns.",
    color: FILTER_META["Digital Marketing"].color,
  },
  {
    id: "trd-1",
    name: "Trading Lead",
    role: "Trading Specialist",
    department: "Trading Team",
    bio: "Managing global trade operations, market insights and international coordination.",
    color: FILTER_META["Trading Team"].color,
  },
  {
    id: "trd-2",
    name: "Analyst Name",
    role: "Market Analyst",
    department: "Trading Team",
    bio: "Supporting strategic trade decisions with research, reporting and execution discipline.",
    color: FILTER_META["Trading Team"].color,
  },
];

export function TeamShowcase({ variant = "v1" }: { variant?: "v1" | "v2" }) {
  const isV2 = variant === "v2";
  const [selected, setSelected] = useState<TeamFilter>("All");

  const filtered = useMemo(
    () =>
      selected === "All"
        ? TEAM_MEMBERS
        : TEAM_MEMBERS.filter((m) => m.department === selected),
    [selected]
  );

  return (
    <>
      {/* Compact Hero with Logo-Colored Squares */}
      <section
        className={cn(
          "relative overflow-hidden px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-8",
          isV2 ? "v2-page-hero" : "tradify-airy-hero-bg"
        )}
      >
        {isV2 ? <V2PageHeroSquares /> : <PageHeroSquares />}
        <div className="relative z-10 mx-auto max-w-[1160px] text-center">
          <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.05] font-bold tracking-[-0.04em] text-[#1e1a2e]">
            Meet Our{" "}
            <span className={isV2 ? "tradify-word-gradient" : ""}>Team</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[500px] text-[14px] text-[#5e596a] sm:text-[16px]">
            Explore specialists across leadership, technology, design, marketing
            and trading.
          </p>
        </div>
      </section>

      <section className="relative bg-white pt-10 pb-20 sm:pt-12 sm:pb-24">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          {/* Department-Colored Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter team by department"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
          {FILTERS.map((filter) => {
            const meta = FILTER_META[filter];
            const active = selected === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(filter)}
                style={
                  active
                    ? { backgroundColor: meta.color, borderColor: meta.color }
                    : undefined
                }
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-200",
                  active
                    ? "text-white shadow-[0_6px_18px_rgba(30,26,46,0.16)]"
                    : "border-black/12 bg-white text-[#524d60] hover:border-black/25 hover:text-[#1e1a2e]"
                )}
              >
                {meta.label}
              </button>
            );
          })}
        </div>

        {/* 3-Cards-Per-Row 3D Grid (exact Reference style — circular ring + vertical name ribbon) */}
        <div className="relative mt-16">
          <div
            className={cn(
              "relative z-10 grid gap-x-4 gap-y-10 sm:gap-x-8 md:gap-x-10 md:gap-y-16",
              filtered.length === 1
                ? "mx-auto max-w-[320px] grid-cols-1"
                : filtered.length === 2
                  ? "mx-auto max-w-[740px] grid-cols-2"
                  : "grid-cols-2 md:grid-cols-3"
            )}
          >
            {filtered.map((member) => (
              <article
                key={member.id}
                className="group [perspective:1100px]"
              >
                <div className="flex flex-col items-center transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:translateY(-8px)_rotateX(4deg)_rotateY(-4deg)]">
                  {/* Large Colored Circular Frame with Tradify Logo (compact on mobile so 2 fit comfortably) */}
                  <div
                    className="relative flex h-[108px] w-[108px] items-center justify-center rounded-full bg-white p-1.5 shadow-[0_12px_28px_rgba(30,26,46,0.1)] transition-transform duration-500 group-hover:scale-[1.04] sm:h-[146px] sm:w-[146px] sm:p-2 md:h-[176px] md:w-[176px]"
                    style={{ borderWidth: "6px", borderStyle: "solid", borderColor: member.color }}
                  >
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#faf9fc]">
                      <BrandMark size={64} className="h-[52%] w-[52%] ring-0" />
                    </div>
                  </div>

                  {/* Vertical Colored Name Bar + Role & Bio */}
                  <div className="mt-5 flex w-full max-w-[290px] items-stretch gap-2.5 sm:mt-8 sm:gap-4 md:gap-5">
                    <div
                      className="flex w-7 shrink-0 items-center justify-center rounded-sm py-2 text-[10.5px] font-semibold tracking-[0.03em] text-white sm:w-9 sm:py-3 sm:text-[12px] md:w-10 md:text-[13px]"
                      style={{ backgroundColor: member.color }}
                    >
                      <span
                        className="whitespace-nowrap"
                        style={{
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                        }}
                      >
                        {member.name}
                      </span>
                    </div>

                    <div className="flex flex-col justify-start py-0.5 text-left sm:py-1">
                      <h2 className="text-[14px] leading-tight font-bold tracking-[-0.02em] text-[#1e1a2e] sm:text-[17px] md:text-[19px]">
                        {member.role}
                      </h2>
                      <p
                        className="mt-1 text-[9.5px] font-semibold tracking-[0.1em] uppercase sm:text-[11px]"
                        style={{ color: member.color }}
                      >
                        {member.department}
                      </p>
                      <p className="mt-1.5 text-[11.5px] leading-[1.52] text-[#5e596a] sm:mt-3 sm:text-[13.5px] sm:leading-[1.65]">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
