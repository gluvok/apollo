import { HugeiconsIcon } from "@hugeicons/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { roughLine, roughRect } from "@/lib/sketch";
import { ICON_MAP } from "../icon-map";

const HARDWARE_ITEMS = [
  { label: "Existing platform, load cells, and indicator stay in place", icon: ICON_MAP.existingPlatform },
  { label: "Existing RTSP or ONVIF IP cameras reused directly", icon: ICON_MAP.cameras },
  { label: "Add new ANPR angles only where your yard needs coverage", icon: ICON_MAP.newCameraAngle },
] as const;

const CAMERA_TOPOLOGY = {
  camNode: roughRect(8, 42, 118, 50, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.15,
    fill: "var(--color-paper)",
    fillStyle: "solid",
    roughness: 0.7,
    seed: 501,
  }),
  linkLine: roughLine(126, 67, 184, 67, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.25,
    roughness: 0.65,
    seed: 502,
  }),
  arrowTop: roughLine(176, 62, 184, 67, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.25,
    roughness: 0.6,
    seed: 503,
  }),
  arrowBottom: roughLine(176, 72, 184, 67, {
    stroke: "var(--color-accent)",
    strokeWidth: 1.25,
    roughness: 0.6,
    seed: 504,
  }),
  gatewayNode: roughRect(184, 42, 120, 50, {
    stroke: "var(--color-cool)",
    strokeWidth: 1.3,
    fill: "var(--color-cool-soft)",
    fillStyle: "hachure",
    hachureGap: 7,
    roughness: 0.7,
    seed: 505,
  }),
};

export function CameraReuseCard() {
  return (
    <Card className="justify-between gap-[var(--space-lg)] border border-[var(--color-rule)] p-[var(--space-lg)] ring-0 sm:p-[var(--space-xl)] lg:col-span-5">
      <CardHeader className="p-0">
        <CardTitle className="flex items-center gap-[var(--space-xs)] font-[family-name:var(--font-display)] text-[length:var(--text-title)] font-semibold text-[var(--color-ink)]">
          <HugeiconsIcon
            icon={ICON_MAP.cameras}
            size={22}
            strokeWidth={1.75}
            className="shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <span>Reuses your existing IP cameras</span>
        </CardTitle>
        <CardDescription className="mt-[var(--space-xs)] max-w-[44ch] text-md text-[var(--color-ink-2)]">
          If your site already runs IP cameras on the weighbridge, we connect directly to your
          existing hardware instead of making you buy replacements.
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
            <path key={`cl-${idx}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} strokeLinecap="round" />
          ))}
          <text x="155" y="56" textAnchor="middle" fill="var(--color-muted)" fontSize="9.5" fontFamily="var(--font-outlier)">
            PoE / LAN
          </text>
          {CAMERA_TOPOLOGY.camNode.map((p, idx) => (
            <path key={`cc-${idx}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
          ))}
          <text x="67" y="64" textAnchor="middle" fill="var(--color-ink)" fontSize="11.5" fontFamily="var(--font-body)" fontWeight="500">
            Existing IP cam
          </text>
          <text x="67" y="80" textAnchor="middle" fill="var(--color-muted)" fontSize="9.5" fontFamily="var(--font-outlier)">
            RTSP / ONVIF
          </text>
          {CAMERA_TOPOLOGY.gatewayNode.map((p, idx) => (
            <path
              key={`cg-${idx}`}
              d={p.d}
              stroke={p.stroke}
              strokeWidth={p.strokeWidth}
              fill={p.fill}
              opacity={p.stroke === "none" ? 0.5 : 1}
            />
          ))}
          <rect x="192" y="49" width="104" height="36" rx="4" fill="var(--color-paper-2)" opacity="0.9" />
          <text x="244" y="64" textAnchor="middle" fill="var(--color-ink)" fontSize="12" fontFamily="var(--font-display)" fontWeight="600">
            Edge gateway
          </text>
          <text x="244" y="80" textAnchor="middle" fill="var(--color-cool)" fontSize="9.5" fontFamily="var(--font-outlier)">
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
  );
}
