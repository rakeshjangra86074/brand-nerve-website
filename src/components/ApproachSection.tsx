import { APPROACH_SECTION_COPY, APPROACH_STEPS } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { Section3DScene } from "./Section3DScene";

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden border-t border-white/6 bg-[#0D0D0C] py-20 sm:py-28"
    >
      <Section3DScene variant="approach" className="opacity-70" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/90">
            <img
              src="/images/icons/sub-title-shape.png"
              alt=""
              className="h-3.5 w-3.5 object-contain"
            />
            <span>{APPROACH_SECTION_COPY.eyebrow}</span>
          </div>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
            {APPROACH_SECTION_COPY.headingLead}{" "}
            <span className="text-[#D4AF37]">
              {APPROACH_SECTION_COPY.headingAccent}
            </span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {APPROACH_STEPS.map((step) => (
            <div
              key={step.number}
              className="h-full rounded-[20px] border border-white/8 bg-[#131311]/90 p-7 backdrop-blur-[2px] transition-colors duration-300 hover:border-[#D4AF37]/45 sm:p-8"
            >
              <div className="flex items-baseline gap-4 border-b border-white/8 pb-4">
                <span className="shrink-0 text-base font-bold tracking-[0.08em] text-[#D4AF37]">
                  {step.number}
                </span>
                <h3 className="text-2xl font-semibold leading-snug text-white">
                  {step.title}
                </h3>
              </div>
              <p className="mt-4 text-base leading-[1.75] text-[#C8C8C4]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <SectionDivider delaySeconds={3.2} />
    </section>
  );
}
