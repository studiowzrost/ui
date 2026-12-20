"use client";

import { cn } from "@/lib/cn";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export interface OdometerCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  className?: string;
}

export function OdometerCounter({
  value,
  prefix = "",
  suffix = "",
  locale = "pl-PL",
  className,
}: OdometerCounterProps) {
  const formatted = value.toLocaleString(locale);
  const chars = formatted.split("");

  return (
    <span
      aria-label={`${prefix}${formatted}${suffix}`}
      className={cn(
        "inline-flex items-baseline font-semibold tracking-tight tabular-nums",
        className
      )}
    >
      {prefix && <span className="mr-1">{prefix}</span>}

      {chars.map((char, idx) => {
        const isDigit = /\d/.test(char);
        if (!isDigit) {
          return (
            <span key={`sep-${idx}`} className="inline-block whitespace-pre">
              {char}
            </span>
          );
        }

        const digit = Number(char);
        return (
          <span
            key={`col-${chars.length - idx}`}
            aria-hidden="true"
            className="relative inline-block h-[1.12em] overflow-hidden align-bottom"
          >
            <span
              style={{
                transform: `translate3d(0, -${digit * 10}%, 0)`,
                transitionDelay: `${(chars.length - 1 - idx) * 28}ms`,
              }}
              className="flex flex-col transition-transform duration-650 ease-[var(--ui-ease-out-expo)] will-change-transform"
            >
              {DIGITS.map((d) => (
                <span
                  key={d}
                  className="flex h-[1.12em] items-center justify-center leading-none"
                >
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}

      {suffix && <span className="ml-1">{suffix}</span>}
    </span>
  );
}
