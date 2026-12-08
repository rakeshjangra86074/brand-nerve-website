import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionDivider } from "./SectionDivider";

interface PageHeroProps {
  title: string;
  breadcrumb: string;
}

export function PageHero({ title, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/8 bg-[#0A0A0A] pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/images/background/page-title.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/75 to-[#0A0A0A]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 text-center sm:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <nav
          aria-label="Breadcrumb"
          className="mt-5 inline-flex items-center gap-2 text-sm text-[#C8C8C4]"
        >
          <Link href="/" className="transition-colors hover:text-[#D4AF37]">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          <span className="text-[#D4AF37]">{breadcrumb}</span>
        </nav>
      </div>
      <SectionDivider delaySeconds={0.4} />
    </section>
  );
}
