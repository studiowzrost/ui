"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";

type ActivityType = "note" | "call" | "stage" | "email";

interface ActivityEntry {
  id: string;
  type: ActivityType;
  author: string;
  initials: string;
  color: string;
  text: string;
  time: string;
  isNew?: boolean;
}

const INITIAL_FEED: ActivityEntry[] = [
  {
    id: "a1",
    type: "stage",
    author: "Kacper Orziński",
    initials: "KO",
    color: "bg-emerald-500",
    text: "Zmienił etap szansy NordicPay z Kwalifikacja na Oferta (48 000 zł).",
    time: "12 min",
  },
  {
    id: "a2",
    type: "call",
    author: "Marta Kowalska",
    initials: "MK",
    color: "bg-sky-500",
    text: "Połączenie z klientem (14 min) — potwierdzony harmonogram wdrożenia na styczeń.",
    time: "2 godz.",
  },
  {
    id: "a3",
    type: "email",
    author: "Tomasz Nowak",
    initials: "TN",
    color: "bg-amber-500",
    text: "Wysłał podsumowanie audytu Core Web Vitals oraz ofertę PDF.",
    time: "Wczoraj",
  },
];

const FILTERS: { id: "all" | ActivityType; label: string }[] = [
  { id: "all", label: "Wszystkie" },
  { id: "note", label: "Notatki" },
  { id: "call", label: "Rozmowy" },
  { id: "stage", label: "Zmiany" },
];

const TYPE_META: Record<ActivityType, { label: string; badge: string }> = {
  note: { label: "Notatka", badge: "bg-emerald-500/12 text-emerald-500" },
  call: { label: "Rozmowa", badge: "bg-sky-500/12 text-sky-500" },
  stage: { label: "Etap", badge: "bg-amber-500/12 text-amber-500" },
  email: { label: "E-mail", badge: "bg-zinc-500/15 text-[var(--stage-muted,var(--foreground-muted))]" },
};

function TimelineRow({
  entry,
  isLast,
  onDelete,
}: {
  entry: ActivityEntry;
  isLast: boolean;
  onDelete?: (id: string) => void;
}) {
  const [entered, setEntered] = useState(!entry.isNew);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!entry.isNew) return;
    let r2 = 0;
    const r1 = window.requestAnimationFrame(() => {
      r2 = window.requestAnimationFrame(() => setEntered(true));
    });
    return () => {
      window.cancelAnimationFrame(r1);
      if (r2) window.cancelAnimationFrame(r2);
    };
  }, [entry.isNew]);

  const handleRemove = () => {
    if (!onDelete) return;
    setExiting(true);
    window.setTimeout(() => onDelete(entry.id), 240);
  };

  const meta = TYPE_META[entry.type];

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-280 ease-[cubic-bezier(0.32,0.72,0,1)]",
        exiting ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
      )}
    >
      <div className="overflow-hidden">
        <div
          style={{
            transform: entered
              ? "translate3d(0, 0, 0) scale(1)"
              : "translate3d(0, -14px, 0) scale(0.96)",
            opacity: entered ? 1 : 0,
            filter: entered ? "blur(0px)" : "blur(5px)",
          }}
          className="group grid grid-cols-[28px_1fr] gap-3 transition-[transform,opacity,filter] duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity,filter]"
        >
          {/* Left rail: exact pixel-centered avatar + connector line */}
          <div className="flex flex-col items-center">
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white shadow-xs",
                entry.color
              )}
            >
              {entry.initials}
            </span>
            {!isLast && (
              <span
                aria-hidden="true"
                className="my-1.5 w-px flex-1 bg-[var(--stage-border,var(--border))]"
              />
            )}
          </div>

          {/* Right content */}
          <div className={cn("min-w-0", !isLast && "pb-5")}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold">{entry.author}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider",
                    meta.badge
                  )}
                >
                  {meta.label}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                  {entry.time}
                </span>
                {entry.type === "note" && onDelete && (
                  <button
                    type="button"
                    onClick={handleRemove}
                    aria-label="Usuń notatkę"
                    className="inline-flex h-5 w-5 items-center justify-center rounded-md text-[var(--stage-muted,var(--foreground-muted))] opacity-0 transition-[opacity,color,background-color] group-hover:opacity-100 hover:bg-rose-500/12 hover:text-rose-500 cursor-pointer"
                  >
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <p className="mt-1 text-xs leading-relaxed text-[var(--stage-muted,var(--foreground-muted))]">
              {entry.text}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ActivityFeed({ className }: { className?: string }) {
  const [entries, setEntries] = useState<ActivityEntry[]>(INITIAL_FEED);
  const [filter, setFilter] = useState<"all" | ActivityType>("all");
  const [draft, setDraft] = useState("");

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const btn = tabRefs.current[filter];
    if (btn) {
      setPill({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [filter]);

  const addNote = (e: FormEvent) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean) return;
    setEntries((prev) => [
      {
        id: `a-${Date.now()}`,
        type: "note",
        author: "Kacper Orziński",
        initials: "KO",
        color: "bg-emerald-500",
        text: clean,
        time: "teraz",
        isNew: true,
      },
      ...prev,
    ]);
    setDraft("");
    if (filter !== "all" && filter !== "note") setFilter("all");
  };

  const deleteEntry = (id: string) =>
    setEntries((prev) => prev.filter((e) => e.id !== id));

  const visible =
    filter === "all" ? entries : entries.filter((e) => e.type === filter);

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-lg rounded-[20px] bg-[var(--stage-card,var(--surface))] p-5",
        className
      )}
    >
      {/* Quick Note Composer */}
      <form onSubmit={addNote} className="mb-4 flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Dodaj szybką notatkę do osi czasu..."
          className="h-10 flex-1 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 px-3 text-xs placeholder:text-[var(--stage-muted,var(--foreground-muted))] transition-colors focus:border-zinc-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="h-10 rounded-[10px] bg-[var(--stage-fg,var(--foreground))] px-3.5 text-xs font-semibold text-[var(--stage-bg,var(--background))] transition-[transform,scale,opacity] duration-150 active:scale-[0.97] disabled:opacity-35 cursor-pointer"
        >
          Dodaj
        </button>
      </form>

      {/* Sliding Filter Pills */}
      <div className="relative mb-5 inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 p-1">
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(${pill.left}px, 0, 0)`,
            width: pill.width,
          }}
          className="pointer-events-none absolute inset-y-1 left-0 rounded-full bg-[var(--stage-fg,var(--foreground))] transition-[transform,width] duration-260 ease-[var(--ui-ease-out-expo)]"
        />
        {FILTERS.map((f) => (
          <button
            key={f.id}
            ref={(el) => {
              tabRefs.current[f.id] = el;
            }}
            type="button"
            onClick={() => setFilter(f.id)}
            className={cn(
              "relative z-10 rounded-full px-3 py-1 text-[11px] font-medium transition-colors duration-180 cursor-pointer",
              filter === f.id
                ? "text-[var(--stage-bg,var(--background))]"
                : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Pixel-Aligned Timeline */}
      <div>
        {visible.length === 0 ? (
          <div className="rounded-[12px] border border-dashed border-[var(--stage-border,var(--border))] py-8 text-center text-xs text-[var(--stage-muted,var(--foreground-muted))]">
            Brak wpisów w tej kategorii.
          </div>
        ) : (
          visible.map((entry, idx) => (
            <TimelineRow
              key={entry.id}
              entry={entry}
              isLast={idx === visible.length - 1}
              onDelete={deleteEntry}
            />
          ))
        )}
      </div>
    </div>
  );
}
