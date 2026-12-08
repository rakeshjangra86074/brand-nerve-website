"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "border-[#D4AF37]/25 bg-[#161511]/95 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : "border-[#D4AF37]/15 bg-[#141310]/80 py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[15px] font-medium transition-colors ${
                    isActive
                      ? "text-[#D4AF37]"
                      : "text-white/85 hover:text-[#D4AF37]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] md:inline-flex"
            >
              <span>Start a conversation</span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#D4AF37]"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-white/10 bg-[#0D0D0C] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <BrandLogo size="sm" onClick={() => setMobileOpen(false)} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#D4AF37]/12 text-[#D4AF37]"
                        : "text-white/90 hover:bg-white/5 hover:text-[#D4AF37]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto pt-6">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-full bg-[#D4AF37] px-6 py-3.5 text-center text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#E3BE48]"
              >
                Start a conversation
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
