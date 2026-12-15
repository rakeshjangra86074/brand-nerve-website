"use client";

import { useEffect, useRef } from "react";
import { SOCIAL_LINKS } from "@/lib/site-data";
import { useTheme } from "./ThemeProvider";

const CLICKABLE_SOCIAL_MAP: Partial<
  Record<SocialPlatform, { label: string; href: string }>
> = Object.fromEntries(
  SOCIAL_LINKS.map((item) => [item.id, { label: item.label, href: item.href }])
);

export type Section3DVariant =
  | "intro"
  | "marquee"
  | "approach"
  | "why"
  | "testimonials"
  | "cta"
  | "pageHero"
  | "services"
  | "work"
  | "shorts"
  | "aiVideos"
  | "youtube"
  | "contact"
  | "about";

type SocialPlatform =
  | "instagram"
  | "youtube"
  | "linkedin"
  | "x"
  | "facebook"
  | "whatsapp"
  | "tiktok";

interface FloatingSocialBadge {
  id: string;
  platform: SocialPlatform;
  positionClass: string;
  sizeClass: string;
  iconSizeClass: string;
  floatVariant: "a" | "b" | "c";
  delaySeconds: number;
  depth: number;
  opacityClass: string;
}

interface Section3DSceneProps {
  variant: Section3DVariant;
  className?: string;
  forceDark?: boolean;
}

const SECTION_SOCIAL_BADGES: Record<
  Exclude<Section3DVariant, "marquee">,
  FloatingSocialBadge[]
> = {
  intro: [
    {
      id: "intro-ig",
      platform: "instagram",
      positionClass: "top-[7%] right-[2.5%] sm:right-[4%] flex",
      sizeClass: "h-14 w-14 sm:h-16 sm:w-16",
      iconSizeClass: "h-6 w-6 sm:h-7 sm:w-7",
      floatVariant: "a",
      delaySeconds: 0,
      depth: 18,
      opacityClass: "opacity-55 sm:opacity-75",
    },
    {
      id: "intro-yt",
      platform: "youtube",
      positionClass: "bottom-[7%] right-[2.5%] hidden md:flex",
      sizeClass: "h-13 w-13 sm:h-15 sm:w-15",
      iconSizeClass: "h-6 w-6 sm:h-7 sm:w-7",
      floatVariant: "b",
      delaySeconds: 1.1,
      depth: 14,
      opacityClass: "opacity-65",
    },
    {
      id: "intro-li",
      platform: "linkedin",
      positionClass: "bottom-[8%] left-[2%] sm:left-[3%] flex",
      sizeClass: "h-13 w-13 sm:h-14 sm:w-14",
      iconSizeClass: "h-5.5 w-5.5 sm:h-6 sm:w-6",
      floatVariant: "c",
      delaySeconds: 0.6,
      depth: 12,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "intro-x",
      platform: "x",
      positionClass: "top-[10%] left-[44%] hidden lg:flex",
      sizeClass: "h-11 w-11",
      iconSizeClass: "h-4.5 w-4.5",
      floatVariant: "b",
      delaySeconds: 1.9,
      depth: 9,
      opacityClass: "opacity-65",
    },
  ],
  approach: [
    {
      id: "approach-ig",
      platform: "instagram",
      positionClass: "top-[6%] right-[5%] sm:right-[9%] flex",
      sizeClass: "h-14 w-14 sm:h-16 sm:w-16",
      iconSizeClass: "h-6 w-6 sm:h-7 sm:w-7",
      floatVariant: "a",
      delaySeconds: 0.2,
      depth: 18,
      opacityClass: "opacity-60 sm:opacity-80",
    },
    {
      id: "approach-yt",
      platform: "youtube",
      positionClass: "top-[13%] right-[18%] hidden sm:flex",
      sizeClass: "h-12 w-12",
      iconSizeClass: "h-5 w-5",
      floatVariant: "c",
      delaySeconds: 1.4,
      depth: 11,
      opacityClass: "opacity-65",
    },
    {
      id: "approach-li",
      platform: "linkedin",
      positionClass: "top-[46%] left-[1.5%] hidden xl:flex",
      sizeClass: "h-13 w-13",
      iconSizeClass: "h-5.5 w-5.5",
      floatVariant: "b",
      delaySeconds: 0.8,
      depth: 14,
      opacityClass: "opacity-65",
    },
    {
      id: "approach-fb",
      platform: "facebook",
      positionClass: "bottom-[7%] left-[2%] sm:left-[4%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "c",
      delaySeconds: 1.8,
      depth: 12,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "approach-tt",
      platform: "tiktok",
      positionClass: "bottom-[9%] right-[2%] sm:right-[4%] flex",
      sizeClass: "h-13 w-13 sm:h-15 sm:w-15",
      iconSizeClass: "h-5.5 w-5.5 sm:h-6 sm:w-6",
      floatVariant: "a",
      delaySeconds: 2.3,
      depth: 16,
      opacityClass: "opacity-50 sm:opacity-70",
    },
  ],
  why: [
    {
      id: "why-li",
      platform: "linkedin",
      positionClass: "top-[8%] left-[3%] sm:left-[4%] flex",
      sizeClass: "h-13 w-13 sm:h-15 sm:w-15",
      iconSizeClass: "h-5.5 w-5.5 sm:h-6 sm:w-6",
      floatVariant: "a",
      delaySeconds: 0.3,
      depth: 16,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "why-ig",
      platform: "instagram",
      positionClass: "bottom-[7%] left-[44%] hidden lg:flex",
      sizeClass: "h-15 w-15",
      iconSizeClass: "h-6.5 w-6.5",
      floatVariant: "b",
      delaySeconds: 1.2,
      depth: 18,
      opacityClass: "opacity-70",
    },
    {
      id: "why-x",
      platform: "x",
      positionClass: "top-[12%] left-[44%] hidden lg:flex",
      sizeClass: "h-12 w-12",
      iconSizeClass: "h-5 w-5",
      floatVariant: "c",
      delaySeconds: 0.9,
      depth: 11,
      opacityClass: "opacity-65",
    },
    {
      id: "why-yt",
      platform: "youtube",
      positionClass: "top-[9%] right-[2.5%] hidden md:flex",
      sizeClass: "h-14 w-14",
      iconSizeClass: "h-6 w-6",
      floatVariant: "b",
      delaySeconds: 1.7,
      depth: 15,
      opacityClass: "opacity-65",
    },
    {
      id: "why-wa",
      platform: "whatsapp",
      positionClass: "bottom-[10%] right-[3%] hidden lg:flex",
      sizeClass: "h-13 w-13",
      iconSizeClass: "h-5.5 w-5.5",
      floatVariant: "a",
      delaySeconds: 2.2,
      depth: 13,
      opacityClass: "opacity-60",
    },
  ],
  testimonials: [
    {
      id: "testi-ig",
      platform: "instagram",
      positionClass: "top-[8%] right-[4%] sm:right-[16%] flex",
      sizeClass: "h-14 w-14 sm:h-15 sm:w-15",
      iconSizeClass: "h-6 w-6 sm:h-6.5 sm:w-6.5",
      floatVariant: "a",
      delaySeconds: 0.1,
      depth: 17,
      opacityClass: "opacity-45 sm:opacity-70",
    },
    {
      id: "testi-yt",
      platform: "youtube",
      positionClass: "top-[32%] left-[1.5%] hidden xl:flex",
      sizeClass: "h-14 w-14",
      iconSizeClass: "h-6 w-6",
      floatVariant: "b",
      delaySeconds: 1.3,
      depth: 15,
      opacityClass: "opacity-70",
    },
    {
      id: "testi-li",
      platform: "linkedin",
      positionClass: "bottom-[8%] left-[3%] sm:left-[6%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "c",
      delaySeconds: 0.7,
      depth: 13,
      opacityClass: "opacity-40 sm:opacity-65",
    },
    {
      id: "testi-fb",
      platform: "facebook",
      positionClass: "bottom-[8%] right-[3%] sm:right-[8%] flex",
      sizeClass: "h-13 w-13 sm:h-14 sm:w-14",
      iconSizeClass: "h-5.5 w-5.5 sm:h-6 sm:w-6",
      floatVariant: "b",
      delaySeconds: 2.0,
      depth: 14,
      opacityClass: "opacity-45 sm:opacity-65",
    },
  ],
  cta: [
    {
      id: "cta-ig",
      platform: "instagram",
      positionClass: "top-[11%] right-[6%] hidden sm:flex",
      sizeClass: "h-14 w-14",
      iconSizeClass: "h-6 w-6",
      floatVariant: "a",
      delaySeconds: 0.2,
      depth: 16,
      opacityClass: "opacity-60",
    },
    {
      id: "cta-li",
      platform: "linkedin",
      positionClass: "bottom-[11%] right-[22%] hidden lg:flex",
      sizeClass: "h-12 w-12",
      iconSizeClass: "h-5 w-5",
      floatVariant: "b",
      delaySeconds: 1.1,
      depth: 12,
      opacityClass: "opacity-55",
    },
    {
      id: "cta-wa",
      platform: "whatsapp",
      positionClass: "top-[16%] right-[19%] hidden md:flex",
      sizeClass: "h-11 w-11",
      iconSizeClass: "h-5 w-5",
      floatVariant: "c",
      delaySeconds: 1.7,
      depth: 10,
      opacityClass: "opacity-50",
    },
  ],
  pageHero: [
    {
      id: "ph-ig",
      platform: "instagram",
      positionClass: "top-[28%] left-[3%] sm:left-[6%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "a",
      delaySeconds: 0.1,
      depth: 15,
      opacityClass: "opacity-45 sm:opacity-70",
    },
    {
      id: "ph-yt",
      platform: "youtube",
      positionClass: "bottom-[16%] left-[7%] hidden md:flex",
      sizeClass: "h-12 w-12",
      iconSizeClass: "h-5 w-5",
      floatVariant: "b",
      delaySeconds: 1.1,
      depth: 12,
      opacityClass: "opacity-60",
    },
    {
      id: "ph-li",
      platform: "linkedin",
      positionClass: "top-[26%] right-[3%] sm:right-[6%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "c",
      delaySeconds: 0.5,
      depth: 16,
      opacityClass: "opacity-45 sm:opacity-70",
    },
    {
      id: "ph-x",
      platform: "x",
      positionClass: "bottom-[18%] right-[8%] hidden md:flex",
      sizeClass: "h-11 w-11",
      iconSizeClass: "h-4.5 w-4.5",
      floatVariant: "b",
      delaySeconds: 1.6,
      depth: 11,
      opacityClass: "opacity-55",
    },
  ],
  services: [
    {
      id: "srv-ig",
      platform: "instagram",
      positionClass: "top-[5%] right-[3%] sm:right-[6%] flex",
      sizeClass: "h-14 w-14 sm:h-15 sm:w-15",
      iconSizeClass: "h-6 w-6 sm:h-6.5 sm:w-6.5",
      floatVariant: "a",
      delaySeconds: 0.2,
      depth: 16,
      opacityClass: "opacity-50 sm:opacity-70",
    },
    {
      id: "srv-yt",
      platform: "youtube",
      positionClass: "top-[42%] left-[1.5%] hidden xl:flex",
      sizeClass: "h-13 w-13",
      iconSizeClass: "h-5.5 w-5.5",
      floatVariant: "b",
      delaySeconds: 1.2,
      depth: 14,
      opacityClass: "opacity-65",
    },
    {
      id: "srv-li",
      platform: "linkedin",
      positionClass: "top-[52%] right-[1.5%] hidden xl:flex",
      sizeClass: "h-13 w-13",
      iconSizeClass: "h-5.5 w-5.5",
      floatVariant: "c",
      delaySeconds: 0.7,
      depth: 13,
      opacityClass: "opacity-65",
    },
    {
      id: "srv-wa",
      platform: "whatsapp",
      positionClass: "bottom-[6%] left-[2.5%] sm:left-[4%] flex",
      sizeClass: "h-12 w-12",
      iconSizeClass: "h-5 w-5",
      floatVariant: "a",
      delaySeconds: 1.8,
      depth: 11,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "srv-tt",
      platform: "tiktok",
      positionClass: "bottom-[7%] right-[3%] sm:right-[5%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "b",
      delaySeconds: 2.1,
      depth: 15,
      opacityClass: "opacity-45 sm:opacity-65",
    },
  ],
  work: [
    {
      id: "wrk-ig",
      platform: "instagram",
      positionClass: "top-[6%] right-[3%] sm:right-[6%] flex",
      sizeClass: "h-14 w-14 sm:h-15 sm:w-15",
      iconSizeClass: "h-6 w-6",
      floatVariant: "a",
      delaySeconds: 0.2,
      depth: 16,
      opacityClass: "opacity-50 sm:opacity-70",
    },
    {
      id: "wrk-li",
      platform: "linkedin",
      positionClass: "top-[44%] left-[1.5%] hidden xl:flex",
      sizeClass: "h-13 w-13",
      iconSizeClass: "h-5.5 w-5.5",
      floatVariant: "b",
      delaySeconds: 1.0,
      depth: 14,
      opacityClass: "opacity-65",
    },
    {
      id: "wrk-yt",
      platform: "youtube",
      positionClass: "bottom-[7%] left-[2.5%] sm:left-[4%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "c",
      delaySeconds: 1.6,
      depth: 12,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "wrk-fb",
      platform: "facebook",
      positionClass: "bottom-[7%] right-[3%] sm:right-[5%] flex",
      sizeClass: "h-12 w-12 sm:h-13 sm:w-13",
      iconSizeClass: "h-5 w-5",
      floatVariant: "a",
      delaySeconds: 2.0,
      depth: 14,
      opacityClass: "opacity-45 sm:opacity-65",
    },
  ],
  shorts: [
    {
      id: "sh-yt",
      platform: "youtube",
      positionClass: "top-[8%] right-[3%] sm:right-[7%] flex",
      sizeClass: "h-14 w-14 sm:h-15 sm:w-15",
      iconSizeClass: "h-6 w-6",
      floatVariant: "a",
      delaySeconds: 0.1,
      depth: 16,
      opacityClass: "opacity-50 sm:opacity-70",
    },
    {
      id: "sh-ig",
      platform: "instagram",
      positionClass: "bottom-[8%] left-[2%] sm:left-[4%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "b",
      delaySeconds: 1.1,
      depth: 14,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "sh-tt",
      platform: "tiktok",
      positionClass: "bottom-[9%] right-[3%] sm:right-[6%] flex",
      sizeClass: "h-12 w-12 sm:h-13 sm:w-13",
      iconSizeClass: "h-5 w-5",
      floatVariant: "c",
      delaySeconds: 1.8,
      depth: 12,
      opacityClass: "opacity-45 sm:opacity-65",
    },
  ],
  aiVideos: [
    {
      id: "aiv-ig",
      platform: "instagram",
      positionClass: "top-[8%] right-[3%] sm:right-[7%] flex",
      sizeClass: "h-14 w-14 sm:h-15 sm:w-15",
      iconSizeClass: "h-6 w-6",
      floatVariant: "b",
      delaySeconds: 0.3,
      depth: 16,
      opacityClass: "opacity-50 sm:opacity-70",
    },
    {
      id: "aiv-yt",
      platform: "youtube",
      positionClass: "bottom-[8%] left-[2%] sm:left-[4%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "a",
      delaySeconds: 1.3,
      depth: 14,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "aiv-x",
      platform: "x",
      positionClass: "bottom-[9%] right-[3%] sm:right-[6%] flex",
      sizeClass: "h-12 w-12",
      iconSizeClass: "h-5 w-5",
      floatVariant: "c",
      delaySeconds: 2.0,
      depth: 11,
      opacityClass: "opacity-45 sm:opacity-65",
    },
  ],
  youtube: [
    {
      id: "ytv-yt",
      platform: "youtube",
      positionClass: "top-[8%] right-[3%] sm:right-[7%] flex",
      sizeClass: "h-14 w-14 sm:h-15 sm:w-15",
      iconSizeClass: "h-6 w-6",
      floatVariant: "a",
      delaySeconds: 0.2,
      depth: 16,
      opacityClass: "opacity-50 sm:opacity-70",
    },
    {
      id: "ytv-li",
      platform: "linkedin",
      positionClass: "bottom-[8%] left-[2%] sm:left-[4%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "c",
      delaySeconds: 1.0,
      depth: 13,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "ytv-fb",
      platform: "facebook",
      positionClass: "bottom-[9%] right-[3%] sm:right-[6%] flex",
      sizeClass: "h-12 w-12 sm:h-13 sm:w-13",
      iconSizeClass: "h-5 w-5",
      floatVariant: "b",
      delaySeconds: 1.7,
      depth: 12,
      opacityClass: "opacity-45 sm:opacity-65",
    },
  ],
  contact: [
    {
      id: "cnt-wa",
      platform: "whatsapp",
      positionClass: "top-[8%] right-[3%] sm:right-[6%] flex",
      sizeClass: "h-13 w-13 sm:h-15 sm:w-15",
      iconSizeClass: "h-5.5 w-5.5 sm:h-6 sm:w-6",
      floatVariant: "a",
      delaySeconds: 0.2,
      depth: 16,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "cnt-ig",
      platform: "instagram",
      positionClass: "bottom-[10%] left-[2.5%] sm:left-[5%] flex",
      sizeClass: "h-13 w-13 sm:h-15 sm:w-15",
      iconSizeClass: "h-5.5 w-5.5 sm:h-6 sm:w-6",
      floatVariant: "b",
      delaySeconds: 1.0,
      depth: 15,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "cnt-li",
      platform: "linkedin",
      positionClass: "top-[42%] left-[44%] hidden lg:flex",
      sizeClass: "h-12 w-12",
      iconSizeClass: "h-5 w-5",
      floatVariant: "c",
      delaySeconds: 1.6,
      depth: 12,
      opacityClass: "opacity-65",
    },
    {
      id: "cnt-x",
      platform: "x",
      positionClass: "bottom-[8%] right-[3%] hidden md:flex",
      sizeClass: "h-12 w-12",
      iconSizeClass: "h-5 w-5",
      floatVariant: "a",
      delaySeconds: 2.1,
      depth: 11,
      opacityClass: "opacity-60",
    },
  ],
  about: [
    {
      id: "abt-ig",
      platform: "instagram",
      positionClass: "top-[8%] right-[3%] sm:right-[6%] flex",
      sizeClass: "h-14 w-14 sm:h-15 sm:w-15",
      iconSizeClass: "h-6 w-6",
      floatVariant: "a",
      delaySeconds: 0.2,
      depth: 16,
      opacityClass: "opacity-50 sm:opacity-70",
    },
    {
      id: "abt-li",
      platform: "linkedin",
      positionClass: "top-[42%] left-[1.5%] hidden xl:flex",
      sizeClass: "h-13 w-13",
      iconSizeClass: "h-5.5 w-5.5",
      floatVariant: "b",
      delaySeconds: 1.0,
      depth: 13,
      opacityClass: "opacity-65",
    },
    {
      id: "abt-yt",
      platform: "youtube",
      positionClass: "bottom-[8%] left-[2.5%] sm:left-[4%] flex",
      sizeClass: "h-12 w-12 sm:h-14 sm:w-14",
      iconSizeClass: "h-5 w-5 sm:h-6 sm:w-6",
      floatVariant: "c",
      delaySeconds: 1.6,
      depth: 14,
      opacityClass: "opacity-45 sm:opacity-65",
    },
    {
      id: "abt-wa",
      platform: "whatsapp",
      positionClass: "bottom-[8%] right-[3%] sm:right-[5%] flex",
      sizeClass: "h-12 w-12 sm:h-13 sm:w-13",
      iconSizeClass: "h-5 w-5",
      floatVariant: "a",
      delaySeconds: 2.1,
      depth: 12,
      opacityClass: "opacity-45 sm:opacity-65",
    },
  ],
};

function SocialIconGlyph({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className: string;
}) {
  switch (platform) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <rect x="3" y="3" width="18" height="18" rx="5.2" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="2.2"
            y="4.8"
            width="19.6"
            height="14.4"
            rx="4.2"
            stroke="currentColor"
            strokeWidth={1.85}
          />
          <path d="M10.2 9.1L15.6 12L10.2 14.9V9.1Z" fill="currentColor" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <circle cx="6.5" cy="6.5" r="1.75" />
          <rect x="5" y="10" width="3" height="9" rx="0.8" />
          <path d="M11 10h2.85v1.32h.04c.48-.82 1.48-1.56 3.01-1.56 2.86 0 3.6 1.77 3.6 4.24V19h-3v-4.25c0-1.15-.3-2.12-1.58-2.12-1.12 0-1.92.75-1.92 2.12V19h-3v-9Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M18.244 3H21.3l-6.674 7.628L22.5 21h-6.172l-4.833-6.32L5.963 21H2.905l7.14-8.16L2.5 3h6.328l4.369 5.776L18.244 3Zm-1.073 16.17h1.693L7.908 4.73H6.09l11.08 14.44Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M13.85 21v-8.1h2.72l.41-3.16h-3.13V7.72c0-.91.25-1.54 1.56-1.54h1.67V3.36c-.29-.04-1.28-.12-2.43-.12-2.41 0-4.05 1.47-4.05 4.17v2.33H7.88v3.16h2.72V21h3.25Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M20.5 11.7a8.5 8.5 0 0 1-12.53 7.48L3.5 20.5l1.36-4.32A8.5 8.5 0 1 1 20.5 11.7Z" />
          <path d="M9.4 8.9c.22-.46.46-.47.68-.48h.58c.18 0 .44.07.66.52l.76 1.82c.13.3.08.53-.08.73l-.52.62c-.12.14-.14.32-.04.48a7.4 7.4 0 0 0 2.57 2.45c.18.1.35.06.48-.08l.63-.72c.19-.21.42-.24.7-.11l1.77.84c.38.18.48.4.46.66-.04.68-.55 1.4-1.25 1.66-.65.24-1.52.27-3.05-.37a10.45 10.45 0 0 1-4.82-4.63c-.74-1.45-.75-2.5-.33-3.39Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M16.65 4.2A4.86 4.86 0 0 0 19.6 6v2.75a7.55 7.55 0 0 1-2.95-.72v5.79a5.45 5.45 0 1 1-4.7-5.4v2.82a2.68 2.68 0 1 0 1.92 2.57V3h2.78v1.2Z" />
        </svg>
      );
  }
}

function MarqueeWaveCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    let isVisible = true;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      pointerY = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const startTime = performance.now();

    const getGold = (alpha: number) => {
      const isLight = document.documentElement.dataset.theme === "light";
      if (isLight) {
        return `rgba(168, 122, 20, ${Math.min(0.85, alpha * 1.45)})`;
      }
      return `rgba(212, 175, 55, ${alpha})`;
    };

    const render = (now: number) => {
      if (!isVisible && !prefersReducedMotion) {
        animId = 0;
        return;
      }

      const t = prefersReducedMotion ? 1.8 : (now - startTime) / 1000;
      smoothPX += (pointerX - smoothPX) * 0.05;
      smoothPY += (pointerY - smoothPY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const ox = width * 0.5;
      const oy = height * 0.55;
      const fov = Math.max(width * 0.58, 520);
      const rows = 5;
      const cols = 22;
      const yaw = smoothPX * 0.14;
      const pitch = 0.32 + smoothPY * 0.12;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      for (let r = 0; r < rows; r++) {
        const z0 = -110 + r * 58;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const nx = c / cols - 0.5;
          const x0 = nx * 980;
          const y0 =
            Math.sin(nx * 7 + t * 0.9 + r * 0.65) * 26 +
            Math.cos(nx * 4 - t * 0.5) * 14 -
            10;

          const x1 = x0 * cy - z0 * sy;
          const z1 = x0 * sy + z0 * cy;
          const y2 = y0 * cp - z1 * sp;
          const z2 = y0 * sp + z1 * cp;
          const scale = fov / Math.max(120, 660 + z2);
          const px = ox + x1 * scale;
          const py = oy - y2 * scale;

          if (c === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = getGold(0.08 + (rows - r) * 0.032);
        ctx.lineWidth = r === 0 ? 1.35 : 0.9;
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && animId === 0) {
          animId = window.requestAnimationFrame(render);
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      } else if (isVisible && !prefersReducedMotion && animId === 0) {
        animId = window.requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
    />
  );
}

export function Section3DScene({
  variant,
  className = "",
  forceDark = false,
}: Section3DSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const isLight = theme === "light" && !forceDark;

  useEffect(() => {
    if (variant === "marquee") return;
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onPointerMove = (e: PointerEvent) => {
      const px = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const py = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      el.style.setProperty("--bn-px", px.toFixed(4));
      el.style.setProperty("--bn-py", py.toFixed(4));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [variant]);

  if (variant === "marquee") {
    return <MarqueeWaveCanvas className={className} />;
  }

  const badges = SECTION_SOCIAL_BADGES[variant];

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={
        {
          zIndex: 20,
          "--bn-px": "0",
          "--bn-py": "0",
        } as React.CSSProperties
      }
    >
      {badges.map((badge) => {
        const floatClass =
          badge.floatVariant === "a"
            ? "bn-social-float-a"
            : badge.floatVariant === "b"
              ? "bn-social-float-b"
              : "bn-social-float-c";
        const socialLink = CLICKABLE_SOCIAL_MAP[badge.platform];

        const tileStyle: React.CSSProperties = {
          animationDelay: `${badge.delaySeconds}s`,
          boxShadow: isLight
            ? "inset 0 1px 1px rgba(255, 255, 255, 0.9), 0 5px 0 rgba(184, 137, 24, 0.2), 0 16px 32px rgba(20, 19, 16, 0.08)"
            : "inset 0 1px 1px rgba(255, 240, 185, 0.16), 0 5px 0 rgba(212, 175, 55, 0.22), 0 18px 34px rgba(0, 0, 0, 0.55)",
        };

        const tileBaseClasses = `${floatClass} ${badge.sizeClass} relative flex items-center justify-center rounded-[18px] border backdrop-blur-xs ${
          isLight
            ? "border-[#B88918]/35 bg-gradient-to-br from-[#FFFFFF] via-[#FAF7EF] to-[#EFE6D2] text-[#A4760F]"
            : "border-[#D4AF37]/35 bg-gradient-to-br from-[#1D1B16] via-[#151411] to-[#0D0C0A] text-[#E5C158]"
        }`;

        const tileInner = (
          <>
            {/* Top-left specular highlight rim */}
            <span
              className={`pointer-events-none absolute inset-[2px] rounded-[15px] border ${
                isLight ? "border-white/75" : "border-[#F4DC8B]/10"
              }`}
            />
            <SocialIconGlyph
              platform={badge.platform}
              className={`relative z-10 ${badge.iconSizeClass} drop-shadow-xs`}
            />
          </>
        );

        return (
          <div
            key={badge.id}
            aria-hidden={socialLink ? undefined : "true"}
            className={`absolute ${badge.positionClass} ${badge.opacityClass} items-center justify-center ${
              socialLink
                ? "transition-opacity duration-200 hover:opacity-100"
                : "pointer-events-none"
            }`}
            style={{
              perspective: "700px",
              transform: `translate3d(calc(var(--bn-px, 0) * ${badge.depth}px), calc(var(--bn-py, 0) * ${badge.depth}px), 0)`,
              transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Soft Gold Ambient Halo behind the 3D Social Tile */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-full blur-xl"
              style={{
                background: isLight
                  ? "radial-gradient(circle, rgba(184, 137, 24, 0.16) 0%, transparent 70%)"
                  : "radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, transparent 70%)",
              }}
            />

            {/* Extruded 3D Social Media Icon Tile */}
            {socialLink ? (
              <a
                href={socialLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Brands Nerve on ${socialLink.label}`}
                title={`Visit Brands Nerve on ${socialLink.label}`}
                className={`${tileBaseClasses} pointer-events-auto cursor-pointer transition-all duration-200 hover:scale-110 hover:border-[var(--bn-gold)] hover:shadow-[0_14px_30px_rgba(184,137,24,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bn-gold)]`}
                style={tileStyle}
              >
                {tileInner}
              </a>
            ) : (
              <div className={tileBaseClasses} style={tileStyle}>
                {tileInner}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
