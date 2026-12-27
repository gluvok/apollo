import { HugeiconsIcon } from "@hugeicons/react";
import {
  Invoice01Icon,
  NetworkIcon,
  PlugSocketIcon,
  SecurityCheckIcon,
  WifiOff01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQS = [
  {
    value: "existing-hardware",
    icon: Wrench01Icon,
    q: "Do we need to replace our existing weighbridge or cameras?",
    a: "No. Mesto Automations retrofits your current platform, load cells, and indicator. If you already have IP cameras installed on the weighbridge, we use your existing camera hardware too. Most sites go live in about four hours.",
  },
  {
    value: "load-cells",
    icon: PlugSocketIcon,
    q: "Which load cells and indicators are supported?",
    a: "All major manufacturers, including Avery, Mettler Toledo and Rice Lake. If your indicator has a serial or Ethernet output, we can read it.",
  },
  {
    value: "offline",
    icon: WifiOff01Icon,
    q: "Can it run fully offline without internet?",
    a: "Yes. It works fully offline for both a single standalone weighbridge and multiple weighbridges connected over a local LAN. Each gateway stores more than 100,000 slips locally with no cloud connection required.",
  },
  {
    value: "exports",
    icon: NetworkIcon,
    q: "How do slips connect to our existing software?",
    a: "Slips live locally on your standalone bridge or shared across bridges over LAN. When you want data in another system, use our optional REST API or scheduled CSV export.",
  },
  {
    value: "integrity",
    icon: SecurityCheckIcon,
    q: "How does Mesto Automations protect weighment records?",
    a: "Each weighment pairs front and rear plate reads with camera captures taken on the deck, and every record is signed with a SHA-256 hash so it cannot be edited after the fact.",
  },
  {
    value: "licence",
    icon: Invoice01Icon,
    q: "Is there a software licence fee?",
    a: "No per-site software licence. Talk to us about the pilot and hardware pricing for your sites.",
  },
] as const;

export function FaqSection() {
  return (
    <section id="faq" aria-label="Frequently asked questions" className="section-open">
      <div className="site-container grid grid-cols-1 gap-[var(--space-2xl)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center">
        <div className="min-w-0">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Questions
          </h2>
          <p className="lead mt-[var(--space-md)] max-w-[34ch] text-[var(--color-ink-2)]">
            Hardware reuse, offline LAN operation and optional exports.
          </p>
        </div>

        <Accordion className="min-w-0 border-y border-[var(--color-rule)]">
          {FAQS.map((item) => (
            <AccordionItem key={item.value} value={item.value} className="border-[var(--color-rule)]">
              <AccordionTrigger className="min-h-16 items-center gap-[var(--space-md)] rounded-none py-[var(--space-md)] font-[family-name:var(--font-display)] text-[length:var(--text-title)] font-medium leading-[1.25] text-[var(--color-ink)] hover:text-[var(--color-accent)] hover:no-underline">
                <span className="flex min-w-0 items-center gap-[var(--space-sm)]">
                  <HugeiconsIcon
                    icon={item.icon}
                    size={20}
                    strokeWidth={1.75}
                    className="shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{item.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="max-w-[65ch] pb-[var(--space-lg)] pl-[2.125rem] text-md leading-[1.6] text-[var(--color-ink-2)]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
