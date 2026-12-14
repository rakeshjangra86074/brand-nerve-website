import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_SERVICES_OVERVIEW_COPY, SERVICES } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";

interface HomeServicesOverviewSectionProps {
  surface?: "bg" | "surface";
}

export function HomeServicesOverviewSection({
  surface = "bg",
}: HomeServicesOverviewSectionProps) {
  return (
    <section
      id="services-overview"
      className={`relative overflow-hidden py-20 transition-colors duration-300 sm:py-28 ${
        surface === "surface" ? "bg-[var(--bn-surface)]" : "bg-[var(--bn-bg)]"
      }`}
    >
      <Section3DScene variant="services" className="opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow label={HOME_SERVICES_OVERVIEW_COPY.eyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {HOME_SERVICES_OVERVIEW_COPY.headingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {HOME_SERVICES_OVERVIEW_COPY.headingAccent}
              </span>
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-[var(--bn-muted)] sm:text-[17px]">
              {HOME_SERVICES_OVERVIEW_COPY.intro}
            </p>
          </div>

          <div className="self-start lg:self-end">
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] px-6 py-3 text-sm font-semibold text-[var(--bn-text)] shadow-sm transition-all hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
            >
              <span>View Packages &amp; Pricing</span>
              <ArrowRight
                className="h-4 w-4 text-[var(--bn-gold)]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group flex w-full flex-col rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)]/95 p-6 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60 sm:p-7 md:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3 py-1 text-xs font-bold tracking-[0.12em] text-[var(--bn-gold)]">
                  {service.number}
                </span>
                <span className="text-xs font-semibold text-[var(--bn-subtle)]">
                  From {service.startingPrice}
                  {service.priceSuffix ? ` / ${service.priceSuffix.replace("per ", "")}` : ""}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold leading-snug text-[var(--bn-text)]">
                {service.title}
              </h3>

              <p className="mt-2.5 text-[15px] font-medium leading-[1.6] text-[var(--bn-text-secondary)]">
                {service.valueProposition}
              </p>

              <p className="mt-2.5 flex-grow text-sm leading-[1.7] text-[var(--bn-muted)]">
                {service.shortExplanation}
              </p>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--bn-border)] pt-4">
                <Link
                  href={`/services#${service.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bn-text)] transition-colors hover:text-[var(--bn-gold)]"
                >
                  <span>{service.overviewCtaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[var(--bn-gold)] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="text-xs font-semibold text-[var(--bn-subtle)] underline-offset-4 hover:text-[var(--bn-gold)] hover:underline"
                >
                  Enquire
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <SectionDivider delaySeconds={1.6} />
    </section>
  );
}
