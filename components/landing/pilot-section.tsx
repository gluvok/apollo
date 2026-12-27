import { HugeiconsIcon } from "@hugeicons/react";
import {
  CctvCameraIcon,
  Clock01Icon,
  ShieldCheckIcon,
  WifiOff01Icon,
} from "@hugeicons/core-free-icons";
import { PilotForm } from "./pilot-form";
import { FreehandArrow } from "./sketch-primitives";

const TERMS = [
  { label: "OIML R76 legal metrology", icon: ShieldCheckIcon },
  { label: "Reuses existing IP cameras", icon: CctvCameraIcon },
  { label: "Works offline on 1 bridge or LAN", icon: WifiOff01Icon },
  { label: "4-hour non-intrusive retrofit", icon: Clock01Icon },
] as const;

export function PilotSection() {
  return (
    <section
      id="contact"
      aria-label="Book a demo"
      className="section-band band-notebook border-y border-[var(--color-rule)]"
    >
      <div className="site-container grid grid-cols-1 items-center gap-[var(--space-2xl)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="min-w-0">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Run a <span className="whitespace-nowrap">4-hour</span> deck pilot.
          </h2>
          <p className="lead mt-[var(--space-md)] max-w-[44ch] text-[var(--color-ink-2)]">
            Tell us about your weighbridges, existing cameras, and site layout. We reply within 24
            hours with a pilot plan.
          </p>

          <ul className="mt-[var(--space-lg)] space-y-[var(--space-sm)]">
            {TERMS.map((term) => (
              <li
                key={term.label}
                className="flex items-center gap-[var(--space-xs)] text-md text-[var(--color-ink-2)]"
              >
                <HugeiconsIcon
                  icon={term.icon}
                  size={18}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>{term.label}</span>
              </li>
            ))}
          </ul>

          <div
            aria-hidden="true"
            className="mt-[var(--space-lg)] hidden items-center gap-[var(--space-xs)] lg:flex"
          >
            <span className="hand-note">Send your site query</span>
            <FreehandArrow direction="right" className="h-8 w-20" />
          </div>
        </div>

        <div className="min-w-0">
          <PilotForm />
        </div>
      </div>
    </section>
  );
}
