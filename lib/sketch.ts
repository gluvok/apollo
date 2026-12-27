import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import { getStroke, type StrokeOptions } from "perfect-freehand";

export interface RoughSvgPath {
  d: string;
  stroke: string;
  strokeWidth: number;
  fill: string;
}

const gen = rough.generator();

const PATH_DECIMALS = 2;

function toPaths(drawable: ReturnType<typeof gen.rectangle>): RoughSvgPath[] {
  const options = drawable.options ?? gen.defaultOptions;
  const paths: RoughSvgPath[] = [];

  for (const set of drawable.sets ?? []) {
    if (set.type === "path") {
      paths.push({
        d: gen.opsToPath(set, PATH_DECIMALS),
        stroke: options.stroke,
        strokeWidth: options.strokeWidth,
        fill: "none",
      });
    } else if (set.type === "fillPath") {
      paths.push({
        d: gen.opsToPath(set, PATH_DECIMALS),
        stroke: "none",
        strokeWidth: 0,
        fill: options.fill ?? "none",
      });
    } else if (set.type === "fillSketch") {
      const fillWeight =
        options.fillWeight < 0 ? options.strokeWidth / 2 : options.fillWeight;
      paths.push({
        d: gen.opsToPath(set, PATH_DECIMALS),
        stroke: options.fill ?? "none",
        strokeWidth: fillWeight,
        fill: "none",
      });
    }
  }

  return paths;
}

export function roughRect(
  x: number,
  y: number,
  w: number,
  h: number,
  options: Options,
): RoughSvgPath[] {
  return toPaths(gen.rectangle(x, y, w, h, { bowing: 0.65, roughness: 1.05, ...options }));
}

export function roughLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  options: Options,
): RoughSvgPath[] {
  return toPaths(gen.line(x1, y1, x2, y2, { bowing: 0.55, roughness: 0.95, ...options }));
}

export function roughPolygon(
  points: [number, number][],
  options: Options,
): RoughSvgPath[] {
  return toPaths(gen.polygon(points, { bowing: 0.55, roughness: 0.95, ...options }));
}

export function roughCircle(
  cx: number,
  cy: number,
  diameter: number,
  options: Options,
): RoughSvgPath[] {
  return toPaths(gen.circle(cx, cy, diameter, { bowing: 0.45, roughness: 0.85, ...options }));
}

function pointsToSvgPath(points: number[][]): string {
  if (points.length === 0) return "";
  const parts: string[] = [`M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`];
  for (let i = 0; i < points.length; i += 1) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[(i + 1) % points.length];
    parts.push(
      `Q ${x0.toFixed(2)} ${y0.toFixed(2)} ${((x0 + x1) / 2).toFixed(2)} ${((y0 + y1) / 2).toFixed(2)}`,
    );
  }
  parts.push("Z");
  return parts.join(" ");
}

export function freehandPath(points: number[][], options?: StrokeOptions): string {
  const stroke = getStroke(points, {
    size: 5,
    thinning: 0.6,
    smoothing: 0.65,
    streamline: 0.55,
    simulatePressure: false,
    ...options,
  });
  return pointsToSvgPath(stroke);
}

export function freehandLoopCircle(
  cx: number,
  cy: number,
  radius: number,
  wobble = 0.32,
  phase = 0,
): string {
  const pts: number[][] = [];
  const steps = 40;
  for (let i = 0; i <= steps + 1; i += 1) {
    const t = (i / steps) * Math.PI * 2 - Math.PI * 0.52;
    const dr =
      Math.sin(t * 2 + phase) * wobble +
      Math.cos(t * 3 - phase) * (wobble * 0.35);
    const pressure = 0.55 + 0.22 * Math.sin((i / steps) * Math.PI);
    pts.push([cx + Math.cos(t) * (radius + dr), cy + Math.sin(t) * (radius + dr), pressure]);
  }
  return freehandPath(pts, {
    size: 2.2,
    thinning: 0.42,
    smoothing: 0.78,
    streamline: 0.55,
  });
}

export function freehandArrowPaths(
  start: [number, number],
  control: [number, number],
  end: [number, number],
  headSize = 10,
): string[] {
  const shaftPts: number[][] = [];
  const segments = 14;
  for (let i = 0; i <= segments; i += 1) {
    const u = i / segments;
    const inv = 1 - u;
    const x = inv * inv * start[0] + 2 * inv * u * control[0] + u * u * end[0];
    const y = inv * inv * start[1] + 2 * inv * u * control[1] + u * u * end[1];
    const p = 0.35 + 0.5 * Math.sin(u * Math.PI);
    shaftPts.push([x, y, p]);
  }

  const dx = end[0] - control[0];
  const dy = end[1] - control[1];
  const angle = Math.atan2(dy, dx);
  const spread = 0.58;

  const wingA: number[][] = [
    [end[0] - Math.cos(angle - spread) * headSize, end[1] - Math.sin(angle - spread) * headSize, 0.35],
    [end[0], end[1], 0.85],
  ];
  const wingB: number[][] = [
    [end[0] - Math.cos(angle + spread) * headSize, end[1] - Math.sin(angle + spread) * headSize, 0.35],
    [end[0], end[1], 0.85],
  ];

  return [
    freehandPath(shaftPts, { size: 3.1, thinning: 0.55, smoothing: 0.65 }),
    freehandPath(wingA, { size: 2.8, thinning: 0.55, smoothing: 0.5 }),
    freehandPath(wingB, { size: 2.8, thinning: 0.55, smoothing: 0.5 }),
  ];
}
