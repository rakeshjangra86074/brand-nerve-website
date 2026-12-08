import { INTRO_COPY } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { Section3DScene } from "./Section3DScene";

export function IntroSection() {
  return (
    <section
      id="intro"
      className="relative overflow-hidden bg-[#0D0D0C] py-20 sm:py-28"
    >
      <Section3DScene variant="intro" className="opacity-75" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/90">
              <img
                src="/images/icons/sub-title-shape.png"
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
              <span>{INTRO_COPY.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              {INTRO_COPY.headingLead}{" "}
              <span className="text-[#D4AF37]">{INTRO_COPY.headingAccent}</span>
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            {INTRO_COPY.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.8] text-[#D0D0CC] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
      <SectionDivider delaySeconds={0.8} />
    </section>
  );
}
