"use client";

import { Fragment, useState } from "react";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  maxVisible?: number;
  onNavigate?: (item: BreadcrumbItem) => void;
  className?: string;
}

function Chevron() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-[var(--stage-muted,var(--foreground-muted))]/60"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function Breadcrumbs({
  items,
  maxVisible = 3,
  onNavigate,
  className,
}: BreadcrumbsProps) {
  const [expanded, setExpanded] = useState(false);

  const canCollapse = items.length > maxVisible && maxVisible >= 2;
  const firstItem = items[0];
  const tailCount = Math.max(1, maxVisible - 1);
  const middleItems = canCollapse ? items.slice(1, items.length - tailCount) : [];
  const tailItems = canCollapse ? items.slice(items.length - tailCount) : items.slice(1);

  if (items.length === 0) return null;

  return (
    <nav aria-label="Ścieżka nawigacji" className={cn("inline-flex", className)}>
      <ol className="flex items-center rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-3 py-1.5 text-xs shadow-2xs">
        {/* First item */}
        <li className="inline-flex items-center">
          {items.length === 1 ? (
            <span
              aria-current="page"
              className="px-1.5 font-medium text-[var(--stage-fg,var(--foreground))]"
            >
              {firstItem.label}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate?.(firstItem)}
              className="whitespace-nowrap rounded-full px-1.5 py-0.5 text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-[var(--stage-fg,var(--foreground))] dark:hover:bg-white/10 cursor-pointer"
            >
              {firstItem.label}
            </button>
          )}
        </li>

        {/* Collapsible middle section: smooth horizontal CSS grid-cols expand */}
        {canCollapse && (
          <>
            {/* Ellipsis pill (smoothly collapses to 0fr when expanded) */}
            <li
              aria-hidden={expanded}
              className={cn(
                "grid transition-[grid-template-columns,opacity] duration-320 ease-[var(--ui-ease-out-expo)]",
                expanded
                  ? "grid-cols-[0fr] opacity-0 pointer-events-none"
                  : "grid-cols-[1fr] opacity-100"
              )}
            >
              <div className="flex items-center overflow-hidden">
                <span className="mx-0.5 inline-flex items-center">
                  <Chevron />
                </span>
                <button
                  type="button"
                  tabIndex={expanded ? -1 : 0}
                  onClick={() => setExpanded(true)}
                  title="Rozwiń pełną ścieżkę"
                  aria-label="Rozwiń ukryte elementy ścieżki"
                  className="inline-flex h-6 items-center justify-center whitespace-nowrap rounded-full px-2 font-mono text-[11px] text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/8 hover:text-[var(--stage-fg,var(--foreground))] active:scale-92 dark:hover:bg-white/10 cursor-pointer"
                >
                  •••
                </button>
              </div>
            </li>

            {/* Hidden middle items (smoothly expand from 0fr -> 1fr) */}
            <li
              aria-hidden={!expanded}
              className={cn(
                "grid transition-[grid-template-columns,opacity,filter] duration-380 ease-[var(--ui-ease-out-expo)]",
                expanded
                  ? "grid-cols-[1fr] opacity-100 blur-0"
                  : "grid-cols-[0fr] opacity-0 blur-[2px] pointer-events-none"
              )}
            >
              <div className="flex items-center overflow-hidden">
                {middleItems.map((item, idx) => (
                  <Fragment key={`${item.label}-${idx}`}>
                    <span className="mx-0.5 inline-flex items-center">
                      <Chevron />
                    </span>
                    <button
                      type="button"
                      tabIndex={expanded ? 0 : -1}
                      onClick={() => onNavigate?.(item)}
                      className="whitespace-nowrap rounded-full px-1.5 py-0.5 text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-[var(--stage-fg,var(--foreground))] dark:hover:bg-white/10 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </Fragment>
                ))}
              </div>
            </li>
          </>
        )}

        {/* Always-visible tail items */}
        {tailItems.map((item, idx) => {
          const isLast = idx === tailItems.length - 1;
          return (
            <li
              key={`${item.label}-${idx}`}
              className="inline-flex items-center"
            >
              <span className="mx-0.5 inline-flex items-center">
                <Chevron />
              </span>
              {isLast ? (
                <span
                  aria-current="page"
                  className="whitespace-nowrap px-1.5 font-medium text-[var(--stage-fg,var(--foreground))]"
                >
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate?.(item)}
                  className="whitespace-nowrap rounded-full px-1.5 py-0.5 text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-[var(--stage-fg,var(--foreground))] dark:hover:bg-white/10 cursor-pointer"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
