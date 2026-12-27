import { HugeiconsIcon } from "@hugeicons/react";
import {
  CctvCameraIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  CpuIcon,
  DeliveryTruck01Icon,
  FingerPrintIcon,
  HardDriveIcon,
  Invoice01Icon,
  Location01Icon,
  NetworkIcon,
  PlugSocketIcon,
  PrinterIcon,
  ScanIcon,
  Settings02Icon,
  WeightScale01Icon,
  WifiOff01Icon,
} from "@hugeicons/core-free-icons";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BADGE_TONES } from "./badge-tones";
import {
  FreehandArrow,
  FreehandCircleNumber,
  FreehandVerticalLine,
  SketchBadge,
} from "./sketch-primitives";

const PIPELINE_CHIPS = [
  { label: "Plate read", tone: BADGE_TONES.cool, icon: ScanIcon, seed: 331 },
  { label: "Load stable", tone: BADGE_TONES.cool, icon: WeightScale01Icon, seed: 337 },
  { label: "IP cams reused", tone: BADGE_TONES.matcha, icon: CctvCameraIcon, seed: 347 },
  { label: "Hash signed", tone: BADGE_TONES.cool, icon: FingerPrintIcon, seed: 349 },
  { label: "LAN synced", tone: BADGE_TONES.ok, icon: NetworkIcon, seed: 353 },
  { label: "Offline queue", tone: BADGE_TONES.person, icon: HardDriveIcon, seed: 359 },
] as const;

export function RetrofitTrail() {
  return (
    <section
      id="retrofit"
      aria-label="Deployment steps"
      className="section-open"
    >
      <div className="site-container grid grid-cols-1 gap-[var(--space-2xl)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="min-w-0">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Live on your deck in 4 hours.
          </h2>
          <p className="lead mt-[var(--space-md)] max-w-[42ch] text-[var(--color-ink-2)]">
            A non-intrusive retrofit. Your existing platform, load cells, indicator, and IP cameras
            stay in place.
          </p>

          <ul
            aria-label="Weighment pipeline states"
            className="mt-[var(--space-xl)] grid w-fit grid-cols-2 gap-[var(--space-sm)] sm:grid-cols-3"
          >
            {PIPELINE_CHIPS.map((item) => (
              <li key={item.label}>
                <SketchBadge
                  tone={item.tone}
                  seed={item.seed}
                  className="w-full justify-start"
                >
                  <HugeiconsIcon
                    icon={item.icon}
                    size={14}
                    strokeWidth={1.75}
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                  {item.label}
                </SketchBadge>
              </li>
            ))}
          </ul>

          <div
            aria-hidden="true"
            className="mt-[var(--space-xl)] hidden items-center gap-[var(--space-xs)] lg:flex"
          >
            <span className="hand-note">No cloud subscription required</span>
            <FreehandArrow direction="down-right" className="h-12 w-20" />
          </div>
        </div>

        <ol className="trail-list relative">
          <li className="trail-item">
            <div className="flex flex-col items-center">
              <FreehandCircleNumber step={1} />
              <FreehandVerticalLine variant={1} className="mt-2" />
            </div>
            <div className="min-w-0 pt-1.5">
              <h3 className="flex items-center gap-[var(--space-xs)] text-title font-medium text-[var(--color-ink)]">
                <HugeiconsIcon
                  icon={PlugSocketIcon}
                  size={20}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>We survey and fit the hardware</span>
              </h3>
              <p className="mt-[var(--space-xs)] max-w-[54ch] text-md text-[var(--color-ink-2)]">
                We reuse your existing IP cameras or mount new ones, add a DIN-rail edge gateway
                and a boom barrier, and wire into your current indicator.
              </p>
              <div className="mt-[var(--space-md)] flex flex-wrap gap-[var(--space-sm)]">
                <SketchBadge tone={BADGE_TONES.matcha} seed={367}>
                  <HugeiconsIcon
                    icon={CctvCameraIcon}
                    size={14}
                    strokeWidth={1.75}
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                  Existing IP cameras
                </SketchBadge>
                <SketchBadge tone={BADGE_TONES.cool} seed={373}>
                  <HugeiconsIcon
                    icon={CpuIcon}
                    size={14}
                    strokeWidth={1.75}
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                  Edge gateway
                </SketchBadge>
                <SketchBadge tone={BADGE_TONES.cool} seed={379}>
                  <HugeiconsIcon
                    icon={DeliveryTruck01Icon}
                    size={14}
                    strokeWidth={1.75}
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                  Boom barrier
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
                  icon={Settings02Icon}
                  size={20}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Calibrate and run offline or on LAN</span>
              </h3>
              <p className="mt-[var(--space-xs)] max-w-[54ch] text-md text-[var(--color-ink-2)]">
                Legal-for-trade calibration for a single offline weighbridge or multiple bridges
                connected over your local LAN. Optional REST API and scheduled CSV export let you
                pull records whenever needed.
              </p>
              <div className="mt-[var(--space-md)] flex flex-wrap gap-[var(--space-sm)]">
                <SketchBadge tone={BADGE_TONES.ok} seed={383}>
                  <HugeiconsIcon
                    icon={WifiOff01Icon}
                    size={14}
                    strokeWidth={1.75}
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                  1 bridge offline
                </SketchBadge>
                <SketchBadge tone={BADGE_TONES.ok} seed={389}>
                  <HugeiconsIcon
                    icon={NetworkIcon}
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
                  icon={PrinterIcon}
                  size={20}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Trucks weigh themselves</span>
              </h3>
              <p className="mt-[var(--space-xs)] max-w-[54ch] text-md text-[var(--color-ink-2)]">
                Drivers roll on, the barrier lifts on a stable reading, and the slip prints itself.
              </p>

              <Card
                size="sm"
                className="mt-[var(--space-md)] max-w-[30rem] gap-0 border border-[var(--color-rule)] py-0 ring-0"
              >
                <CardHeader className="items-center px-[var(--space-md)] py-[var(--space-sm)]">
                  <CardTitle className="measured inline-flex items-center gap-[var(--space-2xs)] font-normal text-xs text-[var(--color-muted)]">
                    <HugeiconsIcon icon={Invoice01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
                    Slip #20481
                  </CardTitle>
                  <CardAction>
                    <SketchBadge tone={BADGE_TONES.ok} seed={397}>
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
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
                <CardContent className="px-[var(--space-md)] py-[var(--space-md)]">
                  <dl className="grid grid-cols-1 gap-[var(--space-sm)] sm:grid-cols-3 sm:gap-[var(--space-md)]">
                    <div>
                      <dt className="text-xs text-[var(--color-muted)]">Gross</dt>
                      <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
                        32,440&nbsp;kg
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-muted)]">Tare</dt>
                      <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
                        6,700&nbsp;kg
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-cool)]">Net</dt>
                      <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-cool)]">
                        25,740&nbsp;kg
                      </dd>
                    </div>
                  </dl>
                </CardContent>
                <Separator />
                <dl className="grid grid-cols-1 gap-[var(--space-sm)] px-[var(--space-md)] py-[var(--space-md)] sm:grid-cols-2 sm:gap-[var(--space-md)]">
                  <div>
                    <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                      <HugeiconsIcon
                        icon={Clock01Icon}
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      In time
                    </dt>
                    <dd className="measured mt-[var(--space-3xs)] text-sm font-medium text-[var(--color-ink)]">
                      09:14
                    </dd>
                  </div>
                  <div>
                    <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                      <HugeiconsIcon
                        icon={Clock01Icon}
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      Out time
                    </dt>
                    <dd className="measured mt-[var(--space-3xs)] text-sm font-medium text-[var(--color-ink)]">
                      09:52
                    </dd>
                  </div>
                  <div>
                    <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                      <HugeiconsIcon
                        icon={Location01Icon}
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      In center
                    </dt>
                    <dd className="mt-[var(--space-3xs)] text-sm font-medium text-[var(--color-ink)]">
                      Gate 1 Inbound
                    </dd>
                  </div>
                  <div>
                    <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
                      <HugeiconsIcon
                        icon={Location01Icon}
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      Out center
                    </dt>
                    <dd className="mt-[var(--space-3xs)] text-sm font-medium text-[var(--color-ink)]">
                      Terminal 1 Outbound
                    </dd>
                  </div>
                </dl>
              </Card>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
