"use client";

import { useState } from "react";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import { cn } from "@/lib/cn";

interface QuotaMetric {
  id: string;
  label: string;
  used: number;
  limit: number;
  unit: string;
  step: number;
}

const INITIAL_METRICS: QuotaMetric[] = [
  { id: "api", label: "Zapytania API", used: 68400, limit: 100000, unit: "", step: 12000 },
  { id: "seats", label: "Miejsca w zespole", used: 8, limit: 10, unit: " os.", step: 1 },
  { id: "storage", label: "Przestrzeń plików", used: 34, limit: 50, unit: " GB", step: 6 },
];

export function UsageQuotaCard({ className }: { className?: string }) {
  const [metrics, setMetrics] = useState<QuotaMetric[]>(INITIAL_METRICS);

  const simulateBurst = () => {
    setMetrics((prev) =>
      prev.map((m) => ({
        ...m,
        used: Math.min(m.limit, m.used + m.step),
      }))
    );
  };

  const reset = () => setMetrics(INITIAL_METRICS);

  const anyHigh = metrics.some((m) => m.used / m.limit >= 0.85);

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-5",
        className
      )}
    >
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold">Zużycie zasobów · Plan Pro</div>
          <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
            Odnowienie cyklu za 11 dni
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={simulateBurst}
            className="h-8 rounded-full border border-[var(--stage-border,var(--border))] px-3 font-mono text-[10px] font-medium transition-colors hover:bg-zinc-950/6 dark:hover:bg-white/10 cursor-pointer"
          >
            + Symuluj ruch
          </button>
          <button
            type="button"
            onClick={reset}
            className="h-8 rounded-full px-2.5 text-[11px] text-[var(--stage-muted,var(--foreground-muted))] hover:text-current cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Quota Bars */}
      <div className="space-y-4">
        {metrics.map((m) => {
          const ratio = Math.min(1, m.used / m.limit);
          const pct = Math.round(ratio * 100);
          const tone =
            ratio >= 0.95
              ? { bar: "bg-rose-500", text: "text-rose-500" }
              : ratio >= 0.8
                ? { bar: "bg-amber-500", text: "text-amber-500" }
                : { bar: "bg-emerald-500", text: "text-emerald-500" };

          return (
            <div key={m.id}>
              <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium">{m.label}</span>
                <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                  <OdometerCounter
                    value={m.used}
                    suffix={m.unit}
                    className="text-xs font-semibold"
                  />
                  <span className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                    / {m.limit.toLocaleString("pl-PL")}
                    {m.unit}
                  </span>
                  <span className={cn("ml-1 text-[10px] font-semibold", tone.text)}>
                    {pct}%
                  </span>
                </div>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-500/15">
                <div
                  style={{ transform: `scaleX(${ratio.toFixed(4)})` }}
                  className={cn(
                    "h-full w-full origin-left rounded-full transition-[transform,background-color] duration-480 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform",
                    tone.bar
                  )}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Contextual Upgrade Banner */}
      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-320 ease-[cubic-bezier(0.32,0.72,0,1)]",
          anyHigh ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs">
            <span className="font-medium text-amber-600 dark:text-amber-400">
              Zbliżasz się do limitu planu — zwiększ limity bez przestoju.
            </span>
            <button
              type="button"
              onClick={reset}
              className="h-7 rounded-full bg-[var(--stage-fg,var(--foreground))] px-3 text-[11px] font-semibold text-[var(--stage-bg,var(--background))] transition-[transform,scale] duration-150 active:scale-[0.97] cursor-pointer"
            >
              Powiększ plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
