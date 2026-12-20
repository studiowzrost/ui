"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

export interface GalleryItem {
  id: string;
  title: string;
  meta: string;
  gradient: string;
}

export interface LightboxGalleryProps {
  items: GalleryItem[];
  className?: string;
}

export function LightboxGallery({ items, className }: LightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const [backdropVisible, setBackdropVisible] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const artworkRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isMounted = activeIndex !== null;
  const activeItem = isMounted ? items[activeIndex] : null;

  const openAt = (idx: number) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setZoomed(false);
    setClosing(false);
    setBackdropVisible(false);
    setActiveIndex(idx);
  };

  const closeSmoothly = () => {
    if (activeIndex === null || closing) return;
    setZoomed(false);
    setClosing(true);
    setBackdropVisible(false);

    const art = artworkRef.current;
    const thumb = thumbRefs.current[activeIndex];

    if (
      art &&
      thumb &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const origin = thumb.getBoundingClientRect();
      const target = art.getBoundingClientRect();
      const dx =
        origin.left + origin.width / 2 - (target.left + target.width / 2);
      const dy =
        origin.top + origin.height / 2 - (target.top + target.height / 2);
      const sx = origin.width / target.width;
      const sy = origin.height / target.height;

      art.style.transition =
        "transform 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 260ms ease-out";
      art.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      art.style.opacity = "0";
    }

    closeTimerRef.current = window.setTimeout(() => {
      setActiveIndex(null);
      setClosing(false);
      closeTimerRef.current = null;
    }, 300);
  };

  const go = (delta: number) => {
    setZoomed(false);
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + items.length) % items.length;
    });
  };

  // Native FLIP open from clicked thumbnail
  useEffect(() => {
    if (activeIndex === null || closing) return;

    const raf = window.requestAnimationFrame(() => setBackdropVisible(true));
    const art = artworkRef.current;
    const thumb = thumbRefs.current[activeIndex];

    if (
      art &&
      thumb &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const origin = thumb.getBoundingClientRect();
      const target = art.getBoundingClientRect();
      const dx =
        origin.left + origin.width / 2 - (target.left + target.width / 2);
      const dy =
        origin.top + origin.height / 2 - (target.top + target.height / 2);
      const sx = origin.width / target.width;
      const sy = origin.height / target.height;

      art.style.transition = "none";
      art.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      art.style.opacity = "0.65";

      art.getBoundingClientRect();

      art.style.transition =
        "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms ease-out";
      art.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
      art.style.opacity = "1";
    }

    return () => window.cancelAnimationFrame(raf);
    // Run FLIP only when opening from closed (not when switching slides)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSmoothly();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMounted, activeIndex, closing]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (zoomed) return;
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null || zoomed) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (dx < -55) go(1);
    else if (dx > 55) go(-1);
  };

  return (
    <div className={cn("w-full max-w-xl", className)}>
      {/* Grid — Concentric: outer 16px - 8px = 8px */}
      <div className="grid grid-cols-3 gap-2.5">
        {items.map((item, idx) => {
          const hiddenBehindModal = activeIndex === idx && !closing;
          return (
            <button
              key={item.id}
              ref={(el) => {
                thumbRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => openAt(idx)}
              className={cn(
                "ui-elevation-xs ui-border-gradient ui-hover-lift group rounded-[16px] bg-[var(--stage-card,var(--surface))] p-2 text-left transition-[opacity,transform,box-shadow] duration-240 cursor-pointer",
                hiddenBehindModal && "opacity-0"
              )}
            >
              <div
                className={cn(
                  "flex h-28 w-full items-end rounded-[8px] p-2.5 text-white transition-transform duration-360 ease-[var(--ui-ease-out-expo)] group-hover:scale-[1.02]",
                  item.gradient
                )}
              >
                <span className="truncate text-[11px] font-medium">
                  {item.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* FLIP Lightbox Modal */}
      {isMounted && activeItem && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4">
          <div
            onClick={closeSmoothly}
            className={cn(
              "absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-320 ease-[var(--ui-ease-out-expo)]",
              backdropVisible ? "opacity-100" : "opacity-0"
            )}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-4"
          >
            {/* Top bar */}
            <div
              className={cn(
                "flex w-full items-center justify-between text-xs text-white/80 transition-[opacity,translate] duration-300 ease-[var(--ui-ease-out-expo)]",
                backdropVisible
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-2 opacity-0"
              )}
            >
              <span className="font-mono tabular-nums">
                {(activeIndex ?? 0) + 1} / {items.length} • {activeItem.title}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 cursor-pointer"
                >
                  {zoomed ? "Oddal (1×)" : "Przybliż (1.5×)"}
                </button>
                <button
                  type="button"
                  onClick={closeSmoothly}
                  aria-label="Zamknij galerię"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 cursor-pointer"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Main FLIP Artwork */}
            <div
              ref={artworkRef}
              className="relative w-full overflow-hidden rounded-[20px] border border-white/15 shadow-2xl will-change-[transform,opacity]"
            >
              <div
                onClick={() => setZoomed((z) => !z)}
                className={cn(
                  "flex h-[320px] sm:h-[380px] w-full flex-col justify-end p-6 text-white transition-transform duration-420 ease-[var(--ui-ease-out-expo)] will-change-transform select-none",
                  zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in",
                  activeItem.gradient
                )}
              >
                <span className="font-mono text-xs text-white/75">
                  {activeItem.meta}
                </span>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                  {activeItem.title}
                </h3>
              </div>
            </div>

            {/* Prev / Next */}
            <div
              className={cn(
                "flex items-center gap-3 transition-[opacity,translate] duration-300 ease-[var(--ui-ease-out-expo)]",
                backdropVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              )}
            >
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Poprzednie"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 cursor-pointer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Następne"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 cursor-pointer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
