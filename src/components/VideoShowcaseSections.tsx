"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Play,
  Sparkles,
  Youtube,
} from "lucide-react";
import {
  AI_VIDEO_ITEMS,
  VIDEO_REELS_ITEMS,
  WORK_PAGE_COPY,
  YOUTUBE_VIDEOS,
} from "@/lib/site-data";
import { getYouTubeThumbnailUrl } from "@/lib/youtube";
import { SectionDivider } from "./SectionDivider";
import { SectionEyebrow } from "./SectionEyebrow";
import { Section3DScene } from "./Section3DScene";
import { useTheme } from "./ThemeProvider";

/** Round-robin interleaves items across channels so the same creator never appears back-to-back in "All" view. */
function interleaveByChannel<T extends { channel: string }>(items: T[]): T[] {
  const buckets = new Map<string, T[]>();
  for (const item of items) {
    const list = buckets.get(item.channel);
    if (list) list.push(item);
    else buckets.set(item.channel, [item]);
  }

  const queues = Array.from(buckets.values());
  const result: T[] = [];
  let round = 0;

  while (result.length < items.length) {
    let pushedInRound = false;
    for (const queue of queues) {
      if (round < queue.length) {
        result.push(queue[round]);
        pushedInRound = true;
      }
    }
    if (!pushedInRound) break;
    round += 1;
  }

  return result;
}

function getFilteredAndMixed<T extends { channel: string }>(
  items: T[],
  selectedChannel: string
): T[] {
  if (selectedChannel === "All") {
    return interleaveByChannel(items);
  }
  return items.filter((item) => item.channel === selectedChannel);
}

function YouTubeThumbImg({
  url,
  alt,
  isShort = false,
}: {
  url: string;
  alt: string;
  isShort?: boolean;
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
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    />
  );
}

interface HorizontalReelCarouselProps {
  channels: string[];
  selectedChannel: string;
  onSelectChannel: (channel: string) => void;
  ariaLabel: string;
  scrollStepPx?: number;
  children: ReactNode;
}

/** Shared horizontal left-to-right scrolling carousel for Shorts, Reels, AI Videos & YouTube Long Videos. */
function HorizontalReelCarousel({
  channels,
  selectedChannel,
  onSelectChannel,
  ariaLabel,
  scrollStepPx = 295,
  children,
}: HorizontalReelCarouselProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const railRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Reset scroll back to start whenever filter tab changes
  useEffect(() => {
    railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [selectedChannel]);

  // Gentle auto-scroll step along the horizontal rail when visible and idle
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(rail);

    const timer = window.setInterval(() => {
      if (!isVisible || document.hidden) return;
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      if (maxScroll <= 12) return;

      if (rail.scrollLeft >= maxScroll - 16) {
        rail.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        rail.scrollBy({ left: scrollStepPx, behavior: "smooth" });
      }
    }, 3600);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [isPaused, selectedChannel, scrollStepPx]);

  const scrollRail = (direction: "left" | "right") => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    const step = Math.max(scrollStepPx, Math.round(rail.clientWidth * 0.65));

    if (direction === "right") {
      if (rail.scrollLeft >= maxScroll - 12) {
        rail.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        rail.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (rail.scrollLeft <= 12) {
        rail.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        rail.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Channel Filter Pills + Left/Right Scroll Buttons */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-10">
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="flex flex-wrap items-center gap-2.5"
        >
          {channels.map((channel) => {
            const isSelected = selectedChannel === channel;
            return (
              <button
                key={channel}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectChannel(channel)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.04em] transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-sm ${
                  isSelected
                    ? isLight
                      ? "border-[#141310] bg-[#141310] text-[#FAF8F4] shadow-sm"
                      : "border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]"
                    : "border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text-secondary)] hover:border-[var(--bn-gold)]/55 hover:text-[var(--bn-gold)]"
                }`}
              >
                {channel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollRail("left")}
            aria-label="Scroll left"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text)] transition-all duration-200 hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail("right")}
            aria-label="Scroll right"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] text-[var(--bn-text)] transition-all duration-200 hover:border-[var(--bn-gold)] hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Single-Row Horizontal Left-to-Right Scroll Track */}
      <div
        ref={railRef}
        className="bn-no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:gap-6"
      >
        {children}
      </div>
    </div>
  );
}

export function ShortsReelsSection() {
  const [selectedChannel, setSelectedChannel] = useState<string>("All");

  const channels = [
    "All",
    ...Array.from(new Set(VIDEO_REELS_ITEMS.map((item) => item.channel))),
  ];
  const visibleReels = getFilteredAndMixed(VIDEO_REELS_ITEMS, selectedChannel);

  return (
    <section
      id="shorts-reels"
      className="relative overflow-hidden bg-[var(--bn-surface)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="shorts" className="opacity-75" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="mb-10 grid items-end gap-8 lg:mb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionEyebrow label={WORK_PAGE_COPY.reelsEyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {WORK_PAGE_COPY.reelsHeadingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {WORK_PAGE_COPY.reelsHeadingAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.72] text-[var(--bn-muted)] sm:text-[17px]">
              {WORK_PAGE_COPY.reelsIntro}
            </p>
          </div>
        </div>

        <HorizontalReelCarousel
          channels={channels}
          selectedChannel={selectedChannel}
          onSelectChannel={setSelectedChannel}
          ariaLabel="Filter Shorts by channel"
        >
          {visibleReels.map((reel, idx) => (
            <article
              key={reel.id}
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group flex w-[235px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60 sm:w-[255px] lg:w-[270px]"
            >
              {/* True 9:16 Vertical YouTube Shorts Cover Frame */}
              <a
                href={reel.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${reel.title} on YouTube Shorts`}
                className="relative aspect-[9/16] w-full overflow-hidden border-b border-[var(--bn-border)] bg-[#0A0A0A]"
              >
                <YouTubeThumbImg url={reel.youtubeUrl} alt={reel.title} isShort />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25"
                />

                {/* Top Badge */}
                <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#141310]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#F4DC8B] backdrop-blur-sm">
                    <Film className="h-3 w-3" aria-hidden="true" />
                    <span>{reel.platform}</span>
                  </span>
                  <span className="rounded-full border border-white/25 bg-[#141310]/80 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] text-white backdrop-blur-sm">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Center Play Emblem */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#141310]/80 text-[#F4DC8B] shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#141310]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </a>

              <div className="flex flex-grow flex-col p-4 sm:p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--bn-gold)]">
                  {reel.channel}
                </div>
                <h3 className="mt-1.5 line-clamp-2 flex-grow text-sm font-semibold leading-snug text-[var(--bn-text)] sm:text-[15px]">
                  {reel.title}
                </h3>

                <div className="mt-4 border-t border-[var(--bn-border)] pt-3">
                  <a
                    href={reel.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bn-text)] transition-colors group-hover:text-[var(--bn-gold)]"
                  >
                    <span>Watch Short</span>
                    <ExternalLink className="h-3 w-3 text-[var(--bn-gold)]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </HorizontalReelCarousel>
      </div>
      <SectionDivider delaySeconds={1.6} />
    </section>
  );
}

export function AiVideosSection() {
  const [selectedChannel, setSelectedChannel] = useState<string>("All");

  const channels = [
    "All",
    ...Array.from(new Set(AI_VIDEO_ITEMS.map((item) => item.channel))),
  ];
  const visibleAiVideos = getFilteredAndMixed(AI_VIDEO_ITEMS, selectedChannel);

  return (
    <section
      id="ai-videos"
      className="relative overflow-hidden bg-[var(--bn-bg)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="aiVideos" className="opacity-75" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="mb-10 grid items-end gap-8 lg:mb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionEyebrow label={WORK_PAGE_COPY.aiVideosEyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {WORK_PAGE_COPY.aiVideosHeadingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {WORK_PAGE_COPY.aiVideosHeadingAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.72] text-[var(--bn-muted)] sm:text-[17px]">
              {WORK_PAGE_COPY.aiVideosIntro}
            </p>
          </div>
        </div>

        <HorizontalReelCarousel
          channels={channels}
          selectedChannel={selectedChannel}
          onSelectChannel={setSelectedChannel}
          ariaLabel="Filter AI Videos by channel or platform"
        >
          {visibleAiVideos.map((video, idx) => {
            const isInstagram = video.platform === "Instagram Reels";

            return (
              <article
                key={video.id}
                style={{ boxShadow: "var(--bn-card-shadow)" }}
                className="group flex w-[235px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60 sm:w-[255px] lg:w-[270px]"
              >
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${video.title} on ${video.platform}`}
                  className="relative aspect-[9/16] w-full overflow-hidden border-b border-[var(--bn-border)] bg-[#0A0A0A]"
                >
                  {isInstagram ? (
                    <>
                      <img
                        src={video.fallbackImage ?? "/images/work/work-ai.jpg"}
                        alt={video.title}
                        className="h-full w-full object-cover opacity-55 transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.22),transparent_55%),linear-gradient(180deg,rgba(10,10,10,0.45)_0%,rgba(10,10,10,0.88)_100%)]"
                      />
                      <div className="pointer-events-none absolute inset-x-4 bottom-5 z-10 text-left">
                        <span className="inline-block rounded-full border border-[#D4AF37]/45 bg-[#141310]/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F4DC8B]">
                          AI Reel · @srkwithai
                        </span>
                        <p className="mt-2 line-clamp-3 text-sm font-semibold leading-snug text-white">
                          {video.title}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <YouTubeThumbImg url={video.url} alt={video.title} isShort />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25"
                      />
                    </>
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#141310]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#F4DC8B] backdrop-blur-sm">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{video.platform}</span>
                    </span>
                    <span className="rounded-full border border-white/25 bg-[#141310]/80 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] text-white backdrop-blur-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Center Play Emblem */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#141310]/80 text-[#F4DC8B] shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#141310]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </div>
                </a>

                <div className="flex flex-grow flex-col p-4 sm:p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--bn-gold)]">
                    {video.channel}
                  </div>
                  <h3 className="mt-1.5 line-clamp-2 flex-grow text-sm font-semibold leading-snug text-[var(--bn-text)] sm:text-[15px]">
                    {video.title}
                  </h3>
                  <div className="mt-4 border-t border-[var(--bn-border)] pt-3">
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bn-text)] transition-colors group-hover:text-[var(--bn-gold)]"
                    >
                      <span>
                        {isInstagram ? "Watch Reel on Instagram" : "Watch AI Video"}
                      </span>
                      <ExternalLink
                        className="h-3 w-3 text-[var(--bn-gold)]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </HorizontalReelCarousel>
      </div>
      <SectionDivider delaySeconds={2.1} />
    </section>
  );
}

export function YouTubeShowcaseSection() {
  const [selectedChannel, setSelectedChannel] = useState<string>("All");

  if (YOUTUBE_VIDEOS.length === 0) return null;

  const channels = [
    "All",
    ...Array.from(new Set(YOUTUBE_VIDEOS.map((item) => item.channel))),
  ];
  const visibleVideos = getFilteredAndMixed(YOUTUBE_VIDEOS, selectedChannel);

  return (
    <section
      id="youtube-videos"
      className="relative overflow-hidden bg-[var(--bn-surface)] py-20 transition-colors duration-300 sm:py-28"
    >
      <Section3DScene variant="youtube" className="opacity-75" />
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="mb-10 grid items-end gap-8 lg:mb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionEyebrow label={WORK_PAGE_COPY.youtubeEyebrow} />
            <h2 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-[var(--bn-text)] sm:text-4xl lg:text-[2.85rem]">
              {WORK_PAGE_COPY.youtubeHeadingLead}{" "}
              <span className="text-[var(--bn-gold)]">
                {WORK_PAGE_COPY.youtubeHeadingAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.72] text-[var(--bn-muted)] sm:text-[17px]">
              {WORK_PAGE_COPY.youtubeIntro}
            </p>
          </div>
        </div>

        <HorizontalReelCarousel
          channels={channels}
          selectedChannel={selectedChannel}
          onSelectChannel={setSelectedChannel}
          ariaLabel="Filter YouTube videos by channel"
          scrollStepPx={380}
        >
          {visibleVideos.map((item, idx) => (
            <article
              key={item.id}
              style={{ boxShadow: "var(--bn-card-shadow)" }}
              className="group flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-[var(--bn-border)] bg-[var(--bn-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--bn-gold)]/60 sm:w-[330px] lg:w-[360px]"
            >
              <a
                href={item.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${item.title} on YouTube`}
                className="relative aspect-video w-full overflow-hidden border-b border-[var(--bn-border)] bg-[#0A0A0A]"
              >
                <YouTubeThumbImg url={item.youtubeUrl} alt={item.title} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20"
                />
                <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#141310]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.11em] text-[#F4DC8B] backdrop-blur-sm">
                    <Youtube className="h-3 w-3" aria-hidden="true" />
                    <span>{item.category}</span>
                  </span>
                  <span className="rounded-full border border-white/25 bg-[#141310]/80 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] text-white backdrop-blur-sm">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#141310]/80 text-[#F4DC8B] shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#141310]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </a>

              <div className="flex flex-grow flex-col p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--bn-gold)]">
                  {item.channel}
                </div>
                <h3 className="mt-2 line-clamp-2 flex-grow text-base font-semibold leading-snug text-[var(--bn-text)]">
                  {item.title}
                </h3>
                <div className="mt-4 border-t border-[var(--bn-border)] pt-3.5">
                  <a
                    href={item.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--bn-text)] transition-colors group-hover:text-[var(--bn-gold)] sm:text-sm"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--bn-gold)]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </HorizontalReelCarousel>
      </div>
      <SectionDivider delaySeconds={2.4} />
    </section>
  );
}
