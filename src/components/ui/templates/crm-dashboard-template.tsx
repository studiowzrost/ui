"use client";

import { useState } from "react";
import { OdometerCounter } from "@/components/ui/text/odometer-counter";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { KanbanBoard } from "@/components/ui/crm/kanban-board";
import { SplitInbox } from "@/components/ui/crm/split-inbox";
import { SettingsMatrix } from "@/components/ui/saas/settings-matrix";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { id: "overview", label: "Przegląd" },
  { id: "deals", label: "Pipeline", badge: 5 },
  { id: "inbox", label: "Skrzynka", badge: 2 },
  { id: "settings", label: "Ustawienia" },
] as const;

const METRICS = [
  { label: "Przychód MRR", value: 84200, suffix: " zł", delta: "+28,4%", positive: true },
  { label: "Aktywne szanse", value: 194, suffix: "", delta: "+31,5%", positive: true },
  { label: "Śr. cykl zamknięcia", value: 14, suffix: " dni", delta: "-19%", positive: true },
];

const RECENT_DEALS = [
  { id: "1", name: "System komponentów UI", client: "NordicPay", stage: "Oferta", tone: "info" as const, owner: "KO", color: "bg-emerald-500", value: 48000 },
  { id: "2", name: "Redesign Panelu SaaS", client: "Kinetic AI", stage: "Kwalifikacja", tone: "warning" as const, owner: "MK", color: "bg-sky-500", value: 32000 },
  { id: "3", name: "Landing + Animacje", client: "Veloce", stage: "Wygrane", tone: "success" as const, owner: "TN", color: "bg-amber-500", value: 19500 },
  { id: "4", name: "Audyt Core Web Vitals", client: "Synapse Cloud", stage: "Wygrane", tone: "success" as const, owner: "KO", color: "bg-emerald-500", value: 14000 },
];

const FUNNEL = [
  { label: "Leady", count: 420, pct: 100 },
  { label: "Kwalifikacja", count: 218, pct: 52 },
  { label: "Oferta", count: 114, pct: 27 },
  { label: "Wygrane", count: 62, pct: 15 },
];

const ACTIVITY = [
  { id: "a1", who: "Kacper", text: "przesunął NordicPay na Oferta", time: "12 min" },
  { id: "a2", who: "Marta", text: "zakończyła call z Kinetic AI (14 min)", time: "2 godz." },
  { id: "a3", who: "Tomasz", text: "wysłał raport CWV do Synapse", time: "Wczoraj" },
];

export function CrmDashboardTemplate({ className }: { className?: string }) {
  const [section, setSection] = useState<(typeof NAV_ITEMS)[number]["id"]>("overview");
  const [synced, setSynced] = useState(false);

  const handleSync = () => {
    setSynced(true);
    window.setTimeout(() => setSynced(false), 1600);
  };

  return (
    /* Single unified hairline app shell — zero nested boxes */
    <div
      className={cn(
        "flex min-h-[600px] w-full flex-col bg-[var(--stage-bg,var(--background))] text-[var(--stage-fg,var(--foreground))] md:flex-row",
        className
      )}
    >
      {/* Flush Left Navigation Rail (hairline border-r only) */}
      <aside className="flex shrink-0 flex-row items-center justify-between gap-2 border-b border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/60 px-3 py-2.5 md:w-52 md:flex-col md:items-stretch md:justify-between md:border-b-0 md:border-r md:px-3 md:py-4">
        <div className="flex items-center gap-3 md:flex-col md:items-stretch md:gap-5">
          {/* Brand */}
          <div className="flex items-center gap-2.5 px-1.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[var(--stage-fg,var(--foreground))] font-mono text-[10px] font-bold text-[var(--stage-bg,var(--background))]">
              WS
            </span>
            <div className="hidden md:block">
              <div className="text-xs font-semibold leading-tight">Wzrost CRM</div>
              <div className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                Pro Workspace
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex items-center gap-1 md:flex-col md:items-stretch">
            {NAV_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={cn(
                    "flex h-8 items-center justify-between gap-2 rounded-[8px] px-2.5 text-xs font-medium transition-[background-color,color,scale] duration-160 active:scale-[0.97] cursor-pointer",
                    active
                      ? "bg-zinc-950/8 text-[var(--stage-fg,var(--foreground))] dark:bg-white/10"
                      : "text-[var(--stage-muted,var(--foreground-muted))] hover:bg-zinc-950/4 hover:text-[var(--stage-fg,var(--foreground))] dark:hover:bg-white/[0.05]"
                  )}
                >
                  <span>{item.label}</span>
                  {"badge" in item && item.badge !== undefined && (
                    <span className="hidden font-mono text-[10px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))] md:inline">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-2 border-t border-[var(--stage-border,var(--border))] px-1.5 pt-3 md:flex">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 font-mono text-[9px] font-bold text-white">
            KO
          </span>
          <div className="min-w-0">
            <div className="truncate text-[11px] font-medium">Kacper</div>
            <div className="truncate font-mono text-[9px] text-[var(--stage-muted,var(--foreground-muted))]">
              Online
            </div>
          </div>
        </div>
      </aside>

      {/* Main Canvas (hairline dividers, zero card-in-card slop) */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Flush Top Header */}
        <header className="flex h-13 shrink-0 items-center justify-between gap-3 border-b border-[var(--stage-border,var(--border))] px-5">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[var(--stage-muted,var(--foreground-muted))]">
              Wzrost Studio
            </span>
            <span className="text-[var(--stage-muted,var(--foreground-muted))]/40">
              /
            </span>
            <span className="font-semibold">
              {NAV_ITEMS.find((n) => n.id === section)?.label}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSync}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-[8px] border px-2.5 text-[11px] font-medium transition-[background-color,border-color,color,scale] duration-180 active:scale-[0.97] cursor-pointer",
              synced
                ? "ui-confirm-pulse border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
                : "border-[var(--stage-border,var(--border))] hover:bg-zinc-950/5 dark:hover:bg-white/6"
            )}
          >
            <span className="relative inline-grid h-3 w-3 place-items-center">
              <svg
                className={cn(
                  "col-start-1 row-start-1 h-3 w-3 transition-[opacity,filter,scale] duration-200",
                  synced ? "scale-75 opacity-0 blur-[3px]" : "scale-100 opacity-100 blur-0"
                )}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
              </svg>
              <svg
                className={cn(
                  "col-start-1 row-start-1 h-3 w-3 transition-[opacity,filter,scale] duration-200",
                  synced ? "scale-100 opacity-100 blur-0" : "scale-75 opacity-0 blur-[3px]"
                )}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <span>{synced ? "Zsynchronizowano" : "Odśwież"}</span>
          </button>
        </header>

        {section === "deals" ? (
          <div className="p-5">
            <KanbanBoard />
          </div>
        ) : section === "inbox" ? (
          <div className="p-5">
            <SplitInbox className="max-w-none" />
          </div>
        ) : section === "settings" ? (
          <div className="p-5">
            <SettingsMatrix className="max-w-none" />
          </div>
        ) : (
          <div className="flex flex-1 flex-col">
            {/* Row 1: Flush 3-Column KPI Strip (hairline divide-x, zero boxes) */}
            <div className="grid border-b border-[var(--stage-border,var(--border))] sm:grid-cols-3 sm:divide-x sm:divide-[var(--stage-border,var(--border))]">
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  className="border-b border-[var(--stage-border,var(--border))] px-5 py-4 last:border-b-0 sm:border-b-0"
                >
                  <div className="flex items-center justify-between text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                    <span>{m.label}</span>
                    <span className="font-mono font-semibold text-emerald-500">
                      {m.delta}
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <OdometerCounter
                      value={m.value}
                      suffix={m.suffix}
                      className="text-2xl font-semibold tracking-tight"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Row 2: Hairline 2-Column Workspace (Deals Table | Funnel + Activity) */}
            <div className="grid flex-1 lg:grid-cols-[1.35fr_1fr] lg:divide-x lg:divide-[var(--stage-border,var(--border))]">
              {/* Left: Clean Borderless Deals Table */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between border-b border-[var(--stage-border,var(--border))] px-5 py-3">
                  <span className="text-xs font-semibold">Aktywne szanse</span>
                  <button
                    type="button"
                    onClick={() => setSection("deals")}
                    className="text-[11px] font-medium text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:text-[var(--stage-fg,var(--foreground))] cursor-pointer"
                  >
                    Otwórz Kanban →
                  </button>
                </div>

                <div className="divide-y divide-[var(--stage-border,var(--border))]">
                  {RECENT_DEALS.map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-3 px-5 py-3 text-xs transition-colors hover:bg-zinc-950/[0.02] dark:hover:bg-white/[0.025]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white",
                            d.color
                          )}
                        >
                          {d.owner}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-medium">{d.name}</div>
                          <div className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                            {d.client}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <StatusBadge tone={d.tone}>{d.stage}</StatusBadge>
                        <span className="w-20 text-right font-mono font-semibold tabular-nums">
                          {d.value.toLocaleString("pl-PL")} zł
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Funnel + Activity separated by a single hairline */}
              <div className="flex flex-col divide-y divide-[var(--stage-border,var(--border))] border-t border-[var(--stage-border,var(--border))] lg:border-t-0">
                {/* Compact Sales Funnel */}
                <div className="px-5 py-4">
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-semibold">Lejek konwersji</span>
                    <span className="font-mono text-[10px] text-emerald-500">
                      14,8% win rate
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {FUNNEL.map((f) => (
                      <div key={f.label} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[var(--stage-muted,var(--foreground-muted))]">
                            {f.label}
                          </span>
                          <span className="font-mono font-semibold tabular-nums">
                            {f.count}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-500/12">
                          <div
                            style={{ width: `${f.pct}%` }}
                            className="h-full rounded-full bg-[var(--stage-fg,var(--foreground))]/80"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compact Activity Stream */}
                <div className="px-5 py-4">
                  <div className="mb-3 text-xs font-semibold">Ostatnie zdarzenia</div>
                  <div className="space-y-2.5">
                    {ACTIVITY.map((a) => (
                      <div
                        key={a.id}
                        className="flex items-baseline justify-between gap-3 text-xs"
                      >
                        <p className="min-w-0 truncate text-[var(--stage-muted,var(--foreground-muted))]">
                          <strong className="font-medium text-[var(--stage-fg,var(--foreground))]">
                            {a.who}
                          </strong>{" "}
                          {a.text}
                        </p>
                        <span className="shrink-0 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                          {a.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
