"use client";

import { useEffect, useRef, useState } from "react";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

const HOW_STEPS = [
  {
    id: "h1",
    num: "01",
    title: "Wybierz komponent z katalogu",
    description:
      "Przeglądaj gotowe, dopracowane bloki z podglądem Desktop / Mobile i Light / Dark w swojej lokalnej przeglądarce.",
    screenBadge: "Katalog • 70+ bloków",
    screenMetric: "0 KB",
    screenSub: "Zewnętrznych bibliotek animacji",
    accent: "from-sky-500/25 via-sky-500/5 to-transparent",
  },
  {
    id: "h2",
    num: "02",
    title: "Dopasuj tokeny i parametry",
    description:
      "Zmień kolor akcentu, promienie koncentryczne i prędkość animacji — sprawdź ruch w zwolnionym tempie 0.25×.",
    screenBadge: "Tokeny CSS",
    screenMetric: "20 → 8px",
    screenSub: "Koncentryczna geometria rogów",
    accent: "from-emerald-500/25 via-emerald-500/5 to-transparent",
  },
  {
    id: "h3",
    num: "03",
    title: "Skopiuj i wdróż w 30 sekund",
    description:
      "Jedno kliknięcie kopiuje czysty kod TSX gotowy do wklejenia w projekt klienta — bez instalowania ciężkich paczek.",
    screenBadge: "Produkcja",
    screenMetric: "99 / 100",
    screenSub: "Wynik Lighthouse Mobile & Desktop",
    accent: "from-amber-500/25 via-amber-500/5 to-transparent",
  },
];

export function StickyHowItWorksSection({ className }: { className?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);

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
      const ratio = Math.min(1, Math.max(0, container.scrollTop / maxScroll));

      // Smoothly map scroll range [0..1] across all steps so first and last always activate reliably
      const idx = Math.min(
        HOW_STEPS.length - 1,
        Math.floor(ratio * HOW_STEPS.length * 0.999)
      );
      setActiveIdx(idx);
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

  const scrollToStep = (idx: number) => {
    setActiveIdx(idx);
    const container = scrollRef.current;
    if (!container) return;
    const maxScroll = Math.max(
      0,
      container.scrollHeight - container.clientHeight
    );
    const targetTop =
      HOW_STEPS.length > 1 ? (idx / (HOW_STEPS.length - 1)) * maxScroll : 0;
    container.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const active = HOW_STEPS[activeIdx];

  return (
    <div
      ref={scrollRef}
      className={cn(
        "relative h-[560px] w-full overflow-y-auto bg-[var(--stage-bg,var(--background))] px-6 py-10 sm:px-10",
        className
      )}
    >
      <div className="mx-auto max-w-5xl">
        <Typography variant="eyebrow" muted>
          Jak to działa • Przewiń lub kliknij krok ↓
        </Typography>
        <Typography variant="h2" className="mt-2">
          Trzy kroki od pomysłu do gotowej sekcji.
        </Typography>

        <div className="mt-8 grid items-start gap-8 md:grid-cols-12">
          {/* Left: Scrolling Steps with generous runway */}
          <div className="space-y-6 pb-48 md:col-span-6">
            {HOW_STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  className={cn(
                    "ui-border-gradient block min-h-[156px] w-full rounded-[18px] p-5 text-left transition-[background-color,opacity,transform] duration-300 ease-[var(--ui-ease-out-expo)] cursor-pointer",
                    isActive
                      ? "bg-[var(--stage-card,var(--surface))] opacity-100 shadow-sm"
                      : "bg-[var(--stage-card,var(--surface))]/45 opacity-55 hover:opacity-85"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[var(--stage-muted,var(--foreground-muted))]">
                      KROK {step.num}
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors duration-250",
                        isActive
                          ? "bg-[var(--stage-fg,var(--foreground))]"
                          : "bg-zinc-500/25"
                      )}
                    />
                  </div>
                  <h3 className="mt-2 text-base font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Product Preview */}
          <div className="sticky top-8 md:col-span-6">
            <div className="ui-elevation-md ui-border-gradient rounded-[22px] bg-[var(--stage-card,var(--surface))] p-3">
              {/* Concentric: 22px - 12px = 10px */}
              <div
                key={active.id}
                className={cn(
                  "ui-state-enter flex h-72 flex-col justify-between rounded-[10px] border border-[var(--stage-border,var(--border))] bg-gradient-to-br p-6",
                  active.accent
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/80 px-3 py-1 font-mono text-[10px] backdrop-blur-md">
                    {active.screenBadge}
                  </span>
                  <span className="font-mono text-xs text-[var(--stage-muted,var(--foreground-muted))]">
                    {active.num} / 03
                  </span>
                </div>

                <div>
                  <div className="font-mono text-4xl font-semibold tracking-tight tabular-nums">
                    {active.screenMetric}
                  </div>
                  <div className="mt-1.5 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
                    {active.screenSub}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
