"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export interface SpringToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  size?: "sm" | "md" | "lg";
  accent?: "mono" | "indigo" | "emerald";
  disabled?: boolean;
  className?: string;
}

const SIZE_CONFIG = {
  sm: {
    track: "h-6 w-11",
    thumbBase: 18,
    thumbStretch: 23,
    travel: 20,
  },
  md: {
    track: "h-7 w-[52px]",
    thumbBase: 22,
    thumbStretch: 28,
    travel: 24,
  },
  lg: {
    track: "h-8 w-[60px]",
    thumbBase: 26,
    thumbStretch: 33,
    travel: 28,
  },
} as const;

export function SpringToggle({
  checked,
  onChange,
  label,
  size = "md",
  accent = "indigo",
  disabled = false,
  className,
}: SpringToggleProps) {
  const [pressed, setPressed] = useState(false);
  const cfg = SIZE_CONFIG[size];

  const thumbWidth = pressed ? cfg.thumbStretch : cfg.thumbBase;
  // When checked and pressed, shift left by the stretch delta so it stretches inward
  const translateX = checked
    ? cfg.travel - (pressed ? cfg.thumbStretch - cfg.thumbBase : 0)
    : 0;

  return (
    <label
      className={cn(
        "inline-flex min-h-11 items-center gap-3 select-none",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        onPointerDown={() => !disabled && setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        className={cn(
          "relative inline-flex shrink-0 items-center rounded-full p-[3px] transition-colors duration-250 ease-[var(--ui-ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 cursor-pointer",
          cfg.track,
          !checked && "bg-zinc-300 dark:bg-zinc-700",
          checked && accent === "mono" && "bg-zinc-950 dark:bg-white",
          checked && accent === "indigo" && "bg-indigo-600",
          checked && accent === "emerald" && "bg-emerald-600"
        )}
      >
        <span
          style={{
            width: `${thumbWidth}px`,
            height: `${cfg.thumbBase}px`,
            transform: `translate3d(${translateX}px, 0, 0)`,
          }}
          className={cn(
            "ui-toggle-thumb block rounded-full shadow-sm will-change-transform",
            checked && accent === "mono"
              ? "bg-white dark:bg-zinc-950"
              : "bg-white"
          )}
        />
      </button>

      {label && <span className="text-sm font-medium">{label}</span>}
    </label>
  );
}
