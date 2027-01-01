import { Award, Layers, TrendingUp, Users } from "lucide-react";

const STATS = [
  {
    number: "1,500",
    suffix: "+",
    label: "Clients Served",
    icon: Users,
    accent: "text-[#60a5fa] bg-[#1649b8]/22 border-[#60a5fa]/30",
  },
  {
    number: "200",
    suffix: "+",
    label: "Projects Delivered",
    icon: Layers,
    accent: "text-[#c084fc] bg-[#5b1fa0]/25 border-[#c084fc]/30",
  },
  {
    number: "98",
    suffix: "%",
    label: "Client Satisfaction",
    icon: TrendingUp,
    accent: "text-[#f472b6] bg-[#c9157f]/22 border-[#f472b6]/30",
  },
  {
    number: "5",
    suffix: "+",
    label: "Years of Experience",
    icon: Award,
    accent: "text-[#e2e8f0] bg-white/10 border-white/22",
  },
];

export function V2CommitmentSection() {
  return (
    <section
      id="commitment"
      aria-labelledby="v2-commitment-heading"
      className="v2-dark-band relative z-10 overflow-hidden bg-gradient-to-br from-[#140e28] via-[#1c1438] to-[#27164d] px-4 py-14 text-white sm:px-6 sm:py-16 lg:px-8"
    >
      {/* Subtle quiet radial glow matching Testimonials & Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#6d28d9]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#9333ea]/20 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-[660px] text-center">
          <h2
            id="v2-commitment-heading"
            className="text-[clamp(1.95rem,3.8vw,2.9rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white"
          >
            Our Commitment to{" "}
            <span className="tradify-word-gradient">Excellence</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[520px] text-[14px] leading-[1.65] text-white/65 sm:text-[15.5px]">
            A quick look at the impact, growth and the trust we&apos;ve built with
            our clients and partners.
          </p>
        </div>

        {/* Open 4-Column Hairline-Divided Stats — NO Cards, NO Badge Button */}
        <div className="mt-10 grid grid-cols-2 gap-y-8 sm:mt-11 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-white/14">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center px-3 text-center sm:px-6 lg:px-8"
              >
                <span
                  className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl border ${stat.accent}`}
                >
                  <Icon className="h-6 w-6" strokeWidth={2.1} />
                </span>
                <p className="mt-4 text-[clamp(2.35rem,4.4vw,3.35rem)] leading-none font-extrabold tracking-[-0.04em] text-white">
                  {stat.number}
                  <span className="tradify-word-gradient">{stat.suffix}</span>
                </p>
                <h3 className="mt-2.5 text-[14px] font-bold tracking-[-0.015em] text-white/82 sm:text-[15px]">
                  {stat.label}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
