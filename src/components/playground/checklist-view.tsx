"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, CheckSquare, Search, RotateCcw } from "lucide-react";
import {
  MASTER_CHECKLIST,
  getAllChecklistItems,
} from "@/registry/checklist";
import { cn } from "@/lib/cn";

type StatusFilter = "all" | "todo" | "done";

const STORAGE_KEY = "uicomp-checklist-overrides-v1";

interface ChecklistViewProps {
  onSelectComponent: (componentId: string) => void;
}

export function ChecklistView({ onSelectComponent }: ChecklistViewProps) {
  const [activePhase, setActivePhase] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setOverrides(JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const isDone = (id: string, built?: boolean) =>
    id in overrides ? overrides[id] : Boolean(built);

  const toggleItem = (id: string, built?: boolean) => {
    setOverrides((prev) => {
      const nextValue = !(id in prev ? prev[id] : Boolean(built));
      const next = { ...prev, [id]: nextValue };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const resetOverrides = () => {
    setOverrides({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const allItems = useMemo(() => getAllChecklistItems(), []);
  const componentItems = useMemo(
    () =>
      MASTER_CHECKLIST.filter((p) => p.id !== "quality").flatMap((p) =>
        p.groups.flatMap((g) => g.items)
      ),
    []
  );

  const doneCount = componentItems.filter((i) =>
    isDone(i.id, i.built)
  ).length;
  const totalCount = componentItems.length;
  const percent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const filteredPhases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_CHECKLIST.filter(
      (phase) => activePhase === "all" || phase.id === activePhase
    )
      .map((phase) => ({
        ...phase,
        groups: phase.groups
          .map((group) => ({
            ...group,
            items: group.items.filter((item) => {
              const checked = isDone(item.id, item.built);
              if (statusFilter === "done" && !checked) return false;
              if (statusFilter === "todo" && checked) return false;
              if (
                q &&
                !item.title.toLowerCase().includes(q) &&
                !item.description.toLowerCase().includes(q) &&
                !group.title.toLowerCase().includes(q)
              ) {
                return false;
              }
              return true;
            }),
          }))
          .filter((group) => group.items.length > 0),
      }))
      .filter((phase) => phase.groups.length > 0);
  }, [activePhase, statusFilter, query, overrides]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
      {/* Progress Overview */}
      <section className="rounded-2xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-foreground-muted">
              <CheckSquare className="h-3.5 w-3.5" />
              <span>Wzrost Studio — Master Roadmap</span>
            </div>
            <h2 className="mt-1 text-xl font-semibold tracking-tight">
              Checklista komponentów i animacji
            </h2>
            <p className="mt-1 text-xs text-foreground-muted">
              Możesz filtrować po fazach, odhaczać postęp (zapisuje się lokalnie)
              i przeskakiwać bezpośrednio do gotowych podglądów.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="font-mono text-2xl font-semibold tabular-nums">
                {doneCount}
                <span className="text-sm font-normal text-foreground-muted">
                  {" "}
                  / {totalCount}
                </span>
              </div>
              <div className="text-[11px] text-foreground-muted">
                {percent}% ukończone ({totalCount - doneCount} do zrobienia)
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-foreground transition-[width] duration-300 ease-[var(--ui-ease-out-expo)]"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Phase quick pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActivePhase("all")}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
              activePhase === "all"
                ? "bg-foreground text-background"
                : "border border-border bg-surface-muted/60 text-foreground-muted hover:text-foreground"
            )}
          >
            Wszystkie ({allItems.length})
          </button>
          {MASTER_CHECKLIST.map((phase) => {
            const phaseItems = phase.groups.flatMap((g) => g.items);
            const phaseDone = phaseItems.filter((i) =>
              isDone(i.id, i.built)
            ).length;
            const active = activePhase === phase.id;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActivePhase(phase.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-foreground text-background"
                    : "border border-border bg-surface-muted/60 text-foreground-muted hover:text-foreground"
                )}
              >
                <span>{phase.badge}</span>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    active ? "opacity-75" : "text-foreground-muted"
                  )}
                >
                  {phaseDone}/{phaseItems.length}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative min-w-[220px] flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtruj checklistę (np. Bento, Toast, Hero)..."
            className="w-full rounded-xl border border-border bg-surface py-2 pl-9 pr-3 text-xs text-foreground placeholder:text-foreground-muted focus:border-foreground/30 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-xl border border-border bg-surface-muted p-1">
            {(
              [
                { id: "all", label: "Wszystkie" },
                { id: "todo", label: "Do zrobienia" },
                { id: "done", label: "Gotowe" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  statusFilter === opt.id
                    ? "bg-surface text-foreground shadow-2xs"
                    : "text-foreground-muted hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {Object.keys(overrides).length > 0 && (
            <button
              type="button"
              onClick={resetOverrides}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-2.5 py-1.5 text-xs text-foreground-muted transition-colors hover:text-foreground cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Resetuj zaznaczenia
            </button>
          )}
        </div>
      </div>

      {/* Checklist Phases */}
      {filteredPhases.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-10 text-center text-sm text-foreground-muted">
          Brak pozycji spełniających wybrane filtry.
        </div>
      ) : (
        <div className="space-y-6 pb-10">
          {filteredPhases.map((phase) => (
            <section
              key={phase.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div className="border-b border-border bg-surface-muted/40 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-md bg-foreground px-2 py-0.5 font-mono text-[11px] font-medium text-background">
                    {phase.badge}
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight">
                    {phase.title}
                  </h3>
                </div>
                <p className="mt-0.5 text-xs text-foreground-muted">
                  {phase.subtitle}
                </p>
              </div>

              <div className="divide-y divide-border">
                {phase.groups.map((group) => (
                  <div key={group.id} className="p-4 sm:p-5">
                    <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                      {group.title}
                    </h4>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => {
                        const checked = isDone(item.id, item.built);
                        return (
                          <li
                            key={item.id}
                            className={cn(
                              "group flex items-start justify-between gap-3 rounded-xl border px-3 py-2.5 transition-colors",
                              checked
                                ? "border-border/60 bg-surface-muted/35"
                                : "border-transparent hover:border-border/80 hover:bg-surface-muted/30"
                            )}
                          >
                            <button
                              type="button"
                              onClick={() => toggleItem(item.id, item.built)}
                              className="flex min-w-0 flex-1 items-start gap-3 text-left cursor-pointer"
                            >
                              <span
                                className={cn(
                                  "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition-colors",
                                  checked
                                    ? "border-emerald-600 bg-emerald-600 text-white"
                                    : "border-border bg-surface group-hover:border-foreground/40"
                                )}
                              >
                                {checked && <Check className="h-3 w-3 stroke-[2.5]" />}
                              </span>
                              <span className="min-w-0">
                                <span className="flex flex-wrap items-center gap-2">
                                  <span
                                    className={cn(
                                      "text-sm font-medium",
                                      checked &&
                                        "text-foreground-muted line-through decoration-foreground-muted/50"
                                    )}
                                  >
                                    {item.title}
                                  </span>
                                  {item.built && (
                                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                      w bibliotece
                                    </span>
                                  )}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-foreground-muted">
                                  {item.description}
                                </span>
                              </span>
                            </button>

                            {item.componentId && (
                              <button
                                type="button"
                                onClick={() =>
                                  onSelectComponent(item.componentId!)
                                }
                                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted cursor-pointer"
                              >
                                Podgląd
                                <ArrowUpRight className="h-3 w-3" />
                              </button>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
