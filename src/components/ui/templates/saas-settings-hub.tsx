"use client";

import { useEffect, useRef, useState } from "react";
import { SettingsMatrix } from "@/components/ui/saas/settings-matrix";
import { TeamRolesManager } from "@/components/ui/saas/team-roles-manager";
import { UsageQuotaCard } from "@/components/ui/saas/usage-quota-card";
import { BillingInvoicesPanel } from "@/components/ui/saas/billing-invoices-panel";
import { ApiKeysManager } from "@/components/ui/saas/api-keys-manager";
import { HoldToConfirm } from "@/components/ui/saas/hold-to-confirm";
import { cn } from "@/lib/cn";

const TABS = [
  { id: "general", label: "Ogólne" },
  { id: "team", label: "Zespół i role" },
  { id: "billing", label: "Billing i limity" },
  { id: "api", label: "Klucze API" },
  { id: "danger", label: "Strefa zagrożenia" },
] as const;

type SettingsTab = (typeof TABS)[number]["id"];

export function SaasSettingsHub({ className }: { className?: string }) {
  const [tab, setTab] = useState<SettingsTab>("general");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const btn = tabRefs.current[tab];
    if (btn) setPill({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [tab]);

  return (
    <div
      className={cn(
        "w-full bg-[var(--stage-bg,var(--background))] p-4 sm:p-6",
        className
      )}
    >
      <div className="mx-auto max-w-3xl space-y-5">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Ustawienia organizacji · Wzrost Studio
          </h2>
          <p className="mt-0.5 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
            Kompletny hub ustawień SaaS złożony z modułów Fazy 5.
          </p>
        </div>

        {/* Sliding Tab Bar */}
        <div className="overflow-x-auto pb-1">
          <div className="relative inline-flex items-center gap-1 rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-1">
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${pill.left}px, 0, 0)`,
                width: pill.width,
              }}
              className="pointer-events-none absolute inset-y-1 left-0 rounded-full bg-[var(--stage-fg,var(--foreground))] transition-[transform,width] duration-260 ease-[var(--ui-ease-out-expo)]"
            />
            {TABS.map((t) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[t.id] = el;
                }}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-180 cursor-pointer",
                  tab === t.id
                    ? "text-[var(--stage-bg,var(--background))]"
                    : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Settings View */}
        <div>
          {tab === "general" && <SettingsMatrix className="max-w-none" />}
          {tab === "team" && <TeamRolesManager className="max-w-none" />}
          {tab === "billing" && (
            <div className="space-y-4">
              <UsageQuotaCard className="max-w-none" />
              <BillingInvoicesPanel className="max-w-none" />
            </div>
          )}
          {tab === "api" && <ApiKeysManager className="max-w-none" />}
          {tab === "danger" && <HoldToConfirm className="max-w-none" />}
        </div>
      </div>
    </div>
  );
}
