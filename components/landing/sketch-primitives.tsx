import type { ReactNode } from "react";
import {
  freehandArrowPaths,
  freehandLoopCircle,
  roughLine,
  roughRect,
  sketchCornerHachure,
  type RoughSvgPath,
} from "@/lib/sketch";

function SketchPaths({
  paths,
  nonScaling = false,
}: {
  paths: RoughSvgPath[];
  nonScaling?: boolean;
}) {
  return (
    <>
      {paths.map((item, idx) => (
        <path
          key={idx}
          d={item.d}
          stroke={item.stroke}
          strokeWidth={item.strokeWidth}
          fill={item.fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect={nonScaling ? "non-scaling-stroke" : undefined}
        />
      ))}
    </>
  );
}

interface SketchCardProps {
  seed: number;
  className?: string;
  children: ReactNode;
  stroke?: string;
  hachureColor?: string;
  hachureCorner?: "top-right" | "bottom-right";
  strokeWidth?: number;
  doublePass?: boolean;
}

export function SketchCard({
  seed,
  className = "",
  children,
  stroke = "var(--color-rule-2)",
  hachureColor,
  hachureCorner = "top-right",
  strokeWidth = 1.4,
  doublePass = false,
}: SketchCardProps) {
  const outer = roughRect(2, 2, 196, 196, {
    stroke,
    strokeWidth,
    roughness: 0.9,
    bowing: 0.45,
    seed,
  });
  const second = doublePass
    ? roughRect(4, 3, 192, 193, {
        stroke: "var(--color-rule)",
        strokeWidth: 1,
        roughness: 1.05,
        bowing: 0.65,
        seed: seed + 17,
      })
    : [];
  const hachure = hachureColor ? sketchCornerHachure(56, seed + 53, hachureColor) : [];

  return (
    <div className={`relative rounded-[var(--radius-card)] bg-[var(--color-paper-2)] ${className}`}>
      {hachure.length > 0 ? (
        <svg
          viewBox="0 0 56 56"
          aria-hidden="true"
          className={`pointer-events-none absolute z-0 h-14 w-14 opacity-70 ${
            hachureCorner === "bottom-right"
              ? "right-1 bottom-1 rotate-90"
              : "top-1 right-1"
          }`}
        >
          <SketchPaths paths={hachure} />
        </svg>
      ) : null}

      <div className="relative z-10 h-full">{children}</div>

      <svg
        viewBox="0 0 200 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      >
        <SketchPaths paths={second} nonScaling />
        <SketchPaths paths={outer} nonScaling />
      </svg>
    </div>
  );
}

interface SketchControlBorderProps {
  seed: number;
  stroke?: string;
  strokeWidth?: number;
}

export function SketchControlBorder({
  seed,
  stroke = "var(--color-rule-2)",
  strokeWidth = 1.4,
}: SketchControlBorderProps) {
  const paths = roughRect(2, 2, 196, 44, {
    stroke,
    strokeWidth,
    roughness: 0.85,
    bowing: 0.35,
    seed,
  });

  return (
    <svg
      viewBox="0 0 200 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <SketchPaths paths={paths} nonScaling />
    </svg>
  );
}

interface SketchRuleProps {
  seed: number;
  stroke?: string;
  className?: string;
}

export function SketchRule({
  seed,
  stroke = "var(--color-rule-2)",
  className = "",
}: SketchRuleProps) {
  const paths = roughLine(1, 3, 199, 3, {
    stroke,
    strokeWidth: 1.15,
    roughness: 0.85,
    bowing: 0.4,
    seed,
  });

  return (
    <svg
      viewBox="0 0 200 6"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none block h-1.5 w-full ${className}`}
    >
      <SketchPaths paths={paths} nonScaling />
    </svg>
  );
}

interface SketchVerticalRuleProps {
  seed: number;
  stroke?: string;
  className?: string;
}

export function SketchVerticalRule({
  seed,
  stroke = "var(--color-rule-2)",
  className = "",
}: SketchVerticalRuleProps) {
  const paths = roughLine(3, 2, 3, 198, {
    stroke,
    strokeWidth: 1.4,
    roughness: 0.95,
    bowing: 0.65,
    seed,
  });

  return (
    <svg
      viewBox="0 0 6 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none block h-full w-1.5 ${className}`}
    >
      <SketchPaths paths={paths} nonScaling />
    </svg>
  );
}

const CIRCLE_PATH_CACHE: Record<number, string> = {
  1: freehandLoopCircle(22, 22, 16, 1.3),
  2: freehandLoopCircle(22, 22, 16, 1.7),
  3: freehandLoopCircle(22, 22, 16, 1.1),
};

export function FreehandCircleNumber({ step }: { step: 1 | 2 | 3 }) {
  return (
    <span className="relative inline-grid h-11 w-11 shrink-0 place-items-center bg-[var(--color-paper)] rounded-full">
      <svg
        viewBox="0 0 44 44"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-[var(--color-accent)]"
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

  const viewBox = direction === "down" ? "0 0 44 64" : direction === "right" ? "0 0 92 38" : "0 0 88 52";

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
