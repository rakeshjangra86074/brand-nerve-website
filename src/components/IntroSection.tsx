import { INTRO_COPY } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";

interface IntroSectionProps {
  surface?: "bg" | "surface";
}

export function IntroSection({ surface = "surface" }: IntroSectionProps) {
  return (
    <section
      id="intro"
      className={`relative overflow-hidden py-20 transition-colors duration-300 sm:py-28 ${
        surface === "bg" ? "bg-[var(--bn-bg)]" : "bg-[var(--bn-surface)]"
      }`}
    >
      <Section3DScene variant="intro" className="opacity-75" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionEyebrow label={INTRO_COPY.eyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {INTRO_COPY.headingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {INTRO_COPY.headingAccent}
              </span>
            </h2>

            <div className="mt-7 space-y-5">
              {INTRO_COPY.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-[1.8] text-[var(--bn-text-secondary)] sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group relative mx-auto w-full max-w-[440px] overflow-hidden rounded-3xl border border-[var(--bn-gold-border)] bg-[#11110F] lg:ml-auto lg:mr-0"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/home/founder-portrait.jpg"
                  alt="Brands Nerve founder seated in a modern wood-paneled office"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-black/10"
              />
            </div>
          </div>
        </div>
      </div>
      <SectionDivider delaySeconds={0.8} />
    </section>
  );
}
