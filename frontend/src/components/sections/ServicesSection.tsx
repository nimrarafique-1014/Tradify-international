"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SubService {
  title: string;
  description: string;
}

interface ServiceCategory {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  audience: string;
  items: SubService[];
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "branding",
    title: "Branding",
    shortDesc: "Identity systems, strategy and packaging built for trust.",
    description:
      "Clear visual identity, messaging, and guidelines built so your business looks consistent across print, digital and international touchpoints.",
    audience: "New launches, rebrands and growing companies",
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
    shortDesc: "Clean, fast websites built to turn visitors into leads.",
    description:
      "Clean, responsive websites structured around clarity, speed and turning visitors into real inquiries.",
    audience: "Service businesses, agencies and international brands",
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
    shortDesc: "Online stores engineered for smooth global checkout.",
    description:
      "Online stores set up for smooth browsing, reliable checkout and international order flow.",
    audience: "Retail brands, exporters and direct-to-consumer stores",
    items: [
      {
        title: "Shopify Store Builds",
        description: "Custom storefronts configured with clean navigation and product pages.",
      },
      {
        title: "Conversion Optimization",
        description: "Refining product layouts, trust signals and cart flows to reduce drop-offs.",
      },
      {
        title: "Store Maintenance",
        description: "Ongoing updates, speed checks and catalog support as you grow.",
      },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortDesc: "User-first interfaces for apps, portals and SaaS tools.",
    description:
      "Practical interfaces for web apps, dashboards and mobile products designed around real users.",
    audience: "Startups, SaaS products and internal software teams",
    items: [
      {
        title: "Wireframes & User Flows",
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
    shortDesc: "Search visibility and campaigns focused on real buyers.",
    description:
      "Structured search visibility and campaign planning so the right customers actually find you.",
    audience: "Brands targeting local or international markets",
    items: [
      {
        title: "Technical SEO",
        description: "Site structure, metadata, schema and performance tuned for search.",
      },
      {
        title: "Performance Marketing",
        description: "Meta and Google ad campaigns built around measurable lead quality.",
      },
      {
        title: "Content Strategy",
        description: "Page copy and search-focused content aligned with buyer intent.",
      },
    ],
  },
  {
    id: "development",
    title: "Development",
    shortDesc: "Fast Next.js websites, APIs and reliable backends.",
    description:
      "Fast, maintainable web applications and backend systems engineered for long-term reliability.",
    audience: "Companies needing custom websites, APIs or dashboards",
    items: [
      {
        title: "Next.js & React Apps",
        description: "SEO-friendly frontend builds with smooth motion and responsive layouts.",
      },
      {
        title: "Backend & Databases",
        description: "Structured Node.js APIs and PostgreSQL records built cleanly from day one.",
      },
      {
        title: "Integrations & Support",
        description: "WhatsApp lead flows, forms, analytics and deployment configuration.",
      },
    ],
  },
];

interface ServicesSectionProps {
  variant?: "compact" | "full";
}

export function ServicesSection({ variant = "compact" }: ServicesSectionProps) {
  const isCompact = variant === "compact";
  const count = SERVICE_CATEGORIES.length;

  const [activeId, setActiveId] = useState<string>(SERVICE_CATEGORIES[0]?.id ?? "branding");
  const [smoothPos, setSmoothPos] = useState(0); // continuous 0..(count-1) with spring lerp damping
  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  /* Desktop (md+): smooth scroll tracking */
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
        if (first) {
          setActiveId(first.target.id.replace("service-cat-", ""));
        }
      },
      {
        rootMargin: "-26% 0px -56% 0px",
        threshold: 0,
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Mobile/Tablet (< lg): silky spring-damped continuous card-deck interpolation driven by vertical scroll */
  useEffect(() => {
    if (!isCompact) return;

    let rafId = 0;
    let current = 0;
    let target = 0;
    let running = false;

    const readTarget = () => {
      const wrap = mobileWrapRef.current;
      if (!wrap || window.innerWidth >= 1024) return;
      const rect = wrap.getBoundingClientRect();
      const scrollable = Math.max(1, wrap.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));
      target = p * (count - 1);
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0015) {
        current = target;
        setSmoothPos(current);
        running = false;
        return;
      }
      // Smooth exponential damping — feels weighted and buttery, never jarring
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
  }, [isCompact, count]);

  const activeMobileIdx = Math.min(count - 1, Math.max(0, Math.round(smoothPos)));
  const progressFraction = count > 1 ? smoothPos / (count - 1) : 1;

  /* Auto-center active pill smoothly in mobile/tablet horizontal strip */
  useEffect(() => {
    const container = mobileNavRef.current;
    const cat = SERVICE_CATEGORIES[activeMobileIdx];
    const activeBtn = cat ? tabRefs.current[cat.id] : null;
    if (!container || !activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeMobileIdx]);

  const scrollToCategory = (id: string) => {
    const el = document.getElementById(`service-cat-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  const handleMobileTabClick = (idx: number) => {
    const wrap = mobileWrapRef.current;
    if (!wrap) return;
    const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, wrap.offsetHeight - window.innerHeight);
    const targetY = wrapTop + (idx / Math.max(1, count - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full overflow-x-clip border-t border-black/[0.08] bg-white lg:py-24"
    >
      {/* ---------- MOBILE & TABLET (< lg): Silky Continuous Interpolated Card Deck ---------- */}
      {isCompact ? (
        <div ref={mobileWrapRef} className="relative h-[310vh] lg:hidden">
          <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden px-4 pt-18 pb-8 sm:px-8">
            <div className="mx-auto w-full max-w-[540px]">
              {/* Fixed Heading (clean, zero border lines, zero overlapping bleed) */}
              <div className="flex items-end justify-between gap-3">
                <h2 className="text-[clamp(1.65rem,5.2vw,2.2rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#111114]">
                  Our digital solutions
                </h2>
                <Link
                  href="/services"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#111114]"
                >
                  All <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Smooth Sliding Filter Pills */}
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
                      className={cn(
                        "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-all duration-300",
                        active
                          ? "border-[#111114] bg-[#111114] text-white shadow-[0_4px_12px_rgba(17,17,20,0.16)]"
                          : "border-black/10 bg-white/90 text-[#5e596a]"
                      )}
                    >
                      {category.title}
                    </button>
                  );
                })}
              </div>

              {/* Continuous GPU Progress Track */}
              <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-black/[0.07]">
                <div
                  className="tradify-btn-gradient h-full origin-left will-change-transform"
                  style={{ transform: `scaleX(${Math.max(0.06, progressFraction)})` }}
                />
              </div>

              {/* Continuous Animated Card Stack — ALL cards stay mounted and glide smoothly! */}
              <div className="relative mt-5 h-[335px] w-full sm:h-[315px]">
                {SERVICE_CATEGORIES.map((cat, idx) => {
                  const delta = idx - smoothPos; // 0 = active, +1 = waiting below, -1 = exiting above
                  const absDelta = Math.abs(delta);
                  const visible = absDelta < 1.35;

                  // Smooth GPU transforms
                  const translateY = delta > 0 ? delta * 88 : delta * 34;
                  const scale = Math.max(0.9, 1 - absDelta * 0.065);
                  const opacity = Math.max(0, 1 - Math.pow(absDelta, 1.35));
                  const zIndex = Math.round(20 - absDelta * 10);

                  return (
                    <article
                      key={cat.id}
                      aria-hidden={absDelta > 0.6}
                      style={{
                        transform: `translate3d(0, ${translateY}%, 0) scale(${scale})`,
                        opacity,
                        zIndex,
                        pointerEvents: absDelta < 0.45 ? "auto" : "none",
                        visibility: visible ? "visible" : "hidden",
                      }}
                      className="absolute inset-x-0 top-0 rounded-2xl border border-black/[0.09] bg-white p-5 shadow-[0_18px_46px_rgba(24,16,48,0.08)] will-change-transform sm:p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#7c7688]">
                            0{idx + 1} / 0{count}
                          </span>
                          <h3 className="mt-1 text-[22px] leading-tight font-bold tracking-[-0.025em] text-[#111114] sm:text-[25px]">
                            {cat.title}
                          </h3>
                          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5e596a]">
                            {cat.shortDesc}
                          </p>
                        </div>
                        <Link
                          href={`/services#service-cat-${cat.id}`}
                          className="shrink-0 text-xs font-semibold text-[#3f1a96] transition hover:text-[#c9157f]"
                        >
                          Details &rarr;
                        </Link>
                      </div>

                      <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                        {cat.items.map((item) => (
                          <Link
                            key={item.title}
                            href={`/services#service-cat-${cat.id}`}
                            className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.07] bg-[#faf9fc] px-3.5 py-3 transition hover:border-black/20 hover:bg-white sm:flex-col sm:items-start sm:py-4"
                          >
                            <span className="text-[13px] font-semibold text-[#111114]">
                              {item.title}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#7c7688]" />
                          </Link>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mobile/Tablet full /services page stays freely scrollable */
        <div className="space-y-10 px-4 py-12 sm:px-6 lg:hidden">
          {SERVICE_CATEGORIES.map((category) => (
            <div
              key={category.id}
              id={`service-cat-m-${category.id}`}
              className="border-t border-black/[0.08] pt-7 first:border-t-0 first:pt-0"
            >
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#111114]">
                {category.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#5e596a]">
                {category.description}
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {category.items.map((item) => (
                  <Link
                    key={item.title}
                    href="/contact"
                    className="block rounded-xl border border-black/[0.09] bg-white p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[15px] font-semibold text-[#111114]">
                        {item.title}
                      </h4>
                      <ArrowUpRight className="h-4 w-4 text-[#8e889a]" />
                    </div>
                    <p className="mt-1 text-[12.5px] text-[#5e596a]">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ---------- DESKTOP (lg+): Crisp Sticky Left Column + Natural Smooth Right Flow ---------- */}
      <div className="mx-auto hidden w-full max-w-[1260px] min-w-0 px-8 lg:block">
        <div className="grid min-w-0 grid-cols-12 gap-14">
          <aside
            aria-label="Service categories"
            className="sticky top-28 col-span-4 self-start"
          >
            <div>
              <h2
                id="services-heading"
                className="text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#111114]"
              >
                Our digital solutions
              </h2>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#5e596a]">
                {isCompact
                  ? "A quick overview of how we help brands grow."
                  : "Explore scope, deliverables and approach across every discipline."}
              </p>
            </div>

            <nav className="mt-8 flex flex-col">
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => scrollToCategory(category.id)}
                    className={cn(
                      "cursor-pointer border-l-2 px-4 py-3.5 text-left text-[16px] whitespace-nowrap transition-all duration-300",
                      isActive
                        ? "translate-x-1 border-l-[#111114] font-semibold text-[#111114]"
                        : "border-l-transparent font-normal text-[#8e889a] hover:text-[#111114]"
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
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111114] transition hover:text-[#3f1a96]"
              >
                <span>View full service details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </aside>

          <div
            className={cn(
              "col-span-8 w-full min-w-0",
              isCompact ? "space-y-16" : "space-y-24"
            )}
          >
            {SERVICE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                id={`service-cat-${category.id}`}
                className="scroll-mt-28 border-t border-black/[0.08] pt-8 first:border-t-0 first:pt-0"
              >
                {isCompact ? (
                  <div>
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <h3 className="text-[clamp(1.45rem,2.4vw,1.9rem)] leading-tight font-bold tracking-[-0.025em] text-[#111114]">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-[14px] text-[#5e596a]">
                          {category.shortDesc}
                        </p>
                      </div>
                      <Link
                        href={`/services#service-cat-${category.id}`}
                        className="shrink-0 text-xs font-semibold text-[#5e596a] transition hover:text-[#111114]"
                      >
                        Details &rarr;
                      </Link>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                      {category.items.map((item) => (
                        <Link
                          key={item.title}
                          href={`/services#service-cat-${category.id}`}
                          className="group flex items-center justify-between gap-2 rounded-xl border border-black/[0.08] bg-white/90 px-4 py-4 transition-all duration-200 hover:border-black/20 hover:bg-white hover:shadow-[0_8px_22px_rgba(15,13,21,0.05)]"
                        >
                          <span className="text-[13.5px] font-semibold text-[#111114]">
                            {item.title}
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-[#9a94a6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111114]"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="grid grid-cols-12 items-start gap-4">
                      <div className="col-span-6">
                        <h3 className="text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.1] font-bold tracking-[-0.03em] text-[#111114]">
                          {category.title}
                        </h3>
                      </div>
                      <div className="col-span-6">
                        <p className="text-[15px] leading-[1.68] text-[#5e596a]">
                          {category.description}
                        </p>
                        <p className="mt-3 text-[13px] text-[#111114]">
                          <span className="font-semibold">For</span>{" "}
                          <span className="text-[#5e596a]">{category.audience}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 grid grid-cols-3 gap-4">
                      {category.items.map((item) => (
                        <Link
                          key={item.title}
                          href="/contact"
                          className="group flex flex-col justify-between rounded-2xl border border-black/[0.09] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-[0_12px_32px_rgba(15,13,21,0.06)]"
                        >
                          <div>
                            <div className="flex justify-end">
                              <ArrowUpRight
                                className="h-4 w-4 text-[#9a94a6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111114]"
                                aria-hidden="true"
                              />
                            </div>
                            <h4 className="mt-6 text-[16px] leading-snug font-semibold tracking-[-0.015em] text-[#111114]">
                              {item.title}
                            </h4>
                            <p className="mt-2 text-[13px] leading-[1.6] text-[#5e596a]">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
