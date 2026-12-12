import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  SERVICES,
  SERVICES_PRICING_NOTE,
  SERVICES_SECTION_COPY,
} from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";

interface ServicesSectionProps {
  showExploreButton?: boolean;
}

export function ServicesSection({
  showExploreButton = false,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="services" className="opacity-75" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="mb-12 grid items-end gap-8 lg:mb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionEyebrow label={SERVICES_SECTION_COPY.eyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {SERVICES_SECTION_COPY.headingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {SERVICES_SECTION_COPY.headingAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.72] text-[var(--bn-muted)] sm:text-[17px]">
              {SERVICES_SECTION_COPY.intro}
            </p>
            {showExploreButton && (
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] px-6 py-3 text-sm font-semibold text-[var(--bn-text)] transition-all hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
              >
                <span>Explore Services</span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#D4AF37]"
                />
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {SERVICES.map((service) => {
            const spanClass = "md:col-span-3 lg:col-span-2";

            return (
              <article
                key={service.slug}
                id={service.slug}
                style={{ boxShadow: "var(--bn-card-shadow)" }}
                className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60 ${spanClass}`}
              >
                <div className="relative aspect-[16/9.5] w-full overflow-hidden border-b border-[var(--bn-border)] bg-[#0A0A0A]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center rounded-full border border-[#D4AF37]/45 bg-[#141310]/85 px-3 py-1 text-xs font-bold tracking-[0.12em] text-[#F4DC8B] backdrop-blur-sm">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-grow flex-col p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold leading-snug text-[var(--bn-text)]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.7] text-[var(--bn-muted)] sm:text-base">
                    {service.description}
                  </p>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--bn-text-secondary)]">
                    <span className="font-semibold text-[var(--bn-gold)]">
                      Solves:
                    </span>{" "}
                    {service.problemSolved}
                  </p>

                  {/* Package Name & Starting Price */}
                  <div className="mt-5 rounded-2xl border border-[var(--bn-gold-border)]/70 bg-[var(--bn-gold-soft)] px-4 py-3.5">
                    <div className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--bn-gold)]">
                      {service.packageName}
                    </div>
                    <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-xs font-medium text-[var(--bn-subtle)]">
                        Starting at
                      </span>
                      <span className="text-xl font-bold tracking-tight text-[var(--bn-text)]">
                        {service.startingPrice}
                      </span>
                      {service.priceSuffix && (
                        <span className="text-sm font-medium text-[var(--bn-muted)]">
                          {service.priceSuffix}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* What's included deliverables list */}
                  <div className="mt-6 flex-grow border-t border-[var(--bn-border)] pt-5">
                    <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--bn-text)]/80">
                      What’s included
                    </h4>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[var(--bn-text-secondary)] sm:text-[15px]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bn-gold)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 border-t border-[var(--bn-border)]/70 pt-4">
                      <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--bn-text)]/75">
                        Key benefits
                      </h4>
                      <ul className="mt-2.5 space-y-1.5">
                        {service.keyBenefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="text-[13.5px] leading-relaxed text-[var(--bn-muted)]"
                          >
                            • {benefit}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-[13px] leading-relaxed text-[var(--bn-subtle)]">
                        <span className="font-semibold text-[var(--bn-text-secondary)]">
                          Ideal for:
                        </span>{" "}
                        {service.idealClients}
                      </p>
                    </div>

                    {service.note && (
                      <p className="mt-4 rounded-xl bg-[var(--bn-surface)] px-3.5 py-2.5 text-[13px] leading-relaxed text-[var(--bn-subtle)]">
                        <span className="font-semibold text-[var(--bn-muted)]">
                          Note:
                        </span>{" "}
                        {service.note}
                      </p>
                    )}
                  </div>

                  <div className="mt-7 border-t border-[var(--bn-border)] pt-5">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--bn-text)] transition-colors group-hover:text-[var(--bn-gold)]"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[var(--bn-gold)] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Starting Price Note */}
        <p className="mt-10 rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-surface)] px-6 py-4 text-sm leading-relaxed text-[var(--bn-muted)]">
          {SERVICES_PRICING_NOTE}
        </p>
      </div>
      <SectionDivider delaySeconds={2.4} />
    </section>
  );
}
