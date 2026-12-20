"use client";

import { useRef, type PointerEvent } from "react";
import { MagneticButton } from "@/components/ui/buttons/magnetic-button";
import { WordFlip } from "@/components/ui/text/word-flip";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

export interface HeroInteractiveGridProps {
  className?: string;
}

export function HeroInteractiveGrid({ className }: HeroInteractiveGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const highlightGridRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Direct DOM updates on leaf layers — zero React re-renders
    if (highlightGridRef.current) {
      highlightGridRef.current.style.opacity = "1";
      const mask = `radial-gradient(280px circle at ${x}px ${y}px, #000 0%, transparent 72%)`;
      highlightGridRef.current.style.webkitMaskImage = mask;
      highlightGridRef.current.style.maskImage = mask;
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
      spotlightRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, rgba(56,189,248,0.12), transparent 70%)`;
    }
  };

  const handlePointerLeave = () => {
    if (highlightGridRef.current) highlightGridRef.current.style.opacity = "0";
    if (spotlightRef.current) spotlightRef.current.style.opacity = "0";
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative flex min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[var(--stage-bg,var(--background))]",
        className
      )}
    >
      {/* Architectural 1px grid + dot intersections */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(var(--stage-border, rgba(120,120,130,0.1)) 1px, transparent 1px), linear-gradient(90deg, var(--stage-border, rgba(120,120,130,0.1)) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
        className="pointer-events-none absolute inset-0 opacity-60"
      />

      {/* Glowing interactive grid lines + nodes revealed under cursor */}
      <div
        ref={highlightGridRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          backgroundImage:
            "linear-gradient(rgba(56, 189, 248, 0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.35) 1px, transparent 1px), radial-gradient(rgba(56, 189, 248, 0.95) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px, 36px 36px, 36px 36px",
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      {/* Soft ambient cursor aura */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      {/* Minimal Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest">
          WZROST / LAB
        </span>
        <span className="rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/80 px-3 py-1 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))] backdrop-blur-md">
          PORUSZAJ KURSOREM PO SIATCE
        </span>
      </header>

      {/* Main Editorial Center */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 py-8 text-center sm:px-10">
        <Typography variant="display" className="max-w-2xl">
          Interfejsy, które są{" "}
          <WordFlip
            words={["szybkie.", "precyzyjne.", "czyste."]}
            className="text-sky-500"
          />
        </Typography>

        <Typography variant="lead" muted className="mt-4 max-w-[52ch]">
          Architektoniczna siatka reagująca na ruch kursora w 120 fps,
          magnetyczne CTA i koncentryczna siatka kluczowych wartości poniżej.
        </Typography>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton>Rozpocznij projekt →</MagneticButton>
        </div>
      </div>

      {/* Bottom 3-column Architectural Strip */}
      <div className="relative z-10 grid grid-cols-1 border-t border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/75 backdrop-blur-md sm:grid-cols-3 sm:divide-x divide-[var(--stage-border,var(--border))]">
        {[
          {
            num: "01",
            title: "Zero bibliotek animacji",
            desc: "Czysty CSS + rAF, natychmiastowe ładowanie",
          },
          {
            num: "02",
            title: "Gesty 1:1 na mobile",
            desc: "Bezpośrednia manipulacja z fizyką velocity",
          },
          {
            num: "03",
            title: "99/100 Core Web Vitals",
            desc: "Zoptymalizowane LCP, INP i zerowy CLS",
          },
        ].map((col) => (
          <div key={col.num} className="px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-sky-500">
                {col.num}
              </span>
              <span className="text-xs font-semibold">{col.title}</span>
            </div>
            <p className="mt-1 text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
              {col.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
