import { HugeiconsIcon } from "@hugeicons/react";
import { Separator } from "@/components/ui/separator";
import { CONTACT_EMAIL } from "@/lib/site";
import { ICON_MAP } from "./icon-map";
import { MestoLogo } from "./mesto-logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works", icon: ICON_MAP.howItWorks },
      { label: "Sample slip", href: "#proof", icon: ICON_MAP.sampleSlip },
      { label: "Retrofit", href: "#retrofit", icon: ICON_MAP.retrofit },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Yard features", href: "#features", icon: ICON_MAP.yardFeatures },
      { label: "FAQ", href: "#faq", icon: ICON_MAP.faq },
      { label: "Book a demo", href: "#contact", icon: ICON_MAP.bookDemo },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer id="footer" className="band-notebook border-t border-[var(--color-rule)]">
      <div className="site-container grid grid-cols-1 gap-[var(--space-2xl)] py-[var(--space-2xl)] md:grid-cols-12">
        <div className="md:col-span-5">
          <a href="#top" aria-label="Mesto Automations home" className="inline-flex items-center">
            <MestoLogo compact />
          </a>
          <p className="mt-[var(--space-md)] max-w-[40ch] text-sm leading-[1.6] text-[var(--color-ink-2)]">
            Unmanned weighbridge automation. Offline-first edge computing, LAN sync, and existing
            IP camera support for industrial sites.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link mt-[var(--space-md)]">
            <HugeiconsIcon
              icon={ICON_MAP.email}
              size={15}
              strokeWidth={1.75}
              className="shrink-0 text-[var(--color-muted)]"
              aria-hidden="true"
            />
            <span>{CONTACT_EMAIL}</span>
          </a>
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

      <Separator />
      <div className="site-container flex flex-col items-start justify-between gap-[var(--space-xs)] py-[var(--space-lg)] text-sm text-[var(--color-muted)] sm:flex-row sm:items-center">
        <span>© 2026 Mesto Automations</span>
        <span className="inline-flex items-center gap-[var(--space-xs)]">
          <HugeiconsIcon icon={ICON_MAP.offline} size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Offline-ready weighbridge systems</span>
        </span>
      </div>
    </footer>
  );
}
