import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesSection } from "@/components/ServicesSection";
import { ApproachSection } from "@/components/ApproachSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import {
  SERVICES_PAGE_APPROACH_COPY,
  SERVICES_PAGE_CTA_COPY,
  SERVICES_PAGE_HERO_COPY,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services — Website Design, SEO, Social, Performance Ads & Graphic Design",
  description:
    "Explore Brands Nerve services & starting INR pricing: Website Design (₹25,000), SEO (₹10,000/mo), Social Media (₹12,000/mo), Performance Marketing (₹12,000/mo), Content Writing (₹8,000), Graphic Design (₹5,000), Video Editing (₹1,500), and AI Videos (₹3,000).",
  keywords: [
    "Website Design Services",
    "SEO Services",
    "Social Media Marketing",
    "Performance Marketing",
    "Content Writing Services",
    "Graphic Design Services",
    "Video Editing Services",
    "AI Video Production",
  ],
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={SERVICES_PAGE_HERO_COPY.title}
        breadcrumb="Services"
        eyebrow={SERVICES_PAGE_HERO_COPY.eyebrow}
        subtitle={SERVICES_PAGE_HERO_COPY.subtitle}
        bannerImage="/images/background/services-hero-banner.jpg?v=2"
      />
      <ServicesSection showExploreButton={false} />
      <ApproachSection
        eyebrow={SERVICES_PAGE_APPROACH_COPY.eyebrow}
        headingLead={SERVICES_PAGE_APPROACH_COPY.headingLead}
        headingAccent={SERVICES_PAGE_APPROACH_COPY.headingAccent}
        intro={SERVICES_PAGE_APPROACH_COPY.intro}
        steps={SERVICES_PAGE_APPROACH_COPY.steps}
        surface="surface"
      />
      <FaqSection surface="bg" />
      <ContactCtaSection
        eyebrow={SERVICES_PAGE_CTA_COPY.eyebrow}
        heading={SERVICES_PAGE_CTA_COPY.heading}
        body={SERVICES_PAGE_CTA_COPY.body}
        buttonLabel={SERVICES_PAGE_CTA_COPY.buttonLabel}
        smallLine=""
        surface="surface"
      />
    </>
  );
}
