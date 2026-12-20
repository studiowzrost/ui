"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface CarouselSlide {
  id: string;
  content: ReactNode;
}

export interface PhysicsCarouselProps {
  slides: CarouselSlide[];
  className?: string;
}

const SNAP_TRANSITION = "transform 420ms cubic-bezier(0.32, 0.72, 0, 1)";

export function PhysicsCarousel({ slides, className }: PhysicsCarouselProps) {
  const [index, setIndex] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    vx: 0,
    deltaX: 0,
    baseOffset: 0,
  });

  const snapTo = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
    setIndex(clamped);
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    track.style.transition = SNAP_TRANSITION;
    track.style.transform = `translate3d(${-clamped * viewport.offsetWidth}px, 0, 0)`;
  };

  useEffect(() => {
    const handleResize = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      track.style.transition = "none";
      track.style.transform = `translate3d(${-index * viewport.offsetWidth}px, 0, 0)`;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [index]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    // Interrupt any in-flight snap smoothly
    const matrix = new DOMMatrixReadOnly(window.getComputedStyle(track).transform);
    const currentX = Number.isFinite(matrix.m41)
      ? matrix.m41
      : -index * viewport.offsetWidth;

    track.style.transition = "none";
    track.style.transform = `translate3d(${currentX}px, 0, 0)`;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      vx: 0,
      deltaX: 0,
      baseOffset: currentX,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.vx = ((e.clientX - d.lastX) / dt) * 1000;
    d.lastX = e.clientX;
    d.lastTime = now;

    const rawDelta = e.clientX - d.startX;
    const rawOffset = d.baseOffset + rawDelta;
    const minOffset = -(slides.length - 1) * viewport.offsetWidth;

    // Rubber-band resistance past first or last slide
    let nextOffset = rawOffset;
    if (rawOffset > 0) {
      nextOffset = rawOffset * 0.25;
    } else if (rawOffset < minOffset) {
      nextOffset = minOffset + (rawOffset - minOffset) * 0.25;
    }

    d.deltaX = rawDelta;
    track.style.transform = `translate3d(${nextOffset.toFixed(1)}px, 0, 0)`;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;

    const viewport = viewportRef.current;
    if (!viewport) return;
    const width = Math.max(200, viewport.offsetWidth);

    // Dismiss/advance on distance OR velocity
    if (d.deltaX < -width * 0.22 || d.vx < -420) {
      snapTo(index + 1);
    } else if (d.deltaX > width * 0.22 || d.vx > 420) {
      snapTo(index - 1);
    } else {
      snapTo(index);
    }
  };

  return (
    <div className={cn("w-full max-w-lg space-y-3", className)}>
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: "pan-y" }}
        className="ui-elevation-sm ui-border-gradient relative overflow-hidden rounded-[20px] bg-[var(--stage-card,var(--surface))] select-none cursor-grab active:cursor-grabbing"
      >
        <div ref={trackRef} className="flex will-change-transform">
          {slides.map((slide) => (
            <div key={slide.id} className="w-full shrink-0 p-3">
              {slide.content}
            </div>
          ))}
        </div>
      </div>

      {/* Controls: Prev/Next + Interactive Dots */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Slajd ${i + 1}`}
              onClick={() => snapTo(i)}
              className={cn(
                "h-2 rounded-full transition-[width,background-color] duration-300 ease-[var(--ui-ease-out-expo)] cursor-pointer",
                i === index
                  ? "w-6 bg-[var(--stage-fg,var(--foreground))]"
                  : "w-2 bg-zinc-500/35 hover:bg-zinc-500/60"
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => snapTo(index - 1)}
            aria-label="Poprzedni slajd"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] transition-colors hover:bg-zinc-950/6 disabled:opacity-35 dark:hover:bg-white/10 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            disabled={index === slides.length - 1}
            onClick={() => snapTo(index + 1)}
            aria-label="Następny slajd"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] transition-colors hover:bg-zinc-950/6 disabled:opacity-35 dark:hover:bg-white/10 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
