import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import {
  AboutMissionSection,
  AboutPartnershipSection,
} from "@/components/AboutPageSections";
import { AboutStudioSection } from "@/components/AboutStudioSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import { JsonLd } from "@/components/StructuredData";
import { ABOUT_PAGE_COPY } from "@/lib/site-data";
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
  createPageMetadata,
} from "@/lib/seo";

const ABOUT_DESCRIPTION =
  "Learn how Brands Nerve in Gurugram, India combines strategy, creativity, and digital execution across websites, SEO, social media marketing, content writing, and video production.";

export const metadata: Metadata = createPageMetadata({
  title: "About Us — Creative Digital Growth Agency",
  description: ABOUT_DESCRIPTION,
  path: "/about",
  keywords: [
    "About Brands Nerve",
    "Digital Growth Agency Gurugram",
    "Creative Marketing Team India",
    "Website and SEO Agency",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <JsonLd
        data={buildWebPageSchema({
          name: "About Brands Nerve — Creative Digital Growth Agency",
          description: ABOUT_DESCRIPTION,
          path: "/about",
          type: "AboutPage",
        })}
      />
      <PageHero
        title={ABOUT_PAGE_COPY.heroTitle}
        breadcrumb="About"
        eyebrow={ABOUT_PAGE_COPY.heroEyebrow}
        subtitle={ABOUT_PAGE_COPY.heroSubtitle}
        bannerImage="/images/background/about-hero-banner.jpg"
      />
      <AboutMissionSection />
      <AboutStudioSection />
      <AboutPartnershipSection />
      <ContactCtaSection
        eyebrow={ABOUT_PAGE_COPY.ctaEyebrow}
        heading={ABOUT_PAGE_COPY.ctaHeading}
        body={ABOUT_PAGE_COPY.ctaBody}
        buttonLabel={ABOUT_PAGE_COPY.ctaButtonLabel}
        smallLine={ABOUT_PAGE_COPY.ctaSmallLine}
        surface="surface"
      />
    </>
  );
}
