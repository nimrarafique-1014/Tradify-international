"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface ServiceScope {
  title: string;
  description: string;
}

interface ServiceCategory {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  audience: string;
  leadIcon: typeof ShoppingBag;
  glow: string;
  iconColor: string;
  accentHex: string;
  accentBorder: string;
  items: ServiceScope[];
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "branding",
    title: "Branding",
    shortDesc: "Identity systems, strategy and packaging built for global trust.",
    description:
      "Clear visual identity, messaging, and guidelines built so your business looks consistent across print, digital and international touchpoints.",
    audience: "New launches, rebrands and growing companies",
    leadIcon: Palette,
    glow: "from-[#c9157f]/22 via-[#7a198d]/10 to-transparent",
    iconColor: "text-[#f472b6]",
    accentHex: "#c9157f",
    accentBorder: "border-l-[#c9157f]",
    items: [
      {
        title: "Brand Identity Design",
        description: "Logo systems, color palettes and typography ready for print and digital.",
      },
      {
        title: "Brand Strategy",
        description: "Positioning, tone of voice and audience clarity before design begins.",
      },
      {
        title: "Packaging & Collateral",
        description: "Product packaging, profiles and presentation decks for sales teams.",
      },
    ],
  },
  {
    id: "web-design",
    title: "Web Design",
    shortDesc: "Clean, fast websites structured to turn visitors into inquiries.",
    description:
      "Clean, responsive websites structured around clarity, speed and turning visitors into real inquiries.",
    audience: "Service businesses, agencies and international brands",
    leadIcon: MonitorSmartphone,
    glow: "from-[#1649b8]/22 via-[#5b1fa0]/10 to-transparent",
    iconColor: "text-[#60a5fa]",
    accentHex: "#1649b8",
    accentBorder: "border-l-[#1649b8]",
    items: [
      {
        title: "Company Websites",
        description: "Multi-page websites designed around your services and credibility.",
      },
      {
        title: "Landing Pages",
        description: "Focused campaign pages built to convert traffic into WhatsApp leads.",
      },
      {
        title: "Website Redesigns",
        description: "Modernizing outdated sites for better structure, trust and mobile UX.",
      },
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    shortDesc: "Shopify stores, CRO and global marketplace account management.",
    description:
      "Online stores set up for smooth browsing, reliable checkout and international order flow.",
    audience: "Retail brands, exporters and direct-to-consumer stores",
    leadIcon: ShoppingBag,
    glow: "from-[#7a198d]/22 via-[#c9157f]/10 to-transparent",
    iconColor: "text-[#c084fc]",
    accentHex: "#7a198d",
    accentBorder: "border-l-[#7a198d]",
    items: [
      {
        title: "Shopify Store Builds",
        description: "Fast, responsive Shopify stores with premium themes and conversion tuning.",
      },
      {
        title: "Conversion Optimization",
        description: "Refining product layouts, trust signals and cart flows to lift sales.",
      },
      {
        title: "Account Management",
        description: "Daily listings, pricing updates and order handling across channels.",
      },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortDesc: "Wireframes, dashboards and Figma design systems built for clarity.",
    description:
      "Practical interfaces for web apps, dashboards and mobile products designed around real users.",
    audience: "Startups, SaaS products and internal software teams",
    leadIcon: Layers,
    glow: "from-[#5b1fa0]/22 via-[#1649b8]/10 to-transparent",
    iconColor: "text-[#60a5fa]",
    accentHex: "#5b1fa0",
    accentBorder: "border-l-[#5b1fa0]",
    items: [
      {
        title: "Wireframes & Flows",
        description: "Mapping every screen and step before visual design or coding starts.",
      },
      {
        title: "Product Interfaces",
        description: "Clean Figma layouts for web applications, portals and mobile apps.",
      },
      {
        title: "Design Systems",
        description: "Reusable components and spacing rules that keep products consistent.",
      },
    ],
  },
  {
    id: "seo-growth",
    title: "SEO & Growth",
    shortDesc: "Search visibility, paid ads and trading advisory focused on outcomes.",
    description:
      "Structured search visibility and campaign planning so the right customers actually find you.",
    audience: "Brands targeting local or international markets",
    leadIcon: Megaphone,
    glow: "from-[#c9157f]/22 via-[#1649b8]/10 to-transparent",
    iconColor: "text-[#f472b6]",
    accentHex: "#c9157f",
    accentBorder: "border-l-[#c9157f]",
    items: [
      {
        title: "Technical SEO",
        description: "Site structure, metadata, schema and performance tuned for search.",
      },
      {
        title: "Digital Marketing & Ads",
        description: "Lead and sales campaigns across Google, Meta and TikTok ads.",
      },
      {
        title: "Trading Advisory",
        description: "Structured market insights, risk discipline and strategy mentoring.",
      },
    ],
  },
  {
    id: "development",
    title: "Development",
    shortDesc: "Next.js apps, custom backends, APIs and WhatsApp integrations.",
    description:
      "Fast, maintainable web applications and backend systems engineered for long-term reliability.",
    audience: "Companies needing custom websites, APIs or dashboards",
    leadIcon: TrendingUp,
    glow: "from-[#1649b8]/22 via-[#c9157f]/10 to-transparent",
    iconColor: "text-[#60a5fa]",
    accentHex: "#1649b8",
    accentBorder: "border-l-[#1649b8]",
    items: [
      {
        title: "Next.js & React Apps",
        description: "SEO-friendly frontend builds with smooth motion and responsive layouts.",
      },
      {
        title: "Backend & Databases",
        description: "Structured Node.js APIs and PostgreSQL records built cleanly.",
      },
      {
        title: "Integrations & Support",
        description: "WhatsApp lead flows, forms, analytics and deployment support.",
      },
    ],
  },
];

interface V2ServicesSectionProps {
  showAll?: boolean;
  onRequestForm?: (serviceTitle: string) => void;
}

export function V2ServicesSection({
  showAll = false,
  onRequestForm,
}: V2ServicesSectionProps) {
  const isCompact = !showAll;
  const count = SERVICE_CATEGORIES.length;

  const [activeId, setActiveId] = useState<string>(SERVICE_CATEGORIES[0]!.id);
  const [smoothPos, setSmoothPos] = useState(0);
  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const sections = SERVICE_CATEGORIES.map((c) =>
      document.getElementById(`service-cat-${c.id}`)
    ).filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first) setActiveId(first.target.id.replace("service-cat-", ""));
      },
      { rootMargin: "-26% 0px -54% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Mobile & Tablet (< lg): Smooth spring-damped continuous card-deck on BOTH Home AND /v2/services! */
  useEffect(() => {
    let rafId = 0;
    let current = 0;
    let target = 0;
    let running = false;

    const readTarget = () => {
      const wrap = mobileWrapRef.current;
      if (!wrap || window.innerWidth >= 1024) return;
      const rect = wrap.getBoundingClientRect();
      const scrollable = Math.max(1, wrap.offsetHeight - window.innerHeight);
      target = Math.max(0, Math.min(1, -rect.top / scrollable)) * (count - 1);
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0015) {
        current = target;
        setSmoothPos(current);
        running = false;
        return;
      }
      current += diff * 0.14;
      setSmoothPos(current);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readTarget();
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    readTarget();
    current = target;
    setSmoothPos(current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  const activeMobileIdx = Math.min(count - 1, Math.max(0, Math.round(smoothPos)));
  const progressFraction = count > 1 ? smoothPos / (count - 1) : 1;

  useEffect(() => {
    const container = mobileNavRef.current;
    const cat = SERVICE_CATEGORIES[activeMobileIdx];
    const activeBtn = cat ? tabRefs.current[cat.id] : null;
    if (!container || !activeBtn) return;
    container.scrollTo({
      left: Math.max(
        0,
        activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2
      ),
      behavior: "smooth",
    });
  }, [activeMobileIdx]);

  const scrollToCategory = (id: string) => {
    document
      .getElementById(`service-cat-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  };

  const handleMobileTabClick = (idx: number) => {
    const wrap = mobileWrapRef.current;
    if (!wrap) return;
    const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, wrap.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: wrapTop + (idx / Math.max(1, count - 1)) * scrollable,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="services"
      aria-labelledby="v2-services-heading"
      className={cn(
        "relative z-10 w-full overflow-x-clip",
        isCompact ? "border-t border-black/[0.07] lg:py-24" : "lg:py-16"
      )}
    >
      {/* ---------- MOBILE & TABLET (< lg): Same Smooth Spring-Damped Deck on BOTH Home & /v2/services ---------- */}
      <div
        ref={mobileWrapRef}
        className={cn("relative lg:hidden", isCompact ? "h-[285vh]" : "h-[310vh]")}
      >
        <div className={cn("sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden px-4 pt-18 sm:px-8", isCompact ? "pb-8" : "pb-20")}>
          <div className="mx-auto w-full max-w-[540px]">
            <div className="flex items-end justify-between gap-3">
              {isCompact ? (
                <h2 className="text-[clamp(1.7rem,5.2vw,2.2rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0d1020]">
                  Our digital <span className="tradify-word-gradient">solutions</span>
                </h2>
              ) : (
                <h1 className="text-[clamp(1.8rem,5.4vw,2.4rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0d1020]">
                  Our digital <span className="tradify-word-gradient">solutions</span>
                </h1>
              )}
              {isCompact && (
                <Link
                  href="/services"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#5b1fa0]"
                >
                  All <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            <div
              ref={mobileNavRef}
              className="mt-4 flex w-full min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {SERVICE_CATEGORIES.map((category, idx) => {
                const active = idx === activeMobileIdx;
                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      tabRefs.current[category.id] = el;
                    }}
                    type="button"
                    onClick={() => handleMobileTabClick(idx)}
                    style={
                      active
                        ? { backgroundColor: category.accentHex, borderColor: category.accentHex }
                        : undefined
                    }
                    className={cn(
                      "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-all duration-300",
                      active ? "text-white shadow-md" : "border-black/10 bg-white/95 text-[#5e596a]"
                    )}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-black/[0.07]">
              <div
                className="tradify-btn-gradient h-full origin-left will-change-transform"
                style={{ transform: `scaleX(${Math.max(0.06, progressFraction)})` }}
              />
            </div>

            <div className={cn("relative mt-5 w-full", isCompact ? "h-[275px]" : "h-[415px]")}>
              {SERVICE_CATEGORIES.map((cat, idx) => {
                const delta = idx - smoothPos;
                const absDelta = Math.abs(delta);
                const LeadIcon = cat.leadIcon;
                const waHref = buildWhatsAppUrl(
                  `Hello Tradify International Team,\n\nI would like to request a quote for *${cat.title}*. Please share your availability and next steps.\n\nThank you.`
                );

                return (
                  <article
                    key={cat.id}
                    aria-hidden={absDelta > 0.6}
                    style={{
                      transform: `translate3d(0, ${delta > 0 ? delta * 88 : delta * 34}%, 0) scale(${Math.max(0.9, 1 - absDelta * 0.065)})`,
                      opacity: Math.max(0, 1 - Math.pow(absDelta, 1.35)),
                      zIndex: Math.round(20 - absDelta * 10),
                      pointerEvents: absDelta < 0.45 ? "auto" : "none",
                      visibility: absDelta < 1.35 ? "visible" : "hidden",
                    }}
                    className="absolute inset-x-0 top-0 overflow-hidden rounded-[24px] border border-black/[0.08] bg-white p-6 shadow-[0_20px_50px_rgba(24,16,48,0.1)] will-change-transform"
                  >
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-gradient-to-bl blur-2xl",
                        cat.glow
                      )}
                    />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-3">
                        <span className="v2-icon-ring h-16 w-16 shrink-0">
                          <span className="bg-[#0d1020]">
                            <LeadIcon className={cn("h-7 w-7", cat.iconColor)} strokeWidth={1.9} />
                          </span>
                        </span>

                        {!isCompact && (
                          <div className="flex w-[156px] shrink-0 flex-col gap-2">
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 w-full items-center gap-2 rounded-full border border-black/12 bg-white pr-3 pl-1 text-[11.5px] font-semibold whitespace-nowrap text-[#0d1020] shadow-xs transition hover:border-black/25"
                            >
                              <span
                                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                                style={{ backgroundColor: cat.accentHex }}
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                              </span>
                              <span className="flex-1 text-center">Get a quote</span>
                            </a>
                            {onRequestForm && (
                              <button
                                type="button"
                                onClick={() => onRequestForm(cat.title)}
                                className="inline-flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-full pr-1 pl-3 text-[11.5px] font-semibold whitespace-nowrap text-white shadow-xs transition hover:opacity-92"
                                style={{
                                  backgroundColor: cat.accentHex,
                                  boxShadow: `0 6px 16px ${cat.accentHex}38`,
                                }}
                              >
                                <span className="flex-1 text-center">Start a Project</span>
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/22 text-white">
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      <h3 className="mt-4 text-[22px] font-extrabold tracking-[-0.025em] text-[#0d1020]">
                        {cat.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5e596a]">
                        {isCompact ? cat.shortDesc : cat.description}
                      </p>

                      {isCompact ? (
                        <>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {cat.items.map((item) => (
                              <span
                                key={item.title}
                                className="rounded-full border border-black/[0.08] bg-[#faf9fc] px-3 py-1 text-[11.5px] font-medium text-[#3f3a4d]"
                              >
                                {item.title}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={`/services#service-cat-${cat.id}`}
                            className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold"
                            style={{ color: cat.accentHex }}
                          >
                            <span>Explore {cat.title}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </>
                      ) : (
                        <div className="mt-4 divide-y divide-black/[0.07] border-t border-black/[0.07]">
                          {cat.items.map((item) => (
                            <div key={item.title} className="py-2.5">
                              <p className="text-[14px] font-bold text-[#0d1020]">{item.title}</p>
                              <p className="mt-0.5 text-[12px] leading-snug text-[#5e596a]">
                                {item.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- DESKTOP (lg+): Clean Sticky Left List + Properly Spaced Right Flow ---------- */}
      <div className="mx-auto hidden w-full max-w-[1220px] px-8 lg:block">
        <div className="grid grid-cols-12 gap-12">
          <aside aria-label="Service categories" className="sticky top-28 col-span-4 self-start">
            {isCompact ? (
              <h2
                id="v2-services-heading"
                className="text-[clamp(2rem,3.3vw,2.85rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-[#0d1020]"
              >
                Our digital{" "}
                <span className="tradify-word-gradient block">solutions</span>
              </h2>
            ) : (
              <h2
                id="v2-services-heading"
                className="text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.05] font-extrabold tracking-[-0.04em] text-[#0d1020]"
              >
                Our digital{" "}
                <span className="tradify-word-gradient block">solutions</span>
              </h2>
            )}

            <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-[#5e596a]">
              {isCompact
                ? "Scroll through each capability to preview how we help brands grow."
                : "Detailed scope across every Tradify International discipline."}
            </p>

            <nav className="mt-7 flex flex-col">
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => scrollToCategory(category.id)}
                    className={cn(
                      "cursor-pointer border-l-2 px-4 py-3 text-left text-[15.5px] whitespace-nowrap transition-all duration-300",
                      isActive
                        ? cn("translate-x-1.5 font-semibold text-[#0d1020]", category.accentBorder)
                        : "border-l-transparent font-normal text-[#8e889a] hover:text-[#0d1020]"
                    )}
                  >
                    {category.title}
                  </button>
                );
              })}
            </nav>

            {isCompact && (
              <Link
                href="/services"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#0d1020] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#5b1fa0]"
              >
                <span>View Full Services</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </aside>

          {/* Generous pacing so sticky navigation visibly animates service-by-service as you scroll! */}
          <div className={cn("col-span-8", isCompact ? "space-y-24 pb-24" : "space-y-24 pb-16")}>
            {SERVICE_CATEGORIES.map((cat) => {
              const LeadIcon = cat.leadIcon;
              const isActive = activeId === cat.id;
              const waHref = buildWhatsAppUrl(
                `Hello Tradify International Team,\n\nI would like to request a quote for *${cat.title}*. Please share your availability and next steps.\n\nThank you.`
              );

              if (isCompact) {
                return (
                  <Link
                    key={cat.id}
                    id={`service-cat-${cat.id}`}
                    href={`/services#service-cat-${cat.id}`}
                    className={cn(
                      "group relative flex min-h-[250px] scroll-mt-32 items-center justify-between gap-6 overflow-hidden rounded-[26px] border bg-white p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(63,26,150,0.12)]",
                      isActive
                        ? "border-[#5b1fa0]/35 shadow-[0_20px_52px_rgba(63,26,150,0.1)]"
                        : "border-black/[0.08] opacity-75 shadow-[0_8px_24px_rgba(13,16,32,0.04)] hover:opacity-100"
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-14 -right-14 h-52 w-52 rounded-full bg-gradient-to-bl opacity-70 blur-2xl transition-opacity duration-300 group-hover:opacity-100",
                        cat.glow
                      )}
                    />

                    <div className="relative z-10 flex items-start gap-6">
                      <span className="v2-icon-ring h-[74px] w-[74px] shrink-0">
                        <span className="bg-[#0d1020]">
                          <LeadIcon className={cn("h-8 w-8", cat.iconColor)} strokeWidth={1.85} />
                        </span>
                      </span>

                      <div>
                        <h3 className="text-[26px] font-extrabold tracking-[-0.03em] text-[#0d1020]">
                          {cat.title}
                        </h3>
                        <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-[#5e596a]">
                          {cat.shortDesc}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {cat.items.map((item) => (
                            <span
                              key={item.title}
                              className="rounded-full border border-black/[0.08] bg-[#faf9fc] px-3.5 py-1.5 text-[12px] font-medium text-[#433e52]"
                            >
                              {item.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <span
                      className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#0d1020] transition-all duration-300 group-hover:border-transparent"
                      style={{
                        backgroundColor: isActive ? cat.accentHex : undefined,
                        color: isActive ? "#ffffff" : undefined,
                      }}
                    >
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                );
              }

              /* FULL /v2/services: ONE clean "Get a quote" button beside the MAIN service heading! */
              return (
                <div
                  key={cat.id}
                  id={`service-cat-${cat.id}`}
                  className="scroll-mt-28 border-t border-black/10 pt-10 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-start gap-5">
                    <span className="v2-icon-ring h-[68px] w-[68px] shrink-0">
                      <span className="bg-[#0d1020]">
                        <LeadIcon className={cn("h-7 w-7", cat.iconColor)} strokeWidth={1.9} />
                      </span>
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="pt-1 text-[clamp(1.75rem,3vw,2.3rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0d1020]">
                          {cat.title}
                        </h2>

                        <div className="flex w-[184px] shrink-0 flex-col gap-2">
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn inline-flex h-10 w-full items-center gap-2 rounded-full border border-black/12 bg-white pr-3.5 pl-1 text-[13px] font-semibold whitespace-nowrap text-[#0d1020] shadow-xs transition hover:border-[#5b1fa0]/40 hover:bg-[#faf8fd]"
                          >
                            <span
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                              style={{ backgroundColor: cat.accentHex }}
                            >
                              <MessageCircle className="h-4 w-4" />
                            </span>
                            <span className="flex-1 text-center">Get a quote</span>
                          </a>

                          {onRequestForm && (
                            <button
                              type="button"
                              onClick={() => onRequestForm(cat.title)}
                              className="group/form inline-flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-full pr-1 pl-4 text-[13px] font-semibold whitespace-nowrap text-white shadow-sm transition hover:opacity-92"
                              style={{
                                backgroundColor: cat.accentHex,
                                boxShadow: `0 8px 20px ${cat.accentHex}3a`,
                              }}
                            >
                              <span className="flex-1 text-center">Start a Project</span>
                              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/22 text-white">
                                <ArrowRight className="h-4 w-4 transition-transform group-hover/form:translate-x-0.5" />
                              </span>
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="mt-2 max-w-[560px] text-[15px] leading-[1.68] text-[#524e5e]">
                        {cat.description}
                      </p>
                      <p className="mt-1.5 text-[13px] text-[#0d1020]">
                        <span className="font-semibold">Ideal for</span>{" "}
                        <span className="text-[#5e596a]">{cat.audience}</span>
                      </p>
                    </div>
                  </div>

                  {/* Clean Hairline Scope List (NO repeated Get a quote, NO prices, NO numbers!) */}
                  <div className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08]">
                    {cat.items.map((item) => (
                      <div key={item.title} className="py-5">
                        <h3 className="text-[16.5px] font-bold tracking-[-0.015em] text-[#0d1020]">
                          {item.title}
                        </h3>
                        <p className="mt-1 max-w-[600px] text-[14px] leading-relaxed text-[#5e596a]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
