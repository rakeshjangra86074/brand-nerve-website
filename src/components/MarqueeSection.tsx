import Link from "next/link";
import { MARQUEE_ITEMS } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { Section3DScene } from "./Section3DScene";

export function MarqueeSection() {
  return (
    <section
      aria-label="Core capabilities showcase links"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-8 transition-colors duration-300 sm:py-10"
    >
      <Section3DScene variant="marquee" className="opacity-85" />
      <div className="bn-marquee-track relative z-10">
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
          >
            {MARQUEE_ITEMS.map((item) => (
              <div
                key={`${groupIndex}-${item.label}`}
                className="flex items-center gap-12 sm:gap-16"
              >
                <Link
                  href={item.href}
                  tabIndex={groupIndex === 1 ? -1 : undefined}
                  aria-label={`Explore ${item.label} work`}
                  className="bn-marquee-word cursor-pointer whitespace-nowrap text-3xl font-bold tracking-tight focus:outline-none focus-visible:text-[var(--bn-gold)] sm:text-5xl"
                >
                  {item.label}
                </Link>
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
