import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import {
  AboutMissionSection,
  AboutPartnershipSection,
} from "@/components/AboutPageSections";
import { AboutStudioSection } from "@/components/AboutStudioSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import { ABOUT_PAGE_COPY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Brand Nerve—our studio background, guiding principles, and practical collaboration across web design, SEO, social media, and video creative.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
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
