"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface CalendarEvent {
  id: string;
  title: string;
  client: string;
  dayIdx: number; // 0 = Pn .. 4 = Pt
  startHour: number; // 9..15
  duration: number; // hours
  tone: "emerald" | "sky" | "amber";
}

const DAYS = ["Pn 22", "Wt 23", "Śr 24", "Cz 25", "Pt 26"];
const HOURS = [9, 10, 11, 12, 13, 14, 15];

const INITIAL_EVENTS: CalendarEvent[] = [
  { id: "e1", title: "Discovery Call", client: "Kinetic AI", dayIdx: 0, startHour: 10, duration: 1.5, tone: "sky" },
  { id: "e2", title: "Prezentacja UI", client: "NordicPay", dayIdx: 1, startHour: 11, duration: 2, tone: "emerald" },
  { id: "e3", title: "Review sprintu", client: "Wewnętrzne", dayIdx: 2, startHour: 13, duration: 1, tone: "amber" },
  { id: "e4", title: "Negocjacje umowy", client: "Veloce", dayIdx: 3, startHour: 10, duration: 1.5, tone: "emerald" },
  { id: "e5", title: "Demo Kanban CRM", client: "Lumina", dayIdx: 4, startHour: 12, duration: 1.5, tone: "sky" },
];

const TONE_CLASSES: Record<CalendarEvent["tone"], string> = {
  emerald: "border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  sky: "border-sky-500/35 bg-sky-500/15 text-sky-700 dark:text-sky-300",
  amber: "border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300",
};

export function ScheduleWeekGrid({ className }: { className?: string }) {
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [selectedId, setSelectedId] = useState<string | null>("e2");

  const selected = events.find((e) => e.id === selectedId) ?? null;

  const addQuickSlot = () => {
    const next: CalendarEvent = {
      id: `e-${Date.now()}`,
      title: "Quick Sync",
      client: "Nowy lead",
      dayIdx: events.length % 5,
      startHour: 9 + (events.length % 5),
      duration: 1,
      tone: "amber",
    };
    setEvents((prev) => [...prev, next]);
    setSelectedId(next.id);
  };

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-3xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-4",
        className
      )}
    >
      {/* Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold">Harmonogram · Grudzień 2026</div>
          <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
            Kliknij blok spotkania, aby podejrzeć szczegóły
          </div>
        </div>
        <button
          type="button"
          onClick={addQuickSlot}
          className="h-8 rounded-full bg-[var(--stage-fg,var(--foreground))] px-3 text-[11px] font-semibold text-[var(--stage-bg,var(--background))] transition-[transform,scale] duration-150 active:scale-[0.97] cursor-pointer"
        >
          + Dodaj slot
        </button>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[540px]">
          <div className="grid grid-cols-[44px_repeat(5,1fr)] border-b border-[var(--stage-border,var(--border))] pb-2 text-center font-mono text-[10px] font-semibold text-[var(--stage-muted,var(--foreground-muted))]">
            <span />
            {DAYS.map((d, idx) => (
              <span
                key={d}
                className={cn(
                  idx === 1 && "text-[var(--stage-fg,var(--foreground))]"
                )}
              >
                {d}
              </span>
            ))}
          </div>

          <div className="relative grid grid-cols-[44px_repeat(5,1fr)]">
            {/* Current Time Line (~11:30) */}
            <div
              aria-hidden="true"
              style={{ top: `${2.5 * 44}px` }}
              className="pointer-events-none absolute inset-x-0 left-[44px] z-20 flex items-center"
            >
              <span className="-ml-1 h-2 w-2 rounded-full bg-rose-500" />
              <span className="h-[1.5px] flex-1 bg-rose-500/80" />
            </div>

            {/* Hours rail */}
            <div>
              {HOURS.map((h) => (
                <div
                  key={h}
                  className="flex h-[44px] items-start justify-end pr-2 pt-1 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]"
                >
                  {h}:00
                </div>
              ))}
            </div>

            {/* Day columns */}
            {DAYS.map((day, dIdx) => (
              <div
                key={day}
                className="relative border-l border-[var(--stage-border,var(--border))]"
              >
                {HOURS.map((h) => (
                  <div
                    key={h}
                    className="h-[44px] border-b border-dashed border-[var(--stage-border,var(--border))]/60"
                  />
                ))}

                {events
                  .filter((ev) => ev.dayIdx === dIdx)
                  .map((ev) => {
                    const top = (ev.startHour - 9) * 44 + 2;
                    const height = ev.duration * 44 - 4;
                    const active = selectedId === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setSelectedId(ev.id)}
                        style={{ top, height }}
                        className={cn(
                          "absolute inset-x-1 z-10 flex flex-col justify-between overflow-hidden rounded-[8px] border px-2 py-1 text-left transition-[transform,box-shadow] duration-180 cursor-pointer",
                          TONE_CLASSES[ev.tone],
                          active && "ring-2 ring-[var(--stage-fg,var(--foreground))]/35 shadow-md"
                        )}
                      >
                        <div className="truncate text-[11px] font-semibold leading-tight">
                          {ev.title}
                        </div>
                        <div className="truncate font-mono text-[9px] opacity-80">
                          {ev.client}
                        </div>
                      </button>
                    );
                  })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Event Bar */}
      {selected && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/65 px-3.5 py-2 text-xs">
          <div>
            <strong>{selected.title}</strong> · {selected.client} ·{" "}
            <span className="font-mono text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
              {DAYS[selected.dayIdx]}, {selected.startHour}:00 ({selected.duration}h)
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setEvents((prev) => prev.filter((x) => x.id !== selected.id));
              setSelectedId(null);
            }}
            className="text-[11px] font-medium text-rose-500 hover:underline cursor-pointer"
          >
            Odwołaj
          </button>
        </div>
      )}
    </div>
  );
}
