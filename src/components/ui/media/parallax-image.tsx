"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export interface ParallaxImageProps {
  speed?: number;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ParallaxImage({
  speed = 42,
  title = "Głębia bez ciężkich bibliotek",
  subtitle = "Przewiń tę ramkę w dół i w górę — warstwa tła porusza się w innym tempie na GPU translate3d.",
  className,
}: ParallaxImageProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(1, container.scrollHeight - container.clientHeight);
      const progress = container.scrollTop / maxScroll; // 0..1
      const offsetY = (progress - 0.5) * speed * 2;

      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(1.24)`;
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
  }, [speed]);

  return (
    <div
      ref={scrollRef}
      className={cn(
        "relative h-[320px] w-full max-w-xl overflow-y-auto rounded-[22px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-bg,var(--background))] p-4",
        className
      )}
    >
      <div className="space-y-4 py-10">
        <p className="text-center font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
          Przewiń w dół ↓
        </p>

        {/* Parallax Frame — Concentric: outer 20px - 8px = 12px */}
        <div className="ui-elevation-md ui-border-gradient rounded-[20px] bg-[var(--stage-card,var(--surface))] p-2">
          <div className="relative h-56 w-full overflow-hidden rounded-[12px] bg-zinc-950">
            <div
              ref={layerRef}
              style={{ transform: "translate3d(0, 0, 0) scale(1.24)" }}
              className="absolute inset-0 bg-gradient-to-br from-sky-900 via-zinc-900 to-emerald-900 will-change-transform"
            >
              {/* Layered geometric shapes inside the parallax plane */}
              <div className="absolute left-8 top-6 h-32 w-32 rounded-full bg-sky-400/30 blur-2xl" />
              <div className="absolute bottom-4 right-10 h-36 w-36 rounded-full bg-emerald-400/30 blur-2xl" />
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
            </div>

            <div className="relative z-10 flex h-full flex-col justify-end bg-gradient-to-t from-black/70 via-black/15 to-transparent p-5 text-white">
              <h4 className="text-base font-semibold tracking-tight">{title}</h4>
              <p className="mt-1 text-xs text-white/75">{subtitle}</p>
            </div>
          </div>
        </div>

        <div className="h-36 rounded-[14px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/60 p-4 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
          Sekcja poniżej — przewijaj w górę i w dół, aby obserwować przesunięcie
          warstwy obrazu wewnątrz ramki.
        </div>
      </div>
    </div>
  );
}
