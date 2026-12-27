"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  GitCompareIcon,
  HelpCircleIcon,
  Invoice01Icon,
  Menu01Icon,
  SentIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";
import { MestoLogo } from "./mesto-logo";
import { SketchControlBorder, SketchRule } from "./sketch-primitives";

const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works", icon: GitCompareIcon },
  { href: "#proof", label: "Sample slip", icon: Invoice01Icon },
  { href: "#retrofit", label: "Retrofit", icon: Wrench01Icon },
  { href: "#faq", label: "FAQ", icon: HelpCircleIcon },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[var(--z-sticky-nav)] bg-[var(--color-paper)]">
      <div className="site-container flex h-[var(--nav-height)] items-center justify-between gap-[var(--space-lg)]">
        <a
          href="#top"
          aria-label="Mesto Automations home"
          className="inline-flex min-h-11 items-center rounded-[var(--radius-chip)]"
        >
          <MestoLogo />
        </a>

        <div className="hidden items-center gap-[var(--space-lg)] md:flex">
          <nav aria-label="Primary" className="flex items-center gap-[var(--space-lg)]">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                <HugeiconsIcon
                  icon={link.icon}
                  size={15}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-muted)]"
                  aria-hidden="true"
                />
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
          <a href="#contact" className="btn-nav">
            <SketchControlBorder seed={11} stroke="var(--color-ink-2)" />
            <HugeiconsIcon
              icon={SentIcon}
              size={15}
              strokeWidth={1.75}
              className="text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <span>Book a demo</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-paper-2)] text-[var(--color-ink)] md:hidden"
        >
          <SketchControlBorder seed={19} stroke="var(--color-ink-2)" />
          <HugeiconsIcon
            icon={open ? Cancel01Icon : Menu01Icon}
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      </div>

      <SketchRule seed={23} stroke="var(--color-rule-2)" />

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="bg-[var(--color-paper-2)] md:hidden"
        >
          <div className="site-container flex flex-col gap-[var(--space-2xs)] py-[var(--space-md)]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-[var(--space-sm)] text-[var(--text-md)] font-medium text-[var(--color-ink-2)] no-underline"
              >
                <HugeiconsIcon
                  icon={link.icon}
                  size={18}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>{link.label}</span>
              </a>
            ))}
            <div className="pt-[var(--space-xs)]">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-nav w-full"
              >
                <SketchControlBorder seed={29} stroke="var(--color-ink-2)" />
                <HugeiconsIcon
                  icon={SentIcon}
                  size={16}
                  strokeWidth={1.75}
                  className="text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Book a demo</span>
              </a>
            </div>
          </div>
          <SketchRule seed={31} stroke="var(--color-rule)" />
        </nav>
      ) : null}
    </header>
  );
}
