"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionDivider } from "./SectionDivider";
import { useTheme } from "./ThemeProvider";

interface PageHeroProps {
  title: string;
  breadcrumb: string;
}

export function PageHero({ title, breadcrumb }: PageHeroProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section className="relative overflow-hidden bg-[var(--bn-surface)] pt-36 pb-20 transition-colors duration-300 sm:pt-44 sm:pb-24">
      {isLight ? (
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

      <div className="relative z-10 mx-auto max-w-7xl px-5 text-center sm:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--bn-text)] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <nav
          aria-label="Breadcrumb"
          className="mt-5 inline-flex items-center gap-2 text-sm text-[var(--bn-muted)]"
        >
          <Link href="/" className="transition-colors hover:text-[var(--bn-gold)]">
            Home
          </Link>
          <ChevronRight
            className="h-4 w-4 text-[var(--bn-gold)]"
            aria-hidden="true"
          />
          <span className="font-medium text-[var(--bn-gold)]">{breadcrumb}</span>
        </nav>
      </div>
      <SectionDivider delaySeconds={0.4} />
    </section>
  );
}
