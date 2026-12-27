import Image from "next/image";

interface MestoLogoProps {
  compact?: boolean;
}

export function MestoLogo({ compact = false }: MestoLogoProps) {
  return (
    <span className="inline-flex items-center gap-[var(--space-xs)] whitespace-nowrap">
      <Image
        src="/logo.png"
        alt=""
        width={2048}
        height={2048}
        sizes={compact ? "20px" : "24px"}
        className={compact ? "h-5 w-5 shrink-0 object-contain" : "h-6 w-6 shrink-0 object-contain"}
        priority
      />
      <span className="font-[family-name:var(--font-display)] text-[0.95rem] font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-[1.0625rem]">
        Mesto Automations
      </span>
    </span>
  );
}
