import {
  roughCircle,
  roughLine,
  roughPolygon,
  roughRect,
} from "@/lib/sketch";
import { ICON_MAP } from "../icon-map";

export const PLATE = "DL1LAV0581";
export const IN_TIME = "21:25";
export const OUT_TIME = "22:10";
export const TARE_KG = 3550;
export const GROSS_KG = 6750;
export const NET_KG = GROSS_KG - TARE_KG;

export type PhaseState = "arriving" | "tare" | "loading" | "hold" | "gross" | "synced";

export const PHASE_COPY: Record<PhaseState, { text: string; tone: "cool" | "person" | "ok" }> = {
  arriving: { text: "Empty arrival", tone: "cool" },
  tare: { text: "Tare recorded", tone: "cool" },
  loading: { text: "Loading at bay", tone: "cool" },
  hold: { text: "Human hold", tone: "person" },
  gross: { text: "Gross settled", tone: "cool" },
  synced: { text: "Saved on LAN", tone: "ok" },
};

export const EVENT_LOG = [
  {
    id: "anpr",
    time: "21:25:04",
    channel: "ANPR",
    icon: ICON_MAP.cameras,
    message: "Existing or new IP cameras locked DL1LAV0581",
    tone: "cool",
    activeOn: ["arriving", "tare"] as PhaseState[],
  },
  {
    id: "safety",
    time: "22:10:02",
    channel: "Zone 01",
    icon: ICON_MAP.warning,
    message: "Hold triggered while person cleared deck",
    tone: "person",
    activeOn: ["loading", "hold"] as PhaseState[],
  },
  {
    id: "erp",
    time: "22:10:09",
    channel: "Ledger",
    icon: ICON_MAP.localStorage,
    message: "Signed slip #3 saved offline on local LAN",
    tone: "ok",
    activeOn: ["gross", "synced"] as PhaseState[],
  },
] as const;

export const LOAD_CELLS = [
  { id: "1", x: 158, label: "LC-01", seed: 101 },
  { id: "2", x: 238, label: "LC-02", seed: 102 },
  { id: "3", x: 318, label: "LC-03", seed: 103 },
  { id: "4", x: 398, label: "LC-04", seed: 104 },
  { id: "5", x: 478, label: "LC-05", seed: 105 },
  { id: "6", x: 558, label: "LC-06", seed: 106 },
] as const;

export function formatKg(value: number) {
  return `${Math.round(value).toLocaleString("en-US")}\u00A0kg`;
}

export const SKETCH = {
  runway: roughLine(0, 248, 720, 248, {
    stroke: "var(--color-rule-2)",
    strokeWidth: 1.6,
    roughness: 0.65,
    seed: 1,
  }),
  rampLeft: roughPolygon(
    [
      [22, 248],
      [124, 238],
      [124, 264],
      [22, 264],
    ],
    {
      stroke: "var(--color-rule-2)",
      strokeWidth: 1.1,
      fill: "var(--color-paper-2)",
      fillStyle: "solid",
      roughness: 0.65,
      seed: 2,
    },
  ),
  rampRight: roughPolygon(
    [
      [592, 238],
      [696, 248],
      [696, 264],
      [592, 264],
    ],
    {
      stroke: "var(--color-rule-2)",
      strokeWidth: 1.1,
      fill: "var(--color-paper-2)",
      fillStyle: "solid",
      roughness: 0.65,
      seed: 3,
    },
  ),
  pit: roughRect(124, 238, 468, 28, {
    stroke: "var(--color-rule-2)",
    strokeWidth: 1.1,
    fill: "var(--color-paper)",
    fillStyle: "solid",
    roughness: 0.65,
    seed: 4,
  }),
  deck: roughRect(126, 232, 464, 8, {
    stroke: "var(--color-ink)",
    strokeWidth: 1.4,
    fill: "var(--color-paper-2)",
    fillStyle: "solid",
    roughness: 0.6,
    seed: 5,
  }),
  mastLeft: roughLine(62, 84, 62, 248, { stroke: "var(--color-ink-2)", strokeWidth: 2.5, roughness: 0.6, seed: 7 }),
  armLeft: roughLine(62, 92, 106, 102, { stroke: "var(--color-ink-2)", strokeWidth: 2.0, roughness: 0.6, seed: 8 }),
  mastRight: roughLine(624, 84, 624, 248, { stroke: "var(--color-ink-2)", strokeWidth: 2.5, roughness: 0.6, seed: 9 }),
  armRight: roughLine(624, 94, 520, 104, { stroke: "var(--color-ink-2)", strokeWidth: 2.0, roughness: 0.6, seed: 10 }),
  chassis: roughRect(14, 94, 254, 12, {
    stroke: "var(--color-ink)",
    strokeWidth: 1.35,
    fill: "var(--color-paper-3)",
    fillStyle: "solid",
    roughness: 0.55,
    seed: 11,
  }),
  fuelTank: roughRect(114, 96, 42, 14, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.1,
    fill: "var(--color-paper-2)",
    fillStyle: "solid",
    roughness: 0.4,
    seed: 18,
  }),
  batteryBox: roughRect(162, 97, 22, 11, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.05,
    fill: "var(--color-paper-2)",
    fillStyle: "solid",
    roughness: 0.4,
    seed: 19,
  }),
  cargo: roughPolygon(
    [
      [24, 60],
      [46, 30],
      [114, 24],
      [170, 34],
      [188, 60],
    ],
    {
      stroke: "var(--color-cool)",
      strokeWidth: 1.25,
      fill: "var(--color-cool-soft)",
      fillStyle: "hachure",
      hachureGap: 6,
      roughness: 0.7,
      seed: 12,
    },
  ),
  rack: roughRect(18, 60, 172, 34, {
    stroke: "var(--color-ink)",
    strokeWidth: 1.35,
    fill: "var(--color-paper-2)",
    fillStyle: "solid",
    roughness: 0.55,
    seed: 13,
  }),
  cab: roughPolygon(
    [
      [198, 94],
      [198, 30],
      [244, 30],
      [274, 66],
      [274, 94],
    ],
    {
      stroke: "var(--color-ink)",
      strokeWidth: 1.5,
      fill: "var(--color-paper-2)",
      fillStyle: "solid",
      roughness: 0.5,
      seed: 14,
    },
  ),
  windshield: roughPolygon(
    [
      [212, 39],
      [239, 39],
      [260, 65],
      [212, 65],
    ],
    {
      stroke: "var(--color-cool)",
      strokeWidth: 1.15,
      fill: "var(--color-cool-soft)",
      fillStyle: "solid",
      roughness: 0.4,
      seed: 15,
    },
  ),
  wheelOuter: roughCircle(0, 0, 34, {
    stroke: "var(--color-ink)",
    strokeWidth: 1.8,
    fill: "var(--color-paper-3)",
    fillStyle: "solid",
    roughness: 0.22,
    bowing: 0.15,
    seed: 16,
  }),
  wheelSidewall: roughCircle(0, 0, 26, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.0,
    fill: "var(--color-paper-2)",
    fillStyle: "solid",
    roughness: 0.18,
    bowing: 0.12,
    seed: 20,
  }),
  wheelRim: roughCircle(0, 0, 14, {
    stroke: "var(--color-ink)",
    strokeWidth: 1.25,
    fill: "var(--color-paper-3)",
    fillStyle: "solid",
    roughness: 0.18,
    bowing: 0.12,
    seed: 17,
  }),
  cells: LOAD_CELLS.map((cell) => ({
    ...cell,
    paths: roughRect(-12, 0, 24, 16, {
      stroke: "var(--color-ink-2)",
      strokeWidth: 1.1,
      fill: "var(--color-paper-2)",
      fillStyle: "solid",
      roughness: 0.55,
      seed: cell.seed,
    }),
  })),
};
