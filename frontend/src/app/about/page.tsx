import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/layout/Footer";
import { V2Backdrop } from "@/components/v2/V2Backdrop";
import { V2Navbar } from "@/components/v2/V2Navbar";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Tradify International — digital agency, practical career institute and trading ecosystem based in Faisalabad, Pakistan serving clients worldwide.",
};

const PRINCIPLES = [
  {
    code: "01",
    title: "Clarity First",
    copy: "Every engagement starts with clear goals and honest communication so design, marketing and technology drive real outcomes.",
  },
  {
    code: "02",
    title: "Global Standard",
    copy: "From branding and e-commerce to web engineering and SEO, we deliver work built to compete across international markets.",
  },
  {
    code: "03",
    title: "Direct Partnership",
    copy: "Clients work directly with our team on WhatsApp — fast feedback, transparent milestones and reliable execution.",
  },
];

export default function AboutPage() {
  return (
    <div className="v2-canvas relative min-h-screen w-full overflow-x-clip bg-white">
      <V2Backdrop />
      <V2Navbar />
      <main id="main-content" className="relative z-10">
        {/* Compact Hero sized to fit comfortably in ONE single viewport */}
        <section className="v2-page-hero px-4 pt-24 pb-8 sm:px-6 sm:pt-26 sm:pb-10 lg:px-8 lg:pt-28 lg:pb-10">
          <div className="relative z-10 mx-auto max-w-[1160px] text-center">
            <p className="text-[10.5px] font-semibold tracking-[0.26em] text-[#5e596a] uppercase">
              About Tradify International
            </p>
            <h1 className="mx-auto mt-2 max-w-[740px] font-[var(--font-editorial)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.02em] text-[#111114]">
              Built for brands,{" "}
              <em className="tradify-word-gradient font-normal italic">thoughtfully.</em>
            </h1>
            <p className="mx-auto mt-2.5 max-w-[500px] text-[13.5px] leading-[1.6] text-[#5e596a] sm:text-[14.5px]">
              Based in Faisalabad, Pakistan and built for an international audience,
              Tradify International operates across digital agency services,
              hands-on career training and trading.
            </p>

            <div className="mx-auto mt-6 flex max-w-[780px] items-end justify-center pt-1 pb-1 sm:mt-7">
              <div className="relative -mr-4 aspect-[4/3.1] w-[104px] shrink-0 translate-y-2 -rotate-7 overflow-hidden rounded-xl border-[3px] border-white bg-[#f1f0f6] shadow-[0_14px_34px_rgba(17,17,20,0.12)] transition-all duration-500 hover:z-20 hover:translate-y-0 hover:rotate-0 sm:-mr-6 sm:w-[168px] sm:rounded-[18px] sm:border-[5px] lg:-mr-8 lg:w-[218px] lg:translate-y-3 lg:rounded-[20px] lg:border-[6px]">
                <Image src="/images/about-left.jpg" alt="Tradify consultation" fill sizes="218px" className="object-cover" />
              </div>
              <div className="relative z-10 aspect-[4/3.4] w-[138px] shrink-0 overflow-hidden rounded-2xl border-[4px] border-white bg-[#faf9fc] shadow-[0_22px_54px_rgba(24,16,48,0.18)] sm:w-[218px] sm:rounded-[22px] sm:border-[6px] lg:w-[268px] lg:rounded-[24px] lg:border-[7px]">
                <video
                  src="/videos/about-center.mp4"
                  poster="/images/about-center.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Tradify International studio video"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative -ml-4 aspect-[4/3.1] w-[104px] shrink-0 translate-y-2 rotate-7 overflow-hidden rounded-xl border-[3px] border-white bg-[#f1f0f6] shadow-[0_14px_34px_rgba(17,17,20,0.12)] transition-all duration-500 hover:z-20 hover:translate-y-0 hover:rotate-0 sm:-ml-6 sm:w-[168px] sm:rounded-[18px] sm:border-[5px] lg:-ml-8 lg:w-[218px] lg:translate-y-3 lg:rounded-[20px] lg:border-[6px]">
                <Image src="/images/about-right.jpg" alt="Tradify studio session" fill sizes="218px" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#5e596a] uppercase">
                Who We Are
              </p>
              <h2 className="mt-2.5 text-[clamp(1.85rem,3.3vw,2.5rem)] leading-[1.1] font-bold tracking-[-0.03em] text-[#111114]">
                Tradify International: Digital Growth, Training &amp; Trade.
              </h2>
            </div>
            <div className="space-y-4 text-[15px] leading-[1.72] text-[#524e5e] md:col-span-7">
              <p>
                Tradify International helps businesses build strong online brands
                and scale internationally through branding, web design, e-commerce,
                UI/UX, SEO, performance marketing and custom development.
              </p>
              <p>
                Through our institute division, we train ambitious students in
                practical, market-ready digital skills — teaching inside an active
                agency environment instead of outdated textbook slides.
              </p>
              <p>
                Alongside our agency and institute, our dedicated trading team
                brings market discipline and international business perspective to
                everything we build.
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[780px] text-center">
            <blockquote className="font-[var(--font-editorial)] text-[clamp(2.2rem,5vw,4.1rem)] leading-[1.06] font-normal tracking-[-0.015em] text-[#111114]">
              Your brand should feel
              <br />
              ready for the world.
              <span className="mt-1 block italic text-[#c9157f]">No, really.</span>
            </blockquote>
            <p className="mt-4 text-xs font-medium tracking-[0.2em] text-[#6d677a] uppercase">
              Tradify International
            </p>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div key={item.code} className="pt-2">
                <span className="font-mono text-xs font-semibold text-[#5b1fa0]">{item.code}</span>
                <h3 className="mt-2.5 text-xl font-bold tracking-[-0.02em] text-[#111114]">{item.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.68] text-[#5e596a]">{item.copy}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
