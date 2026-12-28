"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { NAV_ITEMS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

interface NavbarProps {
  previewMode?: boolean;
}

export function Navbar({ previewMode = false }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (previewMode) return;
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [previewMode]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        previewMode
          ? "absolute inset-x-0 top-0 z-20 px-4 pt-4 sm:px-6 sm:pt-5"
          : "fixed inset-x-0 top-0 z-50 w-full max-w-[100vw] px-3 pt-3 transition-all duration-300 sm:px-6 sm:pt-5 lg:px-8",
        !previewMode && scrolled && "pt-2.5 sm:pt-3.5"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          "tradify-glass-nav mx-auto flex w-full max-w-[1260px] items-center justify-between gap-2 rounded-2xl px-3 py-2 transition-all duration-300 sm:gap-4 sm:px-5 sm:py-3",
          !previewMode && scrolled && "tradify-glass-nav-scrolled"
        )}
      >
        {/* Left: Tradify Logo Lockup */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9157f] sm:gap-2.5"
          aria-label="Tradify International Home"
        >
          <BrandMark size={32} priority className="ring-black/10 sm:h-[38px] sm:w-[38px]" />
          <div className="flex flex-col leading-none">
            <span className="text-[14.5px] font-bold tracking-[-0.02em] text-[#0f0d15] sm:text-[17px]">
              Tradify
            </span>
            <span className="mt-0.5 text-[8px] font-medium tracking-[0.22em] text-[#4e495c] uppercase sm:text-[9px] sm:tracking-[0.26em]">
              International
            </span>
          </div>
        </Link>

        {/* Center: Clean Horizontal Nav Links (Laptop/Desktop lg+ only — Tablet gets clean spacious bar) */}
        <ul className="hidden items-center gap-1 lg:flex lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const active = !previewMode && pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  tabIndex={previewMode ? -1 : undefined}
                  className={cn(
                    "relative rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9157f]",
                    active
                      ? "text-[#0f0d15]"
                      : "text-[#4e495c] hover:text-[#0f0d15]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="tradify-btn-gradient absolute right-3.5 bottom-1 left-3.5 h-[2px] rounded-full" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Crisp CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            tabIndex={previewMode ? -1 : undefined}
            className="group hidden shrink-0 items-center gap-2 rounded-xl bg-[#1e1a2e] px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap text-white backdrop-blur-md transition-all duration-200 hover:bg-[#3f1a96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9157f] sm:inline-flex"
          >
            <span>Start a Project</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          {!previewMode && (
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-black/12 bg-white/80 text-[#0f0d15] shadow-sm backdrop-blur-md transition hover:bg-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile & Tablet Glass Drawer */}
      {!previewMode && open && (
        <div className="tradify-glass-nav mx-auto mt-2 max-w-[1260px] rounded-2xl p-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-[15px] font-medium transition",
                      active
                        ? "bg-white/60 text-[#0f0d15]"
                        : "text-[#4e495c] hover:bg-white/45 hover:text-[#0f0d15]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/contact"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1e1a2e] px-4 py-3 text-[14px] font-semibold text-white"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
