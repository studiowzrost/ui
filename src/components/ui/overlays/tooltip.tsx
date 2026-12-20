"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Shared module-level timestamp for smart grouped tooltip delay:
 * - First tooltip waits `delayMs` (default 380ms)
 * - Moving to a sibling tooltip within `groupWindowMs` (450ms) opens instantly (0ms)
 */
let lastTooltipClosedAt = 0;

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "bottom";
  delayMs?: number;
  groupWindowMs?: number;
  className?: string;
}

export function Tooltip({
  content,
  children,
  side = "top",
  delayMs = 380,
  groupWindowMs = 450,
  className,
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<number | null>(null);
  const id = useId();

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  const handleOpen = () => {
    clearTimer();
    const withinGroupWindow =
      performance.now() - lastTooltipClosedAt < groupWindowMs;
    if (withinGroupWindow || delayMs <= 0) {
      setOpen(true);
    } else {
      timerRef.current = window.setTimeout(() => {
        setOpen(true);
      }, delayMs);
    }
  };

  const handleClose = () => {
    clearTimer();
    if (open) {
      lastTooltipClosedAt = performance.now();
    }
    setOpen(false);
  };

  return (
    <span
      className={cn("relative inline-flex items-center justify-center", className)}
      onPointerEnter={handleOpen}
      onPointerLeave={handleClose}
      onFocus={handleOpen}
      onBlur={handleClose}
      aria-describedby={open ? id : undefined}
    >
      {children}

      <span
        id={id}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-lg transition-[opacity,translate,scale] ease-[var(--ui-ease-out-expo)] dark:bg-white dark:text-zinc-950",
          side === "top" && "bottom-full mb-2 origin-bottom",
          side === "bottom" && "top-full mt-2 origin-top",
          open
            ? "scale-100 translate-y-0 opacity-100 duration-180"
            : side === "top"
              ? "scale-95 translate-y-1 opacity-0 duration-145"
              : "scale-95 -translate-y-1 opacity-0 duration-145"
        )}
      >
        {content}
      </span>
    </span>
  );
}
