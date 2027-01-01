import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

const CORE_TEAM = [
  {
    id: "md",
    name: "Director Name",
    role: "Managing Director",
    department: "Leadership",
    bio: "Overseeing strategic partnerships, client growth and international operations.",
    color: "#15803d",
  },
  {
    id: "mgr",
    name: "Manager Name",
    role: "Agency Manager",
    department: "Management",
    bio: "Coordinating project delivery, timelines and team excellence across every client.",
    color: "#1649b8",
  },
  {
    id: "lead",
    name: "Lead Name",
    role: "Creative & Tech Head",
    department: "Core Team",
    bio: "Aligning brand craft, engineering quality and performance goals under one roof.",
    color: "#c9157f",
  },
];

export function TeamPreviewSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-preview-heading"
      className="relative border-t border-black/[0.07] bg-white px-4 pt-14 pb-8 sm:px-6 sm:pt-16 sm:pb-10 lg:px-8"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="text-center">
          <h2
            id="team-preview-heading"
            className="text-[clamp(1.9rem,3.8vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#111114]"
          >
            Meet Our Team
          </h2>
          <p className="mx-auto mt-2 max-w-[460px] text-[13.5px] text-[#5e596a] sm:text-[14.5px]">
            The core people guiding strategy, delivery and creative execution.
          </p>
        </div>

        {/* At least 2 cards per row on Mobile/Tablet, 3 on Desktop */}
        <div className="relative mt-10 sm:mt-14">
          <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-3 md:gap-x-10 md:gap-y-14">
            {CORE_TEAM.map((member) => (
              <article key={member.id} className="group [perspective:1100px]">
                <div className="flex flex-col items-center transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:translateY(-8px)_rotateX(4deg)_rotateY(-4deg)]">
                  <div
                    className="flex h-[108px] w-[108px] items-center justify-center rounded-full bg-white p-1.5 shadow-[0_12px_28px_rgba(17,17,20,0.09)] transition-transform duration-500 group-hover:scale-[1.04] sm:h-[146px] sm:w-[146px] sm:p-2 md:h-[176px] md:w-[176px]"
                    style={{ borderWidth: "6px", borderStyle: "solid", borderColor: member.color }}
                  >
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#faf9fc]">
                      <BrandMark size={64} className="h-[52%] w-[52%] ring-0" />
                    </div>
                  </div>

                  <div className="mt-5 flex w-full max-w-[290px] items-stretch gap-2.5 sm:mt-7 sm:gap-4 md:gap-5">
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
                      <h3 className="text-[14px] leading-tight font-bold tracking-[-0.02em] text-[#111114] sm:text-[17px] md:text-[19px]">
                        {member.role}
                      </h3>
                      <p
                        className="mt-1 text-[9.5px] font-semibold tracking-[0.1em] uppercase sm:text-[11px]"
                        style={{ color: member.color }}
                      >
                        {member.department}
                      </p>
                      <p className="mt-1.5 text-[11.5px] leading-[1.52] text-[#5e596a] sm:mt-2.5 sm:text-[13px] sm:leading-[1.62]">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <Link
            href="/team"
            className="group inline-flex items-center gap-2 rounded-full bg-[#111114] px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#3f1a96] sm:text-[14px]"
          >
            <span>View Full Team</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
