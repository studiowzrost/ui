"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface OnboardingStep {
  id: string;
  title: string;
  desc: string;
  cta: string;
  done: boolean;
}

const INITIAL_STEPS: OnboardingStep[] = [
  {
    id: "s1",
    title: "Skonfiguruj przestrzeń roboczą",
    desc: "Dodaj nazwę firmy, logo i własną domenę dla zespołu.",
    cta: "Oznacz jako gotowe",
    done: true,
  },
  {
    id: "s2",
    title: "Zaimportuj bazę kontaktów",
    desc: "Wrzuć plik CSV lub podepnij istniejący CRM jednym kliknięciem.",
    cta: "Symuluj import",
    done: false,
  },
  {
    id: "s3",
    title: "Zaproś członków zespołu",
    desc: "Przydziel role sprzedażowe i ustaw uprawnienia pipeline'u.",
    cta: "Wyślij zaproszenia",
    done: false,
  },
  {
    id: "s4",
    title: "Podłącz powiadomienia Slack / Webhook",
    desc: "Otrzymuj natychmiastowe alerty o wygranych dealach.",
    cta: "Połącz webhook",
    done: false,
  },
];

export function OnboardingChecklist({ className }: { className?: string }) {
  const [steps, setSteps] = useState<OnboardingStep[]>(INITIAL_STEPS);
  const [openId, setOpenId] = useState<string>("s2");
  const [minimized, setMinimized] = useState(false);

  const completed = steps.filter((s) => s.done).length;
  const pct = Math.round((completed / steps.length) * 100);
  const allDone = completed === steps.length;

  const radius = 15;
  const circumference = 2 * Math.PI * radius;

  const toggleDone = (id: string) => {
    setSteps((prev) => {
      const next = prev.map((s) =>
        s.id === id ? { ...s, done: !s.done } : s
      );
      const nextUndone = next.find((s) => !s.done);
      if (nextUndone) setOpenId(nextUndone.id);
      return next;
    });
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className={cn(
          "ui-elevation-md ui-border-gradient inline-flex items-center gap-3 rounded-full bg-[var(--stage-card,var(--surface))] py-2 pl-2.5 pr-4 text-xs font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer",
          className
        )}
      >
        <svg className="h-7 w-7 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" />
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - pct / 100)}
            className="transition-[stroke-dashoffset] duration-400 ease-[var(--ui-ease-out-expo)]"
          />
        </svg>
        <span>
          Wdrożenie konta · <span className="font-mono tabular-nums">{pct}%</span>
        </span>
      </button>
    );
  }

  return (
    /* Concentric: outer 20px - 12px padding = 8px inner */
    <div
      className={cn(
        "ui-elevation-md ui-border-gradient w-full max-w-md rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3",
        className
      )}
    >
      {/* Header with Circular Progress Ring */}
      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center">
            <svg className="h-10 w-10 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" />
              <circle
                cx="18"
                cy="18"
                r={radius}
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - pct / 100)}
                className="transition-[stroke-dashoffset] duration-450 ease-[var(--ui-ease-out-expo)]"
              />
            </svg>
            <span className="absolute font-mono text-[10px] font-semibold tabular-nums">
              {completed}/{steps.length}
            </span>
          </div>

          <div>
            <div className="text-sm font-semibold">
              {allDone ? "Konto gotowe do pracy!" : "Pierwsze kroki w SaaS"}
            </div>
            <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
              {allDone
                ? "Ukończono 100% konfiguracji."
                : `Ukończono ${pct}% — kliknij krok, aby rozwinąć`}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Zwiń do pigułki"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current dark:hover:bg-white/10 cursor-pointer"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M5 12h14" />
          </svg>
        </button>
      </div>

      {/* Expandable Steps */}
      <div className="space-y-1.5">
        {steps.map((step) => {
          const isOpen = openId === step.id;
          return (
            <div
              key={step.id}
              className={cn(
                "rounded-[10px] border transition-colors duration-200",
                isOpen
                  ? "border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70"
                  : "border-transparent hover:bg-zinc-950/[0.03] dark:hover:bg-white/[0.04]"
              )}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? "" : step.id)}
                className="flex w-full items-center gap-2.5 p-2.5 text-left cursor-pointer"
              >
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleDone(step.id);
                  }}
                  className={cn(
                    "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                    step.done
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-[var(--stage-border,var(--border))]"
                  )}
                >
                  {step.done && (
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </span>
                <span
                  className={cn(
                    "flex-1 text-xs font-medium",
                    step.done && "line-through text-[var(--stage-muted,var(--foreground-muted))]"
                  )}
                >
                  {step.title}
                </span>
              </button>

              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-260 ease-[var(--ui-ease-out-expo)]",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="px-2.5 pb-3 pl-10">
                    <p className="text-[11px] leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
                      {step.desc}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleDone(step.id)}
                      className="mt-2.5 inline-flex h-8 items-center rounded-[8px] bg-[var(--stage-fg,var(--foreground))] px-3 text-[11px] font-semibold text-[var(--stage-bg,var(--background))] transition-[transform,scale] duration-150 active:scale-[0.97] cursor-pointer"
                    >
                      {step.done ? "Cofnij ukończenie" : step.cta}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
