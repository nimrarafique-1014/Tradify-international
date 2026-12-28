export function StartProjectSection() {
  return (
    <section
      id="start-project"
      aria-labelledby="start-project-heading"
      className="border-t border-black/[0.07] bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-[#5e596a] uppercase">
            03
          </p>
          <h2
            id="start-project-heading"
            className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#0f0d15] sm:text-4xl"
          >
            Start a Project
          </h2>
        </div>
        <span className="text-xs font-medium text-[#5e596a]">Section</span>
      </div>
    </section>
  );
}
