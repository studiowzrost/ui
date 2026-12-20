"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

export interface VideoShowcaseProps {
  title?: string;
  durationLabel?: string;
  className?: string;
}

export function VideoShowcase({
  title = "Showreel Wzrost Studio 2026",
  durationLabel = "01:24",
  className,
}: VideoShowcaseProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);

  const posRef = useRef({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    visible: false,
  });

  const startLoop = () => {
    if (rafRef.current !== null) return;
    const tick = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.2;
      p.y += (p.ty - p.y) * 0.2;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${p.visible ? 1 : 0.7})`;
        cursorRef.current.style.opacity = p.visible ? "1" : "0";
      }

      if (
        p.visible ||
        Math.abs(p.tx - p.x) > 0.2 ||
        Math.abs(p.ty - p.y) > 0.2
      ) {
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
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const p = posRef.current;
    if (!p.visible) {
      p.x = e.clientX - rect.left;
      p.y = e.clientY - rect.top;
    }
    p.tx = e.clientX - rect.left;
    p.ty = e.clientY - rect.top;
    p.visible = true;
    startLoop();
  };

  const handlePointerLeave = () => {
    posRef.current.visible = false;
    startLoop();
  };

  return (
    /* Concentric: outer 22px - 8px padding = 14px inner player */
    <div
      className={cn(
        "ui-elevation-md ui-border-gradient w-full max-w-xl rounded-[22px] bg-[var(--stage-card,var(--surface))] p-2",
        className
      )}
    >
      <div
        ref={frameRef}
        role="button"
        tabIndex={0}
        aria-label={playing ? "Zatrzymaj showreel" : "Odtwórz showreel"}
        onClick={() => setPlaying((p) => !p)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setPlaying((p) => !p);
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex h-64 w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#0b0d12] p-5 text-white select-none cursor-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {/* Ambient animated showreel backdrop */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 transition-transform duration-700 ease-[var(--ui-ease-out-expo)]",
            playing ? "scale-110" : "scale-100"
          )}
        >
          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sky-500/35 blur-3xl" />
          <div className="absolute -bottom-16 right-0 h-64 w-64 rounded-full bg-emerald-500/30 blur-3xl" />
        </div>

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-[10px] backdrop-blur-md">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                playing ? "bg-emerald-400 motion-safe:animate-ping" : "bg-white/60"
              )}
            />
            {playing ? "ODTWARZANIE" : "SHOWREEL"}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-white/70">
            {durationLabel}
          </span>
        </div>

        {/* Bottom Caption */}
        <div className="relative z-10 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold tracking-tight">{title}</h3>
            <p className="mt-0.5 text-xs text-white/65">
              Najedź, aby zobaczyć własny kursor • Kliknij, aby{" "}
              {playing ? "zatrzymać" : "odtworzyć"}
            </p>
          </div>
          {/* Touch fallback button */}
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md sm:hidden">
            {playing ? "❚❚" : "▶"}
          </span>
        </div>

        {/* Custom Floating "Play / Pause" Cursor */}
        <div
          ref={cursorRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute left-0 top-0 z-20 hidden h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/95 text-xs font-semibold tracking-tight text-zinc-950 shadow-xl backdrop-blur-md transition-[opacity] duration-200 will-change-transform sm:flex"
        >
          {playing ? "Pause" : "Play"}
        </div>
      </div>
    </div>
  );
}
