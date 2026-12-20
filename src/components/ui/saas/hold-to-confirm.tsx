"use client";

import { useEffect, useRef, useState } from "react";
import { FloatingInput } from "@/components/ui/forms/floating-input";
import { cn } from "@/lib/cn";

export interface HoldToConfirmProps {
  /** Hold duration in ms (default 1500ms) */
  durationMs?: number;
  projectName?: string;
  className?: string;
}

export function HoldToConfirm({
  durationMs = 1500,
  projectName = "wzrost-crm-prod",
  className,
}: HoldToConfirmProps) {
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [typedName, setTypedName] = useState("");
  const [typedDeleted, setTypedDeleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  const startHold = () => {
    if (confirmed) return;
    setHolding(true);
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      setHolding(false);
      setConfirmed(true);
    }, durationMs);
  };

  const cancelHold = () => {
    if (!holding) return;
    setHolding(false);
    clearTimer();
  };

  const nameMatches = typedName.trim() === projectName;

  return (
    /* Single clean container with subtle divider — no nested box-in-box */
    <div
      className={cn(
        "ui-elevation-sm w-full max-w-xl divide-y divide-[var(--stage-border,var(--border))] overflow-hidden rounded-[20px] border border-rose-500/30 bg-[var(--stage-card,var(--surface))]",
        className
      )}
    >
      {/* Variant 1: Hold-to-Confirm (/gestures: linear fill + fast ease-out cancel, zero width jump) */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-rose-500">
            Strefa zagrożenia · Hold-to-Confirm
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
            Przytrzymaj przez {(durationMs / 1000).toFixed(1)} s, aby usunąć
            środowisko{" "}
            <code className="font-mono text-[var(--stage-fg,var(--foreground))]">
              {projectName}
            </code>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (confirmed) setConfirmed(false);
          }}
          onPointerDown={startHold}
          onPointerUp={cancelHold}
          onPointerLeave={cancelHold}
          onPointerCancel={cancelHold}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) startHold();
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") cancelHold();
          }}
          className={cn(
            "relative inline-grid h-11 shrink-0 place-items-center overflow-hidden rounded-[10px] border px-4 text-xs font-semibold select-none touch-none transition-colors duration-180 cursor-pointer",
            confirmed
              ? "ui-confirm-pulse border-emerald-500/35 bg-emerald-500/12 text-emerald-500"
              : "border-rose-500/40 bg-rose-500/10 text-rose-500"
          )}
        >
          {/* /gestures rule: linear fill during hold, fast ease-out on cancel */}
          {!confirmed && (
            <span
              aria-hidden="true"
              style={{
                transform: holding ? "scaleX(1)" : "scaleX(0)",
                transitionProperty: "transform",
                transitionDuration: holding ? `${durationMs}ms` : "180ms",
                transitionTimingFunction: holding ? "linear" : "ease-out",
              }}
              className="pointer-events-none absolute inset-0 origin-left bg-rose-500 will-change-transform"
            />
          )}

          {/* Stacked in same CSS Grid cell -> identical width across all states! */}
          <span
            className={cn(
              "col-start-1 row-start-1 relative z-10 transition-opacity duration-150",
              !holding && !confirmed ? "opacity-100" : "opacity-0"
            )}
          >
            Przytrzymaj aby usunąć
          </span>
          <span
            className={cn(
              "col-start-1 row-start-1 relative z-10 text-white transition-opacity duration-150",
              holding && !confirmed ? "opacity-100" : "opacity-0"
            )}
          >
            Trzymaj, usuwam...
          </span>
          <span
            className={cn(
              "col-start-1 row-start-1 relative z-10 transition-opacity duration-150",
              confirmed ? "opacity-100" : "opacity-0"
            )}
          >
            Usunięto · Reset
          </span>
        </button>
      </div>

      {/* Variant 2: Type-to-Confirm using our FloatingInput */}
      <div className="p-5">
        <div className="text-xs font-semibold">
          Wariant z potwierdzeniem nazwy
        </div>
        <p className="mt-1 text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
          Wpisz{" "}
          <code className="font-mono font-semibold text-[var(--stage-fg,var(--foreground))]">
            {projectName}
          </code>
          , aby odblokować usunięcie projektu.
        </p>

        <div className="mt-3.5 flex flex-wrap items-start gap-2.5">
          <div className="min-w-[200px] flex-1">
            <FloatingInput
              label="Nazwa projektu"
              value={typedName}
              onChange={(e) => {
                setTypedName(e.target.value);
                setTypedDeleted(false);
              }}
            />
          </div>
          <button
            type="button"
            disabled={!nameMatches}
            onClick={() => setTypedDeleted(true)}
            className="h-12 shrink-0 rounded-[12px] bg-rose-500 px-4 text-xs font-semibold text-white transition-[opacity,scale] duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
          >
            {typedDeleted ? "Potwierdzono" : "Usuń projekt"}
          </button>
        </div>
      </div>
    </div>
  );
}
