const STATS = [
  {
    number: "200",
    suffix: "+",
    label: "Projects Delivered",
    note: "Brands, stores and websites launched for local and international clients.",
  },
  {
    number: "98",
    suffix: "%",
    label: "Client Retention",
    note: "Long-term partnerships built on clear communication and dependable delivery.",
  },
  {
    number: "15",
    suffix: "+",
    label: "Countries Reached",
    note: "Delivering global standards from Faisalabad to worldwide markets.",
  },
  {
    number: "76",
    suffix: "+",
    label: "Skilled Specialists",
    note: "Designers, developers, marketers, mentors and trading specialists.",
  },
];

export function V2CommitmentSection() {
  return (
    <section
      id="commitment"
      aria-labelledby="v2-commitment-heading"
      className="relative z-10 border-t border-black/[0.07] px-4 pt-14 pb-10 sm:px-6 sm:pt-18 sm:pb-12 lg:px-8"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#5b1fa0] uppercase">
            Performance Metrics
          </p>
          <h2
            id="v2-commitment-heading"
            className="mt-2.5 text-[clamp(1.95rem,3.8vw,2.9rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#111114]"
          >
            Our Commitment to{" "}
            <span className="inline-block overflow-visible bg-gradient-to-r from-[#d60a7b] via-[#7a198d] to-[#1649b8] bg-clip-text px-[0.06em] pb-[0.14em] -mb-[0.14em] italic text-transparent">
              Excellence
            </span>
          </h2>
        </div>

        {/* Clean Editorial Open 4-Column Hairline Metrics Row — Zero Heavy Cards */}
        <div className="mt-10 grid grid-cols-2 gap-y-8 border-y border-black/[0.08] py-8 sm:mt-12 sm:py-10 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-black/[0.08]">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center px-3 text-center sm:px-6 lg:px-8"
            >
              <p className="text-[clamp(2.5rem,4.6vw,3.6rem)] leading-none font-extrabold tracking-[-0.04em] text-[#111114]">
                {stat.number}
                <span className="tradify-word-gradient">{stat.suffix}</span>
              </p>
              <h3 className="mt-3 text-[14.5px] font-bold tracking-[-0.015em] text-[#111114] sm:text-[15.5px]">
                {stat.label}
              </h3>
              <p className="mt-1.5 max-w-[220px] text-[12.5px] leading-[1.6] text-[#5e596a] sm:text-[13px]">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
