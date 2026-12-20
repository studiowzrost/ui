"use client";

import { useRef, useState } from "react";
import { KpiCard } from "@/components/ui/data/kpi-card";
import { DataTable } from "@/components/ui/data/data-table";
import { AnimatedCharts } from "@/components/ui/data/animated-charts";
import { CustomCursorArea } from "@/components/ui/wow/custom-cursor";
import { HorizontalScrollSection } from "@/components/ui/wow/horizontal-scroll-section";
import { DragToReorderList } from "@/components/ui/wow/drag-to-reorder-list";
import { ViewTransitionShowcase } from "@/components/ui/wow/view-transition-showcase";
import {
  ScrollReveal,
  type ScrollRevealDirection,
} from "@/components/ui/motion/in-view-reveal";
import { ParallaxLayer } from "@/components/ui/motion/parallax-layer";
import { MagneticWrapper } from "@/components/ui/motion/magnetic-wrapper";
import {
  SmoothScroll,
  type SmoothScrollMetrics,
} from "@/components/ui/motion/smooth-scroll";
import { cn } from "@/lib/cn";

const PERIODS = ["7d", "30d", "12m"] as const;

export function KpiCardsDemo() {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>("30d");
  const periodIdx = PERIODS.indexOf(period);

  const data = {
    "7d": [
      {
        label: "Przychód",
        value: 21400,
        suffix: "zł",
        delta: "+14,2%",
        positive: true,
        spark: [12200, 15800, 14900, 18400, 17900, 20100, 21400],
        labels: ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"],
      },
      {
        label: "Nowe leady",
        value: 48,
        suffix: "",
        delta: "+22,0%",
        positive: true,
        spark: [20, 24, 28, 26, 35, 40, 48],
        labels: ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"],
      },
      {
        label: "Średni LCP",
        value: 640,
        suffix: "ms",
        delta: "-18%",
        positive: true,
        spark: [820, 790, 760, 710, 690, 660, 640],
        labels: ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"],
      },
    ],
    "30d": [
      {
        label: "Przychód",
        value: 84200,
        suffix: "zł",
        delta: "+28,4%",
        positive: true,
        spark: [40000, 48000, 52000, 60000, 58000, 74000, 84200],
        labels: ["T1", "T2", "T3", "T4", "T5", "T6", "Dziś"],
      },
      {
        label: "Nowe leady",
        value: 194,
        suffix: "",
        delta: "+31,5%",
        positive: true,
        spark: [90, 110, 128, 140, 155, 178, 194],
        labels: ["T1", "T2", "T3", "T4", "T5", "T6", "Dziś"],
      },
      {
        label: "Średni LCP",
        value: 610,
        suffix: "ms",
        delta: "-24%",
        positive: true,
        spark: [880, 810, 760, 720, 680, 640, 610],
        labels: ["T1", "T2", "T3", "T4", "T5", "T6", "Dziś"],
      },
    ],
    "12m": [
      {
        label: "Przychód",
        value: 946000,
        suffix: "zł",
        delta: "+112%",
        positive: true,
        spark: [220000, 340000, 450000, 580000, 710000, 830000, 946000],
        labels: ["Q1", "Q2", "Q3", "Q4", "Q1'", "Q2'", "Teraz"],
      },
      {
        label: "Nowe leady",
        value: 2180,
        suffix: "",
        delta: "+89%",
        positive: true,
        spark: [620, 890, 1120, 1450, 1720, 1980, 2180],
        labels: ["Q1", "Q2", "Q3", "Q4", "Q1'", "Q2'", "Teraz"],
      },
      {
        label: "Średni LCP",
        value: 580,
        suffix: "ms",
        delta: "-36%",
        positive: true,
        spark: [980, 890, 800, 740, 670, 610, 580],
        labels: ["Q1", "Q2", "Q3", "Q4", "Q1'", "Q2'", "Teraz"],
      },
    ],
  }[period];

  return (
    <div className="w-full max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--stage-muted)]">
          Przesuwaj kursorem po wykresach sparkline, aby podejrzeć dokładne punkty.
        </p>

        {/* Sliding Segmented Control */}
        <div className="relative grid grid-cols-3 rounded-full border border-[var(--stage-border)] bg-[var(--stage-card-nested)] p-1">
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${periodIdx * 100}%, 0, 0)`,
            }}
            className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-full bg-[var(--stage-card)] shadow-2xs transition-transform duration-280 ease-[var(--ui-ease-out-expo)]"
          />
          {PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={cn(
                "relative z-10 w-14 rounded-full py-1 font-mono text-[11px] font-medium uppercase transition-colors cursor-pointer",
                period === p
                  ? "text-[var(--stage-fg)]"
                  : "text-[var(--stage-muted)] hover:text-current"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {data.map((item) => (
          <KpiCard
            key={item.label}
            label={item.label}
            value={item.value}
            suffix={item.suffix}
            delta={item.delta}
            positive={item.positive}
            sparkline={item.spark}
            sparkLabels={item.labels}
          />
        ))}
      </div>
    </div>
  );
}

export function DataTableDemo() {
  return (
    <DataTable
      rows={[
        {
          id: "1",
          project: "Redesign Panelu SaaS",
          client: "Kinetic AI",
          status: { label: "Live", tone: "success" },
          lcpMs: 620,
          budgetPln: 28000,
        },
        {
          id: "2",
          project: "Design System UI",
          client: "NordicPay",
          status: { label: "W trakcie", tone: "info" },
          lcpMs: 740,
          budgetPln: 42000,
        },
        {
          id: "3",
          project: "Landing Page 2026",
          client: "Veloce",
          status: { label: "Review", tone: "warning" },
          lcpMs: 580,
          budgetPln: 14500,
        },
        {
          id: "4",
          project: "Audyt Core Web Vitals",
          client: "Synapse Cloud",
          status: { label: "Live", tone: "success" },
          lcpMs: 510,
          budgetPln: 9800,
        },
        {
          id: "5",
          project: "Konfigurator 3D Web",
          client: "Lumina Studio",
          status: { label: "W trakcie", tone: "info" },
          lcpMs: 690,
          budgetPln: 36500,
        },
      ]}
    />
  );
}

export function AnimatedChartsDemo({
  type,
}: {
  type: "bar" | "line" | "donut";
}) {
  return (
    <AnimatedCharts
      type={type}
      unit=" tys."
      data={[
        { label: "Sty", value: 34, color: "#10b981" },
        { label: "Lut", value: 48, color: "#38bdf8" },
        { label: "Mar", value: 42, color: "#f59e0b" },
        { label: "Kwi", value: 64, color: "#a1a1aa" },
        { label: "Maj", value: 78, color: "#10b981" },
        { label: "Cze", value: 92, color: "#38bdf8" },
      ]}
    />
  );
}

export function CustomCursorDemo() {
  return <CustomCursorArea />;
}

export function HorizontalScrollDemo() {
  return <HorizontalScrollSection />;
}

export function DragToReorderDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <DragToReorderList
        initialItems={[
          { id: "r1", title: "Sekcja Hero (Aurora)", tag: "Priorytet wysoki · Above the fold" },
          { id: "r2", title: "Ściana logotypów", tag: "Dowód społeczny · Marquee" },
          { id: "r3", title: "Cennik z Odometerem", tag: "Konwersja · 3 plany" },
          { id: "r4", title: "Płynny akordeon FAQ", tag: "Zbijanie obiekcji · Grid 0fr/1fr" },
        ]}
      />
      <p className="text-xs text-[var(--stage-muted)]">
        Chwyć dowolny wiersz i przeciągnij 1:1 w górę/dół — poczujesz subtelny mikro-tilt i slot docelowy.
      </p>
    </div>
  );
}

export function ViewTransitionDemo() {
  return <ViewTransitionShowcase />;
}

export function ScrollRevealDemo({
  direction = "up",
  once = true,
}: {
  direction?: ScrollRevealDirection;
  once?: boolean;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [replayKey, setReplayKey] = useState(0);

  const handleReset = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    setReplayKey((k) => k + 1);
  };

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono text-[11px] text-[var(--stage-muted)]">
          IntersectionObserver · kierunek: {direction}
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-[var(--stage-border)] bg-[var(--stage-card)] px-3 py-1 font-mono text-[10px] font-medium transition-colors hover:bg-zinc-950/6 dark:hover:bg-white/10 cursor-pointer"
        >
          Zresetuj scroll
        </button>
      </div>

      <div
        ref={scrollRef}
        className="relative h-[360px] w-full overflow-x-hidden overflow-y-auto rounded-[20px] border border-[var(--stage-border)] bg-[var(--stage-bg)] p-5"
      >
        {/* Full intro viewport so all cards begin cleanly below the fold */}
        <div className="flex h-[310px] flex-col items-center justify-center text-center">
          <span className="rounded-full border border-[var(--stage-border)] bg-[var(--stage-card)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted)]">
            Przewiń w dół w tej ramce
          </span>
          <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-[var(--stage-muted)]">
            Wszystkie 4 karty startują poniżej linii widoku i wyzwalają się w
            momencie wejścia w próg 20%.
          </p>
          <svg
            className="mt-5 h-4 w-4 animate-bounce text-[var(--stage-muted)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>

        <div
          key={`${replayKey}-${direction}-${once}`}
          className="space-y-4 pb-16"
        >
          {[
            { num: "01", title: "Zero zewnętrznego runtime'u", tag: "0 KB" },
            { num: "02", title: "Kierunkowe wejście + miękki blur", tag: "GPU" },
            { num: "03", title: "Tryb once lub powtarzalny", tag: "IO API" },
            { num: "04", title: "Pełny szacunek dla reduced-motion", tag: "A11y" },
          ].map((item, idx) => (
            <ScrollReveal
              key={item.num}
              rootRef={scrollRef}
              direction={direction}
              once={once}
              delayMs={idx * 45}
            >
              <div className="ui-elevation-xs ui-border-gradient flex items-center justify-between rounded-[16px] bg-[var(--stage-card)] p-4">
                <div>
                  <span className="font-mono text-[10px] text-[var(--stage-muted)]">
                    ELEMENT {item.num}
                  </span>
                  <div className="mt-0.5 text-sm font-semibold">{item.title}</div>
                </div>
                <span className="rounded-full border border-[var(--stage-border)] bg-[var(--stage-card-nested)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--stage-muted)]">
                  {item.tag}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ParallaxLayerDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-xl space-y-2.5">
      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--stage-muted)]">
        <span>Scrolluj wewnątrz ramki — 3 niezależne warstwy głębi</span>
        <span>rAF · GPU</span>
      </div>

      <div
        ref={scrollRef}
        className="relative h-[380px] w-full overflow-x-hidden overflow-y-auto rounded-[22px] border border-[var(--stage-border)] bg-[var(--stage-bg)]"
      >
        {/* Scroll runway driving the sticky parallax stage */}
        <div className="relative h-[1000px]">
          <div className="sticky top-0 flex h-[380px] w-full items-center justify-center overflow-hidden p-6">
            {/* Layer 1: Background ambient glow (slow upward drift) */}
            <ParallaxLayer
              scrollContainerRef={scrollRef}
              speed={-55}
              scaleDelta={0.22}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-60 w-60 rounded-full bg-gradient-to-tr from-sky-500/25 via-emerald-500/18 to-transparent blur-3xl" />
            </ParallaxLayer>

            {/* Layer 2: Top-left floating badge (moves up faster) */}
            <ParallaxLayer
              scrollContainerRef={scrollRef}
              speed={-45}
              rotate={-6}
              className="absolute left-6 top-10 z-20"
            >
              <div className="ui-elevation-sm rounded-full border border-sky-500/30 bg-sky-500/15 px-3.5 py-1.5 font-mono text-[11px] font-medium text-sky-400 backdrop-blur-md">
                Tło · speed: -45
              </div>
            </ParallaxLayer>

            {/* Layer 3: Center anchor card (subtle slow lift) */}
            <ParallaxLayer
              scrollContainerRef={scrollRef}
              speed={-10}
              className="relative z-10 w-full max-w-xs"
            >
              <div className="ui-elevation-lg ui-border-gradient rounded-[20px] bg-[var(--stage-card)] p-5 text-center">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted)]">
                  Warstwa bazowa · speed: -10
                </span>
                <div className="mt-1.5 text-base font-semibold tracking-tight">
                  Wielowarstwowa głębia
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--stage-muted)]">
                  Każda warstwa porusza się z inną prędkością, rotacją i skalą
                  bez żadnego layout shiftu.
                </p>
              </div>
            </ParallaxLayer>

            {/* Layer 4: Bottom-right foreground pill (moves down faster) */}
            <ParallaxLayer
              scrollContainerRef={scrollRef}
              speed={50}
              rotate={6}
              scaleDelta={0.1}
              className="absolute bottom-10 right-6 z-20"
            >
              <div className="ui-elevation-md rounded-[12px] border border-emerald-500/30 bg-emerald-500/15 px-3.5 py-2 font-mono text-[11px] font-medium text-emerald-400 backdrop-blur-md">
                Pierwszy plan · +50 · +6°
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MagneticWrapperDemo({ strength }: { strength: number }) {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-8">
        <MagneticWrapper strength={strength}>
          <button
            type="button"
            className="ui-elevation-md rounded-full bg-[var(--stage-fg)] px-6 py-3 text-xs font-semibold text-[var(--stage-bg)] cursor-pointer"
          >
            Porozmawiajmy
          </button>
        </MagneticWrapper>

        <MagneticWrapper strength={strength}>
          <div className="ui-elevation-md ui-border-gradient flex h-20 w-20 flex-col items-center justify-center rounded-[20px] bg-[var(--stage-card)] cursor-pointer">
            <span className="font-mono text-base font-semibold">WS</span>
            <span className="font-mono text-[9px] text-[var(--stage-muted)]">
              120 FPS
            </span>
          </div>
        </MagneticWrapper>

        <MagneticWrapper strength={strength}>
          <div className="ui-elevation-md ui-border-gradient flex items-center gap-3 rounded-[18px] bg-[var(--stage-card)] px-4 py-3 cursor-pointer">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <div className="text-left">
              <div className="text-xs font-semibold">Dostępni na Q2</div>
              <div className="font-mono text-[10px] text-[var(--stage-muted)]">
                2 wolne sloty
              </div>
            </div>
          </div>
        </MagneticWrapper>
      </div>

      <p className="text-xs text-[var(--stage-muted)]">
        Najedź na dowolny element — stabilny hitbox + sprężynowy powrót bez drgań.
      </p>
    </div>
  );
}

export function SmoothScrollDemo({
  damping,
  enabled,
}: {
  damping: number;
  enabled: boolean;
}) {
  const [metrics, setMetrics] = useState<SmoothScrollMetrics>({
    progress: 0,
    velocity: 0,
  });

  const skewDeg = enabled
    ? Math.max(-2.5, Math.min(2.5, metrics.velocity * 0.08))
    : 0;

  return (
    <div className="w-full max-w-lg space-y-2.5">
      {/* Live Inertia Telemetry HUD */}
      <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--stage-border)] bg-[var(--stage-card)] px-3.5 py-2 font-mono text-[11px]">
        <span className="text-[var(--stage-muted)]">
          {enabled ? `Smooth (damping ${damping})` : "Natywny scroll"}
        </span>
        <div className="flex items-center gap-3 tabular-nums">
          <span>v: {Math.abs(metrics.velocity).toFixed(1)} px/f</span>
          <span>{Math.round(metrics.progress * 100)}%</span>
        </div>
      </div>

      <SmoothScroll
        damping={damping}
        enabled={enabled}
        onMetrics={setMetrics}
        className="h-[320px] w-full rounded-[20px] border border-[var(--stage-border)] bg-[var(--stage-bg)] p-4"
      >
        <div className="space-y-3">
          {[
            { num: "01", title: "Tłumienie pędu (Inertia)", desc: "Kółko myszy przestaje skakać co 100 px — zamienia się w płynny poślizg." },
            { num: "02", title: "Telemetria prędkości w rAF", desc: "Karty delikatnie reagują pochyleniem na aktualną prędkość scrolla." },
            { num: "03", title: "Zero zewnętrznego Lenisa", desc: "Cały silnik bezwładności mieści się w ~60 liniach TypeScriptu." },
            { num: "04", title: "Szacunek dla gestów", desc: "Pinch-to-zoom i poziomy scroll trackpada pozostają nietknięte." },
            { num: "05", title: "Automatyczny fallback", desc: "Przy prefers-reduced-motion wraca natychmiast do natywnego przewijania." },
          ].map((item) => (
            <div
              key={item.num}
              style={{
                transform: `skewY(${skewDeg.toFixed(2)}deg)`,
              }}
              className="ui-elevation-xs ui-border-gradient rounded-[14px] bg-[var(--stage-card)] p-4 transition-transform duration-150 will-change-transform"
            >
              <div className="font-mono text-[10px] text-[var(--stage-muted)]">
                SEKCJA {item.num}
              </div>
              <div className="mt-1 text-sm font-semibold">{item.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--stage-muted)]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </SmoothScroll>
    </div>
  );
}
