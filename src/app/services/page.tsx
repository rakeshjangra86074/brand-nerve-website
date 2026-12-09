import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesSection } from "@/components/ServicesSection";
import { ApproachSection } from "@/components/ApproachSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import {
  SERVICES_PAGE_APPROACH_COPY,
  SERVICES_PAGE_CTA_COPY,
  SERVICES_PAGE_HERO_COPY,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website Design, SEO, Social Media Marketing, Content and Creative, Video Editing, and AI Videos from Brand Nerve—clear digital services to help your business grow.",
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
        steps={SERVICES_PAGE_APPROACH_COPY.steps}
      />
      <ContactCtaSection
        eyebrow={SERVICES_PAGE_CTA_COPY.eyebrow}
        heading={SERVICES_PAGE_CTA_COPY.heading}
        body={SERVICES_PAGE_CTA_COPY.body}
        buttonLabel={SERVICES_PAGE_CTA_COPY.buttonLabel}
        smallLine=""
      />
    </>
  );
}
