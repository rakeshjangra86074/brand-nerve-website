import {
  APPROACH_SECTION_COPY,
  APPROACH_STEPS,
  type ApproachStep,
} from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";

interface ApproachSectionProps {
  eyebrow?: string;
  headingLead?: string;
  headingAccent?: string;
  intro?: string;
  steps?: ApproachStep[];
  surface?: "bg" | "surface";
}

export function ApproachSection({
  eyebrow = APPROACH_SECTION_COPY.eyebrow,
  headingLead = APPROACH_SECTION_COPY.headingLead,
  headingAccent = APPROACH_SECTION_COPY.headingAccent,
  intro,
  steps = APPROACH_STEPS,
  surface = "surface",
}: ApproachSectionProps) {
  return (
    <section
      id="approach"
      className={`relative overflow-hidden py-20 transition-colors duration-300 sm:py-28 ${
        surface === "bg" ? "bg-[var(--bn-bg)]" : "bg-[var(--bn-surface)]"
      }`}
    >
      <Section3DScene variant="approach" className="opacity-70" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div
          className={`mb-12 lg:mb-14 ${
            intro ? "grid items-end gap-8 lg:grid-cols-12" : ""
          }`}
        >
          <div className={intro ? "lg:col-span-6" : ""}>
            <SectionEyebrow label={eyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {headingLead}{" "}
              <span className="text-[var(--bn-gold)]">{headingAccent}</span>
            </h2>
          </div>

          {intro && (
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-base leading-[1.75] text-[var(--bn-muted)] sm:text-[17px]">
                {intro}
              </p>
            </div>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {steps.map((step) => (
            <div
              key={step.number}
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="h-full rounded-[20px] border border-[var(--bn-border)] bg-[var(--bn-card)]/92 p-7 backdrop-blur-[2px] transition-all duration-300 hover:border-[var(--bn-gold)]/55 sm:p-8"
            >
              <div className="flex items-baseline gap-4 border-b border-[var(--bn-border)] pb-4">
                <span className="shrink-0 text-base font-bold tracking-[0.08em] text-[var(--bn-gold)]">
                  {step.number}
                </span>
                <h3 className="text-2xl font-semibold leading-snug text-[var(--bn-text)]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-4 text-base leading-[1.75] text-[var(--bn-muted)]">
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
