"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";
import { getApiUrl } from "@/lib/env";
import { cn } from "@/lib/utils";

const CONTACT_NUMBERS = [
  {
    key: "line-1",
    label: "WhatsApp / Call",
    display: "+92 321 8883447",
    wa: "923218883447",
    hasWhatsApp: true,
  },
  {
    key: "line-2",
    label: "WhatsApp / Call",
    display: "+92 325 5806600",
    wa: "923255806600",
    hasWhatsApp: true,
  },
  {
    key: "line-3",
    label: "Landline",
    display: "+92 41 8721099",
    wa: "",
    hasWhatsApp: false,
  },
] as const;

/* Real official brand icons in authentic official brand colors */
const SOCIAL_ACCOUNTS = [
  {
    name: "Instagram",
    handle: "@tradifyinternational1",
    href: "https://www.instagram.com/tradifyinternational1?avpt=NmJzM3gzcXdxZjBq",
    bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-white" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    handle: "Tradify International",
    href: "https://www.facebook.com/share/1AEme2oSkF/",
    bg: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-white" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    handle: "@tradifyinternational",
    href: "https://www.tiktok.com/@tradifyinternational?_r=1&_t=ZS-9CjZZbUMiZQ",
    bg: "#010101",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path
          fill="#25F4EE"
          transform="translate(-0.7 -0.5)"
          d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
        />
        <path
          fill="#FE2C55"
          transform="translate(0.7 0.5)"
          d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
        />
        <path
          fill="#FFFFFF"
          d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    handle: "tradify-international",
    href: "https://www.linkedin.com/",
    bg: "#0A66C2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-white" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
] as const;

export function ContactHub() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [subEmail, setSubEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "loading" | "success" | "exists" | "error">(
    "idle"
  );
  const [subMessage, setSubMessage] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked silently
    }
  };

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = subEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setSubStatus("error");
      setSubMessage("Please enter a valid email address.");
      return;
    }

    setSubStatus("loading");
    setSubMessage(null);
    const apiUrl = getApiUrl();

    try {
      const res = await fetch(`${apiUrl}/api/subscribers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleaned, source: "contact" }),
      });

      const json = (await res.json().catch(() => ({}))) as {
        alreadySubscribed?: boolean;
        error?: string;
      };

      if (!res.ok) {
        setSubStatus("error");
        setSubMessage(json.error ?? "Unable to subscribe right now. Please try again.");
        return;
      }

      if (json.alreadySubscribed) {
        setSubStatus("exists");
        setSubMessage("You are already subscribed to Tradify International updates.");
      } else {
        setSubStatus("success");
        setSubMessage("Thank you for subscribing. We will keep you updated.");
        setSubEmail("");
      }
    } catch {
      setSubStatus("error");
      setSubMessage("Could not connect to the server. Please try again shortly.");
    }
  };

  return (
    <div>
      {/* Clean Minimal Contact Hero — Zero Buttons */}
      <section className="v2-page-hero px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-8">
        <div className="relative z-10 mx-auto max-w-[760px] text-center">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5e596a] uppercase">
            Contact Us
          </p>
          <h1 className="mt-2.5 font-[var(--font-editorial)] text-[clamp(2.5rem,5.6vw,4.3rem)] leading-[1.04] font-medium tracking-[-0.02em] text-[#111114]">
            Let&apos;s stay{" "}
            <em className="tradify-word-gradient font-normal italic">connected.</em>
          </h1>
          <p className="mx-auto mt-3 max-w-[490px] text-[14.5px] leading-[1.68] text-[#5e596a] sm:text-[15.5px]">
            Direct contact numbers, official email and social channels for
            Tradify International worldwide.
          </p>
        </div>
      </section>

      <section className="px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-[1160px] space-y-12">
          {/* 1. Direct Contact Numbers — Professional Blue Call Button + WhatsApp */}
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#1649b8] uppercase">
              Direct Contact
            </p>
            <h2 className="mt-1.5 text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em] text-[#111114]">
              Call or message us
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {CONTACT_NUMBERS.map((line) => {
                const telHref = `tel:${line.display.replace(/\s+/g, "")}`;
                const waHref = `https://wa.me/${line.wa}?text=${encodeURIComponent(
                  "Hello Tradify International Team,\n\nI would like to connect with your team.\n\nThank you."
                )}`;

                return (
                  <div
                    key={line.key}
                    className="ct-anim flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 shadow-[0_12px_30px_rgba(24,16,48,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1649b8]/35 hover:shadow-[0_20px_44px_rgba(22,73,184,0.1)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="v2-box-border-anim h-12 w-12 shrink-0">
                          <span className="bg-white text-[#1649b8]">
                            <Phone className="h-5 w-5" strokeWidth={2.1} />
                          </span>
                        </span>

                        <button
                          type="button"
                          onClick={() => handleCopy(line.key, line.display)}
                          aria-label={`Copy ${line.display}`}
                          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/12 bg-white text-[#5e596a] transition hover:border-black/30 hover:text-[#111114]"
                        >
                          {copiedKey === line.key ? (
                            <Check className="h-4 w-4 text-[#15803d]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <p className="mt-5 text-[11px] font-bold tracking-[0.16em] text-[#6d677a] uppercase">
                        {line.label}
                      </p>
                      <a
                        href={telHref}
                        className="mt-1.5 block text-[22px] font-extrabold tracking-[-0.025em] text-[#111114] transition hover:text-[#1649b8]"
                      >
                        {line.display}
                      </a>
                    </div>

                    {/* Call (SIM dialer) + WhatsApp (only for mobile lines, PTCL is Call only) */}
                    <div className="mt-5 flex items-center gap-2.5 border-t border-black/[0.06] pt-4">
                      <a
                        href={telHref}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1649b8] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_6px_16px_rgba(22,73,184,0.26)] transition hover:bg-[#1d4ed8]"
                      >
                        <Phone className="h-3.5 w-3.5" strokeWidth={2.2} />
                        <span>Call</span>
                      </a>
                      {line.hasWhatsApp && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#22c55e] px-4 py-2.5 text-[12.5px] font-bold text-[#08130c] shadow-[0_6px_16px_rgba(34,197,94,0.24)] transition hover:bg-[#1fb356]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.2} />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 3-Column Strip (Email | Office Address | Working Hours) */}
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="ct-anim flex items-center justify-between gap-3 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_10px_28px_rgba(24,16,48,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1649b8]/30">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-[#eef2ff] text-[#1649b8]">
                    <Mail className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#6d677a] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="block break-all text-[13.5px] leading-snug font-bold text-[#111114] transition hover:text-[#1649b8]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", SITE_CONFIG.email)}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#5e596a] transition hover:border-black/30 hover:text-[#111114]"
                >
                  {copiedKey === "email" ? (
                    <Check className="h-3.5 w-3.5 text-[#15803d]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="ct-anim flex items-start gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_10px_28px_rgba(24,16,48,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1649b8]/30">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-[#eef2ff] text-[#1649b8]">
                  <MapPin className="h-5 w-5" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#6d677a] uppercase">
                    Office Location
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      SITE_CONFIG.address
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-[13px] leading-snug font-bold text-[#111114] transition hover:text-[#1649b8]"
                  >
                    {SITE_CONFIG.address}
                  </a>
                </div>
              </div>

              <div className="ct-anim flex items-center gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_10px_28px_rgba(24,16,48,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1649b8]/30">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-[#eef2ff] text-[#1649b8]">
                  <Clock className="h-5 w-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#6d677a] uppercase">
                    Office Timings
                  </p>
                  <p className="mt-0.5 text-[14px] leading-snug font-bold text-[#111114]">
                    {SITE_CONFIG.officeHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Social Channels — Instagram, Facebook, TikTok, LinkedIn (Real Official Brand Icons & Colors) */}
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#1649b8] uppercase">
              Social Channels
            </p>
            <h2 className="mt-1.5 text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em] text-[#111114]">
              Follow Tradify International
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {SOCIAL_ACCOUNTS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-anim group flex items-center justify-between gap-4 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_12px_28px_rgba(24,16,48,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1649b8]/30 hover:shadow-[0_20px_42px_rgba(22,73,184,0.1)]"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-[0_6px_16px_rgba(17,17,20,0.14)] transition-transform duration-300 group-hover:scale-105"
                      style={{ background: social.bg }}
                    >
                      {social.icon}
                    </span>
                    <div>
                      <p className="text-[16px] font-bold tracking-[-0.015em] text-[#111114]">
                        {social.name}
                      </p>
                      <p className="text-[12.5px] font-medium text-[#5e596a]">
                        {social.handle}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-[#faf9fc] text-[#111114] transition-all duration-300 group-hover:border-transparent group-hover:bg-[#1649b8] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* 3. Dark Subscribe Box — Dedicated class so Courses page stays untouched */}
          <div className="ct-anim contact-sub-ring">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#140e28] via-[#1c1438] to-[#27164d] p-6 text-white sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-[#6d28d9]/25 blur-[90px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-[#9333ea]/22 blur-[90px]"
              />
              <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="text-[11px] font-bold tracking-[0.24em] text-[#f472b6] uppercase">
                    Newsletter
                  </p>
                  <h2 className="mt-1.5 text-[clamp(1.65rem,3.2vw,2.4rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white">
                    Subscribe for{" "}
                    <span className="tradify-word-gradient-dark">exclusive updates.</span>
                  </h2>
                  <p className="mt-2 text-[13.5px] text-white/65">
                    Launches, institute cohorts, workshops &amp; insights. Zero spam.
                  </p>
                </div>
                <form onSubmit={handleSubscribe} noValidate className="lg:col-span-6">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <label htmlFor="contact-subscribe-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="contact-subscribe-email"
                      type="email"
                      required
                      value={subEmail}
                      onChange={(e) => {
                        setSubEmail(e.target.value);
                        if (subStatus !== "idle") setSubStatus("idle");
                      }}
                      placeholder="Enter your email address"
                      className="flex-1 rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 text-[14px] text-white placeholder:text-white/40 outline-none focus:border-[#60a5fa]"
                    />
                    <button
                      type="submit"
                      disabled={subStatus === "loading"}
                      className="tradify-btn-gradient inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-[14px] font-bold text-white shadow-[0_10px_28px_rgba(201,21,127,0.3)] transition hover:opacity-95 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{subStatus === "loading" ? "..." : "Subscribe"}</span>
                    </button>
                  </div>
                  {subMessage && (
                    <p
                      role="status"
                      className={cn(
                        "mt-2.5 text-[13px] font-medium",
                        subStatus === "error"
                          ? "text-rose-300"
                          : "inline-flex items-center gap-1.5 text-emerald-300"
                      )}
                    >
                      {subStatus !== "error" && <Check className="h-4 w-4" aria-hidden="true" />}
                      <span>{subMessage}</span>
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
