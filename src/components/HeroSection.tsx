"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HERO_COPY } from "@/lib/site-data";
import { HeroSolarSystem } from "./HeroSolarSystem";
import { SectionDivider } from "./SectionDivider";
import { useTheme } from "./ThemeProvider";

export function HeroSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[var(--bn-bg)] pt-24 pb-8 transition-colors duration-300 sm:pt-28 sm:pb-10">
      {isLight ? (
        <>
          {/* Warm champagne-ivory editorial atmosphere weighted toward the right sun */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_74%_44%,rgba(212,175,55,0.22)_0%,rgba(212,175,55,0.07)_34%,transparent_64%),linear-gradient(180deg,#FAF8F4_0%,#F6F2E9_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 z-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[120px]"
          />
        </>
      ) : (
        <>
          {/* Premium 3D studio-lit obsidian & gold background for Dark Mode */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <img
              src="/images/banner/hero-3d-gold.jpg"
              alt=""
              className="bn-hero-3d-img h-full w-full object-cover object-right opacity-40"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.78)_48%,rgba(10,10,10,0.58)_100%),linear-gradient(180deg,rgba(10,10,10,0.55)_0%,rgba(10,10,10,0.16)_35%,rgba(10,10,10,0.94)_100%)]"
          />
        </>
      )}

      {/* Main Two-Column Hero: Left Copy + Right Dedicated Free Space for 3D Solar System */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Hero Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--bn-gold)] backdrop-blur-sm sm:text-xs">
              <img
                src="/images/icons/sub-title-shape.png"
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
              <span>{HERO_COPY.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-[var(--bn-text)] sm:text-5xl xl:text-[3.95rem]">
              {HERO_COPY.headlineLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {HERO_COPY.headlineAccent}
              </span>
            </h1>

            <div className="mt-6 max-w-[50ch] space-y-3.5 text-base leading-[1.72] text-[var(--bn-text-secondary)] sm:text-[17px]">
              {HERO_COPY.supportingParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7">
              <Link
                href={HERO_COPY.primaryCta.href}
                className={`inline-flex items-center justify-center rounded-full px-8 py-4 text-[15px] font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                  isLight
                    ? "bg-[#141310] text-[#FAF8F4] shadow-[0_14px_30px_rgba(20,19,16,0.16)] hover:bg-[#B88918] hover:text-[#141310]"
                    : "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#E3BE48] hover:shadow-[0_12px_30px_rgba(212,175,55,0.25)]"
                }`}
              >
                {HERO_COPY.primaryCta.label}
              </Link>

              <Link
                href={HERO_COPY.secondaryLink.href}
                className="group inline-flex items-center gap-2.5 border-b border-[var(--bn-border)] py-2.5 text-[15px] font-semibold text-[var(--bn-text)] transition-colors hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
              >
                <span>{HERO_COPY.secondaryLink.label}</span>
                <ArrowRight
                  className="h-4 w-4 text-[var(--bn-gold)] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <p className="mt-9 border-t border-[var(--bn-border)] pt-5 text-sm tracking-[0.02em] text-[var(--bn-subtle)]">
              {HERO_COPY.smallLine}
            </p>
          </div>

          {/* Right column: Dedicated full free space for 3D Sun, Planets & Marketing Icons */}
          <div className="flex w-full items-center justify-center lg:col-span-7">
            <HeroSolarSystem />
          </div>
        </div>
      </div>

      {/* Downward scroll cue */}
      <div className="relative z-10 mt-6 flex justify-center lg:mt-4">
        <a
          href="#intro"
          aria-label="Scroll to introduction"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)]/80 text-[var(--bn-text)] shadow-sm backdrop-blur-sm transition-all duration-200 hover:translate-y-1 hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
        >
          <ArrowDown className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>

      <SectionDivider delaySeconds={0} />
    </section>
  );
}
