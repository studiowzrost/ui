"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import { cn } from "@/lib/cn";

export interface KpiCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: string;
  positive?: boolean;
  sparkline: number[];
  sparkLabels?: string[];
  className?: string;
}

/** Builds a smooth Catmull-Rom → Cubic Bezier SVG path through points */
function buildSmoothPath(pts: { x: number; y: number }[]): string {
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

export function KpiCard({
  label,
  value,
  prefix = "",
  suffix = "",
  delta,
  positive = true,
  sparkline,
  sparkLabels,
  className,
}: KpiCardProps) {
  const gradId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [scrubIdx, setScrubIdx] = useState<number | null>(null);
  const [glowPos, setGlowPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const sparkKey = sparkline.join(",");

  useEffect(() => {
    setDrawn(false);
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setDrawn(true));
    });
    return () => window.cancelAnimationFrame(id);
  }, [sparkKey]);

  const width = 180;
  const height = 48;
  const padY = 7;
  const min = Math.min(...sparkline);
  const max = Math.max(...sparkline);
  const range = Math.max(1, max - min);

  const points = sparkline.map((v, i) => {
    const x = (i / Math.max(1, sparkline.length - 1)) * width;
    const y = height - padY - ((v - min) / range) * (height - padY * 2);
    return { x, y, value: v };
  });

  const linePath = buildSmoothPath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L${width},${height} L0,${height} Z`
      : "";

  const activeIndex = scrubIdx !== null ? scrubIdx : points.length - 1;
  const activePt = points[activeIndex] ?? points[points.length - 1];
  const displayValue = scrubIdx !== null ? sparkline[scrubIdx] : value;
  const accentHex = positive ? "#10b981" : "#f43f5e";

  const handleCardMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleSparkMove = (e: PointerEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || points.length < 2) return;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (points.length - 1));
    setScrubIdx(idx);
  };

  return (
    /* Concentric: outer 20px - 12px padding = 8px inner */
    <div
      onPointerMove={handleCardMove}
      onPointerLeave={() => {
        setGlowPos((g) => ({ ...g, active: false }));
        setScrubIdx(null);
      }}
      className={cn(
        "ui-elevation-xs ui-border-gradient group relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3 transition-[transform,box-shadow] duration-300 ease-[var(--ui-ease-out-expo)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-lg",
        className
      )}
    >
      {/* Subtle reactive spotlight glow */}
      <div
        aria-hidden="true"
        style={{
          opacity: glowPos.active ? 1 : 0,
          background: `radial-gradient(220px circle at ${glowPos.x}% ${glowPos.y}%, ${positive ? "rgba(16,185,129,0.14)" : "rgba(244,63,94,0.14)"}, transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative rounded-[8px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/55 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--stage-muted,var(--foreground-muted))]">
            {scrubIdx !== null && sparkLabels?.[scrubIdx]
              ? `${label} · ${sparkLabels[scrubIdx]}`
              : label}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums transition-colors duration-200",
              positive
                ? "bg-emerald-500/12 text-emerald-500"
                : "bg-rose-500/12 text-rose-500"
            )}
          >
            <svg
              className={cn("h-2.5 w-2.5", !positive && "rotate-180")}
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2.5 8.5 9.5 3.5M9.5 3.5H4.5M9.5 3.5V8" />
            </svg>
            {delta}
          </span>
        </div>

        <div className="mt-2.5">
          <OdometerCounter
            value={displayValue}
            prefix={prefix}
            suffix={suffix}
            className="text-2xl"
          />
        </div>

        {/* Interactive Scrubbable Smooth SVG Sparkline */}
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          onPointerMove={handleSparkMove}
          onPointerLeave={() => setScrubIdx(null)}
          className="mt-3 h-12 w-full cursor-crosshair overflow-visible touch-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accentHex} stopOpacity="0.32" />
              <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Area fill fades in after curve draws */}
          <path
            d={areaPath}
            fill={`url(#${gradId})`}
            className={cn(
              "transition-opacity duration-500",
              drawn ? "opacity-100" : "opacity-0"
            )}
          />

          {/* Smooth Bezier curve with stroke draw-in */}
          <path
            d={linePath}
            fill="none"
            stroke={accentHex}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={drawn ? 0 : 100}
            className="transition-[stroke-dashoffset] duration-700 ease-[var(--ui-ease-out-expo)]"
          />

          {/* Vertical scrub guide */}
          {scrubIdx !== null && activePt && (
            <line
              x1={activePt.x}
              y1={2}
              x2={activePt.x}
              y2={height}
              stroke={accentHex}
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
          )}

          {/* Active / End dot with soft halo */}
          {activePt && (
            <g>
              <circle
                cx={activePt.x}
                cy={activePt.y}
                r={scrubIdx !== null ? 7 : 6}
                fill={accentHex}
                fillOpacity="0.22"
                className="transition-[cx,cy,r] duration-150"
              />
              <circle
                cx={activePt.x}
                cy={activePt.y}
                r="3.2"
                fill={accentHex}
                stroke="var(--stage-card, #141418)"
                strokeWidth="1.5"
                className="transition-[cx,cy] duration-150"
              />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
