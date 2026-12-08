import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { SectionDivider } from "@/components/SectionDivider";
import { CONTACT_COPY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Tell us where you want to go. Start a conversation with Brand Nerve about your brand, website, or digital growth.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" breadcrumb="Contact" />

      <section className="relative bg-[#0A0A0A] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/90">
                <img
                  src="/images/icons/sub-title-shape.png"
                  alt=""
                  className="h-3.5 w-3.5 object-contain"
                />
                <span>Contact</span>
              </div>

              <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {CONTACT_COPY.headingLead}{" "}
                <span className="text-[#D4AF37]">
                  {CONTACT_COPY.headingAccent}
                </span>
              </h2>

              <p className="mt-6 text-lg leading-[1.75] text-[#D0D0CC]">
                {CONTACT_COPY.body}
              </p>

              <p className="mt-4 text-base leading-[1.7] text-[#A8A8A2]">
                {CONTACT_COPY.smallLine}
              </p>

              <div className="mt-8 space-y-3.5 border-t border-white/8 pt-6">
                {CONTACT_COPY.pillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="flex items-baseline gap-3.5 text-[15px] leading-relaxed text-[#D0D0CC]"
                  >
                    <span className="shrink-0 text-[13px] font-bold text-[#D4AF37]">
                      {pillar.number}
                    </span>
                    <span>{pillar.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
        </div>
        <SectionDivider delaySeconds={1.8} />
      </section>
    </>
  );
}
