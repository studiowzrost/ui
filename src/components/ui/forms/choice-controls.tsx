"use client";

import { useId } from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

export interface AnimatedCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  accent?: FormAccent;
  disabled?: boolean;
  className?: string;
}

export function AnimatedCheckbox({
  checked,
  onChange,
  label,
  description,
  accent = "mono",
  disabled = false,
  className,
}: AnimatedCheckboxProps) {
  const id = useId();
  const a = FORM_ACCENT[accent];

  return (
    <label
      htmlFor={id}
      className={cn(
        "group flex min-h-11 items-start gap-3 rounded-xl px-2 py-2 transition-colors select-none",
        disabled
          ? "cursor-not-allowed opacity-50"
          : "cursor-pointer hover:bg-zinc-950/4 dark:hover:bg-white/[0.04]",
        className
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />

      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border transition-[background-color,border-color,transform] duration-200 ease-[var(--ui-ease-out-expo)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-current group-active:scale-90",
          checked
            ? cn(a.border, a.bg)
            : "border-zinc-400/60 bg-[var(--stage-card,var(--surface))] dark:border-zinc-600"
        )}
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M5 13l4 4L19 7"
            style={{
              strokeDasharray: 24,
              strokeDashoffset: checked ? 0 : 24,
              transition: "stroke-dashoffset 240ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </svg>
      </span>

      <span className="min-w-0">
        <span className="block text-sm font-medium leading-snug">{label}</span>
        {description && (
          <span className="mt-0.5 block text-xs text-[var(--stage-muted,var(--foreground-muted))]">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface AnimatedRadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioOption[];
  accent?: FormAccent;
  className?: string;
}

export function AnimatedRadioGroup({
  name,
  value,
  onChange,
  options,
  accent = "mono",
  className,
}: AnimatedRadioGroupProps) {
  const a = FORM_ACCENT[accent];

  return (
    <div role="radiogroup" className={cn("space-y-1.5", className)}>
      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <label
            key={opt.value}
            className={cn(
              "group flex min-h-11 items-start gap-3 rounded-[14px] border px-3.5 py-2.5 transition-[background-color,border-color] duration-200 cursor-pointer select-none",
              selected
                ? cn(a.border, a.softBg)
                : "border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] hover:border-zinc-400/50 dark:hover:border-zinc-600"
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={selected}
              onChange={() => onChange(opt.value)}
              className="peer sr-only"
            />

            <span
              aria-hidden="true"
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-current",
                selected
                  ? a.border
                  : "border-zinc-400/60 dark:border-zinc-600"
              )}
            >
              <span
                className={cn(
                  "h-2.5 w-2.5 rounded-full transition-transform duration-300 ease-[var(--ui-ease-spring)]",
                  a.dot,
                  selected ? "scale-100" : "scale-0"
                )}
              />
            </span>

            <span className="min-w-0">
              <span className="block text-sm font-medium leading-snug">
                {opt.label}
              </span>
              {opt.description && (
                <span className="mt-0.5 block text-xs text-[var(--stage-muted,var(--foreground-muted))]">
                  {opt.description}
                </span>
              )}
            </span>
          </label>
        );
      })}
    </div>
  );
}
