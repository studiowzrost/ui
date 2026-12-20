"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface ActiveFilter {
  id: string;
  field: string;
  operator: string;
  value: string;
}

const PRESET_VIEWS: {
  id: string;
  label: string;
  filters: ActiveFilter[];
}[] = [
  {
    id: "my-deals",
    label: "Moje deale",
    filters: [
      { id: "f1", field: "Właściciel", operator: "jest", value: "Kacper" },
      { id: "f2", field: "Etap", operator: "≠", value: "Przegrany" },
    ],
  },
  {
    id: "high-value",
    label: "Wysoka wartość",
    filters: [
      { id: "f3", field: "Budżet", operator: "≥", value: "25 000 zł" },
      { id: "f4", field: "Priorytet", operator: "jest", value: "Wysoki" },
    ],
  },
  {
    id: "closing-soon",
    label: "Do zamknięcia",
    filters: [
      { id: "f5", field: "Etap", operator: "jest", value: "Negocjacje" },
    ],
  },
];

const ADDABLE_FILTERS: ActiveFilter[] = [
  { id: "add-1", field: "Źródło", operator: "jest", value: "Polecenie" },
  { id: "add-2", field: "Status", operator: "jest", value: "Aktywny" },
  { id: "add-3", field: "Budżet", operator: "≥", value: "15 000 zł" },
  { id: "add-4", field: "Tag", operator: "zawiera", value: "Enterprise" },
];

export interface FilterBarProps {
  onChange?: (filters: ActiveFilter[]) => void;
  className?: string;
}

export function FilterBar({ onChange, className }: FilterBarProps) {
  const [activeView, setActiveView] = useState<string>("my-deals");
  const [filters, setFilters] = useState<ActiveFilter[]>(
    PRESET_VIEWS[0].filters
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, visible: false });

  useEffect(() => {
    const btn = tabRefs.current[activeView];
    if (!btn) {
      setPillStyle((s) => ({ ...s, visible: false }));
      return;
    }
    setPillStyle({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      visible: true,
    });
  }, [activeView]);

  const updateFilters = (next: ActiveFilter[], viewId = "custom") => {
    setFilters(next);
    setActiveView(viewId);
    onChange?.(next);
  };

  const applyView = (view: (typeof PRESET_VIEWS)[number]) => {
    setMenuOpen(false);
    updateFilters(view.filters, view.id);
  };

  const removeFilter = (id: string) => {
    updateFilters(filters.filter((f) => f.id !== id));
  };

  const addFilter = (f: ActiveFilter) => {
    if (!filters.some((x) => x.id === f.id)) {
      updateFilters([...filters, f]);
    }
    setMenuOpen(false);
  };

  return (
    <div
      className={cn(
        "ui-elevation-xs ui-border-gradient w-full max-w-2xl rounded-[18px] bg-[var(--stage-card,var(--surface))] p-3.5",
        className
      )}
    >
      {/* Top row: Sliding Saved Views */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--stage-border,var(--border))] pb-3">
        <div className="relative flex flex-wrap items-center gap-1 rounded-full bg-[var(--stage-card-nested,var(--surface-muted))]/75 p-1">
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              width: pillStyle.width,
              opacity: pillStyle.visible ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-y-1 left-0 rounded-full bg-[var(--stage-fg,var(--foreground))] transition-[transform,width,opacity] duration-260 ease-[var(--ui-ease-out-expo)]"
          />
          {PRESET_VIEWS.map((view) => {
            const active = activeView === view.id;
            return (
              <button
                key={view.id}
                ref={(el) => {
                  tabRefs.current[view.id] = el;
                }}
                type="button"
                onClick={() => applyView(view)}
                className={cn(
                  "relative z-10 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-180 cursor-pointer",
                  active
                    ? "text-[var(--stage-bg,var(--background))]"
                    : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
                )}
              >
                {view.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
          Aktywne: {filters.length}
        </span>
      </div>

      {/* Active Filter Chips + Add Filter Dropdown */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <span
            key={f.id}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] px-2.5 py-1 text-xs"
          >
            <span className="text-[var(--stage-muted,var(--foreground-muted))]">
              {f.field}
            </span>
            <span className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
              {f.operator}
            </span>
            <span className="font-semibold">{f.value}</span>
            <button
              type="button"
              onClick={() => removeFilter(f.id)}
              aria-label={`Usuń filtr ${f.field}`}
              className="ml-0.5 inline-flex h-4 w-4 items-center justify-center rounded-sm text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/10 hover:text-current dark:hover:bg-white/15 cursor-pointer"
            >
              <svg
                className="h-2.5 w-2.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}

        {/* Add Filter Trigger */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-7 items-center gap-1 rounded-[8px] border border-dashed border-[var(--stage-border,var(--border))] px-2.5 text-xs font-medium text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:border-zinc-500 hover:text-[var(--stage-fg,var(--foreground))] cursor-pointer"
          >
            <svg
              className="h-3 w-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Dodaj filtr
          </button>

          <div
            className={cn(
              "ui-elevation-lg absolute left-0 top-[calc(100%+6px)] z-30 w-52 origin-top-left rounded-[12px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-1.5 transition-[opacity,translate,scale] ease-[var(--ui-ease-out-expo)]",
              menuOpen
                ? "translate-y-0 scale-100 opacity-100 duration-200"
                : "pointer-events-none -translate-y-1 scale-95 opacity-0 duration-160"
            )}
          >
            {ADDABLE_FILTERS.map((f) => {
              const added = filters.some((x) => x.id === f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  disabled={added}
                  onClick={() => addFilter(f)}
                  className="flex w-full items-center justify-between rounded-[7px] px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-zinc-950/6 disabled:opacity-35 dark:hover:bg-white/8 cursor-pointer"
                >
                  <span>
                    {f.field}{" "}
                    <span className="text-[var(--stage-muted,var(--foreground-muted))]">
                      {f.operator}
                    </span>{" "}
                    <strong>{f.value}</strong>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filters.length > 0 && (
          <button
            type="button"
            onClick={() => updateFilters([])}
            className="ml-auto text-[11px] text-[var(--stage-muted,var(--foreground-muted))] hover:text-current cursor-pointer"
          >
            Wyczyść
          </button>
        )}
      </div>
    </div>
  );
}
