import { freehandPath } from "@/lib/sketch";

const DIVIDER_POINTS: number[][] = [
  [12, 12, 0.3],
  [58, 10, 0.72],
  [116, 12, 0.88],
  [180, 14, 0.56],
  [244, 11, 0.48],
  [298, 13, 0.82],
  [346, 12, 0.32],
];

const TICK_LEFT: number[][] = [
  [2, 8, 0.4],
  [4, 16, 0.7],
];

const TICK_RIGHT: number[][] = [
  [358, 8, 0.4],
  [356, 16, 0.7],
];

const DIVIDER_D = freehandPath(DIVIDER_POINTS, {
  size: 5,
  thinning: 0.68,
  smoothing: 0.72,
  streamline: 0.52,
});

const TICK_LEFT_D = freehandPath(TICK_LEFT, { size: 2.6, thinning: 0.5 });
const TICK_RIGHT_D = freehandPath(TICK_RIGHT, { size: 2.6, thinning: 0.5 });

export function MatchaStrokeDivider() {
  return (
    <div aria-hidden="true" className="site-container flex justify-center py-[var(--space-sm)]">
      <svg
        viewBox="0 0 360 24"
        className="h-5 w-[min(22rem,82%)] text-[var(--color-accent)] opacity-75"
      >
        <path d={TICK_LEFT_D} fill="currentColor" opacity="0.55" />
        <path d={DIVIDER_D} fill="currentColor" />
        <path d={TICK_RIGHT_D} fill="currentColor" opacity="0.55" />
      </svg>
    </div>
  );
}
