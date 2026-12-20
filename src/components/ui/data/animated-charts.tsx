"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

export interface ChartPoint {
  label: string;
  value: number;
  color?: string;
}

export interface AnimatedChartsProps {
  type?: "bar" | "line" | "donut";
  data: ChartPoint[];
  unit?: string;
  className?: string;
}

function buildSmoothCurve(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

export function AnimatedCharts({
  type = "bar",
  data,
  unit = " tys.",
  className,
}: AnimatedChartsProps) {
  const [entered, setEntered] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [cursorX, setCursorX] = useState<number | null>(null);
  const areaGradId = useId();
  const barWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEntered(false);
    setHoveredIdx(null);
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setEntered(true));
    });
    return () => window.cancelAnimationFrame(id);
  }, [type]);

  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const totalVal = data.reduce((sum, d) => sum + d.value, 0);
  const palette = ["#10b981", "#38bdf8", "#f59e0b", "#a1a1aa", "#f43f5e"];

  if (type === "donut") {
    const size = 196;
    const stroke = 20;
    const radius = (size - stroke - 10) / 2;
    const circumference = 2 * Math.PI * radius;

    let cumulative = 0;
    const activePoint = hoveredIdx !== null ? data[hoveredIdx] : null;
    const activePct =
      activePoint !== null
        ? Math.round((activePoint.value / Math.max(1, totalVal)) * 100)
        : 100;

    return (
      <div
        className={cn(
          "ui-elevation-sm ui-border-gradient flex w-full max-w-xl flex-col items-center gap-6 rounded-[20px] bg-[var(--stage-card,var(--surface))] p-6 sm:flex-row sm:justify-between",
          className
        )}
      >
        <div className="relative flex h-[196px] w-[196px] shrink-0 items-center justify-center">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90 overflow-visible"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth={stroke}
            />
            {data.map((pt, idx) => {
              const frac = pt.value / Math.max(1, totalVal);
              const segLen = Math.max(0, frac * circumference - 5);
              const dashOffset = -cumulative * circumference;
              cumulative += frac;
              const active = hoveredIdx === idx;
              const dimmed = hoveredIdx !== null && !active;
              const segColor = pt.color ?? palette[idx % palette.length];

              return (
                <circle
                  key={pt.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={segColor}
                  strokeWidth={active ? stroke + 5 : stroke}
                  strokeLinecap="round"
                  strokeDasharray={`${entered ? segLen : 0} ${circumference}`}
                  strokeDashoffset={dashOffset}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    transitionDelay: entered ? "0ms" : `${idx * 55}ms`,
                    opacity: dimmed ? 0.35 : 1,
                    filter: active
                      ? `drop-shadow(0 0 8px ${segColor}66)`
                      : "none",
                  }}
                  className="transition-[stroke-dasharray,stroke-width,opacity,filter] duration-520 ease-[var(--ui-ease-out-expo)] cursor-pointer"
                />
              );
            })}
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums">
              {activePoint ? activePoint.value : totalVal}
              {unit}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-[var(--stage-muted,var(--foreground-muted))]">
              {activePoint ? `${activePoint.label} · ${activePct}%` : "Łącznie"}
            </span>
          </div>
        </div>

        <ul className="w-full space-y-1.5 text-xs">
          {data.map((pt, idx) => {
            const pct = Math.round((pt.value / Math.max(1, totalVal)) * 100);
            const active = hoveredIdx === idx;
            const segColor = pt.color ?? palette[idx % palette.length];
            return (
              <li
                key={pt.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={cn(
                  "relative overflow-hidden rounded-[10px] px-3 py-2 transition-[background-color,opacity] duration-180 cursor-pointer",
                  active
                    ? "bg-zinc-950/6 dark:bg-white/8"
                    : hoveredIdx !== null
                      ? "opacity-55"
                      : "opacity-100"
                )}
              >
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <span
                      style={{ backgroundColor: segColor }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                    {pt.label}
                  </span>
                  <span className="font-mono tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
                    {pt.value}
                    {unit} ({pct}%)
                  </span>
                </div>
                {/* Micro percentage bar */}
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-zinc-500/12">
                  <div
                    style={{
                      width: `${entered ? pct : 0}%`,
                      backgroundColor: segColor,
                      transitionDelay: `${idx * 45}ms`,
                    }}
                    className="h-full rounded-full transition-[width] duration-600 ease-[var(--ui-ease-out-expo)]"
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (type === "line") {
    const w = 460;
    const h = 190;
    const padX = 20;
    const padY = 22;

    const pts = data.map((d, i) => ({
      x: padX + (i / Math.max(1, data.length - 1)) * (w - padX * 2),
      y: h - padY - (d.value / maxVal) * (h - padY * 2),
      ...d,
    }));

    const lineD = buildSmoothCurve(pts);
    const areaD = `${lineD} L${pts[pts.length - 1].x},${h - padY} L${pts[0].x},${h - padY} Z`;
    const activePt = hoveredIdx !== null ? pts[hoveredIdx] : null;

    const handleLinePointerMove = (e: PointerEvent<SVGSVGElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const idx = Math.round(ratio * (pts.length - 1));
      setHoveredIdx(idx);
    };

    return (
      <div
        className={cn(
          "ui-elevation-sm ui-border-gradient w-full max-w-xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-5",
          className
        )}
      >
        <div className="mb-3 flex items-center justify-between text-xs">
          <div>
            <div className="font-semibold">Wzrost ruchu organicznego</div>
            <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
              Najedź na wykres, aby zbadać wartości
            </div>
          </div>
          <span className="rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums">
            {activePt
              ? `${activePt.label}: ${activePt.value}${unit}`
              : `Szczyt: ${maxVal}${unit}`}
          </span>
        </div>

        <div className="relative">
          {/* Floating Tooltip Pill tracking active point */}
          {activePt && (
            <div
              style={{
                left: `${(activePt.x / w) * 100}%`,
                top: `${Math.max(4, (activePt.y / h) * 100 - 18)}%`,
              }}
              className="pointer-events-none absolute z-20 -translate-x-1/2 rounded-lg border border-sky-400/30 bg-zinc-950/92 px-2.5 py-1 font-mono text-[10px] font-semibold tabular-nums text-white shadow-lg backdrop-blur-md transition-[left,top] duration-180 ease-[var(--ui-ease-out-expo)] dark:bg-white/95 dark:text-zinc-950"
            >
              {activePt.label} · {activePt.value}
              {unit}
            </div>
          )}

          <svg
            viewBox={`0 0 ${w} ${h}`}
            onPointerMove={handleLinePointerMove}
            onPointerLeave={() => setHoveredIdx(null)}
            className="h-48 w-full cursor-crosshair overflow-visible touch-none"
          >
            <defs>
              <linearGradient id={areaGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Subtle horizontal reference gridlines */}
            {[0.25, 0.5, 0.75, 1].map((frac) => {
              const y = h - padY - frac * (h - padY * 2);
              return (
                <line
                  key={frac}
                  x1={padX}
                  y1={y}
                  x2={w - padX}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.07"
                  strokeDasharray="3 4"
                />
              );
            })}

            <path
              d={areaD}
              fill={`url(#${areaGradId})`}
              className={cn(
                "transition-opacity duration-600",
                entered ? "opacity-100" : "opacity-0"
              )}
            />

            <path
              d={lineD}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={entered ? 0 : 100}
              className="transition-[stroke-dashoffset] duration-750 ease-[var(--ui-ease-out-expo)]"
            />

            {/* Vertical crosshair line */}
            {activePt && (
              <line
                x1={activePt.x}
                y1={padY}
                x2={activePt.x}
                y2={h - padY}
                stroke="#38bdf8"
                strokeOpacity="0.4"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            )}

            {pts.map((p, idx) => {
              const active = hoveredIdx === idx;
              return (
                <g key={p.label}>
                  {active && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={10}
                      fill="#38bdf8"
                      fillOpacity="0.2"
                    />
                  )}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={active ? 5 : 3.2}
                    fill="#38bdf8"
                    stroke="var(--stage-card, #141418)"
                    strokeWidth="2"
                    className="transition-[r] duration-150"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-1 flex justify-between px-3 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
          {data.map((d, idx) => (
            <span
              key={d.label}
              className={cn(
                "transition-colors duration-150",
                hoveredIdx === idx && "font-semibold text-[var(--stage-fg,var(--foreground))]"
              )}
            >
              {d.label}
            </span>
          ))}
        </div>
      </div>
    );
  }

  // Bar Chart with cursor-tracking floating tooltip
  const handleBarMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = barWrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursorX(Math.min(rect.width - 36, Math.max(36, e.clientX - rect.left)));
  };

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-5",
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between text-xs">
        <div>
          <div className="font-semibold">Przychód miesięczny (PLN)</div>
          <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
            Płynny tooltip podążający za kursorem
          </div>
        </div>
        <span className="rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums">
          {hoveredIdx !== null
            ? `${data[hoveredIdx].label}: ${data[hoveredIdx].value}${unit}`
            : `Maks: ${maxVal}${unit}`}
        </span>
      </div>

      <div
        ref={barWrapRef}
        onPointerMove={handleBarMove}
        onPointerLeave={() => {
          setHoveredIdx(null);
          setCursorX(null);
        }}
        className="relative flex h-48 items-end gap-2.5 pt-8"
      >
        {/* Subtle horizontal reference lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-6 top-8 flex flex-col justify-between"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="border-t border-dashed border-[var(--stage-border,var(--border))]/70"
            />
          ))}
        </div>

        {/* Cursor-tracking floating tooltip */}
        <div
          style={{
            transform: `translate3d(${(cursorX ?? 0).toFixed(1)}px, 0, 0) translateX(-50%)`,
          }}
          className={cn(
            "pointer-events-none absolute left-0 top-0 z-20 rounded-lg bg-zinc-950 px-2.5 py-1 font-mono text-[10px] font-semibold tabular-nums text-white shadow-md transition-[opacity,scale] duration-180 ease-[var(--ui-ease-out-expo)] dark:bg-white dark:text-zinc-950",
            hoveredIdx !== null && cursorX !== null
              ? "scale-100 opacity-100"
              : "scale-95 opacity-0"
          )}
        >
          {hoveredIdx !== null
            ? `${data[hoveredIdx].label} · ${data[hoveredIdx].value}${unit}`
            : ""}
        </div>

        {data.map((d, idx) => {
          const pct = Math.max(8, Math.round((d.value / maxVal) * 100));
          const active = hoveredIdx === idx;
          const dimmed = hoveredIdx !== null && !active;
          const accent = d.color ?? palette[idx % palette.length];

          return (
            <div
              key={d.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              className="relative z-10 flex h-full flex-1 flex-col items-center justify-end cursor-pointer"
            >
              <div
                style={{
                  height: `${pct}%`,
                  transform: entered
                    ? active
                      ? "scaleY(1.03)"
                      : "scaleY(1)"
                    : "scaleY(0)",
                  transitionDelay: entered ? "0ms" : `${idx * 45}ms`,
                  background: active
                    ? `linear-gradient(180deg, ${accent} 0%, ${accent}99 100%)`
                    : undefined,
                }}
                className={cn(
                  "w-full origin-bottom rounded-t-[8px] transition-[transform,opacity,background-color] duration-520 ease-[var(--ui-ease-out-expo)] will-change-transform",
                  !active && "bg-zinc-500/28",
                  dimmed && "opacity-45"
                )}
              />
              <span
                className={cn(
                  "mt-2 font-mono text-[10px] transition-colors duration-150",
                  active
                    ? "font-semibold text-[var(--stage-fg,var(--foreground))]"
                    : "text-[var(--stage-muted,var(--foreground-muted))]"
                )}
              >
                {d.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
