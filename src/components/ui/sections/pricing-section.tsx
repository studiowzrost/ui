"use client";

import { useState } from "react";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import { SpotlightCard } from "@/components/ui/cards/spotlight-card";
import { ShimmerButton } from "@/components/ui/buttons/shimmer-button";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { Typography } from "@/components/ui/foundations/typography";
import { cn } from "@/lib/cn";

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  featured?: boolean;
  cta: string;
  features: string[];
}

const PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Dla mniejszych stron i szybkiego startu projektu.",
    monthly: 490,
    yearly: 390,
    cta: "Wybierz Starter",
    features: [
      "Kompletna skala typografii i cieni",
      "25+ podstawowych komponentów",
      "Motywy Light / Dark",
      "Aktualizacje przez 6 miesięcy",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    description: "Najczęstszy wybór dla agencji i zespołów produktowych.",
    monthly: 1290,
    yearly: 990,
    featured: true,
    cta: "Wybierz Growth",
    features: [
      "Wszystko z planu Starter",
      "Pełna biblioteka 80+ komponentów i sekcji",
      "Gesty 1:1 na mobile (/gestures)",
      "Dożywotnie aktualizacje i wsparcie",
    ],
  },
  {
    id: "enterprise",
    name: "Studio / Team",
    description: "Nielimitowane projekty klienckie i dedykowany design system.",
    monthly: 2990,
    yearly: 2390,
    cta: "Porozmawiajmy",
    features: [
      "Licencja dla całego zespołu",
      "Dedykowane sekcje pod markę klienta",
      "Audyt Core Web Vitals (99/100)",
      "Priorytetowy kanał Slack",
    ],
  },
];

export function PricingSection({ className }: { className?: string }) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const isYearly = billing === "yearly";

  return (
    <section
      className={cn(
        "flex min-h-[560px] w-full flex-col items-center justify-center bg-[var(--stage-bg,var(--background))] px-6 py-12 sm:px-10",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <Typography variant="eyebrow" muted>
          Przejrzysty cennik
        </Typography>
        <Typography variant="h2" className="mt-2 text-center">
          Wybierz plan dopasowany do skali projektów.
        </Typography>

        {/* Billing Toggle with sliding pill */}
        <div className="mt-6 inline-flex items-center rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] p-1">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-240 cursor-pointer",
              !isYearly
                ? "bg-[var(--stage-card,var(--surface))] text-[var(--stage-fg,var(--foreground))] shadow-xs"
                : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
            )}
          >
            Miesięcznie
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-240 cursor-pointer",
              isYearly
                ? "bg-[var(--stage-card,var(--surface))] text-[var(--stage-fg,var(--foreground))] shadow-xs"
                : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
            )}
          >
            <span>Rocznie</span>
            <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
              -20%
            </span>
          </button>
        </div>

        {/* 3-Tier Cards */}
        <div className="mt-8 grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = isYearly ? plan.yearly : plan.monthly;
            const inner = (
              <div className="flex h-full flex-col justify-between p-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
                        Polecany
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                    {plan.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <OdometerCounter
                      value={price}
                      suffix="zł"
                      className="text-3xl"
                    />
                    <span className="text-xs text-[var(--stage-muted,var(--foreground-muted))]">
                      / mies.
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-[var(--stage-border,var(--border))] pt-5 text-xs">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <svg
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-[var(--stage-fg,var(--foreground))]/90">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  {plan.featured ? (
                    <ShimmerButton variant="obsidian" className="w-full">
                      {plan.cta}
                    </ShimmerButton>
                  ) : (
                    <PrimaryButton variant="outline" className="w-full">
                      {plan.cta}
                    </PrimaryButton>
                  )}
                </div>
              </div>
            );

            return plan.featured ? (
              <SpotlightCard
                key={plan.id}
                tone="emerald"
                className="ring-1 ring-emerald-500/35"
              >
                {inner}
              </SpotlightCard>
            ) : (
              <div
                key={plan.id}
                className="ui-elevation-xs ui-border-gradient rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
