import { HugeiconsIcon } from "@hugeicons/react";
import {
  GitCompareIcon,
  HelpCircleIcon,
  Invoice01Icon,
  Layers01Icon,
  SentIcon,
  WifiOff01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";
import { MestoLogo } from "./mesto-logo";
import { SketchRule } from "./sketch-primitives";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works", icon: GitCompareIcon },
      { label: "Sample slip", href: "#proof", icon: Invoice01Icon },
      { label: "Retrofit", href: "#retrofit", icon: Wrench01Icon },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Yard features", href: "#features", icon: Layers01Icon },
      { label: "FAQ", href: "#faq", icon: HelpCircleIcon },
      { label: "Book a demo", href: "#contact", icon: SentIcon },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="band-notebook">
      <SketchRule seed={601} stroke="var(--color-rule-2)" />
      <div className="site-container grid grid-cols-1 gap-[var(--space-2xl)] py-[var(--space-3xl)] md:grid-cols-12">
        <div className="md:col-span-5">
          <a href="#top" aria-label="Mesto Automations home" className="inline-flex items-center">
            <MestoLogo compact />
          </a>
          <p className="mt-[var(--space-md)] max-w-[40ch] text-sm leading-[1.6] text-[var(--color-ink-2)]">
            Unmanned weighbridge automation. Offline-first edge computing, LAN sync, and existing
            IP camera support for industrial sites.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[var(--space-xl)] md:col-span-7 md:justify-items-end">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-[var(--color-ink)]">{column.title}</h3>
              <ul className="mt-[var(--space-md)] space-y-[var(--space-sm)]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      <HugeiconsIcon
                        icon={link.icon}
                        size={15}
                        strokeWidth={1.75}
                        className="shrink-0 text-[var(--color-muted)]"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <SketchRule seed={607} stroke="var(--color-rule)" />
      <div className="site-container flex flex-col items-start justify-between gap-[var(--space-xs)] py-[var(--space-lg)] text-sm text-[var(--color-muted)] sm:flex-row sm:items-center">
        <span>© 2026 Mesto Automations</span>
        <span className="inline-flex items-center gap-[var(--space-xs)]">
          <HugeiconsIcon icon={WifiOff01Icon} size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Offline-ready weighbridge systems</span>
        </span>
      </div>
    </footer>
  );
}
