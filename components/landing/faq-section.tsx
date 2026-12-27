import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon } from "@hugeicons/core-free-icons";

const FAQS = [
  {
    q: "Do we need to replace our existing weighbridge?",
    a: "No. Mesto Automations retrofits your current platform, load cells and indicator. We add cameras, an edge gateway and a barrier, usually in about four hours, with the bridge back in service the same day.",
  },
  {
    q: "Which load cells and indicators are supported?",
    a: "All major manufacturers, including Avery, Mettler Toledo and Rice Lake. If your indicator has a serial or Ethernet output, we can read it.",
  },
  {
    q: "What happens if our internet goes down?",
    a: "Weighing carries on. The gateway caches more than 100,000 slips locally and syncs them in order once the connection returns.",
  },
  {
    q: "Which ERPs can Mesto Automations push slips into?",
    a: "SAP S/4HANA, Oracle NetSuite and Microsoft Dynamics out of the box. Other systems connect through our REST API or a scheduled CSV export.",
  },
  {
    q: "How does Mesto Automations stop weighment fraud?",
    a: "Each weighment pairs front and rear plate reads with camera captures taken on the deck. Axle position is checked against the platform, and every record is signed with a SHA-256 hash so it can’t be edited after the fact.",
  },
  {
    q: "Is there a software licence fee?",
    a: "No per-site software licence. Talk to us about the pilot and hardware pricing for your sites.",
  },
] as const;

export function FaqSection() {
  return (
    <section id="faq" aria-label="Frequently asked questions" className="section-open">
      <div className="site-container grid grid-cols-1 gap-[var(--space-2xl)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="min-w-0">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Questions
          </h2>
          <p className="lead mt-[var(--space-md)] max-w-[34ch] text-[var(--color-ink-2)]">
            Hardware compatibility, offline caching and ERP setup.
          </p>
        </div>

        <div className="min-w-0">
          {FAQS.map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="faq-summary">
                <span>{item.q}</span>
                <HugeiconsIcon
                  icon={PlusSignIcon}
                  size={20}
                  strokeWidth={1.75}
                  className="faq-plus"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[65ch] pb-[var(--space-lg)] text-md leading-[1.6] text-[var(--color-ink-2)]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
