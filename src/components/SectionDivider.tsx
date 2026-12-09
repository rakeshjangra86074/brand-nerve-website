interface SectionDividerProps {
  delaySeconds?: number;
}

export function SectionDivider({ delaySeconds = 0 }: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="bn-section-divider pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] overflow-hidden"
    >
      <div className="bn-divider-track h-px w-full" />
      <span
        className="bn-divider-beam"
        style={{ animationDelay: `${delaySeconds}s` }}
      />
    </div>
  );
}
