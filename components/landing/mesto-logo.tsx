import Image from "next/image";

interface MestoLogoProps {
  compact?: boolean;
  priority?: boolean;
}

export function MestoLogo({ compact = false, priority = false }: MestoLogoProps) {
  return (
    <span className="inline-flex items-center gap-[var(--space-xs)] whitespace-nowrap">
      <Image
        src="/logo.png"
        alt=""
        width={1640}
        height={985}
        sizes={compact ? "30px" : "36px"}
        className={
          compact
            ? "h-[1.125rem] w-auto shrink-0 object-contain"
            : "h-[1.375rem] w-auto shrink-0 object-contain"
        }
        priority={priority}
      />
      <span className="font-[family-name:var(--font-display)] text-[0.95rem] font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-[1.0625rem]">
        Mesto Automations
      </span>
    </span>
  );
}
