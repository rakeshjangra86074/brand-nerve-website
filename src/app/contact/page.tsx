import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { SectionDivider } from "@/components/SectionDivider";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { Section3DScene } from "@/components/Section3DScene";
import { JsonLd } from "@/components/StructuredData";
import { CONTACT_COPY, SITE_BRAND } from "@/lib/site-data";
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
  createPageMetadata,
} from "@/lib/seo";

const CONTACT_DESCRIPTION =
  "Have a website, SEO, social media, content, video editing, or AI video project in mind? Share your goals and start a conversation with Brands Nerve in Gurugram, India.";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us — Start Your Digital Project",
  description: CONTACT_DESCRIPTION,
  path: "/contact",
  keywords: [
    "Contact Brands Nerve",
    "Hire Digital Marketing Agency Gurugram",
    "Website Design Quote India",
    "SEO Consultation India",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd
        data={buildWebPageSchema({
          name: "Contact Brands Nerve",
          description: CONTACT_DESCRIPTION,
          path: "/contact",
          type: "ContactPage",
        })}
      />
      <PageHero
        title={CONTACT_COPY.heading}
        breadcrumb="Contact"
        eyebrow={CONTACT_COPY.eyebrow}
        subtitle={CONTACT_COPY.body}
      />

      <section className="relative overflow-hidden bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-28">
        <Section3DScene variant="contact" className="opacity-75" />
        <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionEyebrow label="Project Inquiry" />

              <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.75rem]">
                {CONTACT_COPY.headingLead}{" "}
                <span className="text-[var(--bn-gold)]">
                  {CONTACT_COPY.headingAccent}
                </span>
              </h2>

              <p className="mt-6 text-lg leading-[1.75] text-[var(--bn-text-secondary)]">
                {CONTACT_COPY.body}
              </p>

              <p className="mt-4 text-base leading-[1.7] text-[var(--bn-subtle)]">
                {CONTACT_COPY.smallLine}
              </p>

              <div className="mt-8 space-y-3.5 border-t border-[var(--bn-border)] pt-6">
                {CONTACT_COPY.pillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="flex items-baseline gap-3.5 text-[15px] leading-relaxed text-[var(--bn-text-secondary)]"
                  >
                    <span className="shrink-0 text-[13px] font-bold text-[var(--bn-gold)]">
                      {pillar.number}
                    </span>
                    <span>{pillar.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-4 border-t border-[var(--bn-border)] pt-7 sm:grid-cols-2">
                <a
                  href={SITE_BRAND.phoneHref}
                  style={{ boxShadow: "var(--bn-card-shadow)" }}
                  className="group flex items-start gap-3.5 rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)]/90 p-4 transition-all hover:border-[var(--bn-gold)]/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] text-[var(--bn-gold)]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--bn-subtle)]">
                      Phone / Call
                    </div>
                    <div className="mt-1 text-[15px] font-semibold text-[var(--bn-text)] transition-colors group-hover:text-[var(--bn-gold)]">
                      {SITE_BRAND.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={SITE_BRAND.emailHref}
                  style={{ boxShadow: "var(--bn-card-shadow)" }}
                  className="group flex items-start gap-3.5 rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)]/90 p-4 transition-all hover:border-[var(--bn-gold)]/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] text-[var(--bn-gold)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--bn-subtle)]">
                      Email Us
                    </div>
                    <div className="mt-1 break-all text-[15px] font-semibold text-[var(--bn-text)] transition-colors group-hover:text-[var(--bn-gold)]">
                      {SITE_BRAND.email}
                    </div>
                  </div>
                </a>

                <div
                  style={{ boxShadow: "var(--bn-card-shadow)" }}
                  className="flex items-start gap-3.5 rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-card)]/90 p-4 sm:col-span-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] text-[var(--bn-gold)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--bn-subtle)]">
                      Office Address
                    </div>
                    <div className="mt-1 text-[14.5px] font-medium leading-snug text-[var(--bn-text)]">
                      {SITE_BRAND.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Suspense fallback={null}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
        <SectionDivider delaySeconds={1.8} />
      </section>
    </>
  );
}
