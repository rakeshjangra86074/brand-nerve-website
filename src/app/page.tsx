import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { WhySection } from "@/components/WhySection";
import { HomeServicesOverviewSection } from "@/components/HomeServicesOverviewSection";
import { ApproachSection } from "@/components/ApproachSection";
import { HomeWorkSection } from "@/components/HomeWorkSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import { JsonLd } from "@/components/StructuredData";
import {
  APPROACH_SECTION_COPY,
  FAQ_ITEMS,
  HOME_FINAL_CTA_COPY,
} from "@/lib/site-data";
import { buildFaqSchema, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Brands Nerve | Creative Digital Growth Agency",
  absoluteTitle: true,
  description:
    "Brands Nerve is a creative digital growth agency in Gurugram, India offering website design, SEO & GEO, social media marketing, content writing, graphic design, video editing, and AI video production.",
  path: "/",
  keywords: [
    "Brands Nerve",
    "Creative Digital Growth Agency",
    "Digital Marketing Agency Gurugram",
    "Website Design India",
    "SEO and GEO Services",
    "Social Media Marketing",
    "AI Video Production",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(FAQ_ITEMS, "/")} />
      <HeroSection />
      <IntroSection surface="surface" />
      <MarqueeSection />
      <WhySection
        ctaLabel="About Brands Nerve"
        ctaHref="/about"
        surface="surface"
      />
      <HomeServicesOverviewSection surface="bg" />
      <ApproachSection
        eyebrow={APPROACH_SECTION_COPY.eyebrow}
        headingLead={APPROACH_SECTION_COPY.headingLead}
        headingAccent={APPROACH_SECTION_COPY.headingAccent}
        intro={APPROACH_SECTION_COPY.intro}
        surface="surface"
      />
      <HomeWorkSection surface="bg" />
      <TestimonialsSection surface="surface" />
      <FaqSection surface="bg" />
      <ContactCtaSection
        eyebrow={HOME_FINAL_CTA_COPY.eyebrow}
        heading={HOME_FINAL_CTA_COPY.heading}
        body={HOME_FINAL_CTA_COPY.body}
        buttonLabel={HOME_FINAL_CTA_COPY.buttonLabel}
        smallLine={HOME_FINAL_CTA_COPY.smallLine}
        surface="surface"
      />
    </>
  );
}
