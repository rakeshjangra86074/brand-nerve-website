import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { IntroSection } from "@/components/IntroSection";
import { WhySection } from "@/components/WhySection";
import { ApproachSection } from "@/components/ApproachSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Creative work with a reason behind it. Learn how Brand Nerve approaches brand strategy, design, development, and digital growth.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" breadcrumb="About" />
      <IntroSection />
      <WhySection ctaLabel="Explore what we do" ctaHref="/services" />
      <ApproachSection />
      <ContactCtaSection />
    </>
  );
}
