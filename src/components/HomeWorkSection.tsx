"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe, Play, Sparkles, Youtube } from "lucide-react";
import {
  AI_VIDEO_ITEMS,
  HOME_WORK_COPY,
  WORK_ITEMS,
  YOUTUBE_VIDEOS,
} from "@/lib/site-data";
import { getYouTubeThumbnailUrl } from "@/lib/youtube";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";
import { useTheme } from "./ThemeProvider";

function HomeYouTubeThumb({
  url,
  alt,
  isShort = false,
  className = "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105",
}: {
  url: string;
  alt: string;
  isShort?: boolean;
  className?: string;
}) {
  const primary = getYouTubeThumbnailUrl(url, isShort ? "oar2" : "maxresdefault");
  const fallback = getYouTubeThumbnailUrl(url, isShort ? "hq2" : "hqdefault");
  const [src, setSrc] = useState(primary ?? fallback ?? "");

  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      onError={() => {
        if (fallback && src !== fallback) {
          setSrc(fallback);
        }
      }}
      className={className}
    />
  );
}

interface HomeWorkSectionProps {
  surface?: "bg" | "surface";
}

export function HomeWorkSection({ surface = "bg" }: HomeWorkSectionProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  // Featured mix: 1 Website Design & SEO, 1 YouTube Long Video, 1 AI Video
  const featuredWebsite = WORK_ITEMS[0];
  const featuredYoutube = YOUTUBE_VIDEOS[0];
  const featuredAiVideo = AI_VIDEO_ITEMS[7] ?? AI_VIDEO_ITEMS[0];

  return (
    <section
      id="our-work"
      className={`relative overflow-hidden py-20 transition-colors duration-300 sm:py-28 ${
        surface === "surface" ? "bg-[var(--bn-surface)]" : "bg-[var(--bn-bg)]"
      }`}
    >
      <Section3DScene variant="work" className="opacity-75" />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Header Row: Heading + Sub-text on Left, Button on Right */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow label={HOME_WORK_COPY.eyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {HOME_WORK_COPY.headingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {HOME_WORK_COPY.headingAccent}
              </span>
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-[var(--bn-muted)] sm:text-[17px]">
              {HOME_WORK_COPY.subtitle}
            </p>
          </div>

          <div className="self-start lg:self-end">
            <Link
              href="/work"
              className={`inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 ${
                isLight
                  ? "bg-[#141310] text-[#FAF8F4] shadow-[0_12px_28px_rgba(20,19,16,0.14)] hover:bg-[#B88918] hover:text-[#141310]"
                  : "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#E3BE48] hover:shadow-[0_12px_28px_rgba(212,175,55,0.22)]"
              }`}
            >
              <span>{HOME_WORK_COPY.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 3-Card Showcase Mix: 1 Website, 1 YouTube Long Video, 1 AI Video */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 01: Featured Website & SEO */}
          {featuredWebsite && (
            <article
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60"
            >
              <Link
                href="/work#work-showcase"
                aria-label={`View ${featuredWebsite.client} in our Work showcase`}
                className="block w-full overflow-hidden border-b border-[var(--bn-border)] bg-[#0A0A0A]"
              >
                {featuredWebsite.liveDomain && (
                  <div className="flex items-center justify-between border-b border-[var(--bn-border)] bg-[var(--bn-bg)] px-3.5 py-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-[var(--bn-gold)]/70" />
                        <span className="h-2 w-2 rounded-full bg-[var(--bn-text)]/20" />
                        <span className="h-2 w-2 rounded-full bg-[var(--bn-text)]/20" />
                      </span>
                      <span className="ml-1 truncate text-[11px] font-medium tracking-[0.02em] text-[var(--bn-muted)]">
                        {featuredWebsite.liveDomain}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold tracking-[0.12em] text-[var(--bn-gold)]">
                      01
                    </span>
                  </div>
                )}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={featuredWebsite.image}
                    alt={featuredWebsite.imageAlt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              <div className="flex flex-grow flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--bn-gold)]">
                    <Globe className="h-3 w-3" aria-hidden="true" />
                    <span>Website Design &amp; SEO</span>
                  </span>
                  <span className="text-xs font-medium text-[var(--bn-subtle)]">
                    {featuredWebsite.client}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold leading-snug text-[var(--bn-text)]">
                  {featuredWebsite.title}
                </h3>

                <p className="mt-2.5 flex-grow line-clamp-3 text-[15px] leading-[1.7] text-[var(--bn-muted)]">
                  {featuredWebsite.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--bn-border)] pt-4">
                  <Link
                    href="/work#work-showcase"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bn-text)] transition-colors hover:text-[var(--bn-gold)]"
                  >
                    <span>Explore websites</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[var(--bn-gold)] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  {featuredWebsite.liveUrl && (
                    <a
                      href={featuredWebsite.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--bn-gold)] transition-colors hover:bg-[var(--bn-gold)] hover:text-[#141310]"
                    >
                      <span>{featuredWebsite.liveDomain}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* Card 02: Featured YouTube Long Video */}
          {featuredYoutube && (
            <article
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60"
            >
              <a
                href={featuredYoutube.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${featuredYoutube.title} on YouTube`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--bn-border)] bg-[#0A0A0A]"
              >
                <HomeYouTubeThumb
                  url={featuredYoutube.youtubeUrl}
                  alt={featuredYoutube.title}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#141310]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.11em] text-[#F4DC8B] backdrop-blur-sm">
                  <Youtube className="h-3 w-3" aria-hidden="true" />
                  <span>YouTube · 02</span>
                </span>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#141310]/80 text-[#F4DC8B] shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#141310]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </a>

              <div className="flex flex-grow flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--bn-gold)]">
                    <Youtube className="h-3 w-3" aria-hidden="true" />
                    <span>YouTube Video</span>
                  </span>
                  <span className="text-xs font-medium text-[var(--bn-subtle)]">
                    {featuredYoutube.channel}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold leading-snug text-[var(--bn-text)]">
                  {featuredYoutube.title}
                </h3>

                <p className="mt-2.5 flex-grow text-[15px] leading-[1.7] text-[var(--bn-muted)]">
                  Long-form YouTube editing crafted for narrative pacing, retention cues, and clean channel presentation.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--bn-border)] pt-4">
                  <Link
                    href="/work#youtube-videos"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bn-text)] transition-colors hover:text-[var(--bn-gold)]"
                  >
                    <span>Explore YouTube work</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[var(--bn-gold)] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href={featuredYoutube.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--bn-gold)] transition-colors hover:bg-[var(--bn-gold)] hover:text-[#141310]"
                  >
                    <span>Watch Video</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* Card 03: Featured AI Video */}
          {featuredAiVideo && (
            <article
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60 md:col-span-2 lg:col-span-1"
            >
              <a
                href={featuredAiVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${featuredAiVideo.title} AI Video`}
                className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--bn-border)] bg-[#0E0D0B]"
              >
                {/* Blurred backdrop so vertical 9:16 Short fills the 16:10 frame with zero distortion */}
                <HomeYouTubeThumb
                  url={featuredAiVideo.url}
                  alt=""
                  isShort
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/40"
                />

                {/* Crisp centered 9:16 portrait preview inside the horizontal card window */}
                <div className="relative z-10 h-[88%] aspect-[9/16] overflow-hidden rounded-xl border border-[#D4AF37]/45 shadow-[0_12px_30px_rgba(0,0,0,0.55)]">
                  <HomeYouTubeThumb
                    url={featuredAiVideo.url}
                    alt={featuredAiVideo.title}
                    isShort
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <span className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#141310]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.11em] text-[#F4DC8B] backdrop-blur-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>AI Video · 03</span>
                </span>

                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                  <span className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-[#D4AF37]/75 bg-[#141310]/80 text-[#F4DC8B] shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#141310]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </a>

              <div className="flex flex-grow flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--bn-gold)]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>AI Video</span>
                  </span>
                  <span className="text-xs font-medium text-[var(--bn-subtle)]">
                    {featuredAiVideo.channel}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold leading-snug text-[var(--bn-text)]">
                  {featuredAiVideo.title}
                </h3>

                <p className="mt-2.5 flex-grow text-[15px] leading-[1.7] text-[var(--bn-muted)]">
                  Concept-driven AI visual storytelling combining 3D medical motion generation, voice pacing, and post-edit polish.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--bn-border)] pt-4">
                  <Link
                    href="/work#ai-videos"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--bn-text)] transition-colors hover:text-[var(--bn-gold)]"
                  >
                    <span>Explore AI videos</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[var(--bn-gold)] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href={featuredAiVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--bn-gold)] transition-colors hover:bg-[var(--bn-gold)] hover:text-[#141310]"
                  >
                    <span>Watch AI Short</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>

      <SectionDivider delaySeconds={1.8} />
    </section>
  );
}
