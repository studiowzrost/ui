"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

export interface WizardStep {
  id: string;
  title: string;
  description?: string;
  content: ReactNode;
  /** Return false to block advancing to the next step / submitting */
  validate?: () => boolean;
}

export interface MultiStepWizardProps {
  steps: WizardStep[];
  accent?: FormAccent;
  onComplete?: () => void;
  className?: string;
}

export function MultiStepWizard({
  steps,
  accent = "mono",
  onComplete,
  className,
}: MultiStepWizardProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [completed, setCompleted] = useState(false);
  const a = FORM_ACCENT[accent];

  const isFirst = index === 0;
  const isLast = index === steps.length - 1;
  const progress = completed
    ? 100
    : Math.round(((index + 1) / steps.length) * 100);

  const goTo = (nextIdx: number) => {
    setDirection(nextIdx >= index ? 1 : -1);
    setIndex(nextIdx);
  };

  const handleNext = () => {
    if (currentStep?.validate && !currentStep.validate()) {
      return;
    }
    if (isLast) {
      setCompleted(true);
      onComplete?.();
    } else {
      goTo(index + 1);
    }
  };

  const handleReset = () => {
    setCompleted(false);
    setDirection(-1);
    setIndex(0);
  };

  const currentStep = steps[index];

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-md rounded-[20px] bg-[var(--stage-card,var(--surface))] p-4",
        className
      )}
    >
      {/* Top Progress Header */}
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-[var(--stage-muted,var(--foreground-muted))]">
            {completed
              ? "Gotowe"
              : `Krok ${index + 1} z ${steps.length}`}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
            {progress}%
          </span>
        </div>

        {/* Continuous Progress Bar */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-300/60 dark:bg-zinc-700/60">
          <div
            style={{ width: `${progress}%` }}
            className={cn(
              "h-full rounded-full transition-[width] duration-360 ease-[var(--ui-ease-out-expo)]",
              completed ? "bg-emerald-500" : a.dot
            )}
          />
        </div>

        {/* Step Pills */}
        <div className="mt-3 flex items-center gap-1.5">
          {steps.map((step, i) => {
            const done = completed || i < index;
            const active = !completed && i === index;
            return (
              <button
                key={step.id}
                type="button"
                disabled={i > index && !completed}
                onClick={() => !completed && i < index && goTo(i)}
                className={cn(
                  "flex-1 truncate rounded-[8px] px-2 py-1 text-[11px] font-medium transition-colors",
                  active && cn(a.softBg, "text-[var(--stage-fg,var(--foreground))]"),
                  done &&
                    "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current cursor-pointer",
                  !active &&
                    !done &&
                    "text-[var(--stage-muted,var(--foreground-muted))]/50 cursor-default"
                )}
              >
                {i + 1}. {step.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Content with Directional Slide */}
      <div className="min-h-[168px] overflow-hidden">
        {completed ? (
          <div className="ui-state-enter flex flex-col items-center justify-center py-6 text-center">
            <svg
              className="h-10 w-10 text-emerald-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" className="ui-ring-path" />
              <path
                d="M8 12.5l2.7 2.7L16.5 9.5"
                className="ui-check-path"
                style={{ animationDelay: "220ms" }}
              />
            </svg>
            <h4 className="mt-3 text-base font-semibold tracking-tight">
              Brief wysłany!
            </h4>
            <p className="mt-1 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
              Odezwiemy się z propozycją terminu w ciągu 24h.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 rounded-full border border-[var(--stage-border,var(--border))] px-4 py-1.5 text-xs font-medium transition-colors hover:bg-zinc-950/5 dark:hover:bg-white/10 cursor-pointer"
            >
              Wypełnij ponownie
            </button>
          </div>
        ) : (
          <div
            key={currentStep.id}
            style={
              {
                "--ui-x": `${direction * 24}px`,
                "--ui-y": "0px",
                "--ui-blur": "3px",
                "--ui-duration": "300ms",
              } as CSSProperties
            }
            className="ui-fade-in"
          >
            <h4 className="text-sm font-semibold tracking-tight">
              {currentStep.title}
            </h4>
            {currentStep.description && (
              <p className="mt-0.5 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
                {currentStep.description}
              </p>
            )}
            <div className="mt-3.5">{currentStep.content}</div>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      {!completed && (
        <div className="mt-4 flex items-center justify-between border-t border-[var(--stage-border,var(--border))] pt-3">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => goTo(index - 1)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-[10px] px-3 text-xs font-medium text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current disabled:pointer-events-none disabled:opacity-35 dark:hover:bg-white/8 cursor-pointer"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m11 18-6-6 6-6" />
            </svg>
            <span>Wstecz</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className={cn(
              "inline-flex min-h-10 items-center gap-1.5 rounded-[10px] px-4 text-xs font-medium transition-transform active:scale-[0.97] cursor-pointer",
              a.bg
            )}
          >
            <span>{isLast ? "Wyślij brief" : "Dalej"}</span>
            {!isLast && (
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
