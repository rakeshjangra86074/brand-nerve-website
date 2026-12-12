"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS, TESTIMONIALS_COPY } from "@/lib/site-data";
import { Section3DScene } from "./Section3DScene";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { useTheme } from "./ThemeProvider";

interface TestimonialsSectionProps {
  surface?: "bg" | "surface";
}

export function TestimonialsSection({
  surface = "surface",
}: TestimonialsSectionProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  if (!active) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="testimonials"
      aria-label="Client Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className={`relative overflow-hidden py-20 transition-colors duration-300 sm:py-28 ${
        surface === "surface" ? "bg-[var(--bn-surface)]" : "bg-[var(--bn-bg)]"
      }`}
    >
      <Section3DScene variant="testimonials" className="opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Header Row */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow label={TESTIMONIALS_COPY.eyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {TESTIMONIALS_COPY.headingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {TESTIMONIALS_COPY.headingAccent}
              </span>
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-[var(--bn-muted)] sm:text-[17px]">
              {TESTIMONIALS_COPY.subtitle}
            </p>
          </div>

          {/* Slider Navigation Controls */}
          <div className="flex items-center gap-4 self-start lg:self-end">
            <span className="text-xs font-bold tracking-[0.18em] text-[var(--bn-subtle)]">
              <span className="text-[var(--bn-gold)]">{active.number}</span> /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text)] transition-all duration-200 hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text)] transition-all duration-200 hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Spotlight Slider + Interactive Client Selector */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Active Testimonial Spotlight Card */}
          <div
            style={{ boxShadow: "var(--bn-card-shadow)" }}
            className={`relative flex flex-col justify-between overflow-hidden rounded-[28px] border p-7 transition-colors duration-300 sm:p-10 lg:col-span-8 lg:p-12 ${
              isLight
                ? "border-[#B88918]/30 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_55%),#FFFFFF]"
                : "border-[#D4AF37]/28 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_55%),#131311]"
            }`}
          >
            {/* Subtle Oversized Quote Mark */}
            <Quote
              aria-hidden="true"
              className="pointer-events-none absolute top-7 right-7 h-20 w-20 text-[var(--bn-gold)] opacity-[0.09] sm:top-10 sm:right-10 sm:h-28 sm:w-28"
              strokeWidth={1.25}
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--bn-gold)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--bn-gold)]"
                  />
                  <span>{active.service}</span>
                </div>
                {!active.verified && (
                  <span className="inline-flex items-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-surface)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--bn-subtle)]">
                    Sample Placeholder · Replace with Verified Client Quote
                  </span>
                )}
              </div>

              <blockquote
                key={active.id}
                aria-live="polite"
                className="mt-7 text-xl font-medium leading-[1.6] tracking-[-0.01em] text-[var(--bn-text)] sm:text-2xl lg:text-[1.65rem]"
              >
                “{active.quote}”
              </blockquote>
              {!active.verified && (
                <p className="mt-4 text-xs text-[var(--bn-subtle)]">
                  {TESTIMONIALS_COPY.placeholderNotice}
                </p>
              )}
            </div>

            <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--bn-border)] pt-6">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-sm font-bold tracking-[0.08em] ${
                    isLight
                      ? "border-[#B88918]/45 bg-[#141310] text-[#F4DC8B]"
                      : "border-[#D4AF37]/45 bg-[#D4AF37]/15 text-[#E5C158]"
                  }`}
                >
                  {active.initials}
                </div>
                <div>
                  <div className="text-base font-semibold text-[var(--bn-text)]">
                    {active.name}
                  </div>
                  <div className="text-sm text-[var(--bn-muted)]">
                    {active.role}, {active.company}
                  </div>
                </div>
              </div>

              {/* Progress Dots */}
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Choose a testimonial"
              >
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show testimonial ${item.number} from ${item.name}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-7 bg-[var(--bn-gold)]"
                          : "w-2 bg-[var(--bn-border)] hover:bg-[var(--bn-gold)]/55"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Client List Selector */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    boxShadow: isActive ? "var(--bn-card-shadow)" : undefined,
                  }}
                  className={`group flex w-full items-center justify-between gap-4 rounded-[20px] border px-5 py-4 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[var(--bn-gold)] bg-[var(--bn-card)]"
                      : "border-[var(--bn-border)] bg-[var(--bn-card)]/65 hover:border-[var(--bn-gold)]/45 hover:bg-[var(--bn-card)]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs font-bold tracking-[0.08em] transition-colors ${
                        isActive
                          ? "border-[var(--bn-gold)] bg-[var(--bn-gold-soft)] text-[var(--bn-gold)]"
                          : "border-[var(--bn-border)] bg-[var(--bn-surface)] text-[var(--bn-subtle)] group-hover:text-[var(--bn-text)]"
                      }`}
                    >
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[15px] font-semibold text-[var(--bn-text)]">
                        {item.name}
                      </div>
                      <div className="truncate text-xs text-[var(--bn-muted)]">
                        {item.company} · {item.service}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-bold tracking-[0.12em] transition-colors ${
                      isActive
                        ? "text-[var(--bn-gold)]"
                        : "text-[var(--bn-subtle)] group-hover:text-[var(--bn-gold)]"
                    }`}
                  >
                    {item.number}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <SectionDivider delaySeconds={1.6} />
    </section>
  );
}
