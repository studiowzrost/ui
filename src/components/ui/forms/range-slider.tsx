"use client";

import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

export interface RangeSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  label?: string;
  accent?: FormAccent;
  className?: string;
}

export function RangeSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
  label,
  accent = "mono",
  className,
}: RangeSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const a = FORM_ACCENT[accent];

  const dragMeta = useRef({
    active: false,
    pointerId: -1,
    lastX: 0,
    lastTime: 0,
  });

  const clampAndStep = (raw: number) => {
    const stepped = Math.round((raw - min) / step) * step + min;
    const clamped = Math.min(max, Math.max(min, stepped));
    return Number(clamped.toFixed(4));
  };

  const valueFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return value;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return clampAndStep(min + ratio * (max - min));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragMeta.current = {
      active: true,
      pointerId: e.pointerId,
      lastX: e.clientX,
      lastTime: performance.now(),
    };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    onChange(valueFromClientX(e.clientX));
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const m = dragMeta.current;
    if (!m.active || m.pointerId !== e.pointerId) return;

    const now = performance.now();
    const dt = Math.max(1, now - m.lastTime);
    const vx = ((e.clientX - m.lastX) / dt) * 16;
    m.lastX = e.clientX;
    m.lastTime = now;

    if (tooltipRef.current) {
      const tilt = Math.max(-14, Math.min(14, vx * 0.85));
      tooltipRef.current.style.transform = `translate3d(-50%, 0, 0) rotate(${tilt.toFixed(1)}deg)`;
    }

    onChange(valueFromClientX(e.clientX));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragMeta.current.active || dragMeta.current.pointerId !== e.pointerId) {
      return;
    }
    dragMeta.current.active = false;
    setDragging(false);
    if (tooltipRef.current) {
      tooltipRef.current.style.transform = "translate3d(-50%, 0, 0) rotate(0deg)";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onChange(clampAndStep(value + step));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange(clampAndStep(value - step));
    } else if (e.key === "Home") {
      e.preventDefault();
      onChange(min);
    } else if (e.key === "End") {
      e.preventDefault();
      onChange(max);
    }
  };

  const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className={cn("w-full max-w-sm select-none", className)}>
      {label && (
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="font-medium text-[var(--stage-muted,var(--foreground-muted))]">
            {label}
          </span>
          <span className="font-mono font-medium tabular-nums">
            {value}
            {unit}
          </span>
        </div>
      )}

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label ?? "Suwak wartości"}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{ touchAction: "none" }}
        className="group relative flex h-11 w-full items-center cursor-pointer focus-visible:outline-none"
      >
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-zinc-300/80 dark:bg-zinc-700/80">
          <div
            style={{ width: `${percent}%` }}
            className={cn("h-full rounded-full", a.dot)}
          />
        </div>

        <div
          style={{ left: `${percent}%` }}
          className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div
            ref={tooltipRef}
            style={{ transform: "translate3d(-50%, 0, 0) rotate(0deg)" }}
            className={cn(
              "absolute bottom-full left-1/2 mb-3 origin-bottom whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-white shadow-md transition-[opacity,transform] duration-180 ease-[var(--ui-ease-out-expo)] dark:bg-white dark:text-zinc-950",
              dragging
                ? "opacity-100 scale-100"
                : "opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100"
            )}
          >
            {value}
            {unit}
          </div>

          <div
            className={cn(
              "h-5 w-5 rounded-full border-2 bg-white shadow-md transition-transform duration-150 ease-[var(--ui-ease-out-expo)] dark:bg-zinc-950 group-focus-visible:ring-4",
              a.border,
              a.ring,
              dragging ? "scale-115" : "group-hover:scale-108"
            )}
          />
        </div>
      </div>
    </div>
  );
}
