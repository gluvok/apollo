import { HugeiconsIcon } from "@hugeicons/react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BADGE_TONES } from "./badge-tones";
import { ICON_MAP } from "./icon-map";
import {
  FreehandCircleNumber,
  FreehandVerticalLine,
  SketchBadge,
} from "./sketch-primitives";

export function RetrofitTrail() {
  return (
    <section
      id="retrofit"
      aria-label="Deployment steps"
      className="section-open"
    >
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-[var(--space-md)] md:flex-row md:items-end">
          <div className="max-w-[56ch]">
            <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
              Live on your deck in 4 hours.
            </h2>
            <p className="lead mt-[var(--space-md)] text-[var(--color-ink-2)]">
              A non-intrusive retrofit. Your existing platform, load cells, indicator, and IP
              cameras stay in place.
            </p>
          </div>
          <SketchBadge tone={BADGE_TONES.ok} seed={331} className="shrink-0">
            <HugeiconsIcon
              icon={ICON_MAP.noCloud}
              size={14}
              strokeWidth={1.75}
              data-icon="inline-start"
              aria-hidden="true"
            />
            No cloud subscription required
          </SketchBadge>
        </div>

        <div className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--space-xl)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-[var(--space-2xl)]">
          <ol className="trail-list relative">
            <li className="trail-item">
              <div className="flex flex-col items-center">
                <FreehandCircleNumber step={1} />
                <FreehandVerticalLine variant={1} className="mt-2" />
              </div>
              <div className="min-w-0 pt-1.5">
                <h3 className="flex items-center gap-[var(--space-xs)] text-title font-medium text-[var(--color-ink)]">
                  <HugeiconsIcon
                    icon={ICON_MAP.hardwareFit}
                    size={20}
                    strokeWidth={1.75}
                    className="shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>We survey and fit the hardware</span>
                </h3>
                <p className="mt-[var(--space-xs)] max-w-[56ch] text-md text-[var(--color-ink-2)]">
                  We reuse your existing IP cameras or mount new ones, add a DIN-rail edge gateway,
                  and wire into your current indicator.
                </p>
                <div className="mt-[var(--space-sm)] flex flex-wrap gap-[var(--space-xs)]">
                  <SketchBadge tone={BADGE_TONES.matcha} seed={367}>
                    <HugeiconsIcon
                      icon={ICON_MAP.cameras}
                      size={14}
                      strokeWidth={1.75}
                      data-icon="inline-start"
                      aria-hidden="true"
                    />
                    Existing IP cameras
                  </SketchBadge>
                  <SketchBadge tone={BADGE_TONES.cool} seed={373}>
                    <HugeiconsIcon
                      icon={ICON_MAP.edgeGateway}
                      size={14}
                      strokeWidth={1.75}
                      data-icon="inline-start"
                      aria-hidden="true"
                    />
                    Edge gateway
                  </SketchBadge>
                </div>
              </div>
            </li>

            <li className="trail-item">
              <div className="flex flex-col items-center">
                <FreehandCircleNumber step={2} />
                <FreehandVerticalLine variant={2} className="mt-2" />
              </div>
              <div className="min-w-0 pt-1.5">
                <h3 className="flex items-center gap-[var(--space-xs)] text-title font-medium text-[var(--color-ink)]">
                  <HugeiconsIcon
                    icon={ICON_MAP.calibrate}
                    size={20}
                    strokeWidth={1.75}
                    className="shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>Calibrate and run offline or on LAN</span>
                </h3>
                <p className="mt-[var(--space-xs)] max-w-[56ch] text-md text-[var(--color-ink-2)]">
                  Legal-for-trade calibration for a single offline weighbridge or multiple bridges
                  connected over your local LAN. Optional REST API and scheduled CSV export let you
                  pull records whenever needed.
                </p>
                <div className="mt-[var(--space-sm)] flex flex-wrap gap-[var(--space-xs)]">
                  <SketchBadge tone={BADGE_TONES.ok} seed={383}>
                    <HugeiconsIcon
                      icon={ICON_MAP.offline}
                      size={14}
                      strokeWidth={1.75}
                      data-icon="inline-start"
                      aria-hidden="true"
                    />
                    1 bridge offline
                  </SketchBadge>
                  <SketchBadge tone={BADGE_TONES.ok} seed={389}>
                    <HugeiconsIcon
                      icon={ICON_MAP.lanNetwork}
                      size={14}
                      strokeWidth={1.75}
                      data-icon="inline-start"
                      aria-hidden="true"
                    />
                    Multi-bridge LAN
                  </SketchBadge>
                </div>
              </div>
            </li>

            <li className="trail-item">
              <div className="flex flex-col items-center">
                <FreehandCircleNumber step={3} />
              </div>
              <div className="min-w-0 pt-1.5">
                <h3 className="flex items-center gap-[var(--space-xs)] text-title font-medium text-[var(--color-ink)]">
                  <HugeiconsIcon
                    icon={ICON_MAP.printSlip}
                    size={20}
                    strokeWidth={1.75}
                    className="shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>Trucks weigh themselves</span>
                </h3>
                <p className="mt-[var(--space-xs)] max-w-[56ch] text-md text-[var(--color-ink-2)]">
                  Drivers roll on, the reading locks automatically, and the slip prints itself.
                </p>
              </div>
            </li>
          </ol>

          <Card
            size="sm"
            className="w-full gap-0 border border-[var(--color-rule)] py-0 ring-0"
          >
            <CardHeader className="items-center px-[var(--space-lg)] py-[var(--space-md)]">
              <CardTitle className="measured inline-flex items-center gap-[var(--space-2xs)] font-normal text-xs text-[var(--color-muted)]">
                <HugeiconsIcon
                  icon={ICON_MAP.sampleSlip}
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Slip #20481
              </CardTitle>
              <CardAction>
                <SketchBadge tone={BADGE_TONES.ok} seed={397}>
                  <HugeiconsIcon
                    icon={ICON_MAP.confirmed}
                    size={13}
                    strokeWidth={1.75}
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                  Saved locally
                </SketchBadge>
              </CardAction>
            </CardHeader>
            <Separator />
            <CardContent className="px-[var(--space-lg)] py-[var(--space-lg)]">
              <dl className="grid grid-cols-1 gap-[var(--space-sm)] sm:grid-cols-3 sm:gap-[var(--space-md)]">
                <div>
                  <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                    <HugeiconsIcon
                      icon={ICON_MAP.gross}
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    Gross
                  </dt>
                  <dd className="measured mt-[var(--space-3xs)] text-lg font-medium text-[var(--color-ink)]">
                    32,440&nbsp;kg
                  </dd>
                </div>
                <div>
                  <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                    <HugeiconsIcon
                      icon={ICON_MAP.tare}
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    Tare
                  </dt>
                  <dd className="measured mt-[var(--space-3xs)] text-lg font-medium text-[var(--color-ink)]">
                    6,700&nbsp;kg
                  </dd>
                </div>
                <div>
                  <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-cool)]">
                    <HugeiconsIcon
                      icon={ICON_MAP.net}
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    Net
                  </dt>
                  <dd className="measured mt-[var(--space-3xs)] text-lg font-medium text-[var(--color-cool)]">
                    25,740&nbsp;kg
                  </dd>
                </div>
              </dl>
            </CardContent>
            <Separator />
            <dl className="grid grid-cols-1 gap-[var(--space-md)] px-[var(--space-lg)] py-[var(--space-lg)] sm:grid-cols-2">
              <div>
                <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                  <HugeiconsIcon
                    icon={ICON_MAP.inTime}
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  In time
                </dt>
                <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
                  09:14
                </dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                  <HugeiconsIcon
                    icon={ICON_MAP.outTime}
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  Out time
                </dt>
                <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
                  09:52
                </dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                  <HugeiconsIcon
                    icon={ICON_MAP.inCenter}
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  In center
                </dt>
                <dd className="mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
                  Gate 1 Inbound
                </dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                  <HugeiconsIcon
                    icon={ICON_MAP.outCenter}
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  Out center
                </dt>
                <dd className="mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
                  Terminal 1 Outbound
                </dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>
    </section>
  );
}
