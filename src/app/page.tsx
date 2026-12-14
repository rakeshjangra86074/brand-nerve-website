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
import { APPROACH_SECTION_COPY, HOME_FINAL_CTA_COPY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: {
    absolute: "Brands Nerve | Creative Digital Growth Agency",
  },
  description:
    "Brands Nerve is a creative digital growth agency offering website design, SEO, social media marketing, performance marketing, content writing, graphic design, video editing, and AI video production.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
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
