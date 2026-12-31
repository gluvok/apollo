import { HugeiconsIcon } from "@hugeicons/react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BADGE_TONES } from "../badge-tones";
import { ICON_MAP } from "../icon-map";
import { SketchBadge } from "../sketch-primitives";

export function SampleSlipMini() {
  return (
    <Card size="sm" className="w-full gap-0 border border-[var(--color-rule)] py-0 ring-0">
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
              <HugeiconsIcon icon={ICON_MAP.gross} size={13} strokeWidth={1.75} aria-hidden="true" />
              Gross
            </dt>
            <dd className="measured mt-[var(--space-3xs)] text-lg font-medium lg:text-md xl:text-lg text-[var(--color-ink)]">
              32,440&nbsp;kg
            </dd>
          </div>
          <div>
            <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
              <HugeiconsIcon icon={ICON_MAP.tare} size={13} strokeWidth={1.75} aria-hidden="true" />
              Tare
            </dt>
            <dd className="measured mt-[var(--space-3xs)] text-lg font-medium lg:text-md xl:text-lg text-[var(--color-ink)]">
              6,700&nbsp;kg
            </dd>
          </div>
          <div>
            <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-cool)]">
              <HugeiconsIcon icon={ICON_MAP.net} size={13} strokeWidth={1.75} aria-hidden="true" />
              Net
            </dt>
            <dd className="measured mt-[var(--space-3xs)] text-lg font-medium lg:text-md xl:text-lg text-[var(--color-cool)]">
              25,740&nbsp;kg
            </dd>
          </div>
        </dl>
      </CardContent>
      <Separator />
      <dl className="grid grid-cols-1 gap-[var(--space-md)] px-[var(--space-lg)] py-[var(--space-lg)] sm:grid-cols-2">
        <div>
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.inTime} size={13} strokeWidth={1.75} aria-hidden="true" />
            In time
          </dt>
          <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
            09:14
          </dd>
        </div>
        <div>
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.outTime} size={13} strokeWidth={1.75} aria-hidden="true" />
            Out time
          </dt>
          <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
            09:52
          </dd>
        </div>
        <div>
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.inCenter} size={13} strokeWidth={1.75} aria-hidden="true" />
            In center
          </dt>
          <dd className="mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
            Gate 1 Inbound
          </dd>
        </div>
        <div>
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.outCenter} size={13} strokeWidth={1.75} aria-hidden="true" />
            Out center
          </dt>
          <dd className="mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
            Terminal 1 Outbound
          </dd>
        </div>
      </dl>
    </Card>
  );
}
