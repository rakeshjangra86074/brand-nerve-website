import { Check } from "lucide-react";
import { ABOUT_PAGE_COPY } from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";

export function AboutMissionSection() {
  return (
    <section
      id="our-background"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="intro" className="opacity-70" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionEyebrow label={ABOUT_PAGE_COPY.missionEyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {ABOUT_PAGE_COPY.missionHeadingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {ABOUT_PAGE_COPY.missionHeadingAccent}
              </span>
            </h2>

            <div className="mt-7 space-y-5">
              {ABOUT_PAGE_COPY.missionParagraphs.map((paragraph) => (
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
                  src="/images/about/our-background-portrait.jpg"
                  alt="Brands Nerve founder seated in the studio lounge"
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

export function AboutPartnershipSection() {
  return (
    <section
      id="working-together"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="approach" className="opacity-70" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="mb-12 grid items-end gap-8 lg:mb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionEyebrow label={ABOUT_PAGE_COPY.partnerEyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {ABOUT_PAGE_COPY.partnerHeadingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {ABOUT_PAGE_COPY.partnerHeadingAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.72] text-[var(--bn-muted)] sm:text-[17px]">
              {ABOUT_PAGE_COPY.partnerIntro}
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {ABOUT_PAGE_COPY.partnerSteps.map((step) => (
            <div
              key={step.number}
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="h-full rounded-[20px] border border-[var(--bn-border)] bg-[var(--bn-card)]/95 p-7 backdrop-blur-xs transition-all duration-300 hover:border-[var(--bn-gold)]/55 sm:p-8"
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

        {/* Who We Partner With Bar */}
        <div className="mt-10 rounded-[24px] border border-[var(--bn-gold-border)]/70 bg-[var(--bn-surface)] p-7 sm:p-9">
          <SectionEyebrow label={ABOUT_PAGE_COPY.serveHeading} />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_PAGE_COPY.serveGroups.map((group) => (
              <div
                key={group}
                className="flex items-start gap-2.5 text-[15px] font-medium leading-relaxed text-[var(--bn-text-secondary)]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bn-gold)]"
                  aria-hidden="true"
                />
                <span>{group}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SectionDivider delaySeconds={1.4} />
    </section>
  );
}
