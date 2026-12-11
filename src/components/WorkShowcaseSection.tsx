"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";
import {
  WORK_CATEGORIES,
  WORK_ITEMS,
  WORK_PAGE_COPY,
  type WorkCategory,
  type WorkShowcaseItem,
} from "@/lib/site-data";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";
import { useTheme } from "./ThemeProvider";

export function WorkShowcaseSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState<string>(() =>
    categoryParam &&
    (WORK_CATEGORIES as readonly string[]).includes(categoryParam)
      ? categoryParam
      : "All"
  );
  const [selectedProject, setSelectedProject] =
    useState<WorkShowcaseItem | null>(null);

  useEffect(() => {
    if (
      categoryParam &&
      (WORK_CATEGORIES as readonly string[]).includes(categoryParam)
    ) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  const filteredItems =
    activeCategory === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) =>
          item.categories.includes(activeCategory as WorkCategory)
        );

  useEffect(() => {
    if (!selectedProject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight") {
        const idx = filteredItems.findIndex(
          (item) => item.id === selectedProject.id
        );
        if (idx >= 0 && filteredItems.length > 1) {
          setSelectedProject(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = filteredItems.findIndex(
          (item) => item.id === selectedProject.id
        );
        if (idx >= 0 && filteredItems.length > 1) {
          setSelectedProject(
            filteredItems[
              (idx - 1 + filteredItems.length) % filteredItems.length
            ]
          );
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject, filteredItems]);

  const stepSelected = (delta: number) => {
    if (!selectedProject || filteredItems.length <= 1) return;
    const idx = filteredItems.findIndex(
      (item) => item.id === selectedProject.id
    );
    if (idx < 0) return;
    const nextIdx = (idx + delta + filteredItems.length) % filteredItems.length;
    setSelectedProject(filteredItems[nextIdx]);
  };

  return (
    <section
      id="work-showcase"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="work" className="opacity-75" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Section Heading */}
        <div className="mb-10 grid items-end gap-8 lg:mb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionEyebrow label={WORK_PAGE_COPY.sectionEyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {WORK_PAGE_COPY.sectionHeadingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {WORK_PAGE_COPY.sectionHeadingAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.72] text-[var(--bn-muted)] sm:text-[17px]">
              {WORK_PAGE_COPY.sectionIntro}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs + Quick Jump Pills to Video Sections */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 sm:mb-12">
          <div
            role="tablist"
            aria-label="Filter showcase by capability"
            className="flex flex-wrap items-center gap-2.5"
          >
            {WORK_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.04em] transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-sm ${
                    isSelected
                      ? isLight
                        ? "border-[#141310] bg-[#141310] text-[#FAF8F4] shadow-sm"
                        : "border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]"
                      : "border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text-secondary)] hover:border-[var(--bn-gold)]/55 hover:text-[var(--bn-gold)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#shorts-reels"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-4 py-2 text-xs font-semibold text-[var(--bn-gold)] transition-colors hover:bg-[var(--bn-gold)] hover:text-[#141310] sm:text-sm"
            >
              <span>Shorts & Reels</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#ai-videos"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-4 py-2 text-xs font-semibold text-[var(--bn-gold)] transition-colors hover:bg-[var(--bn-gold)] hover:text-[#141310] sm:text-sm"
            >
              <span>AI Videos</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#youtube-videos"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-4 py-2 text-xs font-semibold text-[var(--bn-gold)] transition-colors hover:bg-[var(--bn-gold)] hover:text-[#141310] sm:text-sm"
            >
              <span>YouTube Videos</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Showcase Cards Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-6">
          {filteredItems.map((item, idx) => {
            const spanClass =
              activeCategory === "All" && idx >= 3
                ? "md:col-span-3"
                : "md:col-span-3 lg:col-span-2";

            return (
            <article
              key={item.id}
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60 ${spanClass}`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(item)}
                className="relative w-full cursor-pointer overflow-hidden border-b border-[var(--bn-border)] bg-[#0A0A0A] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bn-gold)]"
                aria-label={`Open showcase preview for ${item.client}: ${item.title}`}
              >
                {item.liveUrl ? (
                  <>
                    {/* Minimal Browser Frame Chrome so client hero logo & navbar are never covered */}
                    <div className="flex items-center justify-between border-b border-[var(--bn-border)] bg-[var(--bn-surface)] px-3.5 py-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-[var(--bn-gold)]/70" />
                          <span className="h-2 w-2 rounded-full bg-[var(--bn-text)]/20" />
                          <span className="h-2 w-2 rounded-full bg-[var(--bn-text)]/20" />
                        </span>
                        <span className="ml-1 truncate text-[11px] font-medium tracking-[0.02em] text-[var(--bn-muted)]">
                          {item.liveDomain}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold tracking-[0.12em] text-[var(--bn-gold)]">
                        {item.number}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#141310]/80 text-white opacity-95 backdrop-blur-sm transition-all duration-200 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#141310]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center rounded-full border border-[#D4AF37]/45 bg-[#141310]/85 px-3 py-1 text-xs font-bold tracking-[0.12em] text-[#F4DC8B] backdrop-blur-sm">
                      {item.number}
                    </span>
                    <span className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#141310]/75 text-white opacity-90 backdrop-blur-sm transition-all duration-200 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#141310]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                )}
              </button>

              <div className="flex flex-grow flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.categories.map((cat) => (
                      <span
                        key={cat}
                        className="inline-flex items-center rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--bn-gold)]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[var(--bn-subtle)]">
                    {item.client}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold leading-snug text-[var(--bn-text)] sm:text-[1.35rem]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-[var(--bn-muted)]">
                  {item.summary}
                </p>

                <ul className="mt-5 flex-grow space-y-2 border-t border-[var(--bn-border)] pt-4">
                  {item.deliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--bn-text-secondary)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bn-gold)]"
                        aria-hidden="true"
                      />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--bn-border)] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--bn-text)] transition-colors hover:text-[var(--bn-gold)]"
                  >
                    <span>View project brief</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[var(--bn-gold)] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--bn-gold)] transition-colors hover:bg-[var(--bn-gold)] hover:text-[#141310]"
                    >
                      <span>{item.liveDomain ?? "Visit Website"}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-[var(--bn-subtle)]">
                      {item.scopeLabel}
                    </span>
                  )}
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[26px] border border-[var(--bn-gold-border)] bg-[var(--bn-card)] shadow-2xl"
          >
            <div className="relative overflow-hidden border-b border-[var(--bn-border)] bg-[#0A0A0A]">
              {selectedProject.liveUrl && (
                <div className="flex items-center justify-between border-b border-[var(--bn-border)] bg-[var(--bn-surface)] px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--bn-gold)]/75" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--bn-text)]/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--bn-text)]/20" />
                    </span>
                    <span className="text-xs font-medium text-[var(--bn-muted)]">
                      {selectedProject.number} · {selectedProject.client} ({selectedProject.liveDomain})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project preview"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text)] transition-colors hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className={`h-full w-full object-cover ${
                    selectedProject.liveUrl ? "object-top" : ""
                  }`}
                />
                {!selectedProject.liveUrl && (
                  <>
                    <span className="absolute top-4 left-4 inline-flex items-center rounded-full border border-[#D4AF37]/45 bg-[#141310]/85 px-3 py-1 text-xs font-bold tracking-[0.12em] text-[#F4DC8B] backdrop-blur-sm">
                      {selectedProject.number} · {selectedProject.client}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project preview"
                      className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#141310]/85 text-white backdrop-blur-sm transition-colors hover:border-[#D4AF37] hover:text-[#F4DC8B]"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.categories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--bn-gold)]"
                  >
                    {cat}
                  </span>
                ))}
                <span className="text-sm text-[var(--bn-subtle)]">
                  {selectedProject.scopeLabel}
                </span>
              </div>

              <h3
                id="work-modal-title"
                className="mt-4 text-2xl font-semibold leading-snug text-[var(--bn-text)] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--bn-gold)]">
                    Overview
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-[1.75] text-[var(--bn-text-secondary)]">
                    {selectedProject.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--bn-gold)]">
                    Creative Direction
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-[1.75] text-[var(--bn-text-secondary)]">
                    {selectedProject.direction}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[var(--bn-border)] bg-[var(--bn-surface)] p-5">
                <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--bn-text)]/85">
                  Included Deliverables
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {selectedProject.deliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[var(--bn-text-secondary)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bn-gold)]"
                        aria-hidden="true"
                      />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--bn-border)] pt-6">
                <div className="flex items-center gap-2.5">
                  {filteredItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => stepSelected(-1)}
                        aria-label="Previous project"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-surface)] text-[var(--bn-text)] transition-colors hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepSelected(1)}
                        aria-label="Next project"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-surface)] text-[var(--bn-text)] transition-colors hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--bn-border)] bg-[var(--bn-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--bn-text)] transition-colors hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
                    >
                      <span>Visit live website</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href="/contact"
                    onClick={() => setSelectedProject(null)}
                    className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                      isLight
                        ? "bg-[#141310] text-[#FAF8F4] hover:bg-[#B88918] hover:text-[#141310]"
                        : "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#E3BE48]"
                    }`}
                  >
                    <span>Start a similar project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <SectionDivider delaySeconds={1.2} />
    </section>
  );
}
