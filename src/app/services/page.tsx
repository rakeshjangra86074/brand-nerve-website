import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesSection } from "@/components/ServicesSection";
import { ServicesComparisonTable } from "@/components/ServicesComparisonTable";
import { ApproachSection } from "@/components/ApproachSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import { JsonLd } from "@/components/StructuredData";
import {
  FAQ_ITEMS,
  SERVICES_PAGE_APPROACH_COPY,
  SERVICES_PAGE_CTA_COPY,
  SERVICES_PAGE_HERO_COPY,
} from "@/lib/site-data";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
  createPageMetadata,
} from "@/lib/seo";

const SERVICES_DESCRIPTION =
  "Explore Brands Nerve services & starting INR pricing: Website Design (₹5,000/page), SEO (₹10,000/mo), Social Media (₹12,000/mo), Content Writing (₹8,000), Graphic Design (₹5,000), Video Editing (₹1,500), and AI Videos (₹3,000).";

export const metadata: Metadata = createPageMetadata({
  title: "Services & INR Pricing — Website Design, SEO, Social & Video",
  description: SERVICES_DESCRIPTION,
  path: "/services",
  keywords: [
    "Website Design Services India",
    "SEO Services Pricing INR",
    "Social Media Marketing Packages",
    "Content Writing Services",
    "Graphic Design Services",
    "Video Editing Services",
    "AI Video Production India",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={buildWebPageSchema({
          name: "Brands Nerve Services & Starting INR Pricing",
          description: SERVICES_DESCRIPTION,
          path: "/services",
          type: "CollectionPage",
        })}
      />
      <JsonLd data={buildFaqSchema(FAQ_ITEMS, "/services")} />
      <PageHero
        title={SERVICES_PAGE_HERO_COPY.title}
        breadcrumb="Services"
        eyebrow={SERVICES_PAGE_HERO_COPY.eyebrow}
        subtitle={SERVICES_PAGE_HERO_COPY.subtitle}
        bannerImage="/images/background/services-hero-banner.jpg?v=2"
      />
      <ServicesSection showExploreButton={false} />
      <ServicesComparisonTable />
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
