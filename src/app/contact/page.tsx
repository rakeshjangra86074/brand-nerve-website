import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { SectionDivider } from "@/components/SectionDivider";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { Section3DScene } from "@/components/Section3DScene";
import { CONTACT_COPY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us — Start Your Digital Project",
  description:
    "Have a website, SEO, social media, content, video editing, or AI video project in mind? Share your goals and start a conversation with Brand Nerve.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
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
