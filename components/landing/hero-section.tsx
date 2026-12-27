import { HugeiconsIcon } from "@hugeicons/react";
import { GitCompareIcon, SentIcon } from "@hugeicons/core-free-icons";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { FreehandArrow } from "./sketch-primitives";
import { WeighbridgeDiagram } from "./weighbridge-diagram";

export function HeroSection() {
  return (
    <section id="top" aria-label="Introduction" className="hero-stage">
      <div className="site-container grid grid-cols-1 items-center gap-[var(--space-xl)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[var(--space-2xl)]">
        <div className="relative min-w-0">
          <h1 className="max-w-[18ch] text-display-s font-semibold leading-[1.05] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Every weighment.
            <br />
            Verified at the edge.
          </h1>
          <p className="lead mt-[var(--space-lg)] max-w-[38ch] text-[var(--color-ink-2)]">
            Runs offline on one bridge or LAN, reusing your existing IP cameras.
          </p>
          <div className="mt-[var(--space-xl)] flex flex-wrap items-center gap-[var(--space-sm)]">
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "default" }),
                "min-h-12 px-6 text-base",
              )}
            >
              <HugeiconsIcon
                icon={SentIcon}
                size={17}
                strokeWidth={1.75}
                data-icon="inline-start"
                aria-hidden="true"
              />
              Book a demo
            </a>
            <a
              href="#how-it-works"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "min-h-12 bg-[var(--color-paper-2)] px-6 text-base",
              )}
            >
              <HugeiconsIcon
                icon={GitCompareIcon}
                size={17}
                strokeWidth={1.75}
                data-icon="inline-start"
                className="text-[var(--color-accent)]"
                aria-hidden="true"
              />
              See the lane diff
            </a>
          </div>

          <div
            aria-hidden="true"
            className="mt-[var(--space-lg)] hidden items-center gap-[var(--space-xs)] lg:flex"
          >
            <span className="hand-note">Live schematic, offline LAN mode</span>
            <FreehandArrow direction="right" className="h-8 w-20" />
          </div>
        </div>

        <div className="min-w-0">
          <WeighbridgeDiagram />
        </div>
      </div>
    </section>
  );
}
