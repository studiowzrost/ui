"use client";

import { useEffect, useState } from "react";
import {
  Typography,
  type TypographyVariant,
} from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

interface SpecimenRow {
  variant: TypographyVariant;
  token: string;
  range: string;
  lineHeight: string;
  tracking: string;
  sample: string;
}

const SPECIMEN_ROWS: SpecimenRow[] = [
  {
    variant: "display",
    token: "--type-display",
    range: "40 → 72px",
    lineHeight: "1.04",
    tracking: "-0.035em",
    sample: "Projektujemy strony, które sprzedają.",
  },
  {
    variant: "h1",
    token: "--type-h1",
    range: "32 → 52px",
    lineHeight: "1.08",
    tracking: "-0.03em",
    sample: "System komponentów bez zbędnego balastu.",
  },
  {
    variant: "h2",
    token: "--type-h2",
    range: "26 → 38px",
    lineHeight: "1.15",
    tracking: "-0.025em",
    sample: "Czysta hierarchia i płynny rytm czytania.",
  },
  {
    variant: "h3",
    token: "--type-h3",
    range: "20 → 26px",
    lineHeight: "1.24",
    tracking: "-0.018em",
    sample: "Dopracowane detale budują zaufanie marki.",
  },
  {
    variant: "h4",
    token: "--type-h4",
    range: "17 → 20px",
    lineHeight: "1.32",
    tracking: "-0.012em",
    sample: "Nagłówek sekcji lub karty funkcyjnej",
  },
  {
    variant: "lead",
    token: "--type-lead",
    range: "17 → 20px",
    lineHeight: "1.55",
    tracking: "-0.006em",
    sample:
      "Lead wprowadza odbiorcę w treść sekcji. Ograniczony do 60ch i wyrównany przez text-wrap: pretty, aby uniknąć sierot na końcu akapitu.",
  },
  {
    variant: "body",
    token: "--type-body",
    range: "16px",
    lineHeight: "1.60",
    tracking: "0",
    sample:
      "Tekst główny (1rem) z bezjednostkową interlinią 1.6 oraz szerokością linii ograniczoną do 65ch. Czytelny na każdym ekranie, w pełni skalowalny przy powiększeniu przeglądarki do 200%.",
  },
  {
    variant: "body-sm",
    token: "--type-body-sm",
    range: "14px",
    lineHeight: "1.55",
    tracking: "0",
    sample:
      "Tekst pomocniczy do opisów kart, podpowiedzi formularzy i metadanych.",
  },
  {
    variant: "eyebrow",
    token: "--type-eyebrow",
    range: "12px",
    lineHeight: "1.30",
    tracking: "+0.08em",
    sample: "WZROST STUDIO • DESIGN SYSTEM",
  },
  {
    variant: "label",
    token: "--type-label",
    range: "13px",
    lineHeight: "1.35",
    tracking: "-0.004em",
    sample: "Etykieta przycisku lub pola formularza",
  },
  {
    variant: "caption",
    token: "--type-caption",
    range: "12px",
    lineHeight: "1.40",
    tracking: "+0.01em",
    sample: "Ostatnia aktualizacja: dzisiaj, 11:50 • Czas czytania: 3 min",
  },
  {
    variant: "metric",
    token: "--type-metric",
    range: "28 → 44px",
    lineHeight: "1.05",
    tracking: "-0.03em",
    sample: "128 450,00 zł",
  },
];

function TabularNumsDemo() {
  const [tick, setTick] = useState(14289);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((v) => v + 137);
    }, 110);
    return () => window.clearInterval(id);
  }, []);

  const formatted = (tick / 100).toLocaleString("pl-PL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const rows = [
    { label: "Konwersja landing page", value: "4,82%", delta: "+0,64%" },
    { label: "Średni przychód / klient", value: "12 490,00 zł", delta: "+18,2%" },
    { label: "Czas ładowania (LCP)", value: "0,74 s", delta: "-0,31 s" },
  ];

  return (
    <div className="w-full max-w-2xl space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/30 bg-[var(--stage-card)] p-5">
          <Typography variant="eyebrow" className="text-emerald-500">
            tabular-nums (Włączone)
          </Typography>
          <div className="mt-2 font-sans text-3xl font-semibold tracking-tight tabular-nums">
            {formatted} zł
          </div>
          <Typography variant="caption" muted className="mt-1.5 block">
            Każda cyfra ma stałą szerokość — zero drgania licznika w poziomie.
          </Typography>
        </div>

        <div className="rounded-2xl border border-[var(--stage-border)] bg-[var(--stage-card)] p-5">
          <Typography variant="eyebrow" muted>
            Domyślne (proportional)
          </Typography>
          <div className="mt-2 font-sans text-3xl font-semibold tracking-tight">
            {formatted} zł
          </div>
          <Typography variant="caption" muted className="mt-1.5 block">
            Cyfry 1 i 8 mają różną szerokość — etykieta „zł” pływa na boki.
          </Typography>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--stage-border)] bg-[var(--stage-card)]">
        <div className="border-b border-[var(--stage-border)] px-4 py-2.5">
          <Typography variant="label" muted>
            Wyrównanie kolumn liczbowych w tabeli
          </Typography>
        </div>
        <div className="divide-y divide-[var(--stage-border)]">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
            >
              <span className="text-[var(--stage-muted)]">{row.label}</span>
              <div className="flex items-center gap-4 tabular-nums">
                <span className="font-medium">{row.value}</span>
                <span className="w-16 text-right font-mono text-xs text-emerald-500">
                  {row.delta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TypographySpecimen({
  mode,
  showSpecs,
  align,
}: {
  mode: "scale" | "editorial" | "tabular";
  showSpecs: boolean;
  align: "left" | "center";
}) {
  if (mode === "tabular") {
    return <TabularNumsDemo />;
  }

  if (mode === "editorial") {
    return (
      <article
        className={cn(
          "w-full max-w-2xl space-y-5 py-2",
          align === "center" && "flex flex-col items-center text-center"
        )}
      >
        <Typography variant="eyebrow" muted>
          Wzrost Studio • Case Study 2026
        </Typography>
        <Typography variant="display">
          Szybkie strony z wyczuciem detalu.
        </Typography>
        <Typography variant="lead" muted>
          Spójna skala typograficzna sprawia, że każdy projekt wygląda na
          dopracowany jeszcze zanim dodasz pierwszą animację.
        </Typography>

        <div
          className={cn(
            "grid w-full grid-cols-3 gap-3 pt-2",
            align === "center" && "text-center"
          )}
        >
          {[
            { value: "99", unit: "/100", label: "Lighthouse" },
            { value: "0,6s", unit: "", label: "LCP" },
            { value: "+42%", unit: "", label: "Konwersja" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-[var(--stage-border)] bg-[var(--stage-card)] p-4"
            >
              <Typography variant="metric">
                {kpi.value}
                <span className="text-base font-normal text-[var(--stage-muted)]">
                  {kpi.unit}
                </span>
              </Typography>
              <Typography variant="caption" muted className="mt-1 block">
                {kpi.label}
              </Typography>
            </div>
          ))}
        </div>

        <div
          className={cn(
            "space-y-3 pt-2",
            align === "center" && "flex flex-col items-center"
          )}
        >
          <Typography variant="h3">
            Dlaczego płynna skala zamiast sztywnych breakpointów?
          </Typography>
          <Typography variant="body" muted>
            Dzięki połączeniu jednostek <code>rem</code> i <code>vw</code> w
            funkcji <code>clamp()</code> nagłówki płynnie dopasowują się między
            telefonem a dużym monitorem, a jednocześnie nadal skalują się
            poprawnie, gdy użytkownik powiększy tekst w przeglądarce.
          </Typography>
        </div>
      </article>
    );
  }

  return (
    <div className="w-full max-w-3xl divide-y divide-[var(--stage-border)]">
      {SPECIMEN_ROWS.map((row) => (
        <div
          key={row.variant}
          className={cn(
            "py-4 first:pt-0 last:pb-0",
            align === "center" && "flex flex-col items-center text-center"
          )}
        >
          {showSpecs && (
            <div className="mb-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[var(--stage-muted)]">
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[var(--stage-fg)] ring-1 ring-[var(--stage-border)]">
                .{`type-${row.variant}`}
              </span>
              <span>{row.range}</span>
              <span>•</span>
              <span>lh {row.lineHeight}</span>
              <span>•</span>
              <span>ls {row.tracking}</span>
            </div>
          )}
          <Typography variant={row.variant}>{row.sample}</Typography>
        </div>
      ))}
    </div>
  );
}
