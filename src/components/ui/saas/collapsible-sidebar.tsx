"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export interface WorkspaceOption {
  id: string;
  name: string;
  plan: string;
  initials: string;
  color: string;
}

export interface SidebarNavItem {
  id: string;
  label: string;
  badge?: number;
  icon: "home" | "deals" | "contacts" | "inbox" | "analytics" | "settings";
}

const DEFAULT_WORKSPACES: WorkspaceOption[] = [
  { id: "ws", name: "Wzrost Studio", plan: "Pro Plan", initials: "WS", color: "bg-emerald-500" },
  { id: "np", name: "NordicPay CRM", plan: "Enterprise", initials: "NP", color: "bg-sky-500" },
  { id: "ka", name: "Kinetic AI", plan: "Starter", initials: "KA", color: "bg-amber-500" },
];

const DEFAULT_NAV: SidebarNavItem[] = [
  { id: "overview", label: "Przegląd", icon: "home" },
  { id: "deals", label: "Pipeline szans", badge: 12, icon: "deals" },
  { id: "contacts", label: "Kontakty", icon: "contacts" },
  { id: "inbox", label: "Skrzynka", badge: 4, icon: "inbox" },
  { id: "analytics", label: "Analityka", icon: "analytics" },
  { id: "settings", label: "Ustawienia", icon: "settings" },
];

function NavIcon({ name }: { name: SidebarNavItem["icon"] }) {
  const cls = "h-4 w-4 shrink-0";
  switch (name) {
    case "home":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
      );
    case "deals":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="5" height="16" rx="1.5" />
          <rect x="10" y="4" width="5" height="11" rx="1.5" />
          <rect x="17" y="4" width="4" height="14" rx="1.5" />
        </svg>
      );
    case "contacts":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
          <path d="M16.5 11a3 3 0 1 0 0-6" />
          <path d="M21.5 20a5.5 5.5 0 0 0-4.5-5.4" />
        </svg>
      );
    case "inbox":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" />
          <path d="m3.5 7.5 8.5 6 8.5-6" />
        </svg>
      );
    case "analytics":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19V5M4 19h16" />
          <path d="m8 15 4-4 3 2.5 5-6" />
        </svg>
      );
    case "settings":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      );
  }
}

export interface CollapsibleSidebarProps {
  workspaces?: WorkspaceOption[];
  items?: SidebarNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  defaultCollapsed?: boolean;
  className?: string;
}

export function CollapsibleSidebar({
  workspaces = DEFAULT_WORKSPACES,
  items = DEFAULT_NAV,
  activeId: controlledActive,
  onSelect,
  defaultCollapsed = false,
  className,
}: CollapsibleSidebarProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [internalActive, setInternalActive] = useState(items[0]?.id ?? "overview");
  const [workspace, setWorkspace] = useState(workspaces[0]);
  const [wsOpen, setWsOpen] = useState(false);

  const active = controlledActive ?? internalActive;
  const selectItem = (id: string) => {
    setInternalActive(id);
    onSelect?.(id);
  };

  return (
    /* Concentric: outer 20px - 10px padding = 10px inner */
    <aside
      style={{ width: collapsed ? 72 : 248 }}
      className={cn(
        "ui-elevation-sm ui-border-gradient relative flex h-[440px] shrink-0 flex-col justify-between rounded-[20px] bg-[var(--stage-card,var(--surface))] p-2.5 transition-[width] duration-300 ease-[var(--ui-ease-out-expo)]",
        className
      )}
    >
      {/* Top: Workspace Switcher */}
      <div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setWsOpen((v) => !v)}
            aria-expanded={wsOpen}
            className={cn(
              "flex h-11 w-full items-center gap-2.5 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 px-2 text-left transition-colors hover:bg-[var(--stage-card-nested,var(--surface-muted))] cursor-pointer",
              collapsed && "justify-center px-0"
            )}
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] font-mono text-[11px] font-bold text-white",
                workspace.color
              )}
            >
              {workspace.initials}
            </span>
            {!collapsed && (
              <>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold">
                    {workspace.name}
                  </div>
                  <div className="truncate font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                    {workspace.plan}
                  </div>
                </div>
                <svg
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 text-[var(--stage-muted,var(--foreground-muted))] transition-transform duration-200",
                    wsOpen && "rotate-180"
                  )}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </>
            )}
          </button>

          {/* Workspace dropdown — 200ms in, 160ms out (20% shorter), scale-95 from trigger */}
          <div
            className={cn(
              "ui-elevation-lg absolute left-0 top-[calc(100%+6px)] z-30 w-56 origin-top-left rounded-[14px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-1.5 transition-[opacity,translate,scale] ease-[var(--ui-ease-out-expo)]",
              wsOpen
                ? "translate-y-0 scale-100 opacity-100 duration-200"
                : "pointer-events-none -translate-y-1 scale-95 opacity-0 duration-160"
            )}
          >
            <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted,var(--foreground-muted))]">
              Organizacje
            </div>
            {workspaces.map((ws) => {
              const selected = ws.id === workspace.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => {
                    setWorkspace(ws);
                    setWsOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-[8px] px-2 py-2 text-left text-xs transition-colors cursor-pointer",
                    selected
                      ? "bg-zinc-950/8 font-semibold dark:bg-white/10"
                      : "hover:bg-zinc-950/5 dark:hover:bg-white/6"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] font-mono text-[10px] font-bold text-white",
                      ws.color
                    )}
                  >
                    {ws.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate">{ws.name}</div>
                    <div className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                      {ws.plan}
                    </div>
                  </div>
                  {selected && (
                    <svg
                      className="h-3.5 w-3.5 text-emerald-500"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="mt-3 space-y-1" aria-label="Nawigacja aplikacji">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={collapsed ? item.label : undefined}
                onClick={() => selectItem(item.id)}
                className={cn(
                  "group relative flex h-10 w-full items-center gap-2.5 rounded-[10px] px-2.5 text-xs font-medium transition-[background-color,color] duration-180 cursor-pointer",
                  collapsed && "justify-center px-0",
                  isActive
                    ? "bg-[var(--stage-fg,var(--foreground))] text-[var(--stage-bg,var(--background))]"
                    : "text-[var(--stage-muted,var(--foreground-muted))] hover:bg-zinc-950/6 hover:text-[var(--stage-fg,var(--foreground))] dark:hover:bg-white/8"
                )}
              >
                <NavIcon name={item.icon} />
                {!collapsed && (
                  <>
                    <span className="truncate">{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={cn(
                          "ml-auto rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums",
                          isActive
                            ? "bg-white/20 text-current dark:bg-black/20"
                            : "bg-zinc-500/15 text-[var(--stage-fg,var(--foreground))]"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.badge !== undefined && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Collapse Toggle */}
      <button
        type="button"
        onClick={() => {
          setWsOpen(false);
          setCollapsed((c) => !c);
        }}
        className={cn(
          "flex h-10 w-full items-center gap-2 rounded-[10px] border border-[var(--stage-border,var(--border))] px-2.5 text-xs text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current dark:hover:bg-white/8 cursor-pointer",
          collapsed && "justify-center px-0"
        )}
      >
        <svg
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-280 ease-[var(--ui-ease-out-expo)]",
            collapsed && "rotate-180"
          )}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4v16M15 10l-2 2 2 2" />
        </svg>
        {!collapsed && <span>Zwiń panel</span>}
      </button>
    </aside>
  );
}
