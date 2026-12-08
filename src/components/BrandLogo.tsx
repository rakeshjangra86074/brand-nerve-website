import Link from "next/link";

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
  if (variant === "stacked") {
    return (
      <Link
        href="/"
        onClick={onClick}
        aria-label="Brand Nerve — Home"
        className="inline-flex items-center transition-opacity hover:opacity-90"
      >
        <img
          src="/images/brand-nerve-logo.png"
          alt="Brand Nerve"
          className="h-20 w-auto object-contain sm:h-24"
        />
      </Link>
    );
  }

  const markHeight = size === "sm" ? "h-8" : "h-9 sm:h-10";
  const textSize = size === "sm" ? "text-base" : "text-lg sm:text-xl";

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Brand Nerve — Home"
      className="inline-flex items-center gap-3 whitespace-nowrap transition-opacity hover:opacity-90"
    >
      <img
        src="/images/brand-nerve-mark.png"
        alt=""
        aria-hidden="true"
        className={`${markHeight} w-auto object-contain`}
      />
      <span
        className={`font-extrabold uppercase tracking-[0.09em] leading-none text-white ${textSize}`}
      >
        BRAND <span className="text-[#D4AF37]">NERVE</span>
      </span>
    </Link>
  );
}
