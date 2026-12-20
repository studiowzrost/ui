"use client";

import { useState } from "react";
import { SpringToggle } from "@/components/ui/buttons/spring-toggle";
import { cn } from "@/lib/cn";

interface SettingState {
  emailAlerts: boolean;
  slackDeals: boolean;
  twoFactor: boolean;
  weeklyDigest: boolean;
}

const DEFAULT_SETTINGS: SettingState = {
  emailAlerts: true,
  slackDeals: true,
  twoFactor: true,
  weeklyDigest: false,
};

const SETTING_ROWS: {
  key: keyof SettingState;
  title: string;
  desc: string;
}[] = [
  {
    key: "emailAlerts",
    title: "Powiadomienia o nowych leadach",
    desc: "Natychmiastowy e-mail, gdy nowy formularz trafi do pipeline'u.",
  },
  {
    key: "slackDeals",
    title: "Alerty Slack dla wygranych szans",
    desc: "Publikuj podsumowanie na kanale #sales po zamknięciu kontraktu.",
  },
  {
    key: "twoFactor",
    title: "Wymagaj 2FA dla członków zespołu",
    desc: "Każdy użytkownik musi potwierdzić logowanie kodem OTP.",
  },
  {
    key: "weeklyDigest",
    title: "Tygodniowy raport KPI w poniedziałek",
    desc: "Automatyczne zestawienie przychodu, konwersji i aktywności.",
  },
];

export function SettingsMatrix({ className }: { className?: string }) {
  const [saved, setSaved] = useState<SettingState>(DEFAULT_SETTINGS);
  const [draft, setDraft] = useState<SettingState>(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);

  const isDirty = (Object.keys(saved) as (keyof SettingState)[]).some(
    (k) => saved[k] !== draft[k]
  );

  const handleSave = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaved(draft);
      setSaving(false);
    }, 520);
  };

  return (
    <div className={cn("relative w-full max-w-xl pb-16", className)}>
      <div className="ui-elevation-sm ui-border-gradient divide-y divide-[var(--stage-border,var(--border))] rounded-[20px] bg-[var(--stage-card,var(--surface))] px-5 py-2">
        {SETTING_ROWS.map((row) => (
          <div
            key={row.key}
            className="flex items-center justify-between gap-4 py-3.5"
          >
            <div className="min-w-0">
              <div className="text-xs font-semibold">{row.title}</div>
              <div className="mt-0.5 text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                {row.desc}
              </div>
            </div>

            <SpringToggle
              checked={draft[row.key]}
              onChange={(checked) =>
                setDraft((prev) => ({ ...prev, [row.key]: checked }))
              }
            />
          </div>
        ))}
      </div>

      {/* Floating Unsaved Changes Dock (springs up smoothly from bottom) */}
      <div
        className={cn(
          "ui-elevation-lg absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 rounded-[16px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/95 px-4 py-2.5 backdrop-blur-xl transition-[transform,opacity] duration-340 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform",
          isDirty
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <div className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          <span className="font-medium">Masz niezapisane zmiany</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => setDraft(saved)}
            className="h-8 rounded-[8px] px-3 text-xs font-medium text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:text-current cursor-pointer"
          >
            Cofnij
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-[var(--stage-fg,var(--foreground))] px-3.5 text-xs font-semibold text-[var(--stage-bg,var(--background))] transition-[transform,scale] duration-150 active:scale-[0.97] cursor-pointer"
          >
            {saving && (
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}
            {saving ? "Zapis..." : "Zapisz zmiany"}
          </button>
        </div>
      </div>
    </div>
  );
}
