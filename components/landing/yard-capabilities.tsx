import { HugeiconsIcon } from "@hugeicons/react";
import {
  Camera01Icon,
  CctvCameraIcon,
  CheckmarkCircle02Icon,
  CloudOffIcon,
  DatabaseSyncIcon,
  HardDriveIcon,
  Invoice01Icon,
  NetworkIcon,
  PlugSocketIcon,
  WifiOff01Icon,
} from "@hugeicons/core-free-icons";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { roughLine, roughRect } from "@/lib/sketch";
import { BADGE_TONES } from "./badge-tones";
import { SketchBadge } from "./sketch-primitives";

const OFFLINE_LOG = [
  {
    label: "Internet down",
    state: "Weighing continues",
    tone: BADGE_TONES.ok,
    icon: CloudOffIcon,
    badgeIcon: CheckmarkCircle02Icon,
    seed: 431,
  },
  {
    label: "Slips queued locally",
    state: "1,284",
    tone: BADGE_TONES.cool,
    mono: true,
    icon: HardDriveIcon,
    badgeIcon: Invoice01Icon,
    seed: 433,
  },
  {
    label: "Multi-bridge LAN",
    state: "Synced locally",
    tone: BADGE_TONES.matcha,
    icon: NetworkIcon,
    badgeIcon: DatabaseSyncIcon,
    seed: 439,
  },
] as const;

const LAN_TOPOLOGY = {
  bridgeA: roughRect(8, 18, 96, 40, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.4,
    fill: "var(--color-paper)",
    fillStyle: "solid",
    seed: 401,
  }),
  bridgeB: roughRect(8, 76, 96, 40, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.4,
    fill: "var(--color-paper)",
    fillStyle: "solid",
    seed: 402,
  }),
  lineA: roughLine(104, 38, 178, 66, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.5,
    seed: 403,
  }),
  lineB: roughLine(104, 96, 178, 68, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.5,
    seed: 404,
  }),
  lanNode: roughRect(178, 42, 126, 50, {
    stroke: "var(--color-cool)",
    strokeWidth: 1.6,
    fill: "var(--color-cool-soft)",
    fillStyle: "hachure",
    hachureGap: 7,
    seed: 405,
  }),
};

const HARDWARE_ITEMS = [
  { label: "Existing platform, load cells, and indicator stay in place", icon: PlugSocketIcon },
  { label: "Existing RTSP or ONVIF IP cameras reused directly", icon: CctvCameraIcon },
  { label: "Add new ANPR angles only where your yard needs coverage", icon: Camera01Icon },
] as const;

const CAMERA_TOPOLOGY = {
  camNode: roughRect(8, 42, 118, 50, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.4,
    fill: "var(--color-paper)",
    fillStyle: "solid",
    seed: 501,
  }),
  linkLine: roughLine(126, 67, 184, 67, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.5,
    seed: 502,
  }),
  arrowTop: roughLine(176, 62, 184, 67, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.5,
    seed: 503,
  }),
  arrowBottom: roughLine(176, 72, 184, 67, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.5,
    seed: 504,
  }),
  gatewayNode: roughRect(184, 42, 120, 50, {
    stroke: "var(--color-cool)",
    strokeWidth: 1.6,
    fill: "var(--color-cool-soft)",
    fillStyle: "hachure",
    hachureGap: 7,
    seed: 505,
  }),
};

export function YardCapabilities() {
  return (
    <section id="features" aria-label="Yard capabilities" className="section-open-lg">
      <div className="site-container">
        <div className="max-w-[58ch]">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Built for rain, outages and busy yards.
          </h2>
          <p className="lead mt-[var(--space-md)] text-[var(--color-ink-2)]">
            Dust, rain, patchy internet and high-volume gate traffic.
          </p>
        </div>

        <div className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--gap-columns)] lg:grid-cols-12">
          <Card className="justify-between gap-[var(--space-lg)] border border-[var(--color-rule)] p-[var(--space-lg)] ring-0 sm:p-[var(--space-xl)] lg:col-span-7">
            <CardHeader className="p-0">
              <CardTitle className="flex items-center gap-[var(--space-xs)] font-[family-name:var(--font-display)] text-[length:var(--text-title)] font-semibold text-[var(--color-ink)]">
                <HugeiconsIcon
                  icon={WifiOff01Icon}
                  size={22}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Fully offline: 1 bridge or multi-bridge LAN</span>
              </CardTitle>
              <CardDescription className="mt-[var(--space-xs)] max-w-[54ch] text-md text-[var(--color-ink-2)]">
                Run a standalone weighbridge with no internet at all, or connect multiple
                weighbridges over your local LAN. Each edge gateway stores 100,000+ slips locally.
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
                  <path
                    key={`ln-${idx}`}
                    d={p.d}
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    fill={p.fill}
                    strokeLinecap="round"
                  />
                ))}
                {LAN_TOPOLOGY.bridgeA.map((p, idx) => (
                  <path
                    key={`ba-${idx}`}
                    d={p.d}
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    fill={p.fill}
                  />
                ))}
                <text
                  x="56"
                  y="42"
                  textAnchor="middle"
                  fill="var(--color-ink)"
                  fontSize="11.5"
                  fontFamily="var(--font-body)"
                  fontWeight="500"
                >
                  Bridge 1
                </text>
                {LAN_TOPOLOGY.bridgeB.map((p, idx) => (
                  <path
                    key={`bb-${idx}`}
                    d={p.d}
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    fill={p.fill}
                  />
                ))}
                <text
                  x="56"
                  y="100"
                  textAnchor="middle"
                  fill="var(--color-ink)"
                  fontSize="11.5"
                  fontFamily="var(--font-body)"
                  fontWeight="500"
                >
                  Bridge 2
                </text>
                {LAN_TOPOLOGY.lanNode.map((p, idx) => (
                  <path
                    key={`lnode-${idx}`}
                    d={p.d}
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    fill={p.fill}
                    opacity={p.stroke === "none" ? 0.55 : 1}
                  />
                ))}
                <rect
                  x="186"
                  y="49"
                  width="110"
                  height="36"
                  rx="4"
                  fill="var(--color-paper-2)"
                  opacity="0.88"
                />
                <text
                  x="241"
                  y="64"
                  textAnchor="middle"
                  fill="var(--color-ink)"
                  fontSize="12"
                  fontFamily="var(--font-display)"
                  fontWeight="600"
                >
                  Local LAN ledger
                </text>
                <text
                  x="241"
                  y="80"
                  textAnchor="middle"
                  fill="var(--color-cool)"
                  fontSize="10"
                  fontFamily="var(--font-outlier)"
                >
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

          <Card className="justify-between gap-[var(--space-lg)] border border-[var(--color-rule)] p-[var(--space-lg)] ring-0 sm:p-[var(--space-xl)] lg:col-span-5">
            <CardHeader className="p-0">
              <CardTitle className="flex items-center gap-[var(--space-xs)] font-[family-name:var(--font-display)] text-[length:var(--text-title)] font-semibold text-[var(--color-ink)]">
                <HugeiconsIcon
                  icon={CctvCameraIcon}
                  size={22}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Reuses your existing IP cameras</span>
              </CardTitle>
              <CardDescription className="mt-[var(--space-xs)] max-w-[44ch] text-md text-[var(--color-ink-2)]">
                If your site already runs IP cameras on the weighbridge, we connect directly to
                your existing hardware instead of making you buy replacements.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-[var(--space-lg)] p-0">
              <svg
                viewBox="0 0 312 132"
                role="img"
                aria-label="Hand-drawn camera reuse diagram showing an existing RTSP or ONVIF IP camera connected over PoE or LAN directly to the Mesto edge gateway for ANPR and snapshot capture"
                className="h-auto w-full max-w-[26rem]"
              >
                {[
                  ...CAMERA_TOPOLOGY.linkLine,
                  ...CAMERA_TOPOLOGY.arrowTop,
                  ...CAMERA_TOPOLOGY.arrowBottom,
                ].map((p, idx) => (
                  <path
                    key={`cl-${idx}`}
                    d={p.d}
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    fill={p.fill}
                    strokeLinecap="round"
                  />
                ))}
                <text
                  x="155"
                  y="56"
                  textAnchor="middle"
                  fill="var(--color-muted)"
                  fontSize="9.5"
                  fontFamily="var(--font-outlier)"
                >
                  PoE / LAN
                </text>
                {CAMERA_TOPOLOGY.camNode.map((p, idx) => (
                  <path
                    key={`cc-${idx}`}
                    d={p.d}
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    fill={p.fill}
                  />
                ))}
                <text
                  x="67"
                  y="64"
                  textAnchor="middle"
                  fill="var(--color-ink)"
                  fontSize="11.5"
                  fontFamily="var(--font-body)"
                  fontWeight="500"
                >
                  Existing IP cam
                </text>
                <text
                  x="67"
                  y="80"
                  textAnchor="middle"
                  fill="var(--color-muted)"
                  fontSize="9.5"
                  fontFamily="var(--font-outlier)"
                >
                  RTSP / ONVIF
                </text>
                {CAMERA_TOPOLOGY.gatewayNode.map((p, idx) => (
                  <path
                    key={`cg-${idx}`}
                    d={p.d}
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    fill={p.fill}
                    opacity={p.stroke === "none" ? 0.55 : 1}
                  />
                ))}
                <rect
                  x="192"
                  y="49"
                  width="104"
                  height="36"
                  rx="4"
                  fill="var(--color-paper-2)"
                  opacity="0.88"
                />
                <text
                  x="244"
                  y="64"
                  textAnchor="middle"
                  fill="var(--color-ink)"
                  fontSize="12"
                  fontFamily="var(--font-display)"
                  fontWeight="600"
                >
                  Edge gateway
                </text>
                <text
                  x="244"
                  y="80"
                  textAnchor="middle"
                  fill="var(--color-cool)"
                  fontSize="9.5"
                  fontFamily="var(--font-outlier)"
                >
                  ANPR + snapshot
                </text>
              </svg>

              <ul className="divide-y divide-[var(--color-rule)] border-t border-[var(--color-rule)]">
                {HARDWARE_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-[var(--space-xs)] py-[var(--space-sm)] text-sm text-[var(--color-ink-2)]"
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={17}
                      strokeWidth={1.75}
                      className="mt-0.5 shrink-0 text-[var(--color-ok)]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
