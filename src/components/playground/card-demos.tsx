"use client";

import { Layers, Sparkles, Zap } from "lucide-react";
import {
  SpotlightCard,
  type SpotlightTone,
} from "@/components/ui/cards/spotlight-card";
import { TiltCard } from "@/components/ui/cards/tilt-card";
import { GlassCard } from "@/components/ui/cards/glass-card";
import { ExpandableCardGrid } from "@/components/ui/cards/expandable-card";
import { BentoGrid, BentoTile } from "@/components/ui/cards/bento-grid";
import { StickyStackCards } from "@/components/ui/cards/sticky-stack-cards";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { Typography } from "@/components/ui/foundations/typography";

export function SpotlightCardDemo({
  tone,
  radius,
}: {
  tone: SpotlightTone;
  radius: number;
}) {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
      {[
        {
          icon: Sparkles,
          title: "Poświata na ramce 1px",
          desc: "Światło podąża za kursorem po powierzchni i dokładnie po krawędzi karty bez re-renderów Reacta.",
        },
        {
          icon: Zap,
          title: "Koncentryczna geometria",
          desc: "Zewnętrzny promień 20 px minus 12 px paddingu daje równe 8 px wewnątrz kafelka.",
        },
      ].map(({ icon: Icon, title, desc }) => (
        <SpotlightCard key={title} tone={tone} radius={radius}>
          <div className="ui-concentric-inner border border-[var(--stage-border)] bg-[var(--stage-card-nested)]/60 p-4">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--stage-border)] bg-[var(--stage-card)]">
              <Icon className="h-4 w-4" />
            </div>
            <Typography variant="h4">{title}</Typography>
            <Typography variant="body-sm" muted className="mt-1.5">
              {desc}
            </Typography>
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}

export function TiltCardDemo({
  maxTilt,
  glare,
}: {
  maxTilt: number;
  glare: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-4">
      <TiltCard maxTilt={maxTilt} glare={glare} className="w-full max-w-xs">
        <div className="ui-concentric-inner flex h-44 flex-col justify-between bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              Wzrost Card
            </span>
            <span className="h-6 w-8 rounded-[5px] border border-white/20 bg-white/10" />
          </div>

          <div>
            <div className="font-mono text-lg font-semibold tracking-tight tabular-nums">
              0 KB • 120 FPS
            </div>
            <div className="mt-1 text-xs text-zinc-400">
              Przechyl kursorem, aby poczuć 3D + glare
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

export function GlassCardDemo({
  intensity,
}: {
  intensity: "light" | "medium" | "strong";
}) {
  return (
    <div className="relative flex w-full max-w-xl items-center justify-center overflow-hidden rounded-[24px] p-8 sm:p-10">
      {/* Vibrant colorful mesh backdrop to genuinely test glassmorphism readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0d1117]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 -top-12 h-56 w-56 rounded-full bg-sky-500/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 right-4 h-60 w-60 rounded-full bg-emerald-500/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/35 blur-3xl"
      />

      <GlassCard intensity={intensity} className="w-full max-w-sm">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-white/75">
            Glass Surface
          </span>
          <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 font-mono text-[10px] text-white">
            {intensity}
          </span>
        </div>

        <h3 className="mt-3 px-1 text-lg font-semibold tracking-tight text-white">
          Czytelne szkło bez mętnego efektu
        </h3>
        <p className="mt-1.5 px-1 text-xs leading-relaxed text-white/80">
          Połączenie backdrop-blur, backdrop-saturate-180 i górnej linii
          refleksu 1 px utrzymuje ostry kontrast nawet na żywym tle.
        </p>

        <div className="ui-concentric-inner mt-4 flex items-center justify-between border border-white/20 bg-black/20 px-3 py-2.5 text-xs">
          <span className="text-white/80">Kontrast tekstu</span>
          <span className="font-mono font-semibold text-emerald-300 tabular-nums">
            AAA • 9.4:1
          </span>
        </div>
      </GlassCard>
    </div>
  );
}

export function ExpandableCardDemo() {
  return (
    <ExpandableCardGrid
      items={[
        {
          id: "case-saas",
          tag: "SaaS • 2026",
          title: "Redesign Panelu Analitycznego",
          summary: "Nowy design system + skrócenie LCP z 2,9s do 0,7s.",
          details:
            "Przebudowaliśmy cały interfejs aplikacji na 0-zależnościowych komponentach CSS i natywnych gestach, podnosząc konwersję z triala o 38%.",
          metrics: [
            { label: "LCP", value: "0,7s" },
            { label: "Konwersja", value: "+38%" },
            { label: "Bundle", value: "-64%" },
          ],
          accentGradient: "bg-gradient-to-br from-sky-600 to-zinc-900",
        },
        {
          id: "case-studio",
          tag: "Agencja • 2026",
          title: "Strona Sprzedażowa Wzrost",
          summary: "Płynna typografia, Bento Grid i mikro-animacje 120 fps.",
          details:
            "Zaprojektowana od zera w oparciu o koncentryczne zaokrąglenia, gesty 1:1 na mobile i natywny FLIP bez ciężkich bibliotek animacyjnych.",
          metrics: [
            { label: "Lighthouse", value: "99/100" },
            { label: "CLS", value: "0.00" },
            { label: "Leady", value: "2.4×" },
          ],
          accentGradient: "bg-gradient-to-br from-emerald-600 to-zinc-900",
        },
      ]}
    />
  );
}

export function BentoGridDemo() {
  return (
    <BentoGrid>
      <BentoTile colSpan={4} tone="mono">
        <div className="ui-concentric-inner flex h-full flex-col justify-between border border-[var(--stage-border)] bg-[var(--stage-card-nested)]/55 p-4">
          <div className="flex items-center justify-between gap-2">
            <StatusBadge tone="success" pulse>
              0 KB bibliotek animacji
            </StatusBadge>
            <Layers className="h-4 w-4 text-[var(--stage-muted)] transition-transform duration-300 group-hover/bento:rotate-12" />
          </div>
          <div className="mt-6">
            <Typography variant="h4">Architektura Bento Grid</Typography>
            <Typography variant="body-sm" muted className="mt-1">
              Responsywna siatka 6-kolumnowa z poświatą pod kursorem i
              koncentrycznymi kafelkami w środku.
            </Typography>
          </div>
        </div>
      </BentoTile>

      <BentoTile colSpan={2} tone="emerald">
        <div className="ui-concentric-inner flex h-full flex-col justify-between border border-[var(--stage-border)] bg-[var(--stage-card-nested)]/55 p-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted)]">
            Performance
          </span>
          <div className="mt-6">
            <div className="font-mono text-3xl font-semibold tracking-tight tabular-nums">
              99
              <span className="text-sm font-normal text-[var(--stage-muted)]">
                /100
              </span>
            </div>
            <div className="mt-1 text-xs text-[var(--stage-muted)]">
              Core Web Vitals
            </div>
          </div>
        </div>
      </BentoTile>

      <BentoTile colSpan={2} tone="sky">
        <div className="ui-concentric-inner flex h-full flex-col justify-between border border-[var(--stage-border)] bg-[var(--stage-card-nested)]/55 p-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted)]">
            Gesty 1:1
          </span>
          <div className="mt-5 flex items-center gap-1.5">
            {[42, 74, 58, 92, 66].map((h, i) => (
              <span
                key={i}
                style={{ height: `${Math.round(h * 0.42)}px` }}
                className="flex-1 rounded-[4px] bg-zinc-500/30 transition-[transform,background-color] duration-300 ease-[var(--ui-ease-out-expo)] group-hover/bento:scale-y-110 group-hover/bento:bg-sky-400/70 origin-bottom"
              />
            ))}
          </div>
        </div>
      </BentoTile>

      <BentoTile colSpan={4} tone="amber">
        <div className="ui-concentric-inner flex h-full items-center justify-between gap-4 border border-[var(--stage-border)] bg-[var(--stage-card-nested)]/55 p-4">
          <div>
            <Typography variant="h4">Koncentryczne rogi R − P</Typography>
            <Typography variant="body-sm" muted className="mt-1">
              Każdy kafelek dziedziczy dokładny promień wewnętrzny z kontenera.
            </Typography>
          </div>
          <span className="shrink-0 rounded-[8px] border border-[var(--stage-border)] bg-[var(--stage-card)] px-3 py-2 font-mono text-xs tabular-nums">
            20 − 12 = 8px
          </span>
        </div>
      </BentoTile>
    </BentoGrid>
  );
}

export function StickyStackCardsDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <StickyStackCards
        items={[
          {
            id: "s1",
            step: "01 • Odkrycie",
            title: "Audyt i strategia konwersji",
            description:
              "Analizujemy ofertę, grupę docelową i ścieżkę użytkownika. Przewiń w dół, aby zobaczyć jak kolejne karty nakładają się na siebie.",
            accent: "bg-sky-500/15 text-sky-400",
          },
          {
            id: "s2",
            step: "02 • Design System",
            title: "Tokeny, typografia i komponenty",
            description:
              "Budujemy spójną skalę typografii, warstwowe cienie i bibliotekę gotowych bloków bez zbędnych zależności.",
            accent: "bg-emerald-500/15 text-emerald-400",
          },
          {
            id: "s3",
            step: "03 • Ruch & Gesty",
            title: "Mikro-interakcje 120 fps",
            description:
              "Dodajemy dopracowane przejścia, gesty 1:1 na mobile i natywną fizykę sprężyn CSS z poszanowaniem prefers-reduced-motion.",
            accent: "bg-amber-500/15 text-amber-400",
          },
          {
            id: "s4",
            step: "04 • Wdrożenie",
            title: "Szybki start i 99/100 Lighthouse",
            description:
              "Optymalizujemy LCP, CLS i dostępność, a potem oddajemy czysty kod gotowy do dalszego skalowania.",
            accent: "bg-zinc-500/20 text-[var(--stage-fg)]",
          },
        ]}
      />
      <p className="text-xs text-[var(--stage-muted)]">
        Przewiń wewnątrz ramki — karty pod spodem płynnie zmniejszają się i
        przyciemniają.
      </p>
    </div>
  );
}
