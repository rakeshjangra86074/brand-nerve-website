import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { ApproachSection } from "@/components/ApproachSection";
import { WhySection } from "@/components/WhySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { HomeWorkSection } from "@/components/HomeWorkSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <MarqueeSection />
      <WhySection ctaLabel="About Brand Nerve" ctaHref="/about" surface="surface" />
      <ApproachSection surface="bg" />
      <HomeWorkSection />
      <TestimonialsSection />
      <ContactCtaSection surface="surface" />
    </>
  );
}
