"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HeroSection } from "@/components/sections/HeroSection";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Finalized Preloader (Vertical Stack Reveal — matches live V2 site 100%).
 * Uses pure full-width flex centering so TRADIFY, INTERNATIONAL, and the
 * scaled live Hero NEVER clip off the left/right edges or flash in a corner
 * on mobile (320px+), tablet, or desktop.
 */
export function PreloaderExperience({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();
  const [showOverlay, setShowOverlay] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = showOverlay ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showOverlay]);

  useLayoutEffect(() => {
    if (!showOverlay || !overlayRef.current) return;

    if (reducedMotion) {
      setShowOverlay(false);
      return;
    }

    const ctx = gsap.context(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const targetScale = vw < 640 ? 0.54 : vw < 1024 ? 0.44 : 0.38;
      const scaledHeroHalfH = (vh * targetScale) / 2;
      const gap = Math.max(16, Math.min(34, vh * 0.032));
      const wordOffset = scaledHeroHalfH + gap;

      gsap.set(overlayRef.current, { autoAlpha: 1 });
      gsap.set(".pl-a-top-text", { yPercent: 112, autoAlpha: 1 });
      gsap.set(".pl-a-bottom-text", { yPercent: 112, autoAlpha: 1 });
      gsap.set(".pl-a-top-wrap", { y: 0, autoAlpha: 1 });
      gsap.set(".pl-a-bottom-wrap", { y: 0, autoAlpha: 1 });
      gsap.set(".pl-a-stage", {
        scale: targetScale * 0.78,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
      });

      const tl = gsap.timeline({
        defaults: { overwrite: "auto" },
        onComplete: () => setShowOverlay(false),
      });

      tl.to(".pl-a-top-text", { yPercent: 0, duration: 0.58, ease: "power4.out" }, 0.05)
        .to(".pl-a-bottom-text", { yPercent: 0, duration: 0.62, ease: "power4.out" }, 0.13)
        .to(".pl-a-top-wrap", { y: -wordOffset, duration: 0.78, ease: "expo.inOut" }, 0.8)
        .to(".pl-a-bottom-wrap", { y: wordOffset, duration: 0.78, ease: "expo.inOut" }, 0.8)
        .to(
          ".pl-a-stage",
          { autoAlpha: 1, scale: targetScale, duration: 0.78, ease: "expo.inOut" },
          0.8
        )
        .to(".pl-a-top-wrap", { y: -vh * 0.62, autoAlpha: 0, duration: 0.66, ease: "power3.in" }, 1.8)
        .to(".pl-a-bottom-wrap", { y: vh * 0.62, autoAlpha: 0, duration: 0.66, ease: "power3.in" }, 1.8)
        .to(".pl-a-stage", { scale: 1, duration: 0.88, ease: "expo.inOut" }, 1.8)
        .to(overlayRef.current, { autoAlpha: 0, duration: 0.24, ease: "power2.out" }, 2.7);
    }, overlayRef);

    return () => ctx.revert();
  }, [showOverlay, reducedMotion]);

  return (
    <>
      {children}

      {showOverlay && (
        <div
          ref={overlayRef}
          role="presentation"
          className="fixed inset-0 z-[100] h-[100svh] w-full overflow-hidden bg-white select-none"
        >
          {/* Top word — mathematically centered with flexbox (zero left/right clipping on mobile) */}
          <div className="pl-a-top-wrap pointer-events-none fixed inset-x-0 bottom-1/2 z-20 flex justify-center overflow-hidden px-3 pb-1 will-change-transform">
            <span
              className="pl-a-top-text block max-w-full whitespace-nowrap font-[var(--font-barlow-condensed)] text-[clamp(2.2rem,11vw,7.1rem)] leading-[0.88] font-black tracking-[0.01em] uppercase"
              style={{
                backgroundImage: "linear-gradient(95deg, #1649b8 0%, #4b0f8f 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                opacity: 0,
              }}
            >
              TRADIFY
            </span>
          </div>

          {/* Center scaled Hero preview — pure flexbox center, matches live viewport 1-to-1 */}
          <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center">
            <div
              className="pl-a-stage h-[100svh] w-screen shrink-0 overflow-hidden rounded-[28px] border border-black/10 bg-white will-change-transform"
              style={{
                opacity: 0,
                visibility: "hidden",
                transformOrigin: "50% 50%",
                boxShadow: "0 26px 80px rgba(24, 16, 48, 0.12)",
              }}
            >
              <HeroSection previewMode />
            </div>
          </div>

          {/* Bottom word — mathematically centered with flexbox (never overflows even at 320px) */}
          <div className="pl-a-bottom-wrap pointer-events-none fixed inset-x-0 top-1/2 z-20 flex justify-center overflow-hidden px-3 pt-1 will-change-transform">
            <span
              className="pl-a-bottom-text block max-w-full whitespace-nowrap font-[var(--font-barlow-condensed)] text-[clamp(1.75rem,9vw,6.2rem)] leading-[0.88] font-black tracking-[0.01em] uppercase"
              style={{
                backgroundImage: "linear-gradient(95deg, #7a198d 0%, #c9157f 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                opacity: 0,
              }}
            >
              INTERNATIONAL
            </span>
          </div>
        </div>
      )}
    </>
  );
}
