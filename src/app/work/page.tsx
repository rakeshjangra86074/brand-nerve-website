import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { WorkShowcaseSection } from "@/components/WorkShowcaseSection";
import {
  AiVideosSection,
  ShortsReelsSection,
  YouTubeShowcaseSection,
} from "@/components/VideoShowcaseSections";
import { WorkStudioFeatureSection } from "@/components/WorkStudioFeatureSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import { JsonLd } from "@/components/StructuredData";
import { WORK_PAGE_COPY } from "@/lib/site-data";
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
  createPageMetadata,
} from "@/lib/seo";

const WORK_DESCRIPTION =
  "Explore Brands Nerve’s creative work across responsive website design, SEO foundations, social media marketing, long-form YouTube editing, Shorts, Reels, and AI videos.";

export const metadata: Metadata = createPageMetadata({
  title: "Portfolio & Case Studies — Websites, SEO, Video & AI",
  description: WORK_DESCRIPTION,
  path: "/work",
  keywords: [
    "Brands Nerve Portfolio",
    "Website Design Case Studies",
    "Healthcare SEO Case Studies India",
    "YouTube Video Editing Showcase",
    "AI Video Portfolio",
  ],
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <JsonLd
        data={buildWebPageSchema({
          name: "Brands Nerve Portfolio & Case Studies",
          description: WORK_DESCRIPTION,
          path: "/work",
          type: "CollectionPage",
        })}
      />
      <PageHero
        title={WORK_PAGE_COPY.heroTitle}
        breadcrumb="Work"
        eyebrow={WORK_PAGE_COPY.heroEyebrow}
        subtitle={WORK_PAGE_COPY.heroSubtitle}
        bannerImage="/images/background/services-hero-banner.jpg?v=2"
      />
      <Suspense fallback={null}>
        <WorkShowcaseSection />
      </Suspense>
      <ShortsReelsSection />
      <AiVideosSection />
      <YouTubeShowcaseSection />
      <WorkStudioFeatureSection />
      <ContactCtaSection
        eyebrow={WORK_PAGE_COPY.ctaEyebrow}
        heading={WORK_PAGE_COPY.ctaHeading}
        body={WORK_PAGE_COPY.ctaBody}
        buttonLabel={WORK_PAGE_COPY.ctaButtonLabel}
        smallLine=""
        surface="surface"
      />
    </>
  );
}
