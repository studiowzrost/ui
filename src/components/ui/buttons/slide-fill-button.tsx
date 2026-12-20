import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FillDirection = "bottom" | "top" | "left" | "right";

export interface SlideFillButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  direction?: FillDirection;
  accent?: "mono" | "indigo" | "emerald";
}

const DIRECTION_ORIGIN: Record<FillDirection, string> = {
  bottom: "translate-y-full group-hover:translate-y-0",
  top: "-translate-y-full group-hover:translate-y-0",
  left: "-translate-x-full group-hover:translate-x-0",
  right: "translate-x-full group-hover:translate-x-0",
};

export function SlideFillButton({
  children,
  direction = "bottom",
  accent = "mono",
  className,
  ...props
}: SlideFillButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full border px-6 py-2.5 text-sm font-medium transition-[color,border-color,transform] duration-300 ease-[var(--ui-ease-out-expo)] active:scale-[0.97] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500",
        accent === "mono" &&
          "border-zinc-900/20 text-zinc-950 hover:border-zinc-950 hover:text-white dark:border-white/20 dark:text-white dark:hover:border-white dark:hover:text-zinc-950",
        accent === "indigo" &&
          "border-indigo-500/40 text-indigo-600 hover:border-indigo-500 hover:text-white dark:text-indigo-300 dark:hover:text-white",
        accent === "emerald" &&
          "border-emerald-500/40 text-emerald-700 hover:border-emerald-500 hover:text-white dark:text-emerald-300 dark:hover:text-white",
        className
      )}
      {...props}
    >
      {/* Sliding background layer — 100% GPU transform, interruptible */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-full transition-transform duration-350 ease-[var(--ui-ease-out-expo)] will-change-transform",
          DIRECTION_ORIGIN[direction],
          accent === "mono" && "bg-zinc-950 dark:bg-white",
          accent === "indigo" && "bg-indigo-600",
          accent === "emerald" && "bg-emerald-600"
        )}
      />

      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
