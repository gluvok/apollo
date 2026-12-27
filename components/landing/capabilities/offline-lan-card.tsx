import { HugeiconsIcon } from "@hugeicons/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { roughLine, roughRect } from "@/lib/sketch";
import { BADGE_TONES } from "../badge-tones";
import { ICON_MAP } from "../icon-map";
import { SketchBadge } from "../sketch-primitives";

const OFFLINE_LOG = [
  {
    label: "Internet down",
    state: "Weighing continues",
    tone: BADGE_TONES.ok,
    icon: ICON_MAP.noCloud,
    badgeIcon: ICON_MAP.confirmed,
    seed: 431,
  },
  {
    label: "Slips queued locally",
    state: "1,284",
    tone: BADGE_TONES.cool,
    mono: true,
    icon: ICON_MAP.localStorage,
    badgeIcon: ICON_MAP.sampleSlip,
    seed: 433,
  },
  {
    label: "Multi-bridge LAN",
    state: "Synced locally",
    tone: BADGE_TONES.matcha,
    icon: ICON_MAP.lanNetwork,
    badgeIcon: ICON_MAP.lanSync,
    seed: 439,
  },
] as const;

const LAN_TOPOLOGY = {
  bridgeA: roughRect(8, 18, 96, 40, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.15,
    fill: "var(--color-paper)",
    fillStyle: "solid",
    roughness: 0.7,
    seed: 401,
  }),
  bridgeB: roughRect(8, 76, 96, 40, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.15,
    fill: "var(--color-paper)",
    fillStyle: "solid",
    roughness: 0.7,
    seed: 402,
  }),
  lineA: roughLine(104, 38, 178, 66, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.25,
    roughness: 0.65,
    seed: 403,
  }),
  lineB: roughLine(104, 96, 178, 68, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.25,
    roughness: 0.65,
    seed: 404,
  }),
  lanNode: roughRect(178, 42, 126, 50, {
    stroke: "var(--color-cool)",
    strokeWidth: 1.3,
    fill: "var(--color-cool-soft)",
    fillStyle: "hachure",
    hachureGap: 7,
    roughness: 0.7,
    seed: 405,
  }),
};

export function OfflineLanCard() {
  return (
    <Card className="justify-between gap-[var(--space-lg)] border border-[var(--color-rule)] p-[var(--space-lg)] ring-0 sm:p-[var(--space-xl)] lg:col-span-7">
      <CardHeader className="p-0">
        <CardTitle className="flex items-center gap-[var(--space-xs)] font-[family-name:var(--font-display)] text-[length:var(--text-title)] font-semibold text-[var(--color-ink)]">
          <HugeiconsIcon
            icon={ICON_MAP.offline}
            size={22}
            strokeWidth={1.75}
            className="shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <span>Fully offline: 1 bridge or multi-bridge LAN</span>
        </CardTitle>
        <CardDescription className="mt-[var(--space-xs)] max-w-[54ch] text-md text-[var(--color-ink-2)]">
          Run a standalone weighbridge with no internet at all, or connect multiple weighbridges
          over your local LAN. Each edge gateway stores 100,000+ slips locally.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-[var(--space-lg)] p-0">
        <svg
          viewBox="0 0 312 132"
          role="img"
          aria-label="Hand-drawn local LAN diagram showing Bridge 1 and Bridge 2 connected directly to a local LAN ledger with no internet required"
          className="h-auto w-full max-w-[26rem]"
        >
          {[...LAN_TOPOLOGY.lineA, ...LAN_TOPOLOGY.lineB].map((p, idx) => (
            <path key={`ln-${idx}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} strokeLinecap="round" />
          ))}
          {LAN_TOPOLOGY.bridgeA.map((p, idx) => (
            <path key={`ba-${idx}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
          ))}
          <text x="56" y="42" textAnchor="middle" fill="var(--color-ink)" fontSize="11.5" fontFamily="var(--font-body)" fontWeight="500">
            Bridge 1
          </text>
          {LAN_TOPOLOGY.bridgeB.map((p, idx) => (
            <path key={`bb-${idx}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
          ))}
          <text x="56" y="100" textAnchor="middle" fill="var(--color-ink)" fontSize="11.5" fontFamily="var(--font-body)" fontWeight="500">
            Bridge 2
          </text>
          {LAN_TOPOLOGY.lanNode.map((p, idx) => (
            <path
              key={`lnode-${idx}`}
              d={p.d}
              stroke={p.stroke}
              strokeWidth={p.strokeWidth}
              fill={p.fill}
              opacity={p.stroke === "none" ? 0.5 : 1}
            />
          ))}
          <rect x="186" y="49" width="110" height="36" rx="4" fill="var(--color-paper-2)" opacity="0.9" />
          <text x="241" y="64" textAnchor="middle" fill="var(--color-ink)" fontSize="12" fontFamily="var(--font-display)" fontWeight="600">
            Local LAN ledger
          </text>
          <text x="241" y="80" textAnchor="middle" fill="var(--color-cool)" fontSize="10" fontFamily="var(--font-outlier)">
            No internet needed
          </text>
        </svg>

        <dl>
          {OFFLINE_LOG.map((row) => (
            <div key={row.label}>
              <Separator />
              <div className="flex items-center justify-between gap-[var(--space-md)] py-[var(--space-sm)]">
                <dt className="inline-flex items-center gap-[var(--space-xs)] text-sm text-[var(--color-ink-2)]">
                  <HugeiconsIcon
                    icon={row.icon}
                    size={16}
                    strokeWidth={1.75}
                    className="shrink-0 text-[var(--color-muted)]"
                    aria-hidden="true"
                  />
                  <span>{row.label}</span>
                </dt>
                <dd>
                  <SketchBadge
                    tone={row.tone}
                    seed={row.seed}
                    className={"mono" in row && row.mono ? "measured" : undefined}
                  >
                    <HugeiconsIcon
                      icon={row.badgeIcon}
                      size={13}
                      strokeWidth={1.75}
                      data-icon="inline-start"
                      aria-hidden="true"
                    />
                    {row.state}
                  </SketchBadge>
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
