"use client";

import { useState } from "react";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

type PlanKey = "starter" | "pro" | "enterprise";

interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  pro: string | boolean;
  enterprise: string | boolean;
}

const ROWS: ComparisonRow[] = [
  {
    feature: "Komponenty UI (0 zależności)",
    starter: "25+",
    pro: "80+",
    enterprise: "80+ & Custom",
  },
  {
    feature: "Płynna typografia + Light/Dark",
    starter: true,
    pro: true,
    enterprise: true,
  },
  {
    feature: "Koncentryczne zaokrąglenia i cienie",
    starter: true,
    pro: true,
    enterprise: true,
  },
  {
    feature: "Gesty 1:1 mobile (/gestures)",
    starter: false,
    pro: true,
    enterprise: true,
  },
  {
    feature: "Gotowe sekcje sprzedażowe (Hero, Cennik)",
    starter: "Podstawowe",
    pro: "Wszystkie",
    enterprise: "Wszystkie + Dedykowane",
  },
  {
    feature: "Audyt Core Web Vitals (99/100)",
    starter: false,
    pro: "Checklista",
    enterprise: "Pełny audyt 1:1",
  },
  {
    feature: "Projekty klienckie",
    starter: "Do 3",
    pro: "Bez limitu",
    enterprise: "Cały zespół",
  },
  {
    feature: "Wsparcie i code review",
    starter: "E-mail",
    pro: "Priorytetowe",
    enterprise: "Dedykowany Slack",
  },
];

function CellValue({ val }: { val: string | boolean }) {
  if (val === true) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 13l4 4L19 7" />
        </svg>
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="text-[var(--stage-muted,var(--foreground-muted))]/40">
        —
      </span>
    );
  }
  return <span className="font-medium tabular-nums">{val}</span>;
}

export function ComparisonTableSection({ className }: { className?: string }) {
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>("pro");

  const plans: { key: PlanKey; label: string; price: string }[] = [
    { key: "starter", label: "Starter", price: "390 zł" },
    { key: "pro", label: "Growth", price: "990 zł" },
    { key: "enterprise", label: "Studio", price: "2 390 zł" },
  ];

  return (
    <section
      className={cn(
        "flex h-[560px] w-full flex-col bg-[var(--stage-bg,var(--background))] px-6 py-8 sm:px-10",
        className
      )}
    >
      <div className="mx-auto mb-5 flex w-full max-w-4xl flex-wrap items-end justify-between gap-3">
        <div>
          <Typography variant="eyebrow" muted>
            Porównanie planów
          </Typography>
          <Typography variant="h3" className="mt-1">
            Przewiń tabelę i kliknij kolumnę, aby ją wyróżnić.
          </Typography>
        </div>
        <span className="font-mono text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
          Sticky Header + Highlight
        </span>
      </div>

      {/* Scrollable Table Container with Sticky Header */}
      <div className="ui-border-gradient mx-auto flex-1 w-full max-w-4xl overflow-auto rounded-[20px] bg-[var(--stage-card,var(--surface))] shadow-xs">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead className="sticky top-0 z-20 border-b border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/92 backdrop-blur-md">
            <tr>
              <th className="w-[38%] px-5 py-4 font-semibold text-[var(--stage-muted,var(--foreground-muted))]">
                Funkcjonalność
              </th>
              {plans.map((plan) => {
                const active = selectedPlan === plan.key;
                return (
                  <th key={plan.key} className="w-[20.6%] p-2 text-center">
                    <button
                      type="button"
                      onClick={() => setSelectedPlan(plan.key)}
                      className={cn(
                        "flex w-full flex-col items-center rounded-[12px] px-3 py-2.5 transition-colors cursor-pointer",
                        active
                          ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                          : "hover:bg-zinc-950/5 dark:hover:bg-white/8"
                      )}
                    >
                      <span className="text-xs font-semibold">{plan.label}</span>
                      <span
                        className={cn(
                          "mt-0.5 font-mono text-[10px] tabular-nums",
                          active
                            ? "opacity-80"
                            : "text-[var(--stage-muted,var(--foreground-muted))]"
                        )}
                      >
                        {plan.price} / mies.
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--stage-border,var(--border))]">
            {ROWS.map((row) => (
              <tr key={row.feature}>
                <td className="px-5 py-4 font-medium text-[var(--stage-fg,var(--foreground))]">
                  {row.feature}
                </td>
                {(["starter", "pro", "enterprise"] as const).map((key) => {
                  const active = selectedPlan === key;
                  return (
                    <td
                      key={key}
                      className={cn(
                        "px-4 py-4 text-center transition-colors duration-200",
                        active && "bg-zinc-950/[0.04] dark:bg-white/[0.045]"
                      )}
                    >
                      <CellValue val={row[key]} />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
