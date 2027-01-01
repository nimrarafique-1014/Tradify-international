"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CandlestickChart,
  Code2,
  Megaphone,
  Palette,
  PenTool,
  Search,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { V2Navbar } from "@/components/v2/V2Navbar";
import {
  V2_DESKTOP_ANCHORS,
  V2_MOBILE_ANCHORS,
  V2_SQUARE_COLORS,
} from "@/components/v2/V2Backdrop";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  previewMode?: boolean;
}

const HERO_PHRASES = [
  "thoughtful design",
  "global strategy",
  "digital growth",
  "smart technology",
  "lasting impact",
] as const;

/* Clean bold curved-arc ticker items with prominent saturated icons */
const ARC_ITEMS = [
  { label: "Trading", icon: CandlestickChart, iconColor: "text-[#1246b5]" },
  { label: "Branding & Ads", icon: Palette, iconColor: "text-[#be1272]" },
  { label: "Digital Marketing", icon: Megaphone, iconColor: "text-[#5b1fa0]" },
  { label: "UI / UX", icon: PenTool, iconColor: "text-[#0f172a]" },
  { label: "E-Commerce", icon: ShoppingBag, iconColor: "text-[#1246b5]" },
  { label: "Web Design", icon: Code2, iconColor: "text-[#5b1fa0]" },
  { label: "SEO", icon: Search, iconColor: "text-[#be1272]" },
  { label: "Growth", icon: TrendingUp, iconColor: "text-[#0e7a3a]" },
] as const;

export function HeroSection({ previewMode = false }: HeroSectionProps) {
  const repeatedItems = [...ARC_ITEMS, ...ARC_ITEMS];
  const reducedMotion = usePrefersReducedMotion();

  // Typewriter state — starts on full first phrase so preloader & live hero match 100%
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedText, setTypedText] = useState<string>(HERO_PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (previewMode || reducedMotion) {
      setTypedText(HERO_PHRASES[0]);
      return;
    }

    const full = HERO_PHRASES[phraseIdx]!;
    let delay = isDeleting ? 34 : 62;

    if (!isDeleting && typedText === full) {
      delay = 1750; // hold full readable phrase
    } else if (isDeleting && typedText === "") {
      delay = 220; // brief pause before next phrase starts typing
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === full) {
        setIsDeleting(true);
      } else if (!isDeleting) {
        setTypedText(full.slice(0, typedText.length + 1));
      } else if (typedText.length > 0) {
        setTypedText(full.slice(0, typedText.length - 1));
      } else {
        setIsDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % HERO_PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [previewMode, reducedMotion, phraseIdx, typedText, isDeleting]);

  return (
    <section
      aria-label="Hero"
      className={cn(
        "relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-4 pt-28 pb-6 sm:px-6 lg:px-8",
        previewMode ? "h-[100svh] min-h-[100svh] w-screen bg-white" : "tradify-airy-hero-bg"
      )}
    >
      {/* In preloader previewMode, mirror the EXACT V2Backdrop anchors, sizes, colors & wash 1-to-1 */}
      {previewMode && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 46% 56% at 0% 28%, rgba(22,73,184,0.065) 0%, transparent 72%), radial-gradient(ellipse 44% 54% at 100% 68%, rgba(201,21,127,0.055) 0%, transparent 72%)",
            }}
          />
          {/* Mobile exact anchors */}
          <div className="md:hidden">
            {V2_MOBILE_ANCHORS.map(([ax, ay, size], i) => {
              const color = V2_SQUARE_COLORS[i % V2_SQUARE_COLORS.length]!;
              return (
                <span
                  key={`m-${i}`}
                  style={{
                    position: "absolute",
                    left: `${ax * 100}%`,
                    top: `${ay * 100}%`,
                    width: `${size}px`,
                    height: `${size}px`,
                    transform: `translate(-50%, -50%) rotate(${((i % 2 === 0 ? 1 : -1) * 4.5).toFixed(1)}deg)`,
                    borderRadius: `${Math.max(8, size * 0.22)}px`,
                    border: `1.2px solid ${color}3a`,
                    backgroundColor: `${color}14`,
                  }}
                />
              );
            })}
          </div>
          {/* Desktop exact anchors */}
          <div className="hidden md:block">
            {V2_DESKTOP_ANCHORS.map(([ax, ay, size], i) => {
              const color = V2_SQUARE_COLORS[i % V2_SQUARE_COLORS.length]!;
              return (
                <span
                  key={`d-${i}`}
                  style={{
                    position: "absolute",
                    left: `${ax * 100}%`,
                    top: `${ay * 100}%`,
                    width: `${size}px`,
                    height: `${size}px`,
                    transform: `translate(-50%, -50%) rotate(${((i % 2 === 0 ? 1 : -1) * 4.5).toFixed(1)}deg)`,
                    borderRadius: `${Math.max(8, size * 0.22)}px`,
                    border: `1.2px solid ${color}`,
                    backgroundColor: `${color}14`,
                    borderColor: `${color}3a`,
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Render exact live V2 Navbar inside miniature Hero during preloader preview */}
      {previewMode && <V2Navbar previewMode />}

      {/* Center Open Hero Content */}
      <div className="relative z-10 mx-auto flex flex-1 max-w-[920px] flex-col items-center justify-center py-8 text-center">
        {previewMode ? (
          <p className="text-[clamp(2.35rem,6vw,5.2rem)] leading-[1.12] font-bold tracking-[-0.04em] text-[#0f0d15]">
            <span className="block">Building bold brands</span>
            <span className="mt-1 inline-flex flex-wrap items-baseline justify-center gap-x-[0.26em]">
              <span>with</span>
              <span className="tradify-word-gradient pb-[0.08em] whitespace-nowrap">
                {HERO_PHRASES[0]}
              </span>
            </span>
          </p>
        ) : (
          <h1 className="text-[clamp(2.35rem,6vw,5.2rem)] leading-[1.12] font-bold tracking-[-0.04em] text-[#0f0d15]">
            <span className="block">Building bold brands</span>
            <span className="mt-1 inline-flex min-h-[1.22em] flex-wrap items-baseline justify-center gap-x-[0.26em]">
              <span>with</span>
              <span
                aria-live="polite"
                className="inline-flex items-baseline whitespace-nowrap"
              >
                <span className="tradify-word-gradient pb-[0.08em]">
                  {typedText || "\u00A0"}
                </span>
                {!reducedMotion && (
                  <span aria-hidden="true" className="hero-type-cursor" />
                )}
              </span>
            </span>
          </h1>
        )}

        <p className="mt-5 max-w-[540px] text-[15px] leading-[1.68] text-[#5e596a] sm:text-[17px]">
          At Tradify International, we build distinctive brand identities,
          high-performing websites and career-ready training for global reach.
        </p>

        <div className="mt-8">
          {previewMode ? (
            <span className="inline-flex items-center gap-3 rounded-full bg-[#1e1a2e] py-2 pr-2 pl-6 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(30,26,46,0.16)]">
              <span>Start a Project</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1e1a2e]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
          ) : (
            <Link
              href="/services#project-inquiry-form"
              className="group inline-flex items-center gap-3 rounded-full bg-[#1e1a2e] py-2 pr-2 pl-6 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(30,26,46,0.16)] transition-all duration-200 hover:bg-[#3f1a96]"
            >
              <span>Start a Project</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1e1a2e] transition-transform duration-200 group-hover:scale-105 group-hover:rotate-12">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Bottom Curved Horizon Ticker Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] pt-6 pb-2">
        <div
          className="marquee-wrap relative flex overflow-hidden py-3"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)",
          }}
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="marquee-group gap-10 pr-10 sm:gap-14 sm:pr-14"
            >
              {repeatedItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <span
                    key={`${dup}-${item.label}-${idx}`}
                    className="inline-flex shrink-0 items-center gap-2.5 text-[19px] font-extrabold tracking-[-0.025em] whitespace-nowrap text-[#0f0d15] select-none sm:text-[23px]"
                  >
                    <Icon
                      className={cn("h-6.5 w-6.5 shrink-0 sm:h-7.5 sm:w-7.5", item.iconColor)}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        {/* Subtle Curved Gradient Horizon Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 72"
          className="mx-auto -mt-1 h-10 w-full sm:h-14"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="tradifyArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1649b8" stopOpacity="0" />
              <stop offset="28%" stopColor="#1649b8" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#5b1fa0" stopOpacity="0.65" />
              <stop offset="72%" stopColor="#c9157f" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#c9157f" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="tradifyArcGlow" cx="50%" cy="0%" r="55%">
              <stop offset="0%" stopColor="#5b1fa0" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M 40 68 Q 720 -18 1400 68 L 1400 72 L 40 72 Z"
            fill="url(#tradifyArcGlow)"
          />
          <path
            d="M 40 68 Q 720 -18 1400 68"
            fill="none"
            stroke="url(#tradifyArcGrad)"
            strokeWidth="2"
          />
        </svg>
      </div>
    </section>
  );
}
