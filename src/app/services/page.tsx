import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesSection } from "@/components/ServicesSection";
import { ApproachSection } from "@/components/ApproachSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand strategy, brand identity and design, web design and development, digital marketing, and content and creative from Brand Nerve.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        breadcrumb="Services"
        eyebrow="Brand Nerve · What We Do"
        subtitle="Bring us in for a focused project or to connect the full picture—strategy, identity, web, digital marketing, and creative."
        bannerImage="/images/background/services-hero-banner.jpg"
      />
      <ServicesSection showExploreButton={false} />
      <ApproachSection />
      <ContactCtaSection />
    </>
  );
}
