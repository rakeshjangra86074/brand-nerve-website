"use client";

import Link from "next/link";
import { Fragment, useRef, useState, type PointerEvent } from "react";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_COPY,
  FOOTER_LINKS,
  HERO_COPY,
  NAV_LINKS,
  SERVICES,
  SITE_BRAND,
  SOCIAL_LINKS,
} from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";

export function Footer() {
  const year = new Date().getFullYear();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const [wordmarkActive, setWordmarkActive] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleWordmarkMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    if (!wordmarkActive) setWordmarkActive(true);
  };

  return (
    <footer className="relative overflow-hidden bg-[var(--bn-footer-bg)] pt-20 pb-8 transition-colors duration-300 sm:pt-24">
      {/* Subtle ambient golden glow at top center */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-1/2 h-64 w-[min(92vw,760px)] -translate-x-1/2 rounded-full blur-[110px] ${
          isLight ? "bg-[#C89922]/[0.12]" : "bg-[#D4AF37]/[0.06]"
        }`}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Main multi-column footer grid */}
        <div className="grid gap-10 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand summary & primary action */}
          <div className="sm:col-span-2 lg:col-span-4">
            <BrandLogo variant="stacked" />
            <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.8] text-[var(--bn-muted)]">
              {FOOTER_COPY.description}
            </p>
            <p className="mt-4 text-xs font-medium tracking-[0.04em] text-[var(--bn-subtle)]">
              {HERO_COPY.smallLine}
            </p>
            <div className="mt-7">
              <Link
                href="/contact"
                className={`group inline-flex items-center gap-2.5 rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                  isLight
                    ? "border-[#141310] bg-[#141310] text-[#FAF8F4] hover:border-[#B88918] hover:bg-[#B88918] hover:text-[#141310]"
                    : "border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F4DC8B] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A]"
                }`}
              >
                <span>Let’s Discuss Your Project</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="sm:col-span-1 lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
              Explore
            </h2>
            <ul className="mt-5 space-y-3.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[15px] text-[var(--bn-text-secondary)] transition-colors hover:text-[var(--bn-gold)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-transparent transition-colors group-hover:bg-[var(--bn-gold)]"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          {/* Column 3: Capabilities */}
          <div className="sm:col-span-1 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
              Capabilities
            </h2>
            <ul className="mt-5 space-y-3.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="group inline-flex items-center gap-2 text-[15px] text-[var(--bn-text-secondary)] transition-colors hover:text-[var(--bn-gold)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-transparent transition-colors group-hover:bg-[var(--bn-gold)]"
                    />
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="sm:col-span-1 lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
              Contact
            </h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={SITE_BRAND.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-[15px] font-medium text-[var(--bn-text-secondary)] transition-colors hover:text-[var(--bn-gold)]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[var(--bn-gold)]"
                    aria-hidden="true"
                  />
                  <span>{SITE_BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_BRAND.emailHref}
                  className="group inline-flex items-center gap-2.5 text-[15px] font-medium text-[var(--bn-text-secondary)] transition-colors hover:text-[var(--bn-gold)]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[var(--bn-gold)]"
                    aria-hidden="true"
                  />
                  <span className="break-all">{SITE_BRAND.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[var(--bn-muted)]">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--bn-gold)]"
                  aria-hidden="true"
                />
                <span>{SITE_BRAND.address}</span>
              </li>
            </ul>

            <div className="mt-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--bn-gold)]">
                Follow Us
              </h3>
              <div className="mt-3.5 flex items-center gap-3">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Brands Nerve on ${item.label}`}
                    title={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)]/80 text-[var(--bn-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
                  >
                    {item.id === "instagram" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.85"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4.5 w-4.5"
                        aria-hidden="true"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="5.2" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                    {item.id === "facebook" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-4.5 w-4.5"
                        aria-hidden="true"
                      >
                        <path d="M13.5 21v-7.5h2.52l.38-2.92H13.5V8.72c0-.85.24-1.43 1.46-1.43h1.56V4.68A20.8 20.8 0 0 0 14.25 4.56c-2.25 0-3.79 1.37-3.79 3.9v2.12H7.9v2.92h2.56V21h3.04Z" />
                      </svg>
                    )}
                    {item.id === "youtube" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-4.5 w-4.5"
                        aria-hidden="true"
                      >
                        <rect
                          x="2.2"
                          y="4.8"
                          width="19.6"
                          height="14.4"
                          rx="4.2"
                          stroke="currentColor"
                          strokeWidth="1.85"
                        />
                        <path d="M10.2 9.1L15.6 12L10.2 14.9V9.1Z" fill="currentColor" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 5: Back to top control */}
          <div className="flex items-start sm:col-span-1 sm:justify-end lg:col-span-1 lg:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)]/75 text-[var(--bn-text)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
            >
              <ArrowUp
                className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Interactive Architectural BRAND NERVE Wordmark with Cursor-Tracking Gold Spotlight */}
        <div
          ref={wordmarkRef}
          onPointerMove={handleWordmarkMove}
          onPointerEnter={handleWordmarkMove}
          onPointerLeave={() => setWordmarkActive(false)}
          className="relative cursor-default select-none overflow-hidden border-t border-[var(--bn-border)] text-center"
        >
          <div
            aria-hidden="true"
            className={`bn-footer-wordmark-aura pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              wordmarkActive ? "opacity-100" : "opacity-0"
            }`}
          />
          <p className="bn-footer-wordmark-base relative w-full py-8 text-[clamp(2.75rem,10vw,9.25rem)] font-extrabold uppercase leading-[0.9] tracking-[0.12em] sm:py-10">
            BRANDS NERVE
          </p>
          <p
            aria-hidden="true"
            className={`bn-footer-wordmark-glow pointer-events-none absolute inset-0 w-full py-8 text-[clamp(2.75rem,10vw,9.25rem)] font-extrabold uppercase leading-[0.9] tracking-[0.12em] transition-opacity duration-300 sm:py-10 ${
              wordmarkActive ? "opacity-100" : "opacity-0"
            }`}
          >
            BRANDS NERVE
          </p>
        </div>

        {/* Bottom bar with copyright and required links */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--bn-border)] pt-7 text-sm sm:flex-row">
          <div className="text-[var(--bn-subtle)]">
            &copy; {year} Brands Nerve. All Rights Reserved.
          </div>

          <nav
            aria-label="Footer legal and quick links"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            {FOOTER_LINKS.map((link, index) => (
              <Fragment key={link.label}>
                <Link
                  href={link.href}
                  className="text-[var(--bn-muted)] transition-colors hover:text-[var(--bn-gold)]"
                >
                  {link.label}
                </Link>
                {index < FOOTER_LINKS.length - 1 && (
                  <span aria-hidden="true" className="text-[var(--bn-gold)]/55">
                    &middot;
                  </span>
                )}
              </Fragment>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
