/**
 * Subtle logo-colored floating squares matching the Home Hero texture.
 * Used across compact inner-page heroes (/about, /services, /courses, /team, /contact).
 */
export function PageHeroSquares() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Left cluster */}
      <span className="absolute top-[18%] left-[3%] h-10 w-10 rounded-lg bg-[#1649b8]/[0.07] sm:h-14 sm:w-14" />
      <span className="absolute bottom-[20%] left-[9%] h-6 w-6 rounded-md bg-[#5b1fa0]/[0.08] sm:h-9 sm:w-9" />
      <span className="hidden h-5 w-5 rounded bg-[#c9157f]/[0.07] sm:block sm:absolute sm:top-[38%] sm:left-[16%]" />

      {/* Right cluster */}
      <span className="absolute top-[16%] right-[4%] h-11 w-11 rounded-lg bg-[#c9157f]/[0.07] sm:h-16 sm:w-16" />
      <span className="absolute bottom-[18%] right-[10%] h-7 w-7 rounded-md bg-[#1649b8]/[0.07] sm:h-10 sm:w-10" />
      <span className="hidden h-5 w-5 rounded bg-[#5b1fa0]/[0.07] sm:block sm:absolute sm:top-[44%] sm:right-[17%]" />
    </div>
  );
}

/**
 * Placeholder on V2 inner pages — V2 renders one single interactive fixed
 * background layer (<V2Backdrop />) across the whole site, so no duplicate
 * static/extra squares should be stacked inside inner-page heroes.
 */
export function V2PageHeroSquares() {
  return null;
}
