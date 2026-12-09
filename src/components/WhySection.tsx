import Link from "next/link";
import { WHY_COPY } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { Section3DScene } from "./Section3DScene";

interface WhySectionProps {
  ctaLabel?: string;
  ctaHref?: string;
}

export function WhySection({
  ctaLabel = "About Brand Nerve",
  ctaHref = "/about",
}: WhySectionProps) {
  return (
    <section
      id="why-brand-nerve"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="why" className="opacity-70" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--bn-text)]/85">
              <img
                src="/images/icons/sub-title-shape.png"
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
              <span>{WHY_COPY.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {WHY_COPY.headingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {WHY_COPY.headingAccent}
              </span>
            </h2>

            <div className="mt-7 space-y-5">
              {WHY_COPY.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-[1.8] text-[var(--bn-text-secondary)] sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] px-6 py-3 text-sm font-semibold text-[var(--bn-text)] shadow-sm transition-all hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
              >
                <span>{ctaLabel}</span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#D4AF37]"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group relative overflow-hidden rounded-3xl border border-[var(--bn-gold-border)] bg-[#11110F]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/home/why-architecture.jpg?v=2"
                  alt="Creative strategists collaborating in a dark and gold studio while reviewing a digital brand presentation"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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
      <SectionDivider delaySeconds={1.2} />
    </section>
  );
}
