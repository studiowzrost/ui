"use client";

import { useMemo, useState } from "react";
import { FilterBar, type ActiveFilter } from "@/components/ui/saas/filter-bar";
import {
  INITIAL_DEALS,
  KanbanBoard,
  type KanbanDeal,
} from "@/components/ui/crm/kanban-board";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import { cn } from "@/lib/cn";

export function CrmPipelineWorkspace({ className }: { className?: string }) {
  const [deals, setDeals] = useState<KanbanDeal[]>(INITIAL_DEALS);
  const [filters, setFilters] = useState<ActiveFilter[]>([]);

  const visibleDeals = useMemo(() => {
    if (filters.length === 0) return deals;
    return deals.filter((d) => {
      for (const f of filters) {
        if (f.field === "Budżet" && f.value.includes("25 000") && d.valuePln < 25000) {
          return false;
        }
        if (f.field === "Budżet" && f.value.includes("15 000") && d.valuePln < 15000) {
          return false;
        }
        if (f.field === "Etap" && f.value === "Negocjacje" && d.stage !== "proposal") {
          return false;
        }
      }
      return true;
    });
  }, [deals, filters]);

  const totalPipeline = visibleDeals.reduce((sum, d) => sum + d.valuePln, 0);

  const addQuickDeal = () => {
    const fresh: KanbanDeal = {
      id: `d-${Date.now()}`,
      title: "Nowy projekt SaaS",
      company: "Acme Corp",
      valuePln: 26000,
      stage: "new",
      assigneeIds: ["p1"],
      probability: 25,
      note: "Nowa szansa dodana bezpośrednio z paska narzędzi.",
    };
    setDeals((prev) => [fresh, ...prev]);
  };

  return (
    <div
      className={cn(
        "w-full space-y-4 bg-[var(--stage-bg,var(--background))] p-4 sm:p-6",
        className
      )}
    >
      {/* Workspace Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight">
            CRM Deal Workspace
          </h2>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
            <span>Łączna wartość widocznych szans:</span>
            <OdometerCounter
              value={totalPipeline}
              suffix=" zł"
              className="text-xs font-semibold text-[var(--stage-fg,var(--foreground))]"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={addQuickDeal}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--stage-fg,var(--foreground))] px-4 text-xs font-semibold text-[var(--stage-bg,var(--background))] transition-transform duration-150 active:scale-[0.97] cursor-pointer"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Nowa szansa
        </button>
      </div>

      {/* Connected Filter Bar */}
      <FilterBar onChange={setFilters} className="max-w-none" />

      {/* Connected Kanban Board with live editing & AvatarStackPicker */}
      <KanbanBoard deals={visibleDeals} onDealsChange={setDeals} />
    </div>
  );
}
