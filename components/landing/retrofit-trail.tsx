const PIPELINE_CHIPS = [
  { label: "Plate read", tone: "chip-cool" },
  { label: "Load stable", tone: "chip-cool" },
  { label: "Frame captured", tone: "chip-cool" },
  { label: "Hash signed", tone: "chip-cool" },
  { label: "ERP synced", tone: "chip-ok" },
  { label: "Fraud flag", tone: "chip-person" },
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
            A non-intrusive retrofit. Your existing platform, load cells and indicator stay in place.
          </p>

          <ul
            aria-label="Weighment pipeline states"
            className="mt-[var(--space-xl)] grid w-fit grid-cols-2 gap-[var(--space-xs)] sm:grid-cols-3"
          >
            {PIPELINE_CHIPS.map((item) => (
              <li key={item.label} className={`chip ${item.tone}`}>
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <ol className="trail-list ml-[var(--space-sm)] lg:ml-0">
          <li className="trail-item">
            <h3 className="text-title font-medium text-[var(--color-ink)]">
              We survey and fit the hardware
            </h3>
            <p className="mt-[var(--space-xs)] max-w-[54ch] text-md text-[var(--color-ink-2)]">
              Two ANPR cameras, a DIN-rail edge gateway and a boom barrier, wired to your current
              indicator.
            </p>
          </li>

          <li className="trail-item">
            <h3 className="text-title font-medium text-[var(--color-ink)]">
              Calibrate and connect your ERP
            </h3>
            <p className="mt-[var(--space-xs)] max-w-[54ch] text-md text-[var(--color-ink-2)]">
              Legal-for-trade calibration, then slips map to SAP S/4HANA, Oracle NetSuite,
              Microsoft Dynamics, our REST API or scheduled CSV export.
            </p>
          </li>

          <li className="trail-item">
            <h3 className="text-title font-medium text-[var(--color-ink)]">
              Trucks weigh themselves
            </h3>
            <p className="mt-[var(--space-xs)] max-w-[54ch] text-md text-[var(--color-ink-2)]">
              Drivers roll on, the barrier lifts on a stable reading, and the slip prints itself.
            </p>
            <p className="measured mt-[var(--space-md)] text-xs text-[var(--color-muted)]">
              Slip #20481
            </p>
            <dl className="mt-[var(--space-xs)] grid max-w-[30rem] grid-cols-3 gap-[var(--space-md)] border-t border-[var(--color-rule)] pt-[var(--space-md)]">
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
                <dt className="text-xs text-[var(--color-muted)]">Net</dt>
                <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-cool)]">
                  25,740&nbsp;kg
                </dd>
              </div>
            </dl>
          </li>
        </ol>
      </div>
    </section>
  );
}
