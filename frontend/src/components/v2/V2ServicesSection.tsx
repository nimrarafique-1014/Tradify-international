"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Megaphone,
  MessageCircle,
  Palette,
  ShoppingBag,
  Video,
} from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface ServiceScope {
  title: string;
  description: string;
  points: string[];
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
    shortDesc: "Distinctive brand identity, colours, typography and digital guidelines.",
    description:
      "We create a distinctive brand identity that helps your business stand out and build trust with its audience. This includes developing a consistent visual direction and the key brand elements needed to present your business professionally.",
    audience: "New launches, rebrands and growing companies",
    leadIcon: Palette,
    glow: "from-[#c9157f]/22 via-[#7a198d]/10 to-transparent",
    iconColor: "text-[#f472b6]",
    accentHex: "#c9157f",
    accentBorder: "border-l-[#c9157f]",
    items: [
      {
        title: "Branding & Visual Identity",
        description:
          "We create a distinctive brand identity that helps your business stand out and build trust with its audience. This includes developing a consistent visual direction and the key brand elements needed to present your business professionally.",
        points: [
          "Logo design and brand identity",
          "Brand colours and typography",
          "Visual style and brand guidelines",
          "Consistent brand assets for digital platforms",
        ],
      },
    ],
  },
  {
    id: "content-creation",
    title: "Content Creation & Video Production",
    shortDesc: "Creative content planning, social graphics, reels and promotional videos.",
    description:
      "Creative, engaging visual content and professional video production tailored to your business goals, target audience and digital platforms.",
    audience: "Consumer brands, e-commerce stores and service businesses",
    leadIcon: Video,
    glow: "from-[#7a198d]/22 via-[#c9157f]/10 to-transparent",
    iconColor: "text-[#c084fc]",
    accentHex: "#7a198d",
    accentBorder: "border-l-[#7a198d]",
    items: [
      {
        title: "Content Creation",
        description:
          "We create creative, engaging and relevant content that communicates your brand message and connects with your target audience. Content is planned according to your business goals and adapted for the platforms you use.",
        points: [
          "Content ideas and creative planning",
          "Social media post and graphic design",
          "Captions and content copy",
          "Monthly content calendars",
        ],
      },
      {
        title: "Video Production",
        description:
          "We produce professional video content that captures attention and presents your products, services or brand story effectively. From planning to editing, videos are prepared to suit the intended platform and audience.",
        points: [
          "Video concepts and scripting",
          "Promotional and product videos",
          "Reels and short-form videos",
          "Video editing, subtitles and sound design",
        ],
      },
    ],
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing & Paid Ads",
    shortDesc: "Strategic social presence, publishing, engagement and targeted paid campaigns.",
    description:
      "Consistent social media growth paired with monitored, targeted advertising campaigns designed to reach potential customers and make better use of your advertising budget.",
    audience: "Brands scaling locally and across international markets",
    leadIcon: Megaphone,
    glow: "from-[#5b1fa0]/22 via-[#1649b8]/10 to-transparent",
    iconColor: "text-[#60a5fa]",
    accentHex: "#5b1fa0",
    accentBorder: "border-l-[#5b1fa0]",
    items: [
      {
        title: "Social Media Marketing",
        description:
          "We help businesses build and maintain a strong social media presence through strategic planning, consistent publishing and audience engagement. Our approach focuses on improving brand visibility and creating meaningful connections with potential customers.",
        points: [
          "Social media strategy",
          "Profile setup and optimization",
          "Content scheduling and publishing",
          "Audience engagement and performance reports",
        ],
      },
      {
        title: "Paid Advertising",
        description:
          "We create and manage targeted advertising campaigns to help businesses reach potential customers and promote their products or services. Campaigns are monitored and optimized to make better use of the advertising budget.",
        points: [
          "Facebook and Instagram advertising",
          "Campaign and audience setup",
          "Ad copy and creative preparation",
          "Campaign monitoring and optimization",
        ],
      },
    ],
  },
  {
    id: "shopify-store",
    title: "Shopify Store Designing",
    shortDesc: "User-friendly Shopify stores built for smooth browsing across devices.",
    description:
      "We design user-friendly Shopify stores that showcase products clearly and provide a smooth shopping experience. The store is structured to reflect your brand, work across devices and make it easier for customers to browse and purchase.",
    audience: "Retail brands, exporters and direct-to-consumer stores",
    leadIcon: ShoppingBag,
    glow: "from-[#1649b8]/22 via-[#5b1fa0]/10 to-transparent",
    iconColor: "text-[#60a5fa]",
    accentHex: "#1649b8",
    accentBorder: "border-l-[#1649b8]",
    items: [
      {
        title: "Shopify Store Design",
        description:
          "We design user-friendly Shopify stores that showcase products clearly and provide a smooth shopping experience. The store is structured to reflect your brand, work across devices and make it easier for customers to browse and purchase.",
        points: [
          "Shopify store setup",
          "Theme customization and store design",
          "Product and collection page setup",
          "Navigation and mobile responsiveness",
        ],
      },
    ],
  },
  {
    id: "web-development",
    title: "Website Design & Development",
    shortDesc: "Business websites, custom-coded platforms, web apps and tailored CRMs.",
    description:
      "Professional websites, custom-coded platforms, web applications and tailored CRM systems planned around your brand identity, specific requirements and business objectives.",
    audience: "Businesses, startups and teams needing reliable digital platforms",
    leadIcon: Code2,
    glow: "from-[#1d4ed8]/22 via-[#c9157f]/10 to-transparent",
    iconColor: "text-[#f472b6]",
    accentHex: "#1d4ed8",
    accentBorder: "border-l-[#1d4ed8]",
    items: [
      {
        title: "Website Design & Development",
        description:
          "We design and develop professional websites that represent your business and make it easy for visitors to find information or contact you. Each website is planned around your brand identity, content and business objectives.",
        points: [
          "Website structure and visual design",
          "Responsive development for different devices",
          "Essential business pages",
          "Contact forms and required integrations",
        ],
      },
      {
        title: "Custom-Coded Websites",
        description:
          "We build custom-coded websites for businesses that need tailored layouts, features or functionality beyond standard website templates. Each project is developed according to its specific requirements, with attention to usability, performance and scalability.",
        points: [
          "Custom front-end and back-end development",
          "Tailored features and functionality",
          "Third-party and API integrations",
          "Responsive design and performance optimization",
        ],
      },
      {
        title: "Web Applications & Custom CRMs",
        description:
          "We also engineer tailored web applications, portals and CRM dashboards that streamline workflows, manage leads and connect seamlessly with your business tools.",
        points: [
          "Full-stack web applications and client portals",
          "Custom CRM pipelines and admin panels",
          "Workflow automation and reporting",
          "Database design, auth and cloud deployment",
        ],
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
      // Finish Card 5 at ~84% of sticky range so it rests fully pinned before unpinning
      const scrollable = Math.max(1, (wrap.offsetHeight - window.innerHeight) * 0.84);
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
      current += diff * 0.18;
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
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const centered =
      activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
    const targetLeft =
      activeMobileIdx === 0
        ? 0
        : activeMobileIdx === count - 1
          ? maxScroll
          : Math.max(0, Math.min(maxScroll, centered));
    container.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  }, [activeMobileIdx, count]);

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
    const scrollable = Math.max(1, (wrap.offsetHeight - window.innerHeight) * 0.84);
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
              className="mt-4 flex w-full min-w-0 gap-2 overflow-x-auto pr-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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

            <div className={cn("relative mt-5 w-full overflow-hidden rounded-[26px]", isCompact ? "h-[285px]" : "h-[455px]")}>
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
                    className={cn(
                      "absolute inset-x-0 top-0 overflow-hidden rounded-[24px] border border-black/[0.08] bg-white p-5 shadow-[0_20px_50px_rgba(24,16,48,0.1)] will-change-transform sm:p-6",
                      !isCompact && "max-h-[455px] overflow-y-auto [scrollbar-width:thin]"
                    )}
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
                        <span className="v2-icon-ring h-14 w-14 shrink-0 sm:h-16 sm:w-16">
                          <span className="bg-[#0d1020]">
                            <LeadIcon className={cn("h-6 w-6 sm:h-7 sm:w-7", cat.iconColor)} strokeWidth={1.9} />
                          </span>
                        </span>

                        {!isCompact && (
                          <div className="flex w-[152px] shrink-0 flex-col gap-2">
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

                      <h3 className="mt-3.5 text-[21px] leading-tight font-extrabold tracking-[-0.025em] text-[#0d1020] sm:text-[22px]">
                        {cat.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#5e596a] sm:text-[13.5px]">
                        {isCompact ? cat.shortDesc : cat.description}
                      </p>

                      {isCompact ? (
                        <>
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {(cat.items.length === 1 ? cat.items[0]!.points : cat.items.map((i) => i.title)).map(
                              (label) => (
                                <span
                                  key={label}
                                  className="rounded-full border border-black/[0.08] bg-[#faf9fc] px-3 py-1 text-[11px] font-medium text-[#3f3a4d]"
                                >
                                  {label}
                                </span>
                              )
                            )}
                          </div>
                          <Link
                            href={`/services#service-cat-${cat.id}`}
                            className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold"
                            style={{ color: cat.accentHex }}
                          >
                            <span>Explore {cat.title}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </>
                      ) : (
                        <div className="mt-4 divide-y divide-black/[0.07] border-t border-black/[0.07]">
                          {cat.items.map((item) => (
                            <div key={item.title} className="py-3">
                              {cat.items.length > 1 && (
                                <>
                                  <p className="text-[14px] font-bold text-[#0d1020]">
                                    {item.title}
                                  </p>
                                  <p className="mt-0.5 text-[12px] leading-[1.55] text-[#5e596a]">
                                    {item.description}
                                  </p>
                                </>
                              )}
                              <ul
                                className={cn(
                                  "grid gap-1.5 text-[12px] text-[#353140]",
                                  cat.items.length > 1 && "mt-2"
                                )}
                              >
                                {item.points.map((point) => (
                                  <li key={point} className="flex items-start gap-2">
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                      style={{ backgroundColor: cat.accentHex }}
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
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
                      "cursor-pointer border-l-2 px-4 py-3 text-left text-[15px] leading-snug transition-all duration-300",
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
                          {(cat.items.length === 1 ? cat.items[0]!.points : cat.items.map((i) => i.title)).map(
                            (label) => (
                              <span
                                key={label}
                                className="rounded-full border border-black/[0.08] bg-[#faf9fc] px-3.5 py-1.5 text-[12px] font-medium text-[#433e52]"
                              >
                                {label}
                              </span>
                            )
                          )}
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

                  {/* Clean Hairline Scope List — Exact PDF Descriptions + Bullets */}
                  <div className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08]">
                    {cat.items.map((item) => (
                      <div key={item.title} className="py-6">
                        {cat.items.length > 1 && (
                          <>
                            <h3 className="text-[17.5px] font-bold tracking-[-0.015em] text-[#0d1020]">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 max-w-[640px] text-[14.5px] leading-[1.68] text-[#5e596a]">
                              {item.description}
                            </p>
                          </>
                        )}
                        <ul
                          className={cn(
                            "grid gap-x-6 gap-y-2.5 text-[14px] text-[#353140] sm:grid-cols-2",
                            cat.items.length > 1 && "mt-4"
                          )}
                        >
                          {item.points.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: cat.accentHex }}
                              />
                              <span className="leading-[1.55]">{point}</span>
                            </li>
                          ))}
                        </ul>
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
