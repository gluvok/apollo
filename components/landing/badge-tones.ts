export interface BadgeTone {
  className: string;
  stroke: string;
}

export const BADGE_TONES = {
  cool: {
    className:
      "h-auto rounded-[var(--radius-chip)] bg-[var(--color-cool-soft)] px-2.5 py-1 text-sm font-medium leading-[1.2] text-[var(--color-cool)]",
    stroke: "var(--color-cool)",
  },
  ok: {
    className:
      "h-auto rounded-[var(--radius-chip)] bg-[var(--color-ok-soft)] px-2.5 py-1 text-sm font-medium leading-[1.2] text-[var(--color-ok)]",
    stroke: "var(--color-ok)",
  },
  person: {
    className:
      "h-auto rounded-[var(--radius-chip)] bg-[var(--color-person-soft)] px-2.5 py-1 text-sm font-medium leading-[1.2] text-[var(--color-person)]",
    stroke: "var(--color-person)",
  },
  matcha: {
    className:
      "h-auto rounded-[var(--radius-chip)] bg-[var(--color-signal-soft)] px-2.5 py-1 text-sm font-medium leading-[1.2] text-[var(--color-accent)]",
    stroke: "var(--color-accent)",
  },
} as const satisfies Record<string, BadgeTone>;
