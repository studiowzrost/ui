"use client";

import { useState } from "react";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { cn } from "@/lib/cn";

const STAGES = [
  { id: "new", label: "Nowy" },
  { id: "qualified", label: "Kwalifikacja" },
  { id: "proposal", label: "Oferta" },
  { id: "won", label: "Wygrany" },
] as const;

const TABS = [
  { id: "overview", label: "Przegląd" },
  { id: "activity", label: "Aktywność" },
  { id: "files", label: "Pliki (2)" },
] as const;

export interface RecordInspectorProps {
  title?: string;
  company?: string;
  valuePln?: number;
  initialStage?: (typeof STAGES)[number]["id"];
  onClose?: () => void;
  className?: string;
}

export function RecordInspector({
  title = "System komponentów UI + CRM",
  company = "NordicPay Sp. z o.o.",
  valuePln = 48000,
  initialStage = "proposal",
  onClose,
  className,
}: RecordInspectorProps) {
  const [stage, setStage] = useState<(typeof STAGES)[number]["id"]>(initialStage);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("overview");
  const [quickFeedback, setQuickFeedback] = useState<string | null>(null);
  const [note, setNote] = useState(
    "Klient zaakceptował wycenę Fazy 1–2. Czekamy na podpisanie umowy w piątek."
  );

  const stageIdx = STAGES.findIndex((s) => s.id === stage);
  const tabIdx = TABS.findIndex((t) => t.id === tab);

  const triggerAction = (msg: string) => {
    setQuickFeedback(msg);
    window.setTimeout(() => setQuickFeedback(null), 1800);
  };

  return (
    <div
      className={cn(
        "ui-elevation-lg ui-border-gradient w-full max-w-md rounded-[22px] bg-[var(--stage-card,var(--surface))] p-5",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <StatusBadge tone={stage === "won" ? "success" : "info"} pulse>
              {STAGES[stageIdx].label}
            </StatusBadge>
            <span className="font-mono text-[11px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
              #DEAL-204
            </span>
          </div>
          <h3 className="mt-2 truncate text-base font-semibold tracking-tight">
            {title}
          </h3>
          <p className="text-xs text-[var(--stage-muted,var(--foreground-muted))]">
            {company} ·{" "}
            <strong className="font-mono font-semibold tabular-nums text-[var(--stage-fg,var(--foreground))]">
              {valuePln.toLocaleString("pl-PL")} zł
            </strong>
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij panel"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--stage-muted,var(--foreground-muted))] hover:bg-zinc-950/6 hover:text-current dark:hover:bg-white/10 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Interactive Stage Stepper */}
      <div className="mt-4">
        <div className="grid grid-cols-4 gap-1.5">
          {STAGES.map((st, idx) => {
            const passed = idx <= stageIdx;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStage(st.id)}
                className="group text-left cursor-pointer"
              >
                <div
                  className={cn(
                    "h-1.5 w-full rounded-full transition-colors duration-260",
                    passed
                      ? stage === "won"
                        ? "bg-emerald-500"
                        : "bg-[var(--stage-fg,var(--foreground))]"
                      : "bg-zinc-500/20 group-hover:bg-zinc-500/35"
                  )}
                />
                <span
                  className={cn(
                    "mt-1.5 block truncate font-mono text-[10px] transition-colors",
                    idx === stageIdx
                      ? "font-semibold text-[var(--stage-fg,var(--foreground))]"
                      : "text-[var(--stage-muted,var(--foreground-muted))]"
                  )}
                >
                  {st.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 flex items-center gap-2">
        {[
          { label: "Zadzwoń", msg: "Rozpoczęto połączenie..." },
          { label: "E-mail", msg: "Otwarto szkic wiadomości" },
          { label: "Zadanie", msg: "Dodano przypomnienie na jutro" },
        ].map((act) => (
          <button
            key={act.label}
            type="button"
            onClick={() => triggerAction(act.msg)}
            className="flex h-9 flex-1 items-center justify-center rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/65 text-xs font-medium transition-[transform,scale,background-color] duration-150 active:scale-[0.97] hover:bg-[var(--stage-card-nested,var(--surface-muted))] cursor-pointer"
          >
            {act.label}
          </button>
        ))}
      </div>

      {quickFeedback && (
        <div className="mt-2.5 rounded-[10px] bg-emerald-500/12 px-3 py-1.5 text-center font-mono text-[11px] font-medium text-emerald-500">
          {quickFeedback}
        </div>
      )}

      {/* Sliding Segmented Tabs */}
      <div className="relative mt-4 grid grid-cols-3 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 p-1">
        <span
          aria-hidden="true"
          style={{ transform: `translate3d(${tabIdx * 100}%, 0, 0)` }}
          className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-[6px] bg-[var(--stage-card,var(--surface))] shadow-2xs transition-transform duration-260 ease-[var(--ui-ease-out-expo)]"
        />
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "relative z-10 py-1.5 text-[11px] font-medium transition-colors cursor-pointer",
              tab === t.id
                ? "text-[var(--stage-fg,var(--foreground))]"
                : "text-[var(--stage-muted,var(--foreground-muted))]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Panel */}
      <div className="mt-4 min-h-[150px]">
        {tab === "overview" && (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3 border-b border-[var(--stage-border,var(--border))] pb-3">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                  Właściciel
                </div>
                <div className="mt-0.5 font-medium">Kacper Orziński</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                  Planowane zamknięcie
                </div>
                <div className="mt-0.5 font-mono font-medium">28 gru 2026</div>
              </div>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
                Notatka robocza
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="mt-1.5 w-full resize-none rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/55 p-2.5 text-xs leading-relaxed focus:border-zinc-500 focus:outline-none"
              />
            </div>
          </div>
        )}

        {tab === "activity" && (
          <div className="space-y-2.5 text-xs">
            {[
              { time: "Dziś, 11:10", text: "Wysłano finalny kosztorys PDF" },
              { time: "Wczoraj, 16:40", text: "Rozmowa 18 min z CTO NordicPay" },
              { time: "3 dni temu", text: "Zmiana etapu: Kwalifikacja → Oferta" },
            ].map((ev) => (
              <div
                key={ev.time}
                className="flex items-baseline justify-between gap-3 border-b border-[var(--stage-border,var(--border))] pb-2 last:border-none"
              >
                <span className="font-medium">{ev.text}</span>
                <span className="shrink-0 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                  {ev.time}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "files" && (
          <div className="space-y-2 text-xs">
            {[
              { name: "Oferta_NordicPay_2026.pdf", size: "1.4 MB" },
              { name: "Specyfikacja_DesignSystem.fig", size: "6.8 MB" },
            ].map((f) => (
              <div
                key={f.name}
                className="flex items-center justify-between rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/50 px-3 py-2.5"
              >
                <span className="truncate font-medium">{f.name}</span>
                <span className="shrink-0 font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                  {f.size}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
