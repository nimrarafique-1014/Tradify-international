"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  PARTNERS_ROW_1,
  PARTNERS_ROW_2,
  type PartnerItem,
} from "@/lib/partners-data";
import { buildWhatsAppUrl } from "@/lib/utils";

function PartnerTile({ partner }: { partner: PartnerItem }) {
  return (
    <div
      title={partner.name}
      className="group flex h-[86px] w-[196px] shrink-0 items-center justify-center rounded-2xl border border-[#e7dff8] bg-white px-5 py-3 shadow-[0_8px_24px_rgba(24,16,48,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5b1fa0]/35 hover:shadow-[0_16px_34px_rgba(91,31,160,0.12)] sm:h-[94px] sm:w-[220px] sm:px-6 sm:py-3.5"
    >
      <div className="relative h-full w-full">
        <Image
          src={partner.logoUrl}
          alt={partner.name}
          fill
          sizes="180px"
          className="object-contain transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}

function PartnerMarqueeRow({
  items,
  reverse = false,
}: {
  items: PartnerItem[];
  reverse?: boolean;
}) {
  // Repeat the exact 6 verified logos twice per group (~2880px desktop width)
  // so both rows stay 100% seamless with zero right-edge gap on ultrawide monitors.
  const looped = [...items, ...items];
  const groupClass = reverse
    ? "marquee-group marquee-group-partner marquee-group-reverse flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
    : "marquee-group marquee-group-partner flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5";

  return (
    <div
      className="marquee-wrap relative flex w-full overflow-hidden py-1.5"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
      }}
    >
      <div className={groupClass}>
        {looped.map((partner, idx) => (
          <PartnerTile key={`${partner.id}-a-${idx}`} partner={partner} />
        ))}
      </div>
      <div aria-hidden="true" className={groupClass}>
        {looped.map((partner, idx) => (
          <PartnerTile key={`${partner.id}-b-${idx}`} partner={partner} />
        ))}
      </div>
    </div>
  );
}

export function V2PartnersSection() {
  const partnerWaHref = buildWhatsAppUrl(
    "Hello Tradify International Team,\n\nWe are interested in exploring a partnership or collaboration with Tradify International. Please share how we can connect.\n\nThank you."
  );

  return (
    <section
      id="partners"
      aria-labelledby="v2-partners-heading"
      className="relative z-10 w-full overflow-x-clip pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-10 lg:pb-18"
    >
      <div className="mx-auto max-w-[1160px] px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[290px] items-center justify-center gap-3">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c084fc]/65"
          />
          <span className="inline-flex items-center rounded-full border border-[#d8ccf2]/85 bg-white/95 px-4 py-1 text-[10.5px] font-bold tracking-[0.18em] text-[#2c2540] uppercase shadow-[0_2px_10px_rgba(91,31,160,0.06)]">
            Our Partners
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c084fc]/65"
          />
        </div>

        <h2
          id="v2-partners-heading"
          className="mx-auto mt-3.5 max-w-[780px] overflow-visible text-[clamp(1.85rem,4vw,2.85rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#111114]"
        >
          Backed by{" "}
          <span className="inline-block overflow-visible bg-gradient-to-r from-[#d60a7b] via-[#7a198d] to-[#1649b8] bg-clip-text px-[0.1em] pt-[0.02em] pb-[0.16em] -mb-[0.16em] italic text-transparent">
            trusted partners.
          </span>
        </h2>

        <p className="mx-auto mt-2.5 max-w-[560px] text-[13.5px] leading-[1.65] text-[#524e5e] sm:text-[15px]">
          Organizations, platforms and collaborators working alongside Tradify
          International across digital solutions, training and global trade.
        </p>
      </div>

      {/* Dual Opposite-Direction Seamless Infinite Full-Color Logo Marquee */}
      <div className="mt-8 space-y-3.5 sm:mt-9 sm:space-y-4">
        <PartnerMarqueeRow items={PARTNERS_ROW_1} />
        <PartnerMarqueeRow items={PARTNERS_ROW_2} reverse />
      </div>

      {/* Clean Collaboration Action Row */}
      <div className="mx-auto mt-8 flex max-w-[1160px] flex-col items-center justify-center gap-3.5 px-4 text-center sm:mt-9 sm:flex-row sm:gap-5 sm:px-6 lg:px-8">
        <p className="text-[13.5px] font-medium text-[#4a4459] sm:text-[14.5px]">
          Interested in partnering with{" "}
          <strong className="font-bold text-[#111114]">Tradify International</strong>?
        </p>
        <a
          href={partnerWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group tradify-btn-gradient inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_26px_rgba(91,31,160,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(91,31,160,0.3)]"
        >
          <span>Become a Partner</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
