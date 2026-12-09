"use client";

import Link from "next/link";
import { CONTACT_COPY } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { Section3DScene } from "./Section3DScene";
import { useTheme } from "./ThemeProvider";

export function ContactCtaSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="contact"
      className="relative bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          style={{ boxShadow: "var(--bn-card-shadow)" }}
          className={`relative overflow-hidden rounded-[28px] border p-8 sm:p-12 lg:p-16 ${
            isLight
              ? "border-[#B88918]/30 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.2),transparent_58%),#FFFFFF]"
              : "border-[#D4AF37]/30 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_55%),#131311]"
          }`}
        >
          <Section3DScene variant="cta" className="opacity-75" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--bn-gold)]">
                <img
                  src="/images/icons/sub-title-shape.png"
                  alt=""
                  className="h-3.5 w-3.5 object-contain"
                />
                <span>{CONTACT_COPY.eyebrow}</span>
              </div>

              <h2 className="mt-5 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-5xl">
                {CONTACT_COPY.heading}
              </h2>

              <p className="mt-4 text-base leading-[1.7] text-[var(--bn-text-secondary)] sm:text-lg">
                {CONTACT_COPY.body}
              </p>

              <p className="mt-3 text-[15px] leading-relaxed text-[var(--bn-subtle)]">
                {CONTACT_COPY.smallLine}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-full px-8 py-4 text-[15px] font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                  isLight
                    ? "bg-[#141310] text-[#FAF8F4] shadow-[0_14px_30px_rgba(20,19,16,0.16)] hover:bg-[#B88918] hover:text-[#141310]"
                    : "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#E3BE48] hover:shadow-[0_12px_30px_rgba(212,175,55,0.25)]"
                }`}
              >
                {CONTACT_COPY.buttonLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <SectionDivider delaySeconds={2.0} />
    </section>
  );
}
