"use client";

import Link from "next/link";
import { useTheme } from "./ThemeProvider";

interface BrandLogoProps {
  size?: "default" | "sm";
  variant?: "horizontal" | "stacked";
  onClick?: () => void;
}

export function BrandLogo({
  size = "default",
  variant = "horizontal",
  onClick,
}: BrandLogoProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  if (variant === "stacked") {
    return (
      <Link
        href="/"
        onClick={onClick}
        aria-label="Brands Nerve — Home"
        className={`inline-flex items-center transition-all hover:opacity-92 ${
          isLight
            ? "rounded-2xl bg-[#141310] px-6 py-4 shadow-[0_12px_28px_rgba(20,19,16,0.16)] ring-1 ring-[#D4AF37]/40"
            : ""
        }`}
      >
        <img
          src="/images/brand-nerve-logo.png"
          alt="Brands Nerve"
          className="h-20 w-auto object-contain sm:h-24"
        />
      </Link>
    );
  }

  const markHeight = size === "sm" ? "h-7" : "h-8 sm:h-9";
  const textSize = size === "sm" ? "text-base" : "text-lg sm:text-xl";

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Brands Nerve — Home"
      className="inline-flex items-center gap-3 whitespace-nowrap transition-opacity hover:opacity-90"
    >
      <span
        className={
          isLight
            ? "inline-flex items-center justify-center rounded-xl bg-[#141310] px-2 py-1.5 shadow-sm ring-1 ring-[#D4AF37]/45"
            : "inline-flex items-center justify-center"
        }
      >
        <img
          src="/images/brand-nerve-mark.png"
          alt=""
          aria-hidden="true"
          className={`${markHeight} w-auto object-contain`}
        />
      </span>
      <span
        className={`font-extrabold uppercase tracking-[0.09em] leading-none text-[var(--bn-text)] ${textSize}`}
      >
        BRANDS <span className="text-[var(--bn-gold)]">NERVE</span>
      </span>
    </Link>
  );
}
