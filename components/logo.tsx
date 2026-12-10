/**
 * Rasim Labs mark (same geometry as public/rasim-lab-logo.svg), drawn in currentColor
 * so it follows the theme: dark on light backgrounds, light on dark ones.
 */
const MARK_RECTS: [number, number, number, number][] = [
  [20, 34.5, 38.5, 4],
  [61.5, 20, 4, 38.5],
  [41.5, 61.5, 38.5, 4],
  [34.5, 41.5, 4, 38.5],
  [28.2, 28.2, 33.3, 3],
  [68.8, 28.2, 3, 33.3],
  [38.5, 68.8, 33.3, 3],
  [28.2, 38.5, 3, 33.3],
  [34.5, 20, 1.8, 14.5],
  [65.5, 34.5, 14.5, 1.8],
  [63.7, 65.5, 1.8, 14.5],
  [20, 63.7, 14.5, 1.8],
];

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
