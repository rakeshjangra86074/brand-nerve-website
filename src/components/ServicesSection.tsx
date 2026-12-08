import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES, SERVICES_SECTION_COPY } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";

interface ServicesSectionProps {
  showExploreButton?: boolean;
}

export function ServicesSection({
  showExploreButton = false,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0A0A0A] py-20 sm:py-28"
    >
      <img
        src="/images/icons/shape-style24.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-28 w-[420px] opacity-25"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 grid items-end gap-8 lg:mb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/90">
              <img
                src="/images/icons/sub-title-shape.png"
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
              <span>{SERVICES_SECTION_COPY.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              {SERVICES_SECTION_COPY.headingLead}{" "}
              <span className="text-[#D4AF37]">
                {SERVICES_SECTION_COPY.headingAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.72] text-[#C8C8C4] sm:text-[17px]">
              {SERVICES_SECTION_COPY.intro}
            </p>
            {showExploreButton && (
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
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

        <div className="grid gap-6 md:grid-cols-6">
          {SERVICES.map((service, index) => {
            const spanClass =
              index < 3
                ? "md:col-span-3 lg:col-span-2"
                : index === 3
                ? "md:col-span-3 lg:col-span-3"
                : "md:col-span-6 lg:col-span-3";

            return (
              <article
                key={service.slug}
                id={service.slug}
                className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/8 bg-[#131311] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#171613] ${spanClass}`}
              >
                <div className="relative aspect-[16/9.5] w-full overflow-hidden border-b border-white/8 bg-[#0A0A0A]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131311]/70 via-transparent to-transparent"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#0A0A0A]/80 px-3 py-1 text-xs font-bold tracking-[0.12em] text-[#D4AF37] backdrop-blur-sm">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-grow flex-col p-7 sm:p-8">
                  <h3 className="text-2xl font-semibold leading-snug text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3.5 flex-grow text-base leading-[1.72] text-[#C4C4BF]">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[#D4AF37]"
                  >
                    <span>Start a conversation</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <SectionDivider delaySeconds={2.4} />
    </section>
  );
}
