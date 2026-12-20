"use client";

import { useState } from "react";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { cn } from "@/lib/cn";

const INVOICES = [
  { id: "FV-2026/04", date: "01 gru 2026", amount: "1 490 zł", paid: true },
  { id: "FV-2026/03", date: "01 lis 2026", amount: "1 490 zł", paid: true },
  { id: "FV-2026/02", date: "01 paź 2026", amount: "1 490 zł", paid: true },
  { id: "FV-2026/01", date: "01 wrz 2026", amount: "990 zł", paid: false },
];

export function BillingInvoicesPanel({ className }: { className?: string }) {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownload = (id: string) => {
    setDownloadedId(id);
    window.setTimeout(() => {
      setDownloadedId((cur) => (cur === id ? null : cur));
    }, 1500);
  };

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-2xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-5",
        className
      )}
    >
      {/* Top: Plan + Sleek Payment Card */}
      <div className="grid gap-4 sm:grid-cols-[1fr_230px]">
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">Plan Pro Agency</span>
              <StatusBadge tone="success" pulse>
                Aktywny
              </StatusBadge>
            </div>
            <p className="mt-1 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
              Rozliczenie miesięczne · kolejne pobranie 1 stycznia 2027.
            </p>
          </div>

          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums">
              1 490 zł
            </span>
            <span className="text-xs text-[var(--stage-muted,var(--foreground-muted))]">
              / mies. netto
            </span>
          </div>
        </div>

        {/* Sleek Metallic Payment Card */}
        <div className="group relative flex h-32 flex-col justify-between overflow-hidden rounded-[14px] border border-white/15 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black p-3.5 text-white shadow-lg">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/15 blur-2xl transition-transform duration-500 group-hover:scale-125"
          />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/70">
              Wzrost Card
            </span>
            <span className="flex items-center -space-x-1.5">
              <span className="h-4 w-4 rounded-full bg-rose-500/90" />
              <span className="h-4 w-4 rounded-full bg-amber-400/90" />
            </span>
          </div>
          <div className="relative">
            <div className="font-mono text-xs tracking-widest tabular-nums">
              •••• •••• •••• 4242
            </div>
            <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-white/65">
              <span>WZROST STUDIO</span>
              <span>09/28</span>
            </div>
          </div>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="mt-5 border-t border-[var(--stage-border,var(--border))] pt-4">
        <div className="mb-2.5 text-xs font-semibold">Historia faktur</div>
        <div className="divide-y divide-[var(--stage-border,var(--border))]">
          {INVOICES.map((inv) => {
            const done = downloadedId === inv.id;
            return (
              <div
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono font-semibold">{inv.id}</span>
                  <span className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                    {inv.date}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <StatusBadge tone={inv.paid ? "success" : "warning"}>
                    {inv.paid ? "Opłacona" : "Oczekuje"}
                  </StatusBadge>
                  <span className="w-18 text-right font-mono font-semibold tabular-nums">
                    {inv.amount}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDownload(inv.id)}
                    className={cn(
                      "inline-grid h-7 place-items-center rounded-[8px] border border-[var(--stage-border,var(--border))] px-2.5 text-[11px] font-medium transition-[background-color,scale,border-color] duration-180 hover:bg-zinc-950/6 active:scale-[0.97] dark:hover:bg-white/10 cursor-pointer",
                      done && "ui-confirm-pulse border-emerald-500/40"
                    )}
                  >
                    <span
                      className={cn(
                        "col-start-1 row-start-1 transition-[opacity,filter] duration-180",
                        done ? "opacity-0 blur-[3px]" : "opacity-100 blur-0"
                      )}
                    >
                      PDF
                    </span>
                    <span
                      className={cn(
                        "col-start-1 row-start-1 text-emerald-500 transition-[opacity,filter] duration-180",
                        done ? "opacity-100 blur-0" : "opacity-0 blur-[3px]"
                      )}
                    >
                      Pobrano
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
