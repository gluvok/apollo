import { HugeiconsIcon } from "@hugeicons/react";
import {
  Building02Icon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  CpuIcon,
  DeliveryTruck01Icon,
  Download04Icon,
  FingerPrintIcon,
  HardDriveIcon,
  Invoice01Icon,
  JusticeScale01Icon,
  WeightScale01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { roughRect } from "@/lib/sketch";
import { BADGE_TONES } from "./badge-tones";
import { SketchBadge } from "./sketch-primitives";

const NET_HACHURE = roughRect(2, 2, 196, 96, {
  stroke: "none",
  fill: "var(--color-cool-soft)",
  fillStyle: "hachure",
  hachureAngle: -38,
  hachureGap: 10,
  fillWeight: 1.5,
  roughness: 1.0,
  seed: 222,
});

export function AuditSlip() {
  return (
    <section id="proof" aria-label="Sample weighment record" className="section-open">
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-[var(--space-lg)] md:flex-row md:items-end">
          <div className="max-w-[58ch]">
            <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
              Every kilogram locked to a record.
            </h2>
            <p className="lead mt-[var(--space-md)] text-[var(--color-ink-2)]">
              Inspect a sample weighment slip signed at the edge and stored on your local ledger.
            </p>
          </div>
          <a
            href="/official-weighment-slip.pdf"
            download="Official-Weighment-Slip-DL1LAV0581.pdf"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-12 shrink-0 bg-[var(--color-paper-2)] px-6 text-base",
            )}
          >
            <HugeiconsIcon
              icon={Download04Icon}
              size={18}
              strokeWidth={1.75}
              data-icon="inline-start"
              className="text-[var(--color-accent)]"
              aria-hidden="true"
            />
            Download sample PDF
          </a>
        </div>

        <article className="mt-[var(--space-xl)]">
          <Card className="gap-0 border border-[var(--color-rule)] py-0 ring-0">
            <CardHeader className="flex flex-col gap-[var(--space-md)] px-[var(--space-lg)] py-[var(--space-lg)] sm:grid sm:grid-cols-[1fr_auto] sm:items-start sm:px-[var(--space-xl)]">
              <div className="flex items-start gap-[var(--space-sm)]">
                <HugeiconsIcon
                  icon={Building02Icon}
                  size={22}
                  strokeWidth={1.75}
                  className="mt-1 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <div>
                  <CardTitle className="font-[family-name:var(--font-display)] text-[length:var(--text-title)] font-semibold text-[var(--color-ink)]">
                    Mesto Automations
                  </CardTitle>
                  <CardDescription className="mt-[var(--space-2xs)] text-sm text-[var(--color-muted)]">
                    Example Aggregates Plant
                  </CardDescription>
                </div>
              </div>

              <CardAction className="flex flex-col items-start gap-[var(--space-xs)] self-start justify-self-start sm:items-end sm:justify-self-end">
                <div className="flex flex-wrap items-center gap-[var(--space-xs)]">
                  <span className="measured inline-flex items-center gap-[var(--space-2xs)] text-md font-medium text-[var(--color-ink)]">
                    <HugeiconsIcon
                      icon={Invoice01Icon}
                      size={16}
                      strokeWidth={1.75}
                      className="text-[var(--color-muted)]"
                      aria-hidden="true"
                    />
                    Slip #3
                  </span>
                  <SketchBadge seed={241} tone={BADGE_TONES.cool}>
                    <HugeiconsIcon
                      icon={CpuIcon}
                      size={14}
                      strokeWidth={1.75}
                      data-icon="inline-start"
                      aria-hidden="true"
                    />
                    Automatic
                  </SketchBadge>
                  <SketchBadge seed={247} tone={BADGE_TONES.ok}>
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      size={14}
                      strokeWidth={1.75}
                      data-icon="inline-start"
                      aria-hidden="true"
                    />
                    Verified
                  </SketchBadge>
                </div>
                <time
                  dateTime="2026-11-26T22:10:09"
                  className="measured inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]"
                >
                  <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
                  Recorded Nov 26, 2026, 22:10
                </time>
              </CardAction>
            </CardHeader>

            <Separator />

            <CardContent className="p-0">
              <div className="grid grid-cols-1 divide-y divide-[var(--color-rule)] sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] sm:divide-x sm:divide-y-0">
                <div className="relative px-[var(--space-lg)] py-[var(--space-xl)] sm:px-[var(--space-xl)]">
                  <svg
                    viewBox="0 0 200 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                  >
                    {NET_HACHURE.map((p, idx) => (
                      <path
                        key={idx}
                        d={p.d}
                        stroke={p.stroke}
                        strokeWidth={p.strokeWidth}
                        fill={p.fill}
                      />
                    ))}
                  </svg>
                  <div className="relative z-10">
                    <p className="inline-flex items-center gap-[var(--space-xs)] text-sm font-medium text-[var(--color-cool)]">
                      <HugeiconsIcon
                        icon={WeightScale01Icon}
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Net weight (gross minus tare)</span>
                    </p>
                    <p className="reading mt-[var(--space-sm)] text-[clamp(2.5rem,4vw,3.5rem)] text-[var(--color-cool)]">
                      3,200&nbsp;kg
                    </p>
                    <p className="mt-[var(--space-xs)] text-sm text-[var(--color-ink-2)]">
                      Certified payload
                    </p>
                  </div>
                </div>

                <div className="px-[var(--space-lg)] py-[var(--space-lg)] sm:flex sm:flex-col sm:justify-center sm:px-[var(--space-xl)]">
                  <p className="inline-flex items-center gap-[var(--space-xs)] text-sm font-medium text-[var(--color-muted)]">
                    <HugeiconsIcon
                      icon={JusticeScale01Icon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Gross weight</span>
                  </p>
                  <p className="measured mt-[var(--space-xs)] text-2xl font-medium text-[var(--color-ink)]">
                    6,750&nbsp;kg
                  </p>
                  <p className="mt-[var(--space-2xs)] text-sm text-[var(--color-muted)]">
                    Total platform weight
                  </p>
                </div>

                <div className="px-[var(--space-lg)] py-[var(--space-lg)] sm:flex sm:flex-col sm:justify-center sm:px-[var(--space-xl)]">
                  <p className="inline-flex items-center gap-[var(--space-xs)] text-sm font-medium text-[var(--color-muted)]">
                    <HugeiconsIcon
                      icon={JusticeScale01Icon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Tare weight</span>
                  </p>
                  <p className="measured mt-[var(--space-xs)] text-2xl font-medium text-[var(--color-ink)]">
                    3,550&nbsp;kg
                  </p>
                  <p className="mt-[var(--space-2xs)] text-sm text-[var(--color-muted)]">
                    Unladen weight
                  </p>
                </div>
              </div>

              <Separator />

              <dl className="grid grid-cols-1 divide-y divide-[var(--color-rule)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-[var(--space-lg)] py-[var(--space-lg)] sm:px-[var(--space-xl)]">
                  <dt className="inline-flex items-center gap-[var(--space-xs)] text-sm font-medium text-[var(--color-muted)]">
                    <HugeiconsIcon
                      icon={DeliveryTruck01Icon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Vehicle registration</span>
                  </dt>
                  <dd className="measured mt-[var(--space-xs)] text-lg font-medium text-[var(--color-ink)]">
                    DL1LAV0581
                  </dd>
                  <dd className="measured mt-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                    Entries #5 to #6
                  </dd>
                </div>

                <div className="px-[var(--space-lg)] py-[var(--space-lg)] sm:px-[var(--space-xl)]">
                  <dt className="inline-flex items-center gap-[var(--space-xs)] text-sm font-medium text-[var(--color-muted)]">
                    <HugeiconsIcon
                      icon={Calendar03Icon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Scale in</span>
                  </dt>
                  <dd className="measured mt-[var(--space-xs)] text-md font-medium text-[var(--color-ink)]">
                    Nov 26, 2026, 21:25
                  </dd>
                  <dd className="mt-[var(--space-2xs)] text-sm text-[var(--color-muted)]">
                    Gate 3 East Outbound
                  </dd>
                </div>

                <div className="px-[var(--space-lg)] py-[var(--space-lg)] sm:px-[var(--space-xl)]">
                  <dt className="inline-flex items-center gap-[var(--space-xs)] text-sm font-medium text-[var(--color-muted)]">
                    <HugeiconsIcon
                      icon={Calendar03Icon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Scale out</span>
                  </dt>
                  <dd className="measured mt-[var(--space-xs)] text-md font-medium text-[var(--color-ink)]">
                    Nov 26, 2026, 22:10
                  </dd>
                  <dd className="mt-[var(--space-2xs)] text-sm text-[var(--color-muted)]">
                    Terminal 1 Bulk Scale
                  </dd>
                </div>
              </dl>
            </CardContent>

            <CardFooter className="flex flex-col items-start justify-between gap-[var(--space-xs)] border-t border-[var(--color-rule)] bg-[var(--color-paper-3)] px-[var(--space-lg)] py-[var(--space-md)] text-sm sm:flex-row sm:items-center sm:px-[var(--space-xl)]">
              <div className="flex min-w-0 flex-wrap items-center gap-[var(--space-xs)]">
                <HugeiconsIcon
                  icon={FingerPrintIcon}
                  size={16}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-cool)]"
                  aria-hidden="true"
                />
                <span className="font-medium text-[var(--color-muted)]">SHA-256</span>
                <code className="measured truncate text-xs text-[var(--color-cool)]">
                  8a3c52bcd3fbcfde36d7f3d5…be17dc
                </code>
              </div>
              <span className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                <HugeiconsIcon
                  icon={HardDriveIcon}
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Sample record; PDF download is currently a blank placeholder file.</span>
              </span>
            </CardFooter>
          </Card>
        </article>
      </div>
    </section>
  );
}
