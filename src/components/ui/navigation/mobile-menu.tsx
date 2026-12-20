"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { cn } from "@/lib/cn";

export interface MobileMenuProps {
  brand?: string;
  links: { label: string; tag?: string }[];
  ctaLabel?: string;
  contained?: boolean;
  className?: string;
}

const MENU_TRANSITION = "transform 380ms cubic-bezier(0.32, 0.72, 0, 1)";

export function MobileMenu({
  brand = "Wzrost Studio",
  links,
  ctaLabel = "Rozpocznij projekt",
  contained = false,
  className,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startY: 0,
    lastY: 0,
    lastTime: 0,
    velocityY: 0,
    offsetY: 0,
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    panel.style.transition = MENU_TRANSITION;
    panel.style.transform = open
      ? "translate3d(0, 0, 0)"
      : "translate3d(0, -102%, 0)";
  }, [open]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, [data-no-drag]")) return;

    const panel = panelRef.current;
    if (!panel) return;

    const matrix = new DOMMatrixReadOnly(window.getComputedStyle(panel).transform);
    const currentY = Number.isFinite(matrix.m42) ? matrix.m42 : 0;

    panel.style.transition = "none";
    panel.style.transform = `translate3d(0, ${currentY}px, 0)`;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY - currentY,
      lastY: e.clientY,
      lastTime: performance.now(),
      velocityY: 0,
      offsetY: currentY,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    const panel = panelRef.current;
    if (!panel) return;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.velocityY = ((e.clientY - d.lastY) / dt) * 1000;
    d.lastY = e.clientY;
    d.lastTime = now;

    const rawDelta = e.clientY - d.startY;
    // Rubber-band when pulling down past 0; 1:1 when dragging upward to dismiss
    const nextY = rawDelta > 0 ? rawDelta * 0.2 : rawDelta;
    d.offsetY = nextY;
    panel.style.transform = `translate3d(0, ${nextY.toFixed(1)}px, 0)`;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;

    const panel = panelRef.current;
    if (!panel) return;

    const height = Math.max(220, panel.offsetHeight);
    const shouldDismiss =
      d.offsetY < -height * 0.28 || (d.offsetY < -20 && d.velocityY < -480);

    panel.style.transition = MENU_TRANSITION;
    if (shouldDismiss) {
      panel.style.transform = "translate3d(0, -102%, 0)";
      setOpen(false);
    } else {
      panel.style.transform = "translate3d(0, 0, 0)";
    }
  };

  return (
    <div
      className={cn(
        "relative flex h-[360px] w-full max-w-sm flex-col overflow-hidden rounded-[22px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-bg,var(--background))] shadow-sm",
        className
      )}
    >
      {/* Top Mobile Bar */}
      <div className="relative z-30 flex items-center justify-between border-b border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))]/85 px-4 py-3 backdrop-blur-md">
        <span className="text-sm font-semibold tracking-tight">{brand}</span>

        {/* Animated 2-line Hamburger -> X (44x44px hit target) */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          className="relative -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-zinc-950/6 dark:hover:bg-white/10 cursor-pointer"
        >
          <span className="relative flex h-4 w-5 flex-col items-center justify-center">
            <span
              className={cn(
                "absolute h-[1.75px] w-5 rounded-full bg-current transition-transform duration-300 ease-[var(--ui-ease-out-expo)]",
                open ? "translate-y-0 rotate-45" : "-translate-y-[4px] rotate-0"
              )}
            />
            <span
              className={cn(
                "absolute h-[1.75px] w-5 rounded-full bg-current transition-transform duration-300 ease-[var(--ui-ease-out-expo)]",
                open ? "translate-y-0 -rotate-45" : "translate-y-[4px] rotate-0"
              )}
            />
          </span>
        </button>
      </div>

      {/* Dummy Mobile Page Content */}
      <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
        <p className="text-xs text-[var(--stage-muted,var(--foreground-muted))]">
          Kliknij ikonę menu w prawym górnym rogu. Otwarty ekran możesz też
          zamknąć gestem przeciągnięcia w górę.
        </p>
      </div>

      {/* Fullscreen Staggered Overlay with 1:1 Swipe-Up Dismiss */}
      <div
        ref={panelRef}
        aria-hidden={!open}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: "translate3d(0, -102%, 0)",
          touchAction: "none",
        }}
        className={cn(
          contained ? "absolute inset-0" : "fixed inset-0",
          "z-20 flex flex-col justify-between bg-[var(--stage-card,var(--surface))] px-5 pb-4 pt-20 will-change-transform select-none cursor-grab active:cursor-grabbing",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <nav aria-label="Menu mobilne">
          <ul className="space-y-1">
            {links.map((link, idx) => (
              <li
                key={link.label}
                style={{
                  transitionDelay: open ? `${70 + idx * 45}ms` : "0ms",
                }}
                className={cn(
                  "transition-[opacity,translate,filter] duration-340 ease-[var(--ui-ease-out-expo)]",
                  open
                    ? "translate-y-0 opacity-100 blur-0"
                    : "-translate-y-3 opacity-0 blur-[3px]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 w-full items-center justify-between rounded-[12px] px-2 text-left text-xl font-semibold tracking-tight transition-colors hover:bg-zinc-950/5 dark:hover:bg-white/6 cursor-pointer"
                >
                  <span>{link.label}</span>
                  {link.tag && (
                    <span className="font-mono text-[11px] font-normal text-[var(--stage-muted,var(--foreground-muted))]">
                      {link.tag}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3">
          <PrimaryButton
            onClick={() => setOpen(false)}
            className="w-full justify-center"
          >
            {ctaLabel}
          </PrimaryButton>
          {/* Bottom swipe-up handle */}
          <div className="flex justify-center pt-1">
            <div className="h-1 w-10 rounded-full bg-zinc-400/45 dark:bg-zinc-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
