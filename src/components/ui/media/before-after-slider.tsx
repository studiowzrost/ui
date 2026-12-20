"use client";

import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface BeforeAfterSliderProps {
  before: ReactNode;
  after: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  initialPosition?: number;
  className?: string;
}

export function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Przed",
  afterLabel = "Po",
  initialPosition = 50,
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const afterLayerRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(initialPosition);
  const draggingRef = useRef(false);

  const applyPosition = (pct: number) => {
    const clamped = Math.min(100, Math.max(0, pct));
    // Track phase: direct DOM writes for 1:1 lag-free response
    if (afterLayerRef.current) {
      afterLayerRef.current.style.clipPath = `inset(0 ${(100 - clamped).toFixed(2)}% 0 0)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${clamped.toFixed(2)}%`;
    }
    setPercent(Math.round(clamped));
  };

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    applyPosition(pct);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      applyPosition(percent - 5);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      applyPosition(percent + 5);
    }
  };

  return (
    /* Concentric: outer 20px - 8px padding = 12px inner viewport */
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-2",
        className
      )}
    >
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Porównanie Przed i Po"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{ touchAction: "none" }}
        className="relative h-64 w-full overflow-hidden rounded-[12px] select-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        {/* Base Layer (Before) */}
        <div className="absolute inset-0">{before}</div>

        {/* Clipped Layer (After) */}
        <div
          ref={afterLayerRef}
          style={{ clipPath: `inset(0 ${100 - initialPosition}% 0 0)` }}
          className="absolute inset-0 will-change-[clip-path]"
        >
          {after}
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-md">
          {afterLabel}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-md">
          {beforeLabel}
        </span>

        {/* Divider Line + 44x44px Grab Handle */}
        <div
          ref={dividerRef}
          style={{ left: `${initialPosition}%` }}
          className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2"
        >
          <div className="mx-auto h-full w-[2px] bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-zinc-950/85 text-white shadow-lg backdrop-blur-md">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18-6-6 6-6" />
              <path d="m15 6 6 6-6 6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
