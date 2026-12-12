"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";
import { useTheme } from "./ThemeProvider";

export function WorkStudioFeatureSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="behind-the-work"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="work" className="opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionEyebrow label="Behind The Work" />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              Every project built with{" "}
              <span className="text-[var(--bn-gold)]">
                hands-on direction.
              </span>
            </h2>

            <div className="mt-7 space-y-5">
              <p className="text-base leading-[1.8] text-[var(--bn-text-secondary)] sm:text-lg">
                Whether we are launching a responsive healthcare website, structuring on-page SEO, managing a monthly social grid, or cutting Shorts, Reels, and AI videos, every deliverable stays connected to the business goal behind it.
              </p>
              <p className="text-base leading-[1.8] text-[var(--bn-text-secondary)] sm:text-lg">
                You work directly with the studio leadership overseeing strategy, design, and final quality—so nothing gets lost between planning and execution.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                  isLight
                    ? "bg-[#141310] text-[#FAF8F4] shadow-[0_12px_28px_rgba(20,19,16,0.14)] hover:bg-[#B88918] hover:text-[#141310]"
                    : "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#E3BE48]"
                }`}
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] px-6 py-3.5 text-sm font-semibold text-[var(--bn-text)] transition-all hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
              >
                <span>Explore Packages</span>
                <ArrowRight
                  className="h-4 w-4 text-[var(--bn-gold)]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group relative mx-auto w-full max-w-[440px] overflow-hidden rounded-3xl border border-[var(--bn-gold-border)] bg-[#11110F] lg:ml-auto lg:mr-0"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/work/work-studio-portrait.jpg"
                  alt="Brands Nerve founder seated in the studio lounge"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-black/10"
              />
            </div>
          </div>
        </div>
      </div>

      <SectionDivider delaySeconds={2.2} />
    </section>
  );
}
