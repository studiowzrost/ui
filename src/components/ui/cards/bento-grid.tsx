import type { ReactNode } from "react";
import { SpotlightCard, type SpotlightTone } from "@/components/ui/cards/spotlight-card";
import { cn } from "@/lib/cn";

export function BentoGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-6",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoTile({
  children,
  colSpan = 3,
  tone = "mono",
  className,
}: {
  children: ReactNode;
  colSpan?: 2 | 3 | 4 | 6;
  tone?: SpotlightTone;
  className?: string;
}) {
  const spanClass = {
    2: "sm:col-span-2",
    3: "sm:col-span-3",
    4: "sm:col-span-4",
    6: "sm:col-span-6",
  }[colSpan];

  return (
    <SpotlightCard
      tone={tone}
      className={cn(
        "group/bento flex flex-col justify-between transition-transform duration-300 ease-[var(--ui-ease-out-expo)]",
        spanClass,
        className
      )}
    >
      {children}
    </SpotlightCard>
  );
}
