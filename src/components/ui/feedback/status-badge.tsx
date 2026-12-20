import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "success" | "warning" | "error" | "info";

export interface StatusBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  pulse?: boolean;
  className?: string;
}

const TONE_STYLES: Record<
  BadgeTone,
  { wrap: string; dot: string; ping: string }
> = {
  neutral: {
    wrap: "border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] text-[var(--stage-fg,var(--foreground))]",
    dot: "bg-zinc-500",
    ping: "bg-zinc-400",
  },
  success: {
    wrap: "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
    ping: "bg-emerald-400",
  },
  warning: {
    wrap: "border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    dot: "bg-amber-500",
    ping: "bg-amber-400",
  },
  error: {
    wrap: "border-rose-500/25 bg-rose-500/10 text-rose-600 dark:text-rose-400",
    dot: "bg-rose-500",
    ping: "bg-rose-400",
  },
  info: {
    wrap: "border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    dot: "bg-sky-500",
    ping: "bg-sky-400",
  },
};

export function StatusBadge({
  children,
  tone = "neutral",
  pulse = false,
  className,
}: StatusBadgeProps) {
  const s = TONE_STYLES[tone];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-tight select-none",
        s.wrap,
        className
      )}
    >
      <span className="relative flex h-2 w-2 items-center justify-center">
        {pulse && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping",
              s.ping
            )}
          />
        )}
        <span
          aria-hidden="true"
          className={cn("relative inline-flex h-2 w-2 rounded-full", s.dot)}
        />
      </span>
      <span>{children}</span>
    </span>
  );
}
