interface SectionEyebrowProps {
  label: string;
}

/** Highlighted gold pill badge with trailing accent hairline for section headings. */
export function SectionEyebrow({ label }: SectionEyebrowProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="bn-section-eyebrow inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] backdrop-blur-xs sm:text-[13px]">
        <img
          src="/images/icons/sub-title-shape.png"
          alt=""
          className="h-3.5 w-3.5 object-contain"
        />
        <span>{label}</span>
      </div>
      <span
        aria-hidden="true"
        className="h-[1.5px] w-8 rounded-full bg-gradient-to-r from-[var(--bn-gold)] to-transparent"
      />
    </div>
  );
}
