import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { ApproachSection } from "@/components/ApproachSection";
import { WhySection } from "@/components/WhySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <MarqueeSection />
      <ApproachSection />
      <WhySection ctaLabel="About Brand Nerve" ctaHref="/about" />
      <TestimonialsSection />
      <ContactCtaSection />
    </>
  );
}
