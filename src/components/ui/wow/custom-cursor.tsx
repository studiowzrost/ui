"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

type CursorMode = "default" | "view" | "play" | "drag";

const CURSOR_META: Record<
  CursorMode,
  { label: string; bg: string; fg: string }
> = {
  default: { label: "", bg: "bg-white", fg: "text-zinc-950" },
  view: { label: "Zobacz", bg: "bg-white", fg: "text-zinc-950" },
  play: { label: "Play", bg: "bg-emerald-400", fg: "text-zinc-950" },
  drag: { label: "Przeciągnij", bg: "bg-amber-300", fg: "text-zinc-950" },
};

function CursorIcon({ mode }: { mode: CursorMode }) {
  if (mode === "view") {
    return (
      <svg
        className="h-3.5 w-3.5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (mode === "play") {
    return (
      <svg
        className="h-3.5 w-3.5 shrink-0 fill-current"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M7 5.5v13l11-6.5-11-6.5Z" />
      </svg>
    );
  }
  if (mode === "drag") {
    return (
      <svg
        className="h-3.5 w-3.5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m18 8 4 4-4 4M6 8l-4 4 4 4M2 12h20" />
      </svg>
    );
  }
  return null;
}

export function CustomCursorArea({ className }: { className?: string }) {
  const areaRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  const physicsRef = useRef({
    // Outer pill spring state
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    // Fast inner dot state
    dx: 0,
    dy: 0,
    // Target pointer coordinates
    tx: 0,
    ty: 0,
    visible: false,
    pressed: false,
  });

  const startLoop = () => {
    if (rafRef.current !== null) return;
    const tick = () => {
      const p = physicsRef.current;

      // Damped spring for outer pill (tactile lag + subtle overshoot)
      p.vx = (p.vx + (p.tx - p.x) * 0.24) * 0.68;
      p.vy = (p.vy + (p.ty - p.y) * 0.24) * 0.68;
      p.x += p.vx;
      p.y += p.vy;

      // Fast direct follow for inner dot
      p.dx += (p.tx - p.dx) * 0.55;
      p.dy += (p.ty - p.dy) * 0.55;

      const pressScale = p.pressed ? 0.88 : 1;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${pressScale})`;
        pillRef.current.style.opacity = p.visible ? "1" : "0";
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.dx.toFixed(1)}px, ${p.dy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = p.visible ? "1" : "0";
      }

      const settled =
        !p.visible &&
        Math.abs(p.tx - p.x) < 0.2 &&
        Math.abs(p.ty - p.y) < 0.2 &&
        Math.abs(p.vx) < 0.1 &&
        Math.abs(p.vy) < 0.1;

      if (!settled) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;

    const p = physicsRef.current;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (!p.visible) {
      p.x = x;
      p.y = y;
      p.dx = x;
      p.dy = y;
    }
    p.tx = x;
    p.ty = y;
    p.visible = true;
    startLoop();

    const target = e.target as HTMLElement | null;
    const zone = target?.closest("[data-cursor]") as HTMLElement | null;
    const nextMode =
      (zone?.dataset.cursor as CursorMode | undefined) ?? "default";
    setMode((prev) => (prev === nextMode ? prev : nextMode));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    physicsRef.current.pressed = true;
    setPressed(true);
    startLoop();
  };

  const handlePointerUp = () => {
    physicsRef.current.pressed = false;
    setPressed(false);
    startLoop();
  };

  const handlePointerLeave = () => {
    physicsRef.current.visible = false;
    physicsRef.current.pressed = false;
    setPressed(false);
    setMode("default");
    startLoop();
  };

  const isPill = mode !== "default";
  const meta = CURSOR_META[mode];

  return (
    <div
      ref={areaRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "ui-elevation-sm ui-border-gradient relative w-full max-w-2xl overflow-hidden rounded-[22px] bg-[var(--stage-card,var(--surface))] p-3 select-none sm:cursor-none",
        className
      )}
    >
      {/* Concentric: outer 22px - 12px padding = 10px */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div
          data-cursor="view"
          className="group relative flex h-48 flex-col justify-between overflow-hidden rounded-[10px] bg-gradient-to-br from-sky-700 via-sky-900 to-zinc-950 p-4 text-white transition-transform duration-300 ease-[var(--ui-ease-out-expo)] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.015]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-sky-400/25 blur-2xl transition-transform duration-500 group-hover:scale-125"
          />
          <span className="relative font-mono text-[10px] uppercase tracking-wider text-white/70">
            01 • Projekt
          </span>
          <div className="relative">
            <div className="text-sm font-semibold">Case Study</div>
            <div className="mt-0.5 text-[11px] text-white/70">
              Najedź i kliknij — „Zobacz”
            </div>
          </div>
        </div>

        <div
          data-cursor="play"
          className="group relative flex h-48 flex-col justify-between overflow-hidden rounded-[10px] bg-gradient-to-br from-emerald-700 via-emerald-900 to-zinc-950 p-4 text-white transition-transform duration-300 ease-[var(--ui-ease-out-expo)] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.015]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-400/25 blur-2xl transition-transform duration-500 group-hover:scale-125"
          />
          <span className="relative font-mono text-[10px] uppercase tracking-wider text-white/70">
            02 • Wideo
          </span>
          <div className="relative">
            <div className="text-sm font-semibold">Showreel 2026</div>
            <div className="mt-0.5 text-[11px] text-white/70">
              Najedź i kliknij — „Play”
            </div>
          </div>
        </div>

        <div
          data-cursor="drag"
          className="group relative flex h-48 flex-col justify-between overflow-hidden rounded-[10px] bg-gradient-to-br from-amber-600 via-amber-900 to-zinc-950 p-4 text-white transition-transform duration-300 ease-[var(--ui-ease-out-expo)] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.015]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber-400/25 blur-2xl transition-transform duration-500 group-hover:scale-125"
          />
          <span className="relative font-mono text-[10px] uppercase tracking-wider text-white/70">
            03 • Galeria
          </span>
          <div className="relative">
            <div className="text-sm font-semibold">Karuzela</div>
            <div className="mt-0.5 text-[11px] text-white/70">
              Najedź i kliknij — „Przeciągnij”
            </div>
          </div>
        </div>
      </div>

      {/* Fast Inner Precision Dot (visible only in default mode) */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={cn(
          "pointer-events-none absolute left-0 top-0 z-40 hidden h-2 w-2 rounded-full bg-white mix-blend-difference transition-transform duration-150 will-change-transform sm:block",
          isPill && "scale-0"
        )}
      />

      {/* Spring-Physics Contextual Floating Pill / Ring */}
      <div
        ref={pillRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={cn(
          "pointer-events-none absolute left-0 top-0 z-30 hidden items-center justify-center gap-1.5 rounded-full shadow-2xl transition-[width,height,padding,background-color,border-color,opacity] duration-240 ease-[var(--ui-ease-out-expo)] will-change-transform sm:flex",
          isPill
            ? cn("h-10 px-4 text-xs font-semibold", meta.bg, meta.fg)
            : "h-8 w-8 border border-white/60 bg-white/10 backdrop-blur-[2px]",
          pressed && "ring-2 ring-white/40"
        )}
      >
        {isPill && (
          <>
            <CursorIcon mode={mode} />
            <span>{meta.label}</span>
          </>
        )}
      </div>
    </div>
  );
}
