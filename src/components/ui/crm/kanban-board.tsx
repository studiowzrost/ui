"use client";

import { useRef, useState, type PointerEvent } from "react";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import {
  AvatarStackPicker,
  CRM_PEOPLE,
} from "@/components/ui/crm/avatar-stack-picker";
import { cn } from "@/lib/cn";

export type DealStage = "new" | "qualified" | "proposal" | "won";

export interface KanbanDeal {
  id: string;
  title: string;
  company: string;
  valuePln: number;
  stage: DealStage;
  assigneeIds: string[];
  probability: number;
  note: string;
}

const STAGES: { id: DealStage; label: string; dot: string; prob: number }[] = [
  { id: "new", label: "Nowe", dot: "bg-zinc-400", prob: 25 },
  { id: "qualified", label: "Kwalifikacja", dot: "bg-sky-500", prob: 55 },
  { id: "proposal", label: "Oferta", dot: "bg-amber-500", prob: 80 },
  { id: "won", label: "Wygrane", dot: "bg-emerald-500", prob: 100 },
];

export const INITIAL_DEALS: KanbanDeal[] = [
  {
    id: "d1",
    title: "Redesign Panelu SaaS",
    company: "Kinetic AI",
    valuePln: 32000,
    stage: "new",
    assigneeIds: ["p1"],
    probability: 25,
    note: "Pierwsze spotkanie discovery zaplanowane na wtorek o 11:00.",
  },
  {
    id: "d2",
    title: "System komponentów UI",
    company: "NordicPay",
    valuePln: 48000,
    stage: "qualified",
    assigneeIds: ["p1", "p2"],
    probability: 55,
    note: "Klient wymaga zero zewnętrznych bibliotek animacji i pełnego Light/Dark.",
  },
  {
    id: "d3",
    title: "Landing + Animacje 2026",
    company: "Veloce Mobility",
    valuePln: 19500,
    stage: "proposal",
    assigneeIds: ["p3"],
    probability: 80,
    note: "Oferta PDF wysłana — decyzja zarządu do piątku.",
  },
  {
    id: "d4",
    title: "Audyt Core Web Vitals",
    company: "Synapse Cloud",
    valuePln: 14000,
    stage: "won",
    assigneeIds: ["p1", "p4"],
    probability: 100,
    note: "Umowa podpisana, faktura zaliczkowa opłacona.",
  },
  {
    id: "d5",
    title: "Aplikacja CRM Mobile",
    company: "Lumina Studio",
    valuePln: 41000,
    stage: "proposal",
    assigneeIds: ["p2", "p3"],
    probability: 75,
    note: "Wycena obejmuje moduł Kanban + iOS Notification Center.",
  },
];

export interface KanbanBoardProps {
  deals?: KanbanDeal[];
  onDealsChange?: (next: KanbanDeal[]) => void;
  onSelectDeal?: (deal: KanbanDeal) => void;
  className?: string;
}

export function KanbanBoard({
  deals: controlledDeals,
  onDealsChange,
  onSelectDeal,
  className,
}: KanbanBoardProps) {
  const [internalDeals, setInternalDeals] = useState<KanbanDeal[]>(INITIAL_DEALS);
  const deals = controlledDeals ?? internalDeals;

  const setDeals = (updater: (prev: KanbanDeal[]) => KanbanDeal[]) => {
    const next = updater(deals);
    if (!controlledDeals) setInternalDeals(next);
    onDealsChange?.(next);
  };

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [hoverStage, setHoverStage] = useState<DealStage | null>(null);
  const [editingDealId, setEditingDealId] = useState<string | null>(null);

  const editingDeal = deals.find((d) => d.id === editingDealId) ?? null;

  const colRefs = useRef<Record<DealStage, HTMLDivElement | null>>({
    new: null,
    qualified: null,
    proposal: null,
    won: null,
  });
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    dealId: "",
    originStage: "new" as DealStage,
    startX: 0,
    startY: 0,
    lastX: 0,
    moved: false,
  });

  const detectStageAtPoint = (clientX: number, clientY: number): DealStage | null => {
    for (const st of STAGES) {
      const el = colRefs.current[st.id];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (
        clientX >= r.left &&
        clientX <= r.right &&
        clientY >= r.top &&
        clientY <= r.bottom
      ) {
        return st.id;
      }
    }
    return null;
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>, deal: KanbanDeal) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button[data-kanban-btn]")) return;

    const el = cardRefs.current.get(deal.id);
    if (!el) return;
    el.style.transition = "none";

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      dealId: deal.id,
      originStage: deal.stage,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      moved: false,
    };

    setDraggingId(deal.id);
    setHoverStage(deal.stage);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) d.moved = true;

    const vx = e.clientX - d.lastX;
    d.lastX = e.clientX;
    const tilt = Math.max(-3, Math.min(3, vx * 0.18));

    const el = cardRefs.current.get(d.dealId);
    if (el) {
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.03) rotate(${tilt.toFixed(2)}deg)`;
    }

    const over = detectStageAtPoint(e.clientX, e.clientY);
    if (over && over !== hoverStage) {
      setHoverStage(over);
    }
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>, deal: KanbanDeal) => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;

    const el = cardRefs.current.get(d.dealId);
    if (el) {
      el.style.transform = "";
      el.style.transition = "";
    }

    const dropStage = detectStageAtPoint(e.clientX, e.clientY);
    if (!d.moved) {
      if (onSelectDeal) onSelectDeal(deal);
      else setEditingDealId(deal.id);
    } else if (dropStage && dropStage !== d.originStage) {
      const stageMeta = STAGES.find((s) => s.id === dropStage);
      setDeals((prev) =>
        prev.map((item) =>
          item.id === d.dealId
            ? { ...item, stage: dropStage, probability: stageMeta?.prob ?? item.probability }
            : item
        )
      );
    }

    setDraggingId(null);
    setHoverStage(null);
  };

  const updateDeal = (id: string, patch: Partial<KanbanDeal>) => {
    setDeals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const advanceStage = (deal: KanbanDeal) => {
    const idx = STAGES.findIndex((s) => s.id === deal.stage);
    const nextStage = STAGES[(idx + 1) % STAGES.length];
    updateDeal(deal.id, { stage: nextStage.id, probability: nextStage.prob });
  };

  return (
    <div className={cn("relative w-full", className)}>
      <div className="mb-2.5 flex items-center justify-between px-1 text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
        <span>Przeciągnij kartę między kolumnami lub kliknij, aby edytować i przypisać osoby.</span>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <div className="grid min-w-[780px] grid-cols-4 gap-3">
          {STAGES.map((col) => {
            const colDeals = deals.filter((d) => d.stage === col.id);
            const colTotal = colDeals.reduce((sum, d) => sum + d.valuePln, 0);
            const isDropTarget = draggingId !== null && hoverStage === col.id;

            return (
              <div
                key={col.id}
                ref={(el) => {
                  colRefs.current[col.id] = el;
                }}
                className={cn(
                  "flex min-h-[340px] flex-col rounded-[18px] border p-2.5 transition-[background-color,border-color] duration-200",
                  isDropTarget
                    ? "border-sky-500/50 bg-sky-500/[0.06]"
                    : "border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/55"
                )}
              >
                {/* Column Header */}
                <div className="mb-2.5 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={cn("h-2 w-2 rounded-full", col.dot)} />
                      <span className="text-xs font-semibold">{col.label}</span>
                    </div>
                    <span className="rounded-full bg-zinc-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
                      {colDeals.length}
                    </span>
                  </div>
                  <div className="mt-1">
                    <OdometerCounter
                      value={colTotal}
                      suffix=" zł"
                      className="text-xs font-medium text-[var(--stage-muted,var(--foreground-muted))]"
                    />
                  </div>
                </div>

                {/* Cards */}
                <div className="flex flex-1 flex-col gap-2">
                  {colDeals.map((deal) => {
                    const isDragged = draggingId === deal.id;
                    const assignees = CRM_PEOPLE.filter((p) =>
                      deal.assigneeIds.includes(p.id)
                    );

                    return (
                      <div
                        key={deal.id}
                        ref={(el) => {
                          if (el) cardRefs.current.set(deal.id, el);
                          else cardRefs.current.delete(deal.id);
                        }}
                        onPointerDown={(e) => onPointerDown(e, deal)}
                        onPointerMove={onPointerMove}
                        onPointerUp={(e) => finishDrag(e, deal)}
                        onPointerCancel={(e) => finishDrag(e, deal)}
                        style={{ touchAction: "none" }}
                        className={cn(
                          "ui-border-gradient relative rounded-[12px] bg-[var(--stage-card,var(--surface))] p-3 select-none will-change-transform cursor-grab active:cursor-grabbing",
                          isDragged
                            ? "ui-elevation-lg z-40 ring-1 ring-sky-400/50 shadow-2xl"
                            : "ui-elevation-xs z-10 transition-shadow duration-200 hover:shadow-md"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold">
                              {deal.title}
                            </div>
                            <div className="mt-0.5 truncate text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                              {deal.company}
                            </div>
                          </div>

                          {/* Mini Assignee Stack */}
                          <div className="flex shrink-0 items-center -space-x-1.5">
                            {assignees.slice(0, 3).map((person) => (
                              <span
                                key={person.id}
                                title={person.name}
                                className={cn(
                                  "flex h-6 w-6 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white ring-2 ring-[var(--stage-card,var(--surface))]",
                                  person.color
                                )}
                              >
                                {person.initials}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold tabular-nums">
                            {deal.valuePln.toLocaleString("pl-PL")} zł
                          </span>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              data-kanban-btn
                              onClick={() => setEditingDealId(deal.id)}
                              title="Podgląd i edycja"
                              className="inline-flex h-6 items-center rounded-full border border-[var(--stage-border,var(--border))] px-2 text-[10px] font-medium text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current dark:hover:bg-white/10 cursor-pointer"
                            >
                              Edytuj
                            </button>
                            <button
                              type="button"
                              data-kanban-btn
                              onClick={() => advanceStage(deal)}
                              title="Przesuń do następnego etapu"
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--stage-border,var(--border))] text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current dark:hover:bg-white/10 cursor-pointer"
                            >
                              <svg
                                className="h-3 w-3"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="m9 18 6-6-6-6" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smooth Deal Preview & Live Editor Slide-Over Panel */}
      <div
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-end bg-black/45 p-3 backdrop-blur-xs transition-opacity duration-240",
          editingDeal ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setEditingDealId(null)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "ui-elevation-lg ui-border-gradient flex h-full max-h-[620px] w-full max-w-md flex-col justify-between overflow-y-auto rounded-[22px] bg-[var(--stage-card,var(--surface))] p-5 transition-[transform,opacity] duration-320 ease-[cubic-bezier(0.32,0.72,0,1)]",
            editingDeal
              ? "translate-x-0 opacity-100"
              : "translate-x-8 opacity-0"
          )}
        >
          {editingDeal && (
            <div className="space-y-4">
              {/* Top bar */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                  Podgląd i edycja deala
                </span>
                <button
                  type="button"
                  onClick={() => setEditingDealId(null)}
                  aria-label="Zamknij edycję"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-950/6 dark:hover:bg-white/10 cursor-pointer"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Editable Title & Company */}
              <div className="space-y-2.5">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                    Nazwa szansy
                  </label>
                  <input
                    type="text"
                    value={editingDeal.title}
                    onChange={(e) =>
                      updateDeal(editingDeal.id, { title: e.target.value })
                    }
                    className="mt-1 h-9 w-full rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 px-3 text-xs font-semibold focus:border-zinc-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                      Klient / Firma
                    </label>
                    <input
                      type="text"
                      value={editingDeal.company}
                      onChange={(e) =>
                        updateDeal(editingDeal.id, { company: e.target.value })
                      }
                      className="mt-1 h-9 w-full rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 px-3 text-xs focus:border-zinc-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                      Wartość (PLN)
                    </label>
                    <input
                      type="number"
                      step={500}
                      value={editingDeal.valuePln}
                      onChange={(e) =>
                        updateDeal(editingDeal.id, {
                          valuePln: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="mt-1 h-9 w-full rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 px-3 font-mono text-xs font-semibold tabular-nums focus:border-zinc-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Stage Selector */}
              <div>
                <div className="mb-1.5 text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                  Etap w pipeline
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {STAGES.map((st) => {
                    const active = editingDeal.stage === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() =>
                          updateDeal(editingDeal.id, {
                            stage: st.id,
                            probability: st.prob,
                          })
                        }
                        className={cn(
                          "rounded-[8px] border py-1.5 text-[11px] font-medium transition-colors cursor-pointer",
                          active
                            ? "border-[var(--stage-fg,var(--foreground))] bg-[var(--stage-fg,var(--foreground))] text-[var(--stage-bg,var(--background))]"
                            : "border-[var(--stage-border,var(--border))] text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
                        )}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Assign Team Members — exact same AvatarStackPicker component */}
              <AvatarStackPicker
                compact
                title="Przypisani użytkownicy"
                value={editingDeal.assigneeIds}
                onChange={(ids) =>
                  updateDeal(editingDeal.id, { assigneeIds: ids })
                }
              />

              {/* Note */}
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                  Notatka
                </label>
                <textarea
                  rows={3}
                  value={editingDeal.note}
                  onChange={(e) =>
                    updateDeal(editingDeal.id, { note: e.target.value })
                  }
                  className="mt-1 w-full resize-none rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 p-2.5 text-xs leading-relaxed focus:border-zinc-500 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setEditingDealId(null)}
                className="h-10 w-full rounded-[10px] bg-[var(--stage-fg,var(--foreground))] text-xs font-semibold text-[var(--stage-bg,var(--background))] transition-transform active:scale-[0.98] cursor-pointer"
              >
                Gotowe
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
