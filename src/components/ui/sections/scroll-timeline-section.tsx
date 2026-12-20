"use client";

import { useEffect, useRef, useState } from "react";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

const TIMELINE_STEPS = [
  {
    step: "01",
    duration: "Dzień 1–2",
    title: "Warsztat i architektura konwersji",
    description:
      "Mapujemy ofertę, obiekcje klientów i strukturę sekcji, zanim powstanie pierwszy ekran w Figmie.",
  },
  {
    step: "02",
    duration: "Dzień 3–5",
    title: "Design System i prototyp w ruchu",
    description:
      "Dobieramy płynną skalę typografii, cienie, koncentryczne komponenty i kluczowe mikro-interakcje.",
  },
  {
    step: "03",
    duration: "Dzień 6–9",
    title: "Kodowanie 0-dep i gesty 1:1",
    description:
      "Wdrażamy czysty Next.js + Tailwind v4 bez ciężkich bibliotek animacyjnych. Testujemy na prawdziwych telefonach.",
  },
  {
    step: "04",
    duration: "Dzień 10",
    title: "Audyt 99/100 i publikacja",
    description:
      "Weryfikujemy Core Web Vitals, dostępność, SEO i przekazujemy gotowy, szybki projekt produkcyjny.",
  },
];

export function ScrollTimelineSection({ className }: { className?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        container.scrollHeight - container.clientHeight
      );
      const progress = Math.min(1, Math.max(0, container.scrollTop / maxScroll));

      if (lineRef.current) {
        lineRef.current.style.transform = `scaleY(${Math.max(0.08, progress).toFixed(4)})`;
      }

      const idx = Math.min(
        TIMELINE_STEPS.length - 1,
        Math.floor(progress * TIMELINE_STEPS.length)
      );
      setActiveIndex(idx);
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

  return (
    <div
      ref={scrollRef}
      className={cn(
        "relative h-[560px] w-full overflow-y-auto bg-[var(--stage-bg,var(--background))] px-6 py-10 sm:px-10",
        className
      )}
    >
      <div className="mx-auto max-w-2xl">
        <Typography variant="eyebrow" muted>
          Proces współpracy • Przewiń w dół ↓
        </Typography>
        <Typography variant="h2" className="mt-2">
          Od pierwszej rozmowy do wdrożenia w 10 dni.
        </Typography>

        <div className="relative mt-10 pl-10">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[15px] top-4 w-[2px] rounded-full bg-[var(--stage-border,var(--border))]"
          />

          {/* Scroll-drawn active line (GPU scaleY) */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transform: "scaleY(0.08)" }}
            className="absolute bottom-4 left-[15px] top-4 w-[2px] origin-top rounded-full bg-[var(--stage-fg,var(--foreground))] will-change-transform"
          />

          <ol className="space-y-8 pb-24">
            {TIMELINE_STEPS.map((item, idx) => {
              const reached = idx <= activeIndex;
              return (
                <li key={item.step} className="relative">
                  {/* Milestone dot */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-10 top-5 flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px] font-semibold transition-[background-color,border-color,color,scale] duration-300 ease-[var(--ui-ease-out-expo)]",
                      reached
                        ? "scale-105 border-[var(--stage-fg,var(--foreground))] bg-[var(--stage-fg,var(--foreground))] text-[var(--stage-bg,var(--background))]"
                        : "scale-95 border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] text-[var(--stage-muted,var(--foreground-muted))]"
                    )}
                  >
                    {item.step}
                  </span>

                  <div
                    className={cn(
                      "ui-border-gradient rounded-[18px] bg-[var(--stage-card,var(--surface))] p-5 transition-[opacity,translate] duration-320 ease-[var(--ui-ease-out-expo)]",
                      reached
                        ? "translate-x-0 opacity-100"
                        : "translate-x-1 opacity-55"
                    )}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                      {item.duration}
                    </span>
                    <h3 className="mt-1 text-base font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
