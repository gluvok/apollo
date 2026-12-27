"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  GitCompareIcon,
  HelpCircleIcon,
  Invoice01Icon,
  Menu01Icon,
  SentIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MestoLogo } from "./mesto-logo";

const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works", icon: GitCompareIcon },
  { href: "#proof", label: "Sample slip", icon: Invoice01Icon },
  { href: "#retrofit", label: "Retrofit", icon: Wrench01Icon },
  { href: "#faq", label: "FAQ", icon: HelpCircleIcon },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[var(--z-sticky-nav)] border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
      <div className="site-container flex h-[var(--nav-height)] items-center justify-between gap-[var(--space-lg)]">
        <a
          href="#top"
          aria-label="Mesto Automations home"
          className="inline-flex min-h-11 items-center rounded-[var(--radius-chip)]"
        >
          <MestoLogo priority />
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
          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-11 bg-[var(--color-paper-2)] px-4 text-sm",
            )}
          >
            <HugeiconsIcon
              icon={SentIcon}
              size={15}
              strokeWidth={1.75}
              data-icon="inline-start"
              className="text-[var(--color-accent)]"
              aria-hidden="true"
            />
            Book a demo
          </a>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Open menu"
                className="min-h-11 min-w-11 bg-[var(--color-paper-2)] md:hidden"
              />
            }
          >
            <HugeiconsIcon icon={Menu01Icon} size={20} strokeWidth={1.75} aria-hidden="true" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="z-[var(--z-modal)] w-[min(20rem,88%)] bg-[var(--color-paper-2)]"
          >
            <SheetHeader className="border-b border-[var(--color-rule)] pb-[var(--space-md)]">
              <SheetTitle>
                <MestoLogo compact />
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-[var(--space-xs)] px-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center gap-[var(--space-sm)] rounded-[var(--radius-chip)] px-2 text-md font-medium text-[var(--color-ink-2)] no-underline hover:bg-[var(--color-paper-3)] hover:text-[var(--color-accent)]"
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
              <Separator className="my-[var(--space-xs)]" />
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "min-h-11 w-full px-4 text-sm",
                )}
              >
                <HugeiconsIcon
                  icon={SentIcon}
                  size={16}
                  strokeWidth={1.75}
                  data-icon="inline-start"
                  aria-hidden="true"
                />
                Book a demo
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
