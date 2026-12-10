import { MARK_RECTS } from "@/lib/brand-mark";

/** The mark alone, for decorative or large placements. Uses currentColor. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="currentColor">
      {MARK_RECTS.map(([x, y, width, height], index) => (
        <rect key={index} x={x} y={y} width={width} height={height} />
      ))}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-foreground ${className ?? ""}`}>
      <LogoMark className="size-8 shrink-0" />
      <span className="text-[1.125rem] font-bold tracking-normal">Rasim Labs</span>
    </span>
  );
}
