"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type MetricKey = "deals" | "calls" | "tasks";

const METRICS: { id: MetricKey; label: string; unit: string }[] = [
  { id: "deals", label: "Deale", unit: "zmian" },
  { id: "calls", label: "Rozmowy", unit: "połączeń" },
  { id: "tasks", label: "Zadania", unit: "zamkniętych" },
];

// Deterministic 12 weeks x 7 days intensity dataset (0..4)
function getLevel(metric: MetricKey, w: number, d: number): number {
  const seed = metric === "deals" ? 7 : metric === "calls" ? 13 : 23;
  const val = (w * 11 + d * 5 + seed + ((w * d) % 7)) % 9;
  if (val === 0 || val === 1) return 0;
  if (val <= 3) return 1;
  if (val <= 5) return 2;
  if (val <= 7) return 3;
  return 4;
}

const LEVEL_BG = [
  "bg-zinc-500/12",
  "bg-emerald-500/25",
  "bg-emerald-500/45",
  "bg-emerald-500/72",
  "bg-emerald-500",
];

export function ActivityHeatmap({ className }: { className?: string }) {
  const [metric, setMetric] = useState<MetricKey>("deals");
  const [hovered, setHovered] = useState<{ w: number; d: number; count: number } | null>(
    null
  );

  const metricIdx = METRICS.findIndex((m) => m.id === metric);
  const currentMeta = METRICS[metricIdx];

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-5",
        className
      )}
    >
      {/* Header + Sliding Metric Switcher */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">Aktywność zespołu (12 tyg.)</div>
          <div className="font-mono text-[11px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
            {hovered
              ? `Tydzień ${hovered.w + 1}, dzień ${hovered.d + 1}: ${hovered.count} ${currentMeta.unit}`
              : "Najedź na kafelek, aby sprawdzić dzień"}
          </div>
        </div>

        <div className="relative grid grid-cols-3 rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/75 p-1">
          <span
            aria-hidden="true"
            style={{ transform: `translate3d(${metricIdx * 100}%, 0, 0)` }}
            className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-full bg-[var(--stage-card,var(--surface))] shadow-2xs transition-transform duration-260 ease-[var(--ui-ease-out-expo)]"
          />
          {METRICS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMetric(m.id)}
              className={cn(
                "relative z-10 w-18 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                metric === m.id
                  ? "text-[var(--stage-fg,var(--foreground))]"
                  : "text-[var(--stage-muted,var(--foreground-muted))]"
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* 12x7 Heatmap Grid */}
      <div className="overflow-x-auto pb-1">
        <div className="grid min-w-[340px] grid-cols-12 gap-1.5">
          {Array.from({ length: 12 }).map((_, w) => (
            <div key={w} className="grid grid-rows-7 gap-1.5">
              {Array.from({ length: 7 }).map((__, d) => {
                const lvl = getLevel(metric, w, d);
                const count = lvl === 0 ? 0 : lvl * 3 + ((w + d) % 3);
                const isActive = hovered?.w === w && hovered?.d === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onMouseEnter={() => setHovered({ w, d, count })}
                    onMouseLeave={() => setHovered(null)}
                    aria-label={`Tydzień ${w + 1}, dzień ${d + 1}: ${count}`}
                    className={cn(
                      "aspect-square w-full rounded-[4px] transition-[background-color,transform] duration-220 cursor-pointer",
                      LEVEL_BG[lvl],
                      isActive && "scale-125 ring-2 ring-[var(--stage-fg,var(--foreground))]/40"
                    )}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
        <span>Mniej</span>
        {LEVEL_BG.map((bg, i) => (
          <span key={i} className={cn("h-2.5 w-2.5 rounded-[3px]", bg)} />
        ))}
        <span>Więcej</span>
      </div>
    </div>
  );
}
