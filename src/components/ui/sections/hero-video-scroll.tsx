"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { FloatingNavbar } from "@/components/ui/navigation/floating-navbar";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

export function HeroVideoScroll({ className }: { className?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        container.scrollHeight - container.clientHeight
      );
      const progress = Math.min(1, Math.max(0, container.scrollTop / maxScroll));

      // Smoothly expand from 0.86 rounded card -> 1.0 full-bleed theater frame
      const scale = 0.86 + progress * 0.14;
      const radius = 24 - progress * 14;

      if (frameRef.current) {
        frameRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        frameRef.current.style.borderRadius = `${radius.toFixed(1)}px`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleFrameMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !frameRef.current || !cursorRef.current) {
      return;
    }
    const rect = frameRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cursorRef.current.style.opacity = "1";
    cursorRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
  };

  const handleFrameLeave = () => {
    if (cursorRef.current) cursorRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={scrollRef}
      className={cn(
        "relative h-[560px] w-full overflow-y-auto bg-[var(--stage-bg,var(--background))]",
        className
      )}
    >
      {/* Real FloatingNavbar that hides on scroll down and returns on scroll up */}
      <FloatingNavbar
        scrollContainerRef={scrollRef}
        brand="Wzrost Studio"
        links={[
          { label: "Showreel", href: "#reel" },
          { label: "Realizacje", href: "#work" },
          { label: "Proces", href: "#process" },
        ]}
        ctaLabel="Kontakt"
      />

      <div className="mx-auto max-w-2xl px-6 pb-8 pt-10 text-center">
        <Typography variant="eyebrow" muted>
          Przewiń w dół — pasek się schowa, a okno showreel urośnie ↓
        </Typography>
        <Typography variant="display" className="mt-3">
          Ruch, który sprzedaje historię marki.
        </Typography>
      </div>

      {/* Expanding Showreel Window */}
      <div className="sticky top-4 px-4 sm:px-8">
        <div
          ref={frameRef}
          role="button"
          tabIndex={0}
          onClick={() => setPlaying((p) => !p)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setPlaying((p) => !p);
            }
          }}
          onPointerMove={handleFrameMove}
          onPointerLeave={handleFrameLeave}
          style={{ transform: "scale(0.86)", borderRadius: "24px" }}
          className="ui-elevation-lg relative flex h-[360px] w-full flex-col justify-between overflow-hidden border border-white/15 bg-[#090b10] p-6 text-white origin-top will-change-transform select-none cursor-none"
        >
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 transition-transform duration-700 ease-[var(--ui-ease-out-expo)]",
              playing ? "scale-110" : "scale-100"
            )}
          >
            <div className="ui-aurora-blob-a absolute -left-16 -top-16 h-72 w-72 rounded-full bg-sky-500/35 blur-3xl" />
            <div className="ui-aurora-blob-b absolute -bottom-16 right-0 h-72 w-72 rounded-full bg-emerald-500/30 blur-3xl" />
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-white/75">
            <span className="inline-flex items-center gap-2">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  playing
                    ? "bg-emerald-400 motion-safe:animate-ping"
                    : "bg-white/60"
                )}
              />
              {playing ? "ODTWARZANIE SHOWREEL" : "WZROST SHOWREEL 2026"}
            </span>
            <span>4K • 60 FPS</span>
          </div>

          <div className="relative z-10 text-center">
            <div className="text-xl font-semibold tracking-tight sm:text-2xl">
              {playing
                ? "Kliknij, aby zatrzymać podgląd"
                : "Kliknij, aby uruchomić showreel"}
            </div>
            <p className="mt-1 text-xs text-white/65">
              Scroll-driven zoom (scale 0.86 → 1.0) + pływający kursor Play
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/60">
            <span>00:00</span>
            <span>01:24</span>
          </div>

          {/* Floating Play/Pause Cursor */}
          <div
            ref={cursorRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-0 top-0 z-20 hidden h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/95 text-xs font-semibold text-zinc-950 shadow-xl transition-opacity duration-200 will-change-transform sm:flex"
          >
            {playing ? "Pause" : "Play"}
          </div>
        </div>
      </div>

      <div className="h-64" />
    </div>
  );
}
