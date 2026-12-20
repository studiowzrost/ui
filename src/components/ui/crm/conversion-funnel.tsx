"use client";

import { useEffect, useState } from "react";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import { cn } from "@/lib/cn";

const STAGES = [
  { label: "Nowe leady", count: 420, value: "100%", color: "from-sky-500 to-sky-400" },
  { label: "Kwalifikacja", count: 218, value: "52%", color: "from-sky-400 to-emerald-400" },
  { label: "Wysłana oferta", count: 114, value: "52%", color: "from-emerald-500 to-emerald-400" },
  { label: "Wygrane umowy", count: 62, value: "54%", color: "from-emerald-600 to-emerald-500" },
];

export function ConversionFunnel({ className }: { className?: string }) {
  const [entered, setEntered] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setEntered(true));
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const maxCount = STAGES[0].count;

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-5",
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold">Lejek konwersji sprzedaży</div>
          <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
            Skuteczność łączna: 14,8% (lead → klient)
          </div>
        </div>
        <span className="rounded-full bg-emerald-500/12 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-500">
          +4,2% m/m
        </span>
      </div>

      <div className="space-y-3">
        {STAGES.map((st, idx) => {
          const widthPct = Math.max(14, (st.count / maxCount) * 100);
          const dimmed = hoveredIdx !== null && hoveredIdx !== idx;
          return (
            <div
              key={st.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={cn(
                "transition-opacity duration-180 cursor-pointer",
                dimmed && "opacity-45"
              )}
            >
              <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                    0{idx + 1}
                  </span>
                  <span className="font-semibold">{st.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {idx > 0 && (
                    <span className="rounded-full border border-[var(--stage-border,var(--border))] px-2 py-0.5 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                      → {st.value}
                    </span>
                  )}
                  <OdometerCounter
                    value={st.count}
                    className="text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-500/12">
                <div
                  style={{
                    width: `${widthPct}%`,
                    transform: entered ? "scaleX(1)" : "scaleX(0)",
                    transitionDelay: `${idx * 70}ms`,
                  }}
                  className={cn(
                    "h-full origin-left rounded-full bg-gradient-to-r transition-transform duration-620 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
                    st.color
                  )}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
