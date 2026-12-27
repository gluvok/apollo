import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { PilotForm } from "./pilot-form";

const TERMS = [
  "OIML R76 legal metrology",
  "No per-site software licence fee",
  "4-hour non-intrusive retrofit",
] as const;

export function PilotSection() {
  return (
    <section
      id="contact"
      aria-label="Book a demo"
      className="section-band border-y border-[var(--color-rule)] bg-[var(--color-paper-3)]"
    >
      <div className="site-container grid grid-cols-1 items-center gap-[var(--space-2xl)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="min-w-0">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Run a <span className="whitespace-nowrap">4-hour</span> deck pilot.
          </h2>
          <p className="lead mt-[var(--space-md)] max-w-[44ch] text-[var(--color-ink-2)]">
            Tell us where your site is. We’ll reply within 24 hours with a pilot plan and
            calibration specs.
          </p>

          <ul className="mt-[var(--space-lg)] space-y-[var(--space-sm)]">
            {TERMS.map((term) => (
              <li
                key={term}
                className="flex items-center gap-[var(--space-xs)] text-md text-[var(--color-ink-2)]"
              >
                <HugeiconsIcon
                  icon={Tick02Icon}
                  size={18}
                  strokeWidth={2}
                  className="shrink-0 text-[var(--color-ok)]"
                  aria-hidden="true"
                />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <PilotForm />
        </div>
      </div>
    </section>
  );
}
