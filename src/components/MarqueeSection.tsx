import { MARQUEE_ITEMS } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { Section3DScene } from "./Section3DScene";

export function MarqueeSection() {
  return (
    <section
      aria-label="Core capabilities"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-8 transition-colors duration-300 sm:py-10"
    >
      <Section3DScene variant="marquee" className="opacity-85" />
      <div className="bn-marquee-track relative z-10">
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            aria-hidden={groupIndex === 1}
            className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
          >
            {MARQUEE_ITEMS.map((item) => (
              <div
                key={`${groupIndex}-${item}`}
                className="flex items-center gap-12 sm:gap-16"
              >
                <span className="bn-marquee-word whitespace-nowrap text-3xl font-bold tracking-tight sm:text-5xl">
                  {item}
                </span>
                <img
                  src="/images/icons/sub-title-shape.png"
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 opacity-80"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      <SectionDivider delaySeconds={1.6} />
    </section>
  );
}
