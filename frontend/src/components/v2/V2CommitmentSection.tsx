const STATS = [
  {
    value: "200+",
    label: "Projects Delivered",
    note: "Brands, stores and websites launched for local and international clients.",
    accent: "from-[#1649b8] to-[#3f1a96]",
  },
  {
    value: "98%",
    label: "Client Retention",
    note: "Long-term partnerships built on clear communication and dependable delivery.",
    accent: "from-[#3f1a96] to-[#7a198d]",
  },
  {
    value: "15+",
    label: "Countries Reached",
    note: "Delivering global standards from Faisalabad to worldwide markets.",
    accent: "from-[#7a198d] to-[#c9157f]",
  },
  {
    value: "76+",
    label: "Skilled Specialists",
    note: "Designers, developers, marketers, mentors and trading specialists.",
    accent: "from-[#15803d] to-[#1649b8]",
  },
];

export function V2CommitmentSection() {
  return (
    <section
      id="commitment"
      aria-labelledby="v2-commitment-heading"
      className="relative z-10 border-t border-black/[0.07] bg-white/75 px-4 py-18 backdrop-blur-[2px] sm:px-6 sm:py-22 lg:px-8"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#5b1fa0] uppercase">
              Performance Metrics
            </p>
            <h2
              id="v2-commitment-heading"
              className="mt-2 text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#111114]"
            >
              Our Commitment to Excellence
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <article
              key={stat.label}
              className="group relative overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-7 shadow-[0_12px_34px_rgba(24,16,48,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_46px_rgba(24,16,48,0.09)]"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${stat.accent}`}
              />
              <p className="text-[42px] leading-none font-extrabold tracking-[-0.04em] text-[#111114]">
                {stat.value}
              </p>
              <h3 className="mt-4 text-[15px] font-semibold text-[#111114]">
                {stat.label}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#5e596a]">
                {stat.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
