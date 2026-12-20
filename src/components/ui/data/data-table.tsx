"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { StatusBadge, type BadgeTone } from "@/components/ui/feedback/status-badge";
import { cn } from "@/lib/cn";

export interface DataTableRow {
  id: string;
  project: string;
  client: string;
  status: { label: string; tone: BadgeTone };
  lcpMs: number;
  budgetPln: number;
}

type SortKey = "project" | "lcpMs" | "budgetPln";
type StatusFilter = "all" | "Live" | "W trakcie" | "Review";

export interface DataTableProps {
  rows: DataTableRow[];
  className?: string;
}

function AnimatedCheck({
  checked,
  indeterminate = false,
}: {
  checked: boolean;
  indeterminate?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-4 w-4 items-center justify-center rounded-[5px] border transition-[background-color,border-color,scale] duration-180 ease-[var(--ui-ease-out-expo)]",
        checked || indeterminate
          ? "border-[var(--stage-fg,var(--foreground))] bg-[var(--stage-fg,var(--foreground))] text-[var(--stage-bg,var(--background))]"
          : "border-[var(--stage-border,var(--border))] bg-transparent"
      )}
    >
      <svg
        viewBox="0 0 12 12"
        className="h-2.5 w-2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {indeterminate ? (
          <path d="M2.5 6h7" />
        ) : (
          <path
            d="M2.2 6.2 4.8 8.8 9.8 3.4"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={checked ? 0 : 1}
            className="transition-[stroke-dashoffset] duration-200 ease-[var(--ui-ease-out-expo)]"
          />
        )}
      </svg>
    </span>
  );
}

export function DataTable({ rows, className }: DataTableProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("budgetPln");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // FLIP animation refs for smooth row gliding on sort/filter
  const rowRefs = useRef<Map<string, HTMLTableRowElement>>(new Map());
  const prevTopsRef = useRef<Map<string, number>>(new Map());

  const capturePositions = () => {
    const map = new Map<string, number>();
    rowRefs.current.forEach((el, id) => {
      map.set(id, el.getBoundingClientRect().top);
    });
    prevTopsRef.current = map;
  };

  const toggleSort = (key: SortKey) => {
    capturePositions();
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const handleStatusChange = (next: StatusFilter) => {
    capturePositions();
    setStatusFilter(next);
  };

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = rows.filter((r) => {
      if (statusFilter !== "all" && r.status.label !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        r.project.toLowerCase().includes(q) ||
        r.client.toLowerCase().includes(q) ||
        r.status.label.toLowerCase().includes(q)
      );
    });

    list.sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortKey === "project") {
        return a.project.localeCompare(b.project, "pl") * mul;
      }
      return (a[sortKey] - b[sortKey]) * mul;
    });
    return list;
  }, [rows, query, statusFilter, sortKey, sortDir]);

  useLayoutEffect(() => {
    const prevTops = prevTopsRef.current;
    if (prevTops.size === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      prevTopsRef.current = new Map();
      return;
    }

    rowRefs.current.forEach((el, id) => {
      const prevTop = prevTops.get(id);
      if (prevTop === undefined) return;
      const nextTop = el.getBoundingClientRect().top;
      const dy = prevTop - nextTop;
      if (Math.abs(dy) < 1) return;

      el.style.transition = "none";
      el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;

      // Force style flush then glide into place
      el.getBoundingClientRect();
      el.style.transition =
        "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.transform = "translate3d(0, 0, 0)";
    });

    prevTopsRef.current = new Map();
  }, [filteredAndSorted]);

  const allSelected =
    filteredAndSorted.length > 0 &&
    filteredAndSorted.every((r) => selectedIds.includes(r.id));
  const someSelected =
    !allSelected &&
    filteredAndSorted.some((r) => selectedIds.includes(r.id));

  const selectedBudget = useMemo(
    () =>
      rows
        .filter((r) => selectedIds.includes(r.id))
        .reduce((sum, r) => sum + r.budgetPln, 0),
    [rows, selectedIds]
  );

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredAndSorted.map((r) => r.id));
    }
  };

  const toggleOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const SortChevron = ({ col }: { col: SortKey }) => {
    const active = sortKey === col;
    return (
      <svg
        className={cn(
          "h-3.5 w-3.5 transition-[transform,opacity] duration-220 ease-[var(--ui-ease-out-expo)]",
          active ? "opacity-100" : "opacity-30",
          active && sortDir === "asc" && "rotate-180"
        )}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    );
  };

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient relative w-full max-w-3xl overflow-hidden rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3",
        className
      )}
    >
      {/* Top Toolbar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5 px-1">
        <div className="relative min-w-[200px] flex-1 max-w-xs">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--stage-muted,var(--foreground-muted))]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              capturePositions();
              setQuery(e.target.value);
            }}
            placeholder="Filtruj projekty lub klientów..."
            className="h-9 w-full rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] pl-9 pr-8 text-xs text-[var(--stage-fg,var(--foreground))] placeholder:text-[var(--stage-muted,var(--foreground-muted))] transition-colors focus:border-zinc-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                capturePositions();
                setQuery("");
              }}
              aria-label="Wyczyść filtr"
              className="absolute right-2 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-md text-[var(--stage-muted,var(--foreground-muted))] hover:bg-zinc-950/8 hover:text-current dark:hover:bg-white/10 cursor-pointer"
            >
              <svg
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Status filter pills */}
        <div className="flex flex-wrap items-center gap-1 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 p-1">
          {(["all", "Live", "W trakcie", "Review"] as const).map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => handleStatusChange(st)}
                className={cn(
                  "rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition-[background-color,color,box-shadow] duration-180 cursor-pointer",
                  active
                    ? "bg-[var(--stage-card,var(--surface))] text-[var(--stage-fg,var(--foreground))] shadow-2xs"
                    : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
                )}
              >
                {st === "all" ? "Wszystkie" : st}
              </button>
            );
          })}
        </div>
      </div>

      {/* Concentric Table Container: 20px - 12px = 8px */}
      <div className="overflow-x-auto rounded-[8px] border border-[var(--stage-border,var(--border))]">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead className="border-b border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
            <tr>
              <th className="w-10 px-3 py-2.5">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={allSelected ? true : someSelected ? "mixed" : false}
                  aria-label="Zaznacz wszystkie"
                  onClick={toggleAll}
                  className="inline-flex items-center justify-center cursor-pointer"
                >
                  <AnimatedCheck
                    checked={allSelected}
                    indeterminate={someSelected}
                  />
                </button>
              </th>
              <th className="px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => toggleSort("project")}
                  className="inline-flex items-center gap-1 font-semibold hover:text-[var(--stage-fg,var(--foreground))] cursor-pointer"
                >
                  Projekt <SortChevron col="project" />
                </button>
              </th>
              <th className="px-3 py-2.5 font-semibold">Status</th>
              <th className="px-3 py-2.5 text-right">
                <button
                  type="button"
                  onClick={() => toggleSort("lcpMs")}
                  className="inline-flex items-center gap-1 font-semibold hover:text-[var(--stage-fg,var(--foreground))] cursor-pointer"
                >
                  LCP <SortChevron col="lcpMs" />
                </button>
              </th>
              <th className="px-3 py-2.5 text-right">
                <button
                  type="button"
                  onClick={() => toggleSort("budgetPln")}
                  className="inline-flex items-center gap-1 font-semibold hover:text-[var(--stage-fg,var(--foreground))] cursor-pointer"
                >
                  Budżet <SortChevron col="budgetPln" />
                </button>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--stage-border,var(--border))]">
            {filteredAndSorted.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center text-xs text-[var(--stage-muted,var(--foreground-muted))]"
                >
                  Brak projektów pasujących do filtra.
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((row) => {
                const selected = selectedIds.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    ref={(el) => {
                      if (el) rowRefs.current.set(row.id, el);
                      else rowRefs.current.delete(row.id);
                    }}
                    onClick={() => toggleOne(row.id)}
                    className={cn(
                      "transition-colors duration-150 will-change-transform cursor-pointer",
                      selected
                        ? "bg-zinc-950/[0.05] dark:bg-white/[0.07]"
                        : "hover:bg-zinc-950/[0.025] dark:hover:bg-white/[0.03]"
                    )}
                  >
                    <td
                      className="px-3 py-3"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleOne(row.id);
                      }}
                    >
                      <AnimatedCheck checked={selected} />
                    </td>
                    <td className="px-3 py-3">
                      <div className="font-medium">{row.project}</div>
                      <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                        {row.client}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <StatusBadge
                        tone={row.status.tone}
                        pulse={row.status.tone === "success"}
                      >
                        {row.status.label}
                      </StatusBadge>
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
                      {(row.lcpMs / 1000).toFixed(2)} s
                    </td>
                    <td className="px-3 py-3 text-right font-mono font-semibold tabular-nums">
                      {row.budgetPln.toLocaleString("pl-PL")} zł
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Floating Bulk Selection Summary Bar */}
      <div
        className={cn(
          "mt-2.5 flex items-center justify-between gap-3 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/90 px-3.5 py-2 backdrop-blur-md transition-[opacity,translate,scale] duration-260 ease-[var(--ui-ease-out-expo)]",
          selectedIds.length > 0
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-1.5 scale-[0.98] opacity-0"
        )}
      >
        <div className="flex items-center gap-2.5 text-xs">
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--stage-fg,var(--foreground))] px-1.5 font-mono text-[10px] font-semibold tabular-nums text-[var(--stage-bg,var(--background))]">
            {selectedIds.length}
          </span>
          <span className="text-[var(--stage-muted,var(--foreground-muted))]">
            Suma zaznaczonych:{" "}
            <strong className="font-mono font-semibold tabular-nums text-[var(--stage-fg,var(--foreground))]">
              {selectedBudget.toLocaleString("pl-PL")} zł
            </strong>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSelectedIds([])}
          className="rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-2.5 py-1 text-[11px] font-medium transition-colors hover:bg-zinc-950/6 dark:hover:bg-white/10 cursor-pointer"
        >
          Wyczyść zaznaczenie
        </button>
      </div>
    </div>
  );
}
