"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionDivider } from "./SectionDivider";
import { Section3DScene } from "./Section3DScene";
import { useTheme } from "./ThemeProvider";

interface PageHeroProps {
  title: string;
  breadcrumb: string;
  eyebrow?: string;
  subtitle?: string;
  bannerImage?: string;
}

export function PageHero({
  title,
  breadcrumb,
  eyebrow,
  subtitle,
  bannerImage,
}: PageHeroProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const hasPhotoBanner = Boolean(bannerImage);

  return (
    <section
      className={`relative overflow-hidden pt-32 pb-16 transition-colors duration-300 sm:pt-36 sm:pb-20 ${
        hasPhotoBanner ? "bg-[#0F0E0C]" : "bg-[var(--bn-surface)]"
      }`}
    >
      {hasPhotoBanner ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${bannerImage}')` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.72)_0%,rgba(10,10,10,0.48)_50%,rgba(10,10,10,0.78)_100%)]"
          />
        </>
      ) : isLight ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(212,175,55,0.16),transparent_62%)]"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: "url('/images/background/page-title.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/75 to-[#0A0A0A]"
          />
        </>
      )}

      <Section3DScene
        variant="pageHero"
        forceDark={hasPhotoBanner || !isLight}
        className="z-[1] opacity-80"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
        {eyebrow && (
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0A0A0A]/45 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4DC8B] backdrop-blur-sm">
            <img
              src="/images/icons/sub-title-shape.png"
              alt=""
              className="h-3.5 w-3.5 object-contain"
            />
            <span>{eyebrow}</span>
          </div>
        )}

        <h1
          className={`text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl ${
            hasPhotoBanner ? "text-white" : "text-[var(--bn-text)]"
          }`}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className={`mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
              hasPhotoBanner ? "text-[#E4E2DC]" : "text-[var(--bn-muted)]"
            }`}
          >
            {subtitle}
          </p>
        )}

        <nav
          aria-label="Breadcrumb"
          className={`mt-5 inline-flex items-center gap-2 text-sm ${
            hasPhotoBanner ? "text-white/75" : "text-[var(--bn-muted)]"
          }`}
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#D4AF37]"
          >
            Home
          </Link>
          <ChevronRight
            className="h-4 w-4 text-[#D4AF37]"
            aria-hidden="true"
          />
          <span className="font-medium text-[#F0CC64]">{breadcrumb}</span>
        </nav>
      </div>
      <SectionDivider delaySeconds={0.4} />
    </section>
  );
}
