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
  title: "About Us — Creative Digital Growth Agency",
  description:
    "Learn how Brands Nerve combines strategy, creativity, and digital execution across websites, SEO, social media marketing, content writing, and video production.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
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
