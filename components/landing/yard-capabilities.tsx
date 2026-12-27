import { roughRect } from "@/lib/sketch";

const OFFLINE_LOG = [
  { label: "Link down", state: "Caching locally", tone: "chip-bad" },
  { label: "Slips queued", state: "1,284", tone: "chip-cool", mono: true },
  { label: "Link restored", state: "Synced", tone: "chip-ok" },
] as const;

const DECK_SLOTS = [1, 2, 3, 4, 5].map((slot) => ({
  slot,
  flagged: slot === 4,
  paths: roughRect(3, 3, 54, 54, {
    stroke: slot === 4 ? "var(--color-bad)" : "var(--color-rule-2)",
    strokeWidth: slot === 4 ? 1.8 : 1.3,
    fill: slot === 4 ? "var(--color-bad-soft)" : "var(--color-paper-3)",
    fillStyle: slot === 4 ? "hachure" : "solid",
    hachureGap: 7,
    seed: 200 + slot,
  }),
}));

const THROUGHPUT = [38, 52, 44, 70, 62, 86, 74, 92, 68, 80].map((value, index) => {
  const isPeak = value === 92;
  const barHeight = value;
  const y = 100 - barHeight;
  return {
    value,
    index,
    isPeak,
    paths: roughRect(3, y, 22, barHeight, {
      stroke: isPeak ? "var(--color-cool)" : "var(--color-rule-2)",
      strokeWidth: isPeak ? 1.6 : 1.1,
      fill: isPeak ? "var(--color-cool)" : "var(--color-chart-bar)",
      fillStyle: isPeak ? "hachure" : "solid",
      hachureGap: 5,
      seed: 300 + index,
    }),
  };
});

export function YardCapabilities() {
  return (
    <section id="features" aria-label="Yard capabilities" className="section-open-lg">
      <div className="site-container">
        <div className="max-w-[58ch]">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Built for rain, outages and short axles.
          </h2>
          <p className="lead mt-[var(--space-md)] text-[var(--color-ink-2)]">
            Dust, rain, patchy internet and trucks that test the deck.
          </p>
        </div>

        <div className="panels mt-[var(--space-2xl)] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-[var(--space-xl)] p-[var(--space-lg)] sm:p-[var(--space-xl)] lg:col-span-7">
            <div>
              <h3 className="text-title font-semibold text-[var(--color-ink)]">
                Keeps weighing when the internet drops
              </h3>
              <p className="mt-[var(--space-xs)] max-w-[52ch] text-md text-[var(--color-ink-2)]">
                The edge gateway stores 100,000+ slips offline and syncs in order once the link
                returns.
              </p>
            </div>

            <dl className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
              {OFFLINE_LOG.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-[var(--space-md)] py-[var(--space-sm)]"
                >
                  <dt className="text-sm text-[var(--color-ink-2)]">{row.label}</dt>
                  <dd
                    className={`chip ${row.tone} ${"mono" in row && row.mono ? "measured" : ""}`}
                  >
                    {row.state}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-[var(--space-xl)] p-[var(--space-lg)] sm:p-[var(--space-xl)] lg:col-span-5">
            <div>
              <h3 className="text-title font-semibold text-[var(--color-ink)]">
                Catches partial-axle and plate tricks
              </h3>
              <p className="mt-[var(--space-xs)] max-w-[44ch] text-md text-[var(--color-ink-2)]">
                Plate swaps, partial axles on the deck and re-weighs are flagged before the slip
                prints.
              </p>
            </div>

            <div>
              <div
                className="grid grid-cols-5 gap-[var(--space-xs)]"
                role="img"
                aria-label="Five sketched deck frame checks showing slot 4 flagged for an axle off deck"
              >
                {DECK_SLOTS.map((item) => (
                  <div key={item.slot} className="relative aspect-square">
                    <svg viewBox="0 0 60 60" className="block h-full w-full" aria-hidden="true">
                      {item.paths.map((p, idx) => (
                        <path
                          key={idx}
                          d={p.d}
                          stroke={p.stroke}
                          strokeWidth={p.strokeWidth}
                          fill={p.fill}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ))}
                    </svg>
                    <span
                      className={`measured absolute inset-0 flex items-center justify-center text-md font-medium ${
                        item.flagged ? "text-[var(--color-bad)]" : "text-[var(--color-muted)]"
                      }`}
                    >
                      {item.slot}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-[var(--space-sm)] text-sm font-medium text-[var(--color-bad)]">
                Axle off deck, slot 4
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-[var(--space-xl)] p-[var(--space-lg)] sm:p-[var(--space-xl)] lg:col-span-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <h3 className="text-title font-semibold text-[var(--color-ink)]">
                Throughput across every bridge
              </h3>
              <p className="mt-[var(--space-xs)] max-w-[46ch] text-md text-[var(--color-ink-2)]">
                Live throughput, idle time and calibration health across all your weighbridges.
              </p>
              <p className="mt-[var(--space-md)] text-xs text-[var(--color-muted)]">
                Sample relative yard throughput across 10 intervals (peak 92%).
              </p>
            </div>

            <div
              className="grid grid-cols-10 items-end gap-[var(--space-2xs)] border-b border-[var(--color-rule-2)] pb-[var(--space-2xs)]"
              role="img"
              aria-label="Sketched bar chart of sample relative yard throughput with values 38, 52, 44, 70, 62, 86, 74, 92, 68, and 80"
            >
              {THROUGHPUT.map((bar) => (
                <div key={bar.index} className="flex flex-col items-center gap-[var(--space-2xs)]">
                  <svg viewBox="0 0 28 104" className="block h-28 w-full" aria-hidden="true">
                    {bar.paths.map((p, idx) => (
                      <path
                        key={idx}
                        d={p.d}
                        stroke={p.stroke}
                        strokeWidth={p.strokeWidth}
                        fill={p.fill}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))}
                  </svg>
                  <span
                    className={`measured text-xs ${
                      bar.isPeak ? "font-medium text-[var(--color-cool)]" : "text-[var(--color-muted)]"
                    }`}
                  >
                    {bar.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
