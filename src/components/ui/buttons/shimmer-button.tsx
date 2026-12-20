import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ShimmerButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "obsidian" | "indigo" | "emerald";
  shimmerDuration?: number;
}

export function ShimmerButton({
  children,
  variant = "obsidian",
  shimmerDuration = 2.4,
  className,
  style,
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      type="button"
      style={
        {
          "--shimmer-duration": `${shimmerDuration}s`,
          ...style,
        } as CSSProperties
      }
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium text-white shadow-lg transition-[transform,box-shadow] duration-200 ease-[var(--ui-ease-out-expo)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500",
        variant === "obsidian" &&
          "border border-white/15 bg-gradient-to-b from-zinc-800 to-zinc-950 shadow-zinc-950/30 hover:shadow-zinc-950/45",
        variant === "indigo" &&
          "border border-indigo-400/30 bg-gradient-to-b from-indigo-500 to-indigo-600 shadow-indigo-500/25 hover:shadow-indigo-500/40",
        variant === "emerald" &&
          "border border-emerald-400/30 bg-gradient-to-b from-emerald-500 to-emerald-600 shadow-emerald-500/25 hover:shadow-emerald-500/40",
        className
      )}
      {...props}
    >
      {/* Top specular highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
      />

      {/* Animated shimmer sweep */}
      <span
        aria-hidden="true"
        className="ui-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
