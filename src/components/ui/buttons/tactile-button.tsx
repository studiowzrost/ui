import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TactileButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  color?: "obsidian" | "indigo" | "emerald" | "amber";
  depth?: number;
}

const COLOR_STYLES: Record<
  NonNullable<TactileButtonProps["color"]>,
  { bg: string; lip: string; text: string }
> = {
  obsidian: {
    bg: "bg-zinc-800 border-zinc-700",
    lip: "#09090b",
    text: "text-white",
  },
  indigo: {
    bg: "bg-indigo-500 border-indigo-400/50",
    lip: "#3730a3",
    text: "text-white",
  },
  emerald: {
    bg: "bg-emerald-500 border-emerald-400/50",
    lip: "#065f46",
    text: "text-white",
  },
  amber: {
    bg: "bg-amber-400 border-amber-300",
    lip: "#b45309",
    text: "text-zinc-950",
  },
};

export function TactileButton({
  children,
  color = "indigo",
  depth = 4,
  className,
  style,
  ...props
}: TactileButtonProps) {
  const palette = COLOR_STYLES[color];

  return (
    <button
      type="button"
      style={
        {
          "--tactile-lip": palette.lip,
          "--tactile-depth": `${depth}px`,
          ...style,
        } as CSSProperties
      }
      className={cn(
        "ui-tactile inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-6 py-2.5 text-sm font-semibold tracking-tight cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 disabled:pointer-events-none disabled:opacity-50",
        palette.bg,
        palette.text,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
