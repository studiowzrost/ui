import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PrimaryButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "solid" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function PrimaryButton({
  children,
  variant = "solid",
  size = "md",
  className,
  disabled,
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        "ui-hover-lift relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,color,border-color,box-shadow,transform,scale] duration-200 ease-[var(--ui-ease-out-expo)] active:scale-[0.97] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:pointer-events-none disabled:opacity-45",
        size === "sm" && "min-h-10 px-4 text-xs",
        size === "md" && "min-h-11 px-5 text-sm",
        size === "lg" && "min-h-12 px-7 text-base",
        variant === "solid" &&
          "bg-zinc-950 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_4px_12px_-2px_rgba(0,0,0,0.28)] hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_4px_14px_-2px_rgba(0,0,0,0.5)] dark:hover:bg-zinc-200",
        variant === "secondary" &&
          "bg-zinc-100 text-zinc-900 ring-1 ring-zinc-950/10 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-100 dark:ring-white/10 dark:hover:bg-zinc-700",
        variant === "outline" &&
          "border border-zinc-300 bg-transparent text-zinc-900 hover:bg-zinc-950/5 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-white/10",
        variant === "ghost" &&
          "bg-transparent text-zinc-900 hover:bg-zinc-950/6 dark:text-zinc-100 dark:hover:bg-white/10",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
