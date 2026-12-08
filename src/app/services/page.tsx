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
      <PageHero title="Services" breadcrumb="Services" />
      <ServicesSection showExploreButton={false} />
      <ApproachSection />
      <ContactCtaSection />
    </>
  );
}
