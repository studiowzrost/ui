"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface InlineEditableFieldProps {
  label: string;
  initialValue: string;
  type?: "text" | "currency";
  className?: string;
}

export function InlineEditableField({
  label,
  initialValue,
  type = "text",
  className,
}: InlineEditableFieldProps) {
  const [value, setValue] = useState(initialValue);
  const [draft, setDraft] = useState(initialValue);
  const [editing, setEditing] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    setEditing(false);
    const clean = draft.trim();
    if (!clean || clean === value) {
      setDraft(value);
      return;
    }
    setValue(clean);
    setSaveState("saving");
    window.setTimeout(() => {
      setSaveState("saved");
      window.setTimeout(() => setSaveState("idle"), 1400);
    }, 320);
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  const formatted =
    type === "currency" && !Number.isNaN(Number(value))
      ? `${Number(value).toLocaleString("pl-PL")} zł`
      : value;

  return (
    <div className={cn("flex items-center justify-between gap-3 py-2", className)}>
      <span className="text-xs text-[var(--stage-muted,var(--foreground-muted))]">
        {label}
      </span>

      <div className="flex items-center gap-2">
        {saveState !== "idle" && (
          <span
            className={cn(
              "font-mono text-[10px] transition-opacity",
              saveState === "saved" ? "text-emerald-500" : "text-[var(--stage-muted,var(--foreground-muted))]"
            )}
          >
            {saveState === "saving" ? "Zapis..." : "Zapisano"}
          </span>
        )}

        {editing ? (
          <input
            ref={inputRef}
            type={type === "currency" ? "number" : "text"}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
              if (e.key === "Escape") cancel();
            }}
            className="h-8 w-44 rounded-[8px] border border-[var(--stage-fg,var(--foreground))]/40 bg-[var(--stage-card-nested,var(--surface-muted))] px-2.5 text-right text-xs font-semibold tabular-nums focus:outline-none"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setDraft(value);
              setEditing(true);
            }}
            className="group inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-transparent px-2.5 text-xs font-semibold tabular-nums transition-colors hover:border-[var(--stage-border,var(--border))] hover:bg-[var(--stage-card-nested,var(--surface-muted))]/70 cursor-pointer"
          >
            <span>{formatted}</span>
            <svg
              className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export function InlineEditableDemo() {
  return (
    <div className="ui-elevation-sm ui-border-gradient w-full max-w-md divide-y divide-[var(--stage-border,var(--border))] rounded-[20px] bg-[var(--stage-card,var(--surface))] px-4 py-2">
      <InlineEditableField
        label="Nazwa szansy"
        initialValue="Redesign SaaS 2026"
      />
      <InlineEditableField
        label="Wartość kontraktu"
        initialValue="42000"
        type="currency"
      />
      <InlineEditableField
        label="Osoba kontaktowa"
        initialValue="Anna Kowalczyk (CTO)"
      />
    </div>
  );
}
