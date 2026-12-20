import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  label: string;
  tooltipPosition?: "top" | "bottom";
  variant?: "ghost" | "subtle" | "outline";
  size?: "sm" | "md";
}

export function IconButton({
  children,
  label,
  tooltipPosition = "top",
  variant = "subtle",
  size = "md",
  className,
  ...props
}: IconButtonProps) {
  return (
    <span className="group/icon relative inline-flex items-center justify-center">
      <button
        type="button"
        aria-label={label}
        className={cn(
          // Invisible ::before guarantees >= 44x44px touch hit target even on compact visual sizes
          "relative inline-flex items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 ease-[var(--ui-ease-out-expo)] active:scale-[0.92] before:absolute before:-inset-1 before:content-[''] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:pointer-events-none disabled:opacity-45",
          size === "sm" && "h-9 w-9",
          size === "md" && "h-11 w-11",
          variant === "ghost" &&
            "text-zinc-600 hover:bg-zinc-950/8 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white",
          variant === "subtle" &&
            "bg-zinc-950/6 text-zinc-800 hover:bg-zinc-950/12 dark:bg-white/8 dark:text-zinc-100 dark:hover:bg-white/16",
          variant === "outline" &&
            "border border-zinc-950/15 bg-transparent text-zinc-800 hover:bg-zinc-950/6 dark:border-white/15 dark:text-zinc-100 dark:hover:bg-white/10",
          className
        )}
        {...props}
      >
        {children}
      </button>

      {/* Pure CSS tooltip — appears on hover (fine pointer) or keyboard focus-visible */}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-white shadow-md opacity-0 scale-95 transition-[opacity,transform] duration-200 ease-[var(--ui-ease-out-expo)] group-hover/icon:opacity-100 group-hover/icon:scale-100 group-focus-within/icon:opacity-100 group-focus-within/icon:scale-100 dark:bg-white dark:text-zinc-950",
          tooltipPosition === "top" &&
            "bottom-full mb-2 translate-y-1 group-hover/icon:translate-y-0 group-focus-within/icon:translate-y-0",
          tooltipPosition === "bottom" &&
            "top-full mt-2 -translate-y-1 group-hover/icon:translate-y-0 group-focus-within/icon:translate-y-0"
        )}
      >
        {label}
      </span>
    </span>
  );
}
