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
      className="relative overflow-hidden bg-[#0A0A0A] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: "url('/images/icons/section-bg-shape17.png')" }}
      />
      <Section3DScene variant="why" className="opacity-70" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/90">
              <img
                src="/images/icons/sub-title-shape.png"
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
              <span>{WHY_COPY.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              {WHY_COPY.headingLead}{" "}
              <span className="text-[#D4AF37]">{WHY_COPY.headingAccent}</span>
            </h2>

            <div className="mt-7 space-y-5">
              {WHY_COPY.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-[1.8] text-[#D0D0CC] sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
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
            <div className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-[#11110F] shadow-[0_24px_65px_rgba(0,0,0,0.6)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/home/why-architecture.jpg?v=2"
                  alt="Creative strategists collaborating in a dark and gold studio while reviewing a digital brand presentation"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/8 rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>
      <SectionDivider delaySeconds={1.2} />
    </section>
  );
}
