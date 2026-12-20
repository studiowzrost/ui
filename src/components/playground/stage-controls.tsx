"use client";

import type { ControlDef, ControlValues } from "@/registry/types";
import { cn } from "@/lib/cn";

interface StageControlsProps {
  controls: ControlDef[];
  values: ControlValues;
  onChange: (key: string, value: string | number | boolean) => void;
  onReset: () => void;
}

export function StageControls({
  controls,
  values,
  onChange,
  onReset,
}: StageControlsProps) {
  if (controls.length === 0) return null;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-foreground-muted">
          Kontrolki i parametry
        </span>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-foreground-muted transition-colors hover:text-foreground cursor-pointer"
        >
          Resetuj domyślne
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {controls.map((control) => {
          const currentValue = values[control.key] ?? control.defaultValue;

          if (control.type === "select") {
            return (
              <div key={control.key} className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-foreground-muted">
                  {control.label}
                </span>
                <div className="inline-flex flex-wrap gap-1 rounded-xl border border-border bg-surface-muted p-1">
                  {control.options.map((opt) => {
                    const active = currentValue === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onChange(control.key, opt.value)}
                        className={cn(
                          "relative rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                          active
                            ? "bg-surface text-foreground shadow-xs"
                            : "text-foreground-muted hover:text-foreground"
                        )}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }

          if (control.type === "range") {
            const numVal = Number(currentValue);
            return (
              <div key={control.key} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground-muted">
                    {control.label}
                  </span>
                  <span className="font-mono text-foreground">
                    {numVal}
                    {control.unit ?? ""}
                  </span>
                </div>
                <input
                  type="range"
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={numVal}
                  onChange={(e) => onChange(control.key, Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-zinc-900 dark:accent-zinc-100"
                />
              </div>
            );
          }

          const boolVal = Boolean(currentValue);
          return (
            <div
              key={control.key}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-muted/60 px-3 py-2"
            >
              <span className="text-xs font-medium text-foreground">
                {control.label}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={boolVal}
                onClick={() => onChange(control.key, !boolVal)}
                className={cn(
                  "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 cursor-pointer",
                  boolVal
                    ? "bg-zinc-900 dark:bg-zinc-100"
                    : "bg-zinc-300 dark:bg-zinc-700"
                )}
              >
                <span
                  className={cn(
                    "block h-4 w-4 rounded-full shadow-xs transition-transform duration-300 ease-[var(--ui-ease-spring-snappy)]",
                    boolVal
                      ? "translate-x-4 bg-white dark:bg-zinc-950"
                      : "translate-x-0 bg-white dark:bg-zinc-200"
                  )}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
