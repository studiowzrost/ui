"use client";

import { useState } from "react";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { TiltCard } from "@/components/ui/cards/tilt-card";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { Typography } from "@/components/ui/foundations/typography";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import { cn } from "@/lib/cn";

const PERIOD_DATA = {
  week: {
    label: "7 dni",
    mrr: 21400,
    delta: "+14,2%",
    bars: [42, 58, 50, 74, 68, 86, 94],
    conv: "4,61%",
  },
  month: {
    label: "30 dni",
    mrr: 84200,
    delta: "+28,4%",
    bars: [38, 52, 46, 68, 62, 84, 100],
    conv: "4,92%",
  },
  year: {
    label: "Rok",
    mrr: 946000,
    delta: "+112%",
    bars: [28, 40, 52, 61, 75, 88, 100],
    conv: "5,34%",
  },
} as const;

export function HeroSplitScreen({ className }: { className?: string }) {
  const [period, setPeriod] = useState<keyof typeof PERIOD_DATA>("month");
  const current = PERIOD_DATA[period];

  return (
    <section
      className={cn(
        "relative flex min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[var(--stage-bg,var(--background))]",
        className
      )}
    >
      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between border-b border-[var(--stage-border,var(--border))] px-6 py-4 sm:px-10">
        <span className="text-sm font-semibold tracking-tight">
          Wzrost Cloud
        </span>
        <div className="hidden items-center gap-6 text-xs text-[var(--stage-muted,var(--foreground-muted))] sm:flex">
          <span>Funkcje</span>
          <span>Integracje</span>
          <span>Cennik</span>
        </div>
        <PrimaryButton size="sm" className="min-h-9">
          Zaloguj się
        </PrimaryButton>
      </header>

      {/* Main 12-col Split */}
      <div className="relative z-10 mx-auto grid w-full max-w-5xl flex-1 items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-12">
        {/* Left: Editorial Copy & CTA */}
        <div className="space-y-5 lg:col-span-6">
          <StatusBadge tone="info" pulse>
            Wersja 2.4 już dostępna
          </StatusBadge>

          <Typography variant="h1">
            Zbuduj produkt, który wygląda jak milion dolarów.
          </Typography>

          <Typography variant="body-sm" muted>
            Kompletna sekcja Split-Screen z interaktywnym podglądem dashboardu
            po prawej — klikaj okresy `7 dni / 30 dni / Rok` na karcie, żeby
            zobaczyć żywy Odometer + 3D Tilt.
          </Typography>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <PrimaryButton>Wypróbuj 14 dni za darmo</PrimaryButton>
            <PrimaryButton variant="outline">Zobacz demo</PrimaryButton>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-2 text-[11px] font-medium text-[var(--stage-muted,var(--foreground-muted))]">
            <span>✓ Bez karty kredytowej</span>
            <span>✓ Wdrożenie w 5 minut</span>
            <span>✓ 99/100 Lighthouse</span>
          </div>
        </div>

        {/* Right: Layered Interactive Product Stage */}
        <div className="relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-full bg-sky-500/12 blur-3xl"
          />

          <TiltCard maxTilt={7} glare>
            <div className="ui-concentric-inner space-y-4 border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] p-5">
              {/* Period Switcher inside mockup */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                  Przychód (MRR)
                </span>
                <div className="inline-flex rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-0.5">
                  {(["week", "month", "year"] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPeriod(key)}
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer",
                        period === key
                          ? "bg-[var(--stage-fg,var(--foreground))] text-[var(--stage-bg,var(--background))]"
                          : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
                      )}
                    >
                      {PERIOD_DATA[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Odometer MRR readout */}
              <div className="flex items-baseline justify-between gap-2">
                <OdometerCounter
                  value={current.mrr}
                  suffix="zł"
                  className="text-3xl"
                />
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-500 tabular-nums">
                  {current.delta}
                </span>
              </div>

              {/* Smoothly animating bars */}
              <div className="flex h-24 items-end gap-2 pt-2">
                {current.bars.map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={cn(
                      "flex-1 rounded-[6px] transition-[height,background-color] duration-420 ease-[var(--ui-ease-out-expo)]",
                      i === current.bars.length - 1
                        ? "bg-[var(--stage-fg,var(--foreground))]"
                        : "bg-zinc-500/25"
                    )}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--stage-border,var(--border))] pt-3 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
                <span>Średnia konwersja</span>
                <span className="font-mono font-semibold text-[var(--stage-fg,var(--foreground))] tabular-nums">
                  {current.conv}
                </span>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* Bottom Trusted Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--stage-border,var(--border))] px-6 py-3.5 text-[11px] text-[var(--stage-muted,var(--foreground-muted))] sm:px-10">
        <span>Zaufało nam ponad 40 zespołów produktowych</span>
        <div className="flex items-center gap-5 font-mono text-[11px] font-semibold opacity-70">
          <span>NORDIC</span>
          <span>KINETIC</span>
          <span>VELOCE</span>
          <span>SYNAPSE</span>
        </div>
      </div>
    </section>
  );
}
