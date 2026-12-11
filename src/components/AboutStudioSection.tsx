"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ABOUT_PAGE_COPY } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";
import { useTheme } from "./ThemeProvider";

export function AboutStudioSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="about-studio"
      className="relative overflow-hidden bg-[var(--bn-surface)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="about" className="opacity-75" />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Studio Story + Action Row */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionEyebrow label={ABOUT_PAGE_COPY.studioEyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {ABOUT_PAGE_COPY.studioHeadingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {ABOUT_PAGE_COPY.studioHeadingAccent}
              </span>
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                  isLight
                    ? "bg-[#141310] text-[#FAF8F4] shadow-[0_12px_28px_rgba(20,19,16,0.14)] hover:bg-[#B88918] hover:text-[#141310]"
                    : "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#E3BE48]"
                }`}
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] px-6 py-3.5 text-sm font-semibold text-[var(--bn-text)] transition-all hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
              >
                <span>View Our Work</span>
                <ArrowRight
                  className="h-4 w-4 text-[var(--bn-gold)]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6 lg:col-start-7">
            {ABOUT_PAGE_COPY.storyParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.82] text-[var(--bn-text-secondary)] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* 4 Studio Principles */}
        <div className="mt-16 border-t border-[var(--bn-border)] pt-14 sm:mt-20 sm:pt-16">
          <div className="mb-8">
            <SectionEyebrow label={ABOUT_PAGE_COPY.principlesHeading} />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_PAGE_COPY.principles.map((item) => (
              <div
                key={item.number}
                style={{ boxShadow: "var(--bn-card-shadow)" }}
                className="flex h-full flex-col rounded-[20px] border border-[var(--bn-border)] bg-[var(--bn-card)]/95 p-6 backdrop-blur-xs transition-all duration-300 hover:border-[var(--bn-gold)]/55 sm:p-7"
              >
                <span className="text-sm font-bold tracking-[0.12em] text-[var(--bn-gold)]">
                  {item.number}
                </span>
                <h4 className="mt-3 text-xl font-semibold leading-snug text-[var(--bn-text)]">
                  {item.title}
                </h4>
                <p className="mt-3 text-[15px] leading-[1.7] text-[var(--bn-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* What We Bring Together */}
        <div className="mt-12 rounded-[24px] border border-[var(--bn-gold-border)]/70 bg-[var(--bn-card)] p-7 sm:p-9">
          <div className="mb-6">
            <SectionEyebrow label={ABOUT_PAGE_COPY.focusEyebrow} />
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {ABOUT_PAGE_COPY.focusItems.map((focus) => (
              <div
                key={focus.title}
                className="border-t border-[var(--bn-border)] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6 first:border-t-0 first:pt-0 md:first:border-l-0 md:first:pl-0"
              >
                <h4 className="text-lg font-semibold text-[var(--bn-text)]">
                  {focus.title}
                </h4>
                <p className="mt-2 text-[15px] leading-[1.7] text-[var(--bn-muted)]">
                  {focus.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionDivider delaySeconds={1.0} />
    </section>
  );
}
