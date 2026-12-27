import { HugeiconsIcon } from "@hugeicons/react";
import { CardFooter } from "@/components/ui/card";
import { ICON_MAP } from "../icon-map";
import { EVENT_LOG, type PhaseState } from "./sketch-geometry";

interface TelemetryReadoutProps {
  plate: string;
  inTime: string;
  outTime: string;
  tare: string;
  gross: string;
  net: string;
}

export function TelemetryReadout({
  plate,
  inTime,
  outTime,
  tare,
  gross,
  net,
}: TelemetryReadoutProps) {
  return (
    <dl className="grid grid-cols-2 gap-x-[var(--space-md)] gap-y-[var(--space-sm)] px-[var(--space-md)] py-[var(--space-md)] sm:grid-cols-3">
      <div className="min-w-0">
        <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
          <HugeiconsIcon icon={ICON_MAP.vehiclePlate} size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>Vehicle</span>
        </dt>
        <dd className="measured mt-[var(--space-3xs)] truncate text-md font-medium text-[var(--color-ink)]">
          {plate}
        </dd>
      </div>
      <div className="min-w-0">
        <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
          <HugeiconsIcon icon={ICON_MAP.inTime} size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>In</span>
        </dt>
        <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
          {inTime}
        </dd>
      </div>
      <div className="min-w-0">
        <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
          <HugeiconsIcon icon={ICON_MAP.outTime} size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>Out</span>
        </dt>
        <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
          {outTime}
        </dd>
      </div>
      <div className="min-w-0">
        <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
          <HugeiconsIcon icon={ICON_MAP.tare} size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>Tare</span>
        </dt>
        <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
          {tare}
        </dd>
      </div>
      <div className="min-w-0">
        <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
          <HugeiconsIcon icon={ICON_MAP.gross} size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>Gross</span>
        </dt>
        <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
          {gross}
        </dd>
      </div>
      <div className="min-w-0">
        <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-cool)]">
          <HugeiconsIcon icon={ICON_MAP.net} size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>Net weight</span>
        </dt>
        <dd className="measured mt-[var(--space-3xs)] flex items-center gap-[var(--space-2xs)] text-md font-medium text-[var(--color-cool)]">
          <span>{net}</span>
          {net !== "Pending" ? (
            <HugeiconsIcon icon={ICON_MAP.check} size={14} strokeWidth={2} aria-hidden="true" />
          ) : null}
        </dd>
      </div>
    </dl>
  );
}

export function TelemetryEventLog({ phase }: { phase: PhaseState }) {
  return (
    <CardFooter className="hidden flex-col items-stretch border-t bg-[var(--color-paper-2)] p-0 sm:flex">
      <ul className="w-full divide-y divide-[var(--color-rule)]">
        {EVENT_LOG.map((entry) => {
          const isActive = entry.activeOn.includes(phase);
          const rowTone = !isActive
            ? ""
            : entry.tone === "person"
              ? "bg-[var(--color-person-soft)]"
              : entry.tone === "ok"
                ? "bg-[var(--color-ok-soft)]"
                : "bg-[var(--color-cool-soft)]";
          const channelTone =
            entry.tone === "person"
              ? "text-[var(--color-person)]"
              : entry.tone === "ok"
                ? "text-[var(--color-ok)]"
                : "text-[var(--color-cool)]";

          return (
            <li
              key={entry.id}
              className={`grid grid-cols-[auto_6.25rem_minmax(0,1fr)] items-center gap-[var(--space-md)] px-[var(--space-md)] py-[var(--space-sm)] text-sm transition-[background-color] duration-[var(--dur-short)] ease-[var(--ease-out)] ${rowTone}`}
            >
              <span className="measured text-xs text-[var(--color-muted)]">{entry.time}</span>
              <span className={`inline-flex items-center gap-[var(--space-2xs)] font-medium ${channelTone}`}>
                <HugeiconsIcon icon={entry.icon} size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{entry.channel}</span>
              </span>
              <span className="truncate text-[var(--color-ink-2)]">{entry.message}</span>
            </li>
          );
        })}
      </ul>
    </CardFooter>
  );
}
