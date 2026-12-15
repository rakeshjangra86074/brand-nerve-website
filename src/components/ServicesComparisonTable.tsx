import Link from "next/link";
import { SERVICES, SERVICES_PRICING_NOTE } from "@/lib/site-data";
import { SectionEyebrow } from "./SectionEyebrow";

export function ServicesComparisonTable() {
  return (
    <section
      id="pricing-comparison"
      aria-labelledby="pricing-comparison-heading"
      className="relative bg-[var(--bn-bg)] py-16 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="max-w-3xl">
          <SectionEyebrow label="Quick Comparison · INR Packages" />
          <h2
            id="pricing-comparison-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-[var(--bn-text)] sm:text-4xl"
          >
            Compare Brands Nerve services{" "}
            <span className="text-[var(--bn-gold)]">at a glance.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--bn-text-secondary)]">
            Brands Nerve offers seven core digital growth services in Gurugram,
            India and worldwide, with transparent starting INR pricing and
            clearly scoped deliverables before work begins.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)]/90 shadow-sm">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <caption className="sr-only">
              Brands Nerve Digital Growth Services, Starting Prices in INR,
              Core Deliverables, and Ideal Clients
            </caption>
            <thead>
              <tr className="border-b border-[var(--bn-border)] bg-[var(--bn-surface)]/80 text-xs font-bold uppercase tracking-[0.12em] text-[var(--bn-gold)]">
                <th scope="col" className="px-6 py-4">
                  Service
                </th>
                <th scope="col" className="px-6 py-4">
                  Starting Package
                </th>
                <th scope="col" className="px-6 py-4">
                  Starting Price (INR)
                </th>
                <th scope="col" className="px-6 py-4">
                  Key Deliverables
                </th>
                <th scope="col" className="px-6 py-4">
                  Best For
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--bn-border)] text-sm text-[var(--bn-text-secondary)]">
              {SERVICES.map((service) => (
                <tr
                  key={service.slug}
                  className="transition-colors hover:bg-[var(--bn-gold-soft)]/30"
                >
                  <th
                    scope="row"
                    className="px-6 py-4 font-semibold text-[var(--bn-text)]"
                  >
                    <Link
                      href={`/services#${service.slug}`}
                      className="hover:text-[var(--bn-gold)] hover:underline"
                    >
                      {service.title}
                    </Link>
                  </th>
                  <td className="px-6 py-4 font-medium text-[var(--bn-text)]">
                    {service.packageName}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-bold text-[var(--bn-gold)]">
                    {service.startingPrice}
                    {service.priceSuffix ? ` ${service.priceSuffix}` : ""}
                  </td>
                  <td className="px-6 py-4">
                    {service.deliverables.slice(0, 3).join(" · ")}
                  </td>
                  <td className="px-6 py-4">{service.idealClients}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[var(--bn-subtle)]">
          {SERVICES_PRICING_NOTE}
        </p>
      </div>
    </section>
  );
}
