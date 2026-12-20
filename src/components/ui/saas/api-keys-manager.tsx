"use client";

import { useState } from "react";
import { CopyButton } from "@/components/ui/buttons/copy-button";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { cn } from "@/lib/cn";

interface ApiKeyItem {
  id: string;
  name: string;
  prefix: string;
  secret: string;
  lastUsed: string;
  active: boolean;
}

const INITIAL_KEYS: ApiKeyItem[] = [
  {
    id: "k1",
    name: "Production CRM Sync",
    prefix: "wz_live_9a4f",
    secret: "wz_live_9a4f8c2e1b7d4a6f9032e8a1",
    lastUsed: "2 min temu",
    active: true,
  },
  {
    id: "k2",
    name: "Staging Webhook Worker",
    prefix: "wz_test_3c18",
    secret: "wz_test_3c18b4a9d2f0e6c71849ab22",
    lastUsed: "3 godz. temu",
    active: true,
  },
];

export function ApiKeysManager({ className }: { className?: string }) {
  const [keys, setKeys] = useState<ApiKeyItem[]>(INITIAL_KEYS);
  const [newName, setNewName] = useState("");
  const [revealedId, setRevealedId] = useState<string | null>(null);

  const createKey = () => {
    const label = newName.trim() || `Klucz API #${keys.length + 1}`;
    const rand = Math.random().toString(16).slice(2, 6);
    const full = `wz_live_${rand}${Math.random().toString(16).slice(2, 14)}`;
    const item: ApiKeyItem = {
      id: `k-${Date.now()}`,
      name: label,
      prefix: `wz_live_${rand}`,
      secret: full,
      lastUsed: "Nigdy nie użyty",
      active: true,
    };
    setKeys((prev) => [item, ...prev]);
    setRevealedId(item.id);
    setNewName("");
  };

  const revokeKey = (id: string) => {
    setKeys((prev) =>
      prev.map((k) => (k.id === id ? { ...k, active: false } : k))
    );
  };

  return (
    /* Concentric: outer 20px - 12px padding = 8px inner */
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-2xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3",
        className
      )}
    >
      {/* Create bar */}
      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/60 p-2.5">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Nazwa nowego klucza (np. Zapier Integration)..."
          className="h-9 min-w-[200px] flex-1 rounded-[8px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-3 text-xs placeholder:text-[var(--stage-muted,var(--foreground-muted))] focus:border-zinc-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={createKey}
          className="h-9 rounded-[8px] bg-[var(--stage-fg,var(--foreground))] px-3.5 text-xs font-semibold text-[var(--stage-bg,var(--background))] transition-[transform,scale] duration-150 active:scale-[0.97] cursor-pointer"
        >
          Wygeneruj klucz
        </button>
      </div>

      {/* Keys list */}
      <div className="space-y-2">
        {keys.map((item) => {
          const isRevealed = revealedId === item.id;
          return (
            <div
              key={item.id}
              className={cn(
                "flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-3 transition-opacity",
                !item.active && "opacity-55"
              )}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold">{item.name}</span>
                  <StatusBadge
                    tone={item.active ? "success" : "error"}
                    pulse={item.active}
                  >
                    {item.active ? "Aktywny" : "Unieważniony"}
                  </StatusBadge>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <code className="rounded-md bg-[var(--stage-card-nested,var(--surface-muted))] px-2 py-0.5 text-[var(--stage-fg,var(--foreground))]">
                    {isRevealed ? item.secret : `${item.prefix}••••••••••••`}
                  </code>
                  <button
                    type="button"
                    onClick={() => setRevealedId(isRevealed ? null : item.id)}
                    className="text-[10px] text-[var(--stage-muted,var(--foreground-muted))] hover:text-current cursor-pointer"
                  >
                    {isRevealed ? "Ukryj" : "Pokaż"}
                  </button>
                  <span className="text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                    · {item.lastUsed}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CopyButton
                  value={item.secret}
                  label="Kopiuj"
                  copiedLabel="Skopiowano"
                />
                {item.active && (
                  <button
                    type="button"
                    onClick={() => revokeKey(item.id)}
                    className="h-9 rounded-[10px] border border-rose-500/30 bg-rose-500/10 px-3 text-xs font-medium text-rose-500 transition-colors hover:bg-rose-500/20 cursor-pointer"
                  >
                    Unieważnij
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
