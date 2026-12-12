"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { FAQ_ITEMS, FAQ_SECTION_COPY } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";

interface FaqSectionProps {
  surface?: "bg" | "surface";
}

export function FaqSection({ surface = "surface" }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className={`relative overflow-hidden py-20 transition-colors duration-300 sm:py-28 ${
        surface === "surface" ? "bg-[var(--bn-surface)]" : "bg-[var(--bn-bg)]"
      }`}
    >
      <Section3DScene variant="why" className="opacity-55" />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionEyebrow label={FAQ_SECTION_COPY.eyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.7rem]">
              {FAQ_SECTION_COPY.headingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {FAQ_SECTION_COPY.headingAccent}
              </span>
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-[1.75] text-[var(--bn-muted)] sm:text-[17px]">
              {FAQ_SECTION_COPY.intro}
            </p>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] px-6 py-3 text-sm font-semibold text-[var(--bn-text)] shadow-sm transition-all hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
              >
                <span>Ask a specific question</span>
                <ArrowRight
                  className="h-4 w-4 text-[var(--bn-gold)]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  style={{ boxShadow: "var(--bn-card-shadow)" }}
                  className={`overflow-hidden rounded-[20px] border transition-colors duration-200 ${
                    isOpen
                      ? "border-[var(--bn-gold)]/70 bg-[var(--bn-card)]"
                      : "border-[var(--bn-border)] bg-[var(--bn-card)]/90 hover:border-[var(--bn-gold)]/45"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span className="text-xs font-bold tracking-[0.12em] text-[var(--bn-gold)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base font-semibold leading-snug text-[var(--bn-text)] sm:text-[17px]">
                          {item.question}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[var(--bn-gold)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      className="border-t border-[var(--bn-border)] px-6 pt-4 pb-5"
                    >
                      <p className="text-[15px] leading-[1.75] text-[var(--bn-muted)]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <SectionDivider delaySeconds={2.2} />
    </section>
  );
}
