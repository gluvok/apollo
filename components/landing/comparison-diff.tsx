import { HugeiconsIcon } from "@hugeicons/react";
import {
  CancelCircleIcon,
  CctvCameraIcon,
  CheckmarkCircle02Icon,
  DatabaseSyncIcon,
  FileVerifiedIcon,
  MinusSignIcon,
  Tick02Icon,
  Timer01Icon,
} from "@hugeicons/core-free-icons";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const DIFF_ROWS = [
  {
    stage: "Identification",
    icon: CctvCameraIcon,
    manualTitle: "Operator types the plate by hand",
    manualDetail: "Typos and swapped trucks.",
    mestoTitle: "ANPR reads front and rear plates",
    mestoDetail: "Works with new or existing IP cameras.",
  },
  {
    stage: "Turnaround",
    icon: Timer01Icon,
    manualTitle: "3 to 5 minutes per weighment",
    manualDetail: "Queues back up at the gate.",
    mestoTitle: "About 10 seconds per truck",
    mestoDetail: "Barrier opens on a stable reading.",
  },
  {
    stage: "Record proof",
    icon: FileVerifiedIcon,
    manualTitle: "Paper slip, rubber stamp",
    manualDetail: "No proof of what was on the deck.",
    mestoTitle: "Timestamped digital slip",
    mestoDetail: "Dual-angle captures from your yard cameras.",
  },
  {
    stage: "Storage and export",
    icon: DatabaseSyncIcon,
    manualTitle: "Re-keyed into spreadsheets at day end",
    manualDetail: "Numbers drift, disputes follow.",
    mestoTitle: "Saved offline across LAN",
    mestoDetail: "1 bridge or multi-bridge LAN. Optional REST API or CSV export.",
  },
] as const;

export function ComparisonDiff() {
  return (
    <section
      id="how-it-works"
      aria-label="Manual versus Mesto Automations"
      className="section-band band-notebook border-y border-[var(--color-rule)]"
    >
      <div className="site-container">
        <div className="max-w-[58ch]">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            No operator at the window.
          </h2>
          <p className="lead mt-[var(--space-md)] text-[var(--color-ink-2)]">
            Compare each weighment step before and after Mesto Automations runs the lane.
          </p>
        </div>

        <Card className="mt-[var(--space-xl)] gap-0 border border-[var(--color-rule)] py-0 ring-0">
          <div className="hidden sm:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow className="border-[var(--color-rule)] hover:bg-transparent">
                  <TableHead className="w-[14rem] px-[var(--space-lg)] py-[var(--space-md)] text-sm font-medium text-[var(--color-muted)]">
                    Stage
                  </TableHead>
                  <TableHead className="px-[var(--space-lg)] py-[var(--space-md)] text-sm font-medium text-[var(--color-bad)]">
                    <span className="inline-flex items-center gap-[var(--space-xs)]">
                      <HugeiconsIcon
                        icon={CancelCircleIcon}
                        size={17}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      Manual weighbridge
                    </span>
                  </TableHead>
                  <TableHead className="px-[var(--space-lg)] py-[var(--space-md)] text-sm font-medium text-[var(--color-ok)]">
                    <span className="inline-flex items-center gap-[var(--space-xs)]">
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={17}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      With Mesto Automations
                    </span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {DIFF_ROWS.map((row) => (
                  <TableRow
                    key={row.stage}
                    className="border-[var(--color-rule)] hover:bg-transparent"
                  >
                    <TableCell className="whitespace-normal px-[var(--space-lg)] py-[var(--space-lg)] align-top text-md font-medium text-[var(--color-ink)]">
                      <span className="inline-flex items-center gap-[var(--space-xs)]">
                        <HugeiconsIcon
                          icon={row.icon}
                          size={18}
                          strokeWidth={1.75}
                          className="shrink-0 text-[var(--color-accent)]"
                          aria-hidden="true"
                        />
                        <span>{row.stage}</span>
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-normal bg-[var(--color-bad-soft)]/70 px-[var(--space-lg)] py-[var(--space-lg)] align-top">
                      <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-[var(--space-xs)]">
                        <HugeiconsIcon
                          icon={MinusSignIcon}
                          size={16}
                          strokeWidth={2}
                          className="mt-1 shrink-0 text-[var(--color-bad)]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-md font-medium text-[var(--color-ink)]">
                            {row.manualTitle}
                          </p>
                          <p className="mt-[var(--space-2xs)] text-sm text-[var(--color-ink-2)]">
                            {row.manualDetail}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-normal bg-[var(--color-ok-soft)]/75 px-[var(--space-lg)] py-[var(--space-lg)] align-top">
                      <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-[var(--space-xs)]">
                        <HugeiconsIcon
                          icon={Tick02Icon}
                          size={17}
                          strokeWidth={2}
                          className="mt-0.5 shrink-0 text-[var(--color-ok)]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-md font-medium text-[var(--color-ink)]">
                            {row.mestoTitle}
                          </p>
                          <p className="mt-[var(--space-2xs)] text-sm text-[var(--color-ink-2)]">
                            {row.mestoDetail}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="divide-y divide-[var(--color-rule)] sm:hidden">
            {DIFF_ROWS.map((row) => (
              <div key={row.stage}>
                <div className="flex items-center gap-[var(--space-xs)] px-[var(--space-lg)] py-[var(--space-md)] text-md font-medium text-[var(--color-ink)]">
                  <HugeiconsIcon
                    icon={row.icon}
                    size={18}
                    strokeWidth={1.75}
                    className="shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{row.stage}</span>
                </div>
                <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-[var(--space-xs)] bg-[var(--color-bad-soft)]/70 px-[var(--space-lg)] py-[var(--space-md)]">
                  <HugeiconsIcon
                    icon={MinusSignIcon}
                    size={16}
                    strokeWidth={2}
                    className="mt-1 shrink-0 text-[var(--color-bad)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--color-bad)]">Manual weighbridge</p>
                    <p className="text-md font-medium text-[var(--color-ink)]">{row.manualTitle}</p>
                    <p className="mt-[var(--space-2xs)] text-sm text-[var(--color-ink-2)]">
                      {row.manualDetail}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-[var(--space-xs)] bg-[var(--color-ok-soft)]/75 px-[var(--space-lg)] py-[var(--space-md)]">
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    size={17}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0 text-[var(--color-ok)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--color-ok)]">
                      With Mesto Automations
                    </p>
                    <p className="text-md font-medium text-[var(--color-ink)]">{row.mestoTitle}</p>
                    <p className="mt-[var(--space-2xs)] text-sm text-[var(--color-ink-2)]">
                      {row.mestoDetail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
