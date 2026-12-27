import type { ReactNode } from "react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import {
  freehandArrowPaths,
  freehandLoopCircle,
  freehandPath,
  roughRect,
  type RoughSvgPath,
} from "@/lib/sketch";
import type { BadgeTone } from "./badge-tones";

const CIRCLE_PATH_CACHE: Record<1 | 2 | 3, string> = {
  1: freehandLoopCircle(22, 22, 16, 0.32, 0.4),
  2: freehandLoopCircle(22, 22, 16, 0.36, 2.2),
  3: freehandLoopCircle(22, 22, 16, 0.28, 4.1),
};

const VERTICAL_LINE_CACHE: Record<1 | 2, string> = {
  1: freehandPath(
    [
      [8.0, 2, 0.28],
      [7.4, 30, 0.74],
      [8.5, 62, 0.78],
      [7.8, 92, 0.7],
      [8.1, 118, 0.28],
    ],
    { size: 2.0, thinning: 0.45, smoothing: 0.7, streamline: 0.55 },
  ),
  2: freehandPath(
    [
      [8.1, 2, 0.28],
      [8.6, 28, 0.72],
      [7.5, 58, 0.78],
      [8.4, 90, 0.72],
      [7.9, 118, 0.28],
    ],
    { size: 2.0, thinning: 0.45, smoothing: 0.7, streamline: 0.55 },
  ),
};

const BADGE_BORDER_CACHE = new Map<string, RoughSvgPath[]>();

function getBadgeBorderPaths(seed: number, stroke: string): RoughSvgPath[] {
  const key = `${seed}:${stroke}`;
  let paths = BADGE_BORDER_CACHE.get(key);
  if (!paths) {
    paths = roughRect(2, 2, 196, 38, {
      stroke,
      strokeWidth: 1.0,
      roughness: 0.65,
      bowing: 0.24,
      disableMultiStroke: true,
      seed,
    });
    BADGE_BORDER_CACHE.set(key, paths);
  }
  return paths;
}

const BADGE_ACCENT_D = freehandPath(
  [
    [16, 40.5, 0.3],
    [68, 39.8, 0.72],
    [132, 41.2, 0.68],
    [184, 40.2, 0.3],
  ],
  { size: 2.2, thinning: 0.55, smoothing: 0.65 },
);

export function FreehandCircleNumber({ step }: { step: 1 | 2 | 3 }) {
  return (
    <span className="relative inline-grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--color-paper)]">
      <svg
        viewBox="0 0 44 44"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-[var(--color-accent)] opacity-85"
      >
        <path d={CIRCLE_PATH_CACHE[step]} fill="currentColor" />
      </svg>
      <span className="measured relative z-10 text-sm font-medium text-[var(--color-accent)]">
        {step}
      </span>
    </span>
  );
}

interface FreehandArrowProps {
  direction: "right" | "down-right" | "down";
  className?: string;
}

export function FreehandArrow({ direction, className = "" }: FreehandArrowProps) {
  const paths =
    direction === "right"
      ? freehandArrowPaths([8, 22], [44, 10], [82, 24], 9)
      : direction === "down-right"
        ? freehandArrowPaths([10, 8], [32, 30], [74, 42], 9)
        : freehandArrowPaths([22, 6], [28, 30], [20, 56], 8);

  const viewBox =
    direction === "down" ? "0 0 44 64" : direction === "right" ? "0 0 92 38" : "0 0 88 52";

  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      className={`pointer-events-none text-[var(--color-accent)] opacity-85 ${className}`}
    >
      {paths.map((d, idx) => (
        <path key={idx} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

export function FreehandVerticalLine({
  variant,
  className,
}: {
  variant: 1 | 2;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      data-sketch-connector=""
      className={cn(
        "pointer-events-none block w-4 flex-1 text-[var(--color-rule-2)] opacity-75",
        className,
      )}
    >
      <path d={VERTICAL_LINE_CACHE[variant]} fill="currentColor" />
    </svg>
  );
}

interface SketchBadgeProps {
  tone: BadgeTone;
  seed: number;
  className?: string;
  children: ReactNode;
}

export function SketchBadge({ tone, seed, className, children }: SketchBadgeProps) {
  const borderPaths = getBadgeBorderPaths(seed, tone.stroke);

  return (
    <Badge
      variant="secondary"
      className={cn(
        "relative overflow-visible border-transparent",
        tone.className,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px block"
      >
        <svg
          viewBox="0 0 200 44"
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          {borderPaths.map((item, idx) => (
            <path
              key={idx}
              d={item.d}
              stroke={item.stroke}
              strokeWidth={item.strokeWidth}
              fill={item.fill}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.46"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <path d={BADGE_ACCENT_D} fill={tone.stroke} fillOpacity="0.28" />
        </svg>
      </span>
      {children}
    </Badge>
  );
}
