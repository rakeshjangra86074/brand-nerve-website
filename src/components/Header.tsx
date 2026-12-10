"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";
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
        style={{
          backgroundColor: scrolled
            ? "var(--bn-header-scrolled)"
            : "var(--bn-header-bg)",
        }}
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? isLight
              ? "border-[#B88918]/25 py-3.5 shadow-[0_8px_28px_rgba(20,19,16,0.08)]"
              : "border-[#D4AF37]/25 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : isLight
            ? "border-[#B88918]/15 py-4.5"
            : "border-[#D4AF37]/15 py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-12">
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
                      ? "text-[var(--bn-gold)]"
                      : "text-[var(--bn-text)]/85 hover:text-[var(--bn-gold)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Theme Toggle + CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
              title={isLight ? "Switch to dark mode" : "Switch to light mode"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)]/70 text-[var(--bn-text)] transition-all hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
            >
              {isLight ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/contact"
              className={`hidden items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all md:inline-flex ${
                isLight
                  ? "border-[#141310]/20 bg-[#141310] text-[#FAF8F4] hover:border-[#B88918] hover:bg-[#B88918] hover:text-[#141310]"
                  : "border-white/20 bg-white/[0.04] text-white hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
              }`}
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)]/70 text-[var(--bn-text)] transition-colors hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-[var(--bn-border)] bg-[var(--bn-surface)] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--bn-border)] pb-5">
              <BrandLogo size="sm" onClick={() => setMobileOpen(false)} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--bn-border)] text-[var(--bn-text)] transition-colors hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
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
                        ? "bg-[var(--bn-gold-soft)] text-[var(--bn-gold)]"
                        : "text-[var(--bn-text)]/90 hover:bg-[var(--bn-gold-soft)] hover:text-[var(--bn-gold)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 pt-6">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--bn-border)] bg-[var(--bn-card)] px-5 py-3 text-sm font-semibold text-[var(--bn-text)]"
              >
                {isLight ? (
                  <>
                    <Moon className="h-4 w-4 text-[var(--bn-gold)]" />
                    <span>Dark Mode</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4 text-[var(--bn-gold)]" />
                    <span>Light Mode</span>
                  </>
                )}
              </button>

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
