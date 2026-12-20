"use client";

import { useMemo, useState } from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

const MONTHS_PL = [
  "Styczeń",
  "Luty",
  "Marzec",
  "Kwiecień",
  "Maj",
  "Czerwiec",
  "Lipiec",
  "Sierpień",
  "Wrzesień",
  "Październik",
  "Listopad",
  "Grudzień",
];

const WEEKDAYS_PL = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface DateRangePickerProps {
  mode?: "range" | "single";
  value: DateRange;
  onChange: (value: DateRange) => void;
  accent?: FormAccent;
  className?: string;
}

function sameDay(a: Date | null, b: Date | null) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatPl(date: Date | null) {
  if (!date) return "—";
  return date.toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function DateRangePicker({
  mode = "range",
  value,
  onChange,
  accent = "mono",
  className,
}: DateRangePickerProps) {
  const initialDate = value.start ?? new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [monthDir, setMonthDir] = useState<1 | -1>(1);
  const a = FORM_ACCENT[accent];

  const days = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    // Monday-first offset (0 = Mon ... 6 = Sun)
    const startOffset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<Date | null> = [];

    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewYear, viewMonth, d));
    }
    // Always pad to 42 cells (6 full weeks) so calendar height never jumps between months
    while (cells.length < 42) cells.push(null);
    return cells;
  }, [viewYear, viewMonth]);

  const shiftMonth = (delta: 1 | -1) => {
    setMonthDir(delta);
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const handleSelect = (day: Date) => {
    if (mode === "single") {
      onChange({ start: day, end: null });
      return;
    }

    if (!value.start || (value.start && value.end)) {
      onChange({ start: day, end: null });
    } else if (day < value.start) {
      onChange({ start: day, end: value.start });
    } else {
      onChange({ start: value.start, end: day });
    }
  };

  const effectiveEnd =
    mode === "range" && value.start && !value.end && hoverDate
      ? hoverDate
      : value.end;

  const rangeMin =
    value.start && effectiveEnd
      ? value.start <= effectiveEnd
        ? value.start
        : effectiveEnd
      : value.start;
  const rangeMax =
    value.start && effectiveEnd
      ? value.start <= effectiveEnd
        ? effectiveEnd
        : value.start
      : null;

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-[316px] rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3 select-none",
        className
      )}
    >
      {/* Header */}
      <div className="mb-3 flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          aria-label="Poprzedni miesiąc"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current active:scale-92 dark:hover:bg-white/10 cursor-pointer"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <span className="text-sm font-semibold tracking-tight tabular-nums">
          {MONTHS_PL[viewMonth]} {viewYear}
        </span>

        <button
          type="button"
          onClick={() => shiftMonth(1)}
          aria-label="Następny miesiąc"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current active:scale-92 dark:hover:bg-white/10 cursor-pointer"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Weekdays */}
      <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-medium text-[var(--stage-muted,var(--foreground-muted))]">
        {WEEKDAYS_PL.map((wd) => (
          <div key={wd} className="py-1">
            {wd}
          </div>
        ))}
      </div>

      {/* Days Grid — smooth directional enter on month switch */}
      <div
        key={`${viewYear}-${viewMonth}`}
        style={
          {
            "--ui-x": `${monthDir * 14}px`,
            "--ui-y": "0px",
            "--ui-blur": "0px",
            "--ui-duration": "240ms",
          } as React.CSSProperties
        }
        className="ui-fade-in grid grid-cols-7 gap-y-1"
      >
        {days.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} className="h-9" />;

          const isStart = sameDay(day, rangeMin);
          const isEnd = sameDay(day, rangeMax);
          const isEndpoint = isStart || isEnd;
          const inRange =
            mode === "range" &&
            rangeMin &&
            rangeMax &&
            day > rangeMin &&
            day < rangeMax;

          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => handleSelect(day)}
              onMouseEnter={() => setHoverDate(day)}
              onMouseLeave={() => setHoverDate(null)}
              className={cn(
                "relative flex h-9 w-full items-center justify-center font-mono text-xs tabular-nums transition-colors cursor-pointer",
                isEndpoint && cn("rounded-[8px] font-semibold", a.bg),
                inRange && cn(a.softBg, "rounded-none"),
                !isEndpoint &&
                  !inRange &&
                  "rounded-[8px] hover:bg-zinc-950/6 dark:hover:bg-white/10"
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      {/* Footer readout — Concentric: outer 20px - 12px = 8px */}
      <div className="mt-3 flex items-center justify-between rounded-[8px] bg-[var(--stage-card-nested,var(--surface-muted))] px-3 py-2 text-[11px] tabular-nums">
        <span className="text-[var(--stage-muted,var(--foreground-muted))]">
          {mode === "range" ? "Zakres:" : "Wybrana data:"}
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          {mode === "range" ? (
            <>
              <span>{formatPl(value.start)}</span>
              <svg
                className="h-3 w-3 text-[var(--stage-muted,var(--foreground-muted))]"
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
              <span>{formatPl(value.end)}</span>
            </>
          ) : (
            formatPl(value.start)
          )}
        </span>
      </div>
    </div>
  );
}
