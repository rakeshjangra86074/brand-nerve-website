import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HERO_COPY } from "@/lib/site-data";
import { HeroSolarSystem } from "./HeroSolarSystem";
import { SectionDivider } from "./SectionDivider";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0A0A0A] pt-32 pb-16 sm:pt-36 sm:pb-20">
      {/* Premium 3D studio-lit obsidian & gold background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src="/images/banner/hero-3d-gold.jpg"
          alt=""
          className="bn-hero-3d-img h-full w-full object-cover object-right opacity-45"
        />
      </div>

      {/* Balanced dark scrim so both hero copy and the 3D solar system pop cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.78)_48%,rgba(10,10,10,0.62)_100%),linear-gradient(180deg,rgba(10,10,10,0.6)_0%,rgba(10,10,10,0.18)_35%,rgba(10,10,10,0.94)_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-4">
          {/* Left column: Hero Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4AF37] backdrop-blur-sm sm:text-xs">
              <img
                src="/images/icons/sub-title-shape.png"
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
              <span>{HERO_COPY.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl xl:text-[3.95rem]">
              {HERO_COPY.headlineLead}{" "}
              <span className="text-[#D4AF37]">{HERO_COPY.headlineAccent}</span>
            </h1>

            <p className="mt-6 max-w-[50ch] text-base leading-[1.75] text-[#D8D8D4] sm:text-lg">
              {HERO_COPY.supportingText}
            </p>

            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7">
              <Link
                href={HERO_COPY.primaryCta.href}
                className="inline-flex items-center justify-center rounded-full bg-[#D4AF37] px-8 py-4 text-[15px] font-bold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E3BE48] hover:shadow-[0_12px_30px_rgba(212,175,55,0.25)]"
              >
                {HERO_COPY.primaryCta.label}
              </Link>

              <Link
                href={HERO_COPY.secondaryLink.href}
                className="group inline-flex items-center gap-2.5 border-b border-white/30 py-2.5 text-[15px] font-semibold text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <span>{HERO_COPY.secondaryLink.label}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <p className="mt-10 border-t border-white/12 pt-5 text-sm tracking-[0.02em] text-[#A8A8A2]">
              {HERO_COPY.smallLine}
            </p>
          </div>

          {/* Right column: Larger 3D Sun, Orbiting Planets & Rotating Marketing Tools shifted right */}
          <div className="flex justify-center lg:col-span-7 lg:justify-end lg:translate-x-8 xl:translate-x-14">
            <HeroSolarSystem />
          </div>
        </div>

        {/* Downward scroll cue */}
        <div className="mt-10 flex justify-center lg:mt-12">
          <a
            href="#intro"
            aria-label="Scroll to introduction"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/22 bg-[#121310]/75 text-white backdrop-blur-sm transition-all duration-200 hover:translate-y-1 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
          >
            <ArrowDown className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <SectionDivider delaySeconds={0} />
    </section>
  );
}
