"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export interface TeamPerson {
  id: string;
  name: string;
  role: string;
  initials: string;
  color: string;
  online: boolean;
}

export const CRM_PEOPLE: TeamPerson[] = [
  { id: "p1", name: "Kacper Orziński", role: "Lead Designer", initials: "KO", color: "bg-emerald-500", online: true },
  { id: "p2", name: "Marta Kowalska", role: "Account Executive", initials: "MK", color: "bg-sky-500", online: true },
  { id: "p3", name: "Tomasz Nowak", role: "Frontend Eng", initials: "TN", color: "bg-amber-500", online: false },
  { id: "p4", name: "Julia Zielińska", role: "Customer Success", initials: "JZ", color: "bg-rose-500", online: true },
];

export interface AvatarStackPickerProps {
  value?: string[];
  onChange?: (ids: string[]) => void;
  title?: string;
  compact?: boolean;
  className?: string;
}

export function AvatarStackPicker({
  value,
  onChange,
  title = "Przypisani do deala",
  compact = false,
  className,
}: AvatarStackPickerProps) {
  const [internalIds, setInternalIds] = useState<string[]>(["p1", "p2", "p3"]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const assignedIds = value ?? internalIds;
  const assigned = CRM_PEOPLE.filter((p) => assignedIds.includes(p.id));
  const filtered = CRM_PEOPLE.filter(
    (p) =>
      p.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      p.role.toLowerCase().includes(query.trim().toLowerCase())
  );

  const togglePerson = (id: string) => {
    const next = assignedIds.includes(id)
      ? assignedIds.filter((x) => x !== id)
      : [...assignedIds, id];
    if (!value) setInternalIds(next);
    onChange?.(next);
  };

  return (
    /* Expands smoothly in-flow (grid-rows 0fr/1fr) so it NEVER clips at the bottom of the screen! */
    <div
      className={cn(
        compact
          ? "w-full rounded-[14px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/55 p-3"
          : "ui-elevation-sm ui-border-gradient w-full max-w-md rounded-[20px] bg-[var(--stage-card,var(--surface))] p-4",
        className
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold">{title}</div>
          <div className="mt-0.5 text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
            {assigned.length === 0
              ? "Brak przypisanych osób"
              : `${assigned.length} ${assigned.length === 1 ? "osoba" : "osoby"} w zespole`}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Hover-fanning Avatar Stack */}
          <div className="group flex items-center">
            {assigned.map((p, idx) => (
              <div
                key={p.id}
                title={`${p.name} (${p.role})`}
                className={cn(
                  "relative flex h-9 w-9 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white ring-2 ring-[var(--stage-card,var(--surface))] transition-[margin,transform] duration-280 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  p.color,
                  idx > 0 && "-ml-2.5 group-hover:ml-1"
                )}
              >
                {p.initials}
                <span
                  className={cn(
                    "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-[var(--stage-card,var(--surface))]",
                    p.online ? "bg-emerald-400" : "bg-zinc-400"
                  )}
                />
              </div>
            ))}
          </div>

          {/* Expand / Collapse Picker Trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Zmień przypisane osoby"
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer",
              open
                ? "border-[var(--stage-fg,var(--foreground))] bg-[var(--stage-fg,var(--foreground))] text-[var(--stage-bg,var(--background))]"
                : "border-dashed border-[var(--stage-border,var(--border))] text-[var(--stage-muted,var(--foreground-muted))] hover:border-zinc-500 hover:text-[var(--stage-fg,var(--foreground))]"
            )}
          >
            <svg
              className={cn(
                "h-4 w-4 transition-transform duration-260 ease-[cubic-bezier(0.32,0.72,0,1)]",
                open && "rotate-45"
              )}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>

      {/* Smooth In-Flow Accordion Picker (zero viewport clipping!) */}
      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="mt-3.5 border-t border-[var(--stage-border,var(--border))] pt-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj członka zespołu..."
              className="mb-2 h-9 w-full rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/75 px-3 text-xs focus:border-zinc-500 focus:outline-none"
            />
            <div className="space-y-1">
              {filtered.map((p) => {
                const active = assignedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => togglePerson(p.id)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-left text-xs transition-colors cursor-pointer",
                      active
                        ? "bg-zinc-950/7 dark:bg-white/10"
                        : "hover:bg-zinc-950/4 dark:hover:bg-white/6"
                    )}
                  >
                    <span
                      className={cn(
                        "relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white",
                        p.color
                      )}
                    >
                      {p.initials}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full ring-2 ring-[var(--stage-card,var(--surface))]",
                          p.online ? "bg-emerald-400" : "bg-zinc-400"
                        )}
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{p.name}</div>
                      <div className="truncate text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                        {p.role}
                      </div>
                    </div>
                    <span
                      className={cn(
                        "inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                        active
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-[var(--stage-border,var(--border))]"
                      )}
                    >
                      {active && (
                        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
