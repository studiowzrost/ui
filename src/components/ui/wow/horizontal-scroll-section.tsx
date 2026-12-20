"use client";

import { useEffect, useRef, useState } from "react";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

const CASES = [
  {
    num: "01",
    title: "NordicPay Fintech",
    tag: "Design System",
    metric: "+44% konwersji",
    year: "2026",
    bg: "from-sky-800 via-sky-950 to-zinc-950",
    glow: "bg-sky-400/25",
  },
  {
    num: "02",
    title: "Kinetic AI Platform",
    tag: "Landing + SaaS",
    metric: "99/100 LCP",
    year: "2026",
    bg: "from-emerald-800 via-emerald-950 to-zinc-950",
    glow: "bg-emerald-400/25",
  },
  {
    num: "03",
    title: "Veloce Mobility",
    tag: "Mobile Gestures",
    metric: "120 fps",
    year: "2026",
    bg: "from-amber-700 via-amber-950 to-zinc-950",
    glow: "bg-amber-400/25",
  },
  {
    num: "04",
    title: "Synapse Cloud",
    tag: "Marketing Site",
    metric: "0,58s load",
    year: "2026",
    bg: "from-zinc-700 via-zinc-900 to-zinc-950",
    glow: "bg-white/15",
  },
  {
    num: "05",
    title: "Lumina Studio",
    tag: "Portfolio",
    metric: "3.1× leadów",
    year: "2026",
    bg: "from-rose-800 via-rose-950 to-zinc-950",
    glow: "bg-rose-400/25",
  },
];

export function HorizontalScrollSection({ className }: { className?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId: number | null = null;
    let currentX = 0;
    let targetX = 0;

    const tick = () => {
      const track = trackRef.current;
      if (!track) {
        rafId = null;
        return;
      }

      const maxScroll = Math.max(
        1,
        container.scrollHeight - container.clientHeight
      );
      const progress = Math.min(1, Math.max(0, container.scrollTop / maxScroll));
      const maxTranslate = Math.max(
        0,
        track.scrollWidth - container.clientWidth + 64
      );
      targetX = -progress * maxTranslate;

      // Smooth momentum interpolation for silky horizontal glide
      const diff = targetX - currentX;
      currentX = reduced ? targetX : currentX + diff * 0.14;

      // Velocity-reactive subtle kinetic skew (capped gently at ±2.2deg)
      const skew = reduced
        ? 0
        : Math.max(-2.2, Math.min(2.2, -diff * 0.014));

      track.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;

      if (barRef.current) {
        const visualProgress =
          maxTranslate > 0 ? Math.abs(currentX) / maxTranslate : 0;
        barRef.current.style.transform = `scaleX(${Math.max(0.06, visualProgress).toFixed(4)})`;
      }

      const idx = Math.min(
        CASES.length - 1,
        Math.max(0, Math.round(progress * (CASES.length - 1)))
      );
      setActiveCard((prev) => (prev === idx ? prev : idx));

      if (!reduced && Math.abs(diff) > 0.25) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        track.style.transform = `translate3d(${targetX.toFixed(1)}px, 0, 0) skewX(0deg)`;
        currentX = targetX;
        rafId = null;
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    };

    tick();
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToCard = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const maxScroll = Math.max(
      1,
      container.scrollHeight - container.clientHeight
    );
    const targetTop = (index / Math.max(1, CASES.length - 1)) * maxScroll;
    container.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <div
      ref={scrollRef}
      className={cn(
        "relative h-[580px] w-full overflow-y-auto bg-[var(--stage-bg,var(--background))]",
        className
      )}
    >
      {/* Vertical runway driving horizontal movement */}
      <div className="relative h-[1900px]">
        <div className="sticky top-0 flex h-[580px] flex-col justify-between overflow-hidden px-6 py-8 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Typography variant="eyebrow" muted>
                Scrolluj pionowo — bezwładność napędza tor poziomy
              </Typography>
              <Typography variant="h2" className="mt-1.5">
                Wybrane realizacje 2026
              </Typography>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-3 py-1 font-mono text-[11px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
                0{activeCard + 1} / 0{CASES.length}
              </span>
            </div>
          </div>

          {/* Horizontal Kinetic Track */}
          <div
            ref={trackRef}
            className="flex items-center gap-5 will-change-transform"
          >
            {CASES.map((item, idx) => {
              const isCurrent = activeCard === idx;
              return (
                <article
                  key={item.num}
                  onClick={() => jumpToCard(idx)}
                  className={cn(
                    "ui-elevation-md ui-border-gradient group w-[300px] shrink-0 rounded-[22px] bg-[var(--stage-card,var(--surface))] p-2.5 transition-[opacity,scale] duration-350 ease-[var(--ui-ease-out-expo)] cursor-pointer sm:w-[340px]",
                    isCurrent ? "scale-100 opacity-100" : "scale-[0.97] opacity-80"
                  )}
                >
                  {/* Concentric: 22px - 10px = 12px */}
                  <div
                    className={cn(
                      "relative flex h-68 flex-col justify-between overflow-hidden rounded-[12px] bg-gradient-to-br p-5 text-white",
                      item.bg
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-125",
                        item.glow
                      )}
                    />

                    {/* Subtle UI window chrome lines */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-14 h-24 w-32 rounded-lg border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-xs"
                    >
                      <div className="h-1.5 w-12 rounded-full bg-white/30" />
                      <div className="mt-2 h-1 w-20 rounded-full bg-white/15" />
                      <div className="mt-1.5 h-1 w-14 rounded-full bg-white/15" />
                      <div className="mt-4 flex gap-1.5">
                        <div className="h-6 flex-1 rounded-sm bg-white/12" />
                        <div className="h-6 flex-1 rounded-sm bg-white/18" />
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/75">
                      <span>{item.num}</span>
                      <span>
                        {item.tag} · {item.year}
                      </span>
                    </div>

                    <div className="relative">
                      <span className="inline-block rounded-full border border-white/15 bg-white/12 px-2.5 py-0.5 font-mono text-[10px] font-medium backdrop-blur-md">
                        {item.metric}
                      </span>
                      <h3 className="mt-2.5 text-lg font-semibold tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Progress & Jump Dots */}
          <div className="flex items-center gap-4">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-500/20">
              <div
                ref={barRef}
                style={{ transform: "scaleX(0.06)" }}
                className="h-full w-full origin-left rounded-full bg-[var(--stage-fg,var(--foreground))] will-change-transform"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {CASES.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => jumpToCard(idx)}
                  aria-label={`Przejdź do ${item.title}`}
                  className={cn(
                    "h-2 rounded-full transition-[width,background-color] duration-260 ease-[var(--ui-ease-out-expo)] cursor-pointer",
                    activeCard === idx
                      ? "w-6 bg-[var(--stage-fg,var(--foreground))]"
                      : "w-2 bg-zinc-500/35 hover:bg-zinc-500/60"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
