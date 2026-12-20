"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side?: "right" | "left";
  title?: string;
  children: ReactNode;
  contained?: boolean;
  className?: string;
}

const SHEET_TRANSITION = "transform 340ms cubic-bezier(0.32, 0.72, 0, 1)";
const RUBBER_SNAP_TRANSITION =
  "transform 420ms var(--ui-ease-spring-snappy, cubic-bezier(0.22, 1.35, 0.36, 1))";
const OVERLAY_TRANSITION = "opacity 280ms cubic-bezier(0.32, 0.72, 0, 1)";

function rubberBand(distance: number, maxStretch = 40): number {
  const abs = Math.abs(distance);
  return (
    Math.sign(distance) *
    maxStretch *
    (1 - 1 / (1 + abs / (maxStretch * 1.4)))
  );
}

export function Drawer({
  open,
  onClose,
  side = "right",
  title,
  children,
  contained = false,
  className,
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closedTransform =
    side === "right" ? "translate3d(105%, 0, 0)" : "translate3d(-105%, 0, 0)";

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    offsetX: 0,
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    const panel = panelRef.current;
    const overlay = overlayRef.current;
    if (!panel || !overlay) return;

    panel.style.transition = SHEET_TRANSITION;
    overlay.style.transition = OVERLAY_TRANSITION;

    if (open) {
      panel.style.transform = "translate3d(0, 0, 0)";
      overlay.style.opacity = "1";
    } else {
      panel.style.transform = closedTransform;
      overlay.style.opacity = "0";
    }
  }, [open, closedTransform]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, input, textarea, select, [data-no-drag]")) {
      return;
    }

    const panel = panelRef.current;
    const overlay = overlayRef.current;
    if (!panel || !overlay) return;

    const matrix = new DOMMatrixReadOnly(window.getComputedStyle(panel).transform);
    const currentX = Number.isFinite(matrix.m41) ? matrix.m41 : 0;

    panel.style.transition = "none";
    overlay.style.transition = "none";
    panel.style.transform = `translate3d(${currentX}px, 0, 0)`;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX - currentX,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      offsetX: currentX,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const panel = panelRef.current;
    const overlay = overlayRef.current;
    if (!panel || !overlay) return;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.velocityX = ((e.clientX - d.lastX) / dt) * 1000;
    d.lastX = e.clientX;
    d.lastTime = now;

    const rawDelta = e.clientX - d.startX;
    // Non-linear rubber-band when pulling past edge inward
    const nextX =
      side === "right"
        ? rawDelta < 0
          ? rubberBand(rawDelta, 40)
          : rawDelta
        : rawDelta > 0
          ? rubberBand(rawDelta, 40)
          : rawDelta;

    d.offsetX = nextX;
    panel.style.transform = `translate3d(${nextX.toFixed(1)}px, 0, 0)`;

    const width = Math.max(220, panel.offsetWidth);
    const dismissProgress =
      side === "right" ? nextX / width : -nextX / width;
    overlay.style.opacity = String(
      (1 - Math.min(1, Math.max(0, dismissProgress))).toFixed(3)
    );
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;

    const panel = panelRef.current;
    const overlay = overlayRef.current;
    if (!panel || !overlay) return;

    const width = Math.max(220, panel.offsetWidth);
    const isOverPulled =
      (side === "right" && d.offsetX < 0) ||
      (side === "left" && d.offsetX > 0);
    const shouldDismiss =
      side === "right"
        ? d.offsetX > width * 0.35 || (d.offsetX > 24 && d.velocityX > 520)
        : d.offsetX < -width * 0.35 || (d.offsetX < -24 && d.velocityX < -520);

    panel.style.transition = isOverPulled
      ? RUBBER_SNAP_TRANSITION
      : SHEET_TRANSITION;
    overlay.style.transition = OVERLAY_TRANSITION;

    if (shouldDismiss) {
      panel.style.transform = closedTransform;
      overlay.style.opacity = "0";
      onClose();
    } else {
      panel.style.transform = "translate3d(0, 0, 0)";
      overlay.style.opacity = "1";
    }
  };

  return (
    <div
      aria-hidden={!open}
      className={cn(
        contained ? "absolute inset-0" : "fixed inset-0",
        "z-40 flex",
        side === "right" ? "justify-end" : "justify-start",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      <div
        ref={overlayRef}
        onClick={onClose}
        style={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title ?? "Panel boczny"}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: closedTransform,
          touchAction: "pan-y",
          "--ui-radius-outer": "12px",
          "--ui-radius-pad": "6px",
        } as React.CSSProperties}
        className={cn(
          "relative z-10 flex h-full w-full max-w-[320px] flex-col border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-4 shadow-2xl will-change-transform select-none cursor-grab active:cursor-grabbing after:pointer-events-none after:absolute after:inset-y-0 after:w-24 after:bg-[var(--stage-card,var(--surface))]",
          side === "right"
            ? "border-l rounded-l-[12px] pl-6 after:left-full"
            : "border-r rounded-r-[12px] pr-6 after:right-full",
          className
        )}
      >
        {/* Vertical drag handle pill signaling swipe gesture */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 flex h-16 w-4 items-center justify-center",
            side === "right" ? "left-1" : "right-1"
          )}
        >
          <div className="h-10 w-1 rounded-full bg-zinc-400/50 dark:bg-zinc-600" />
        </div>

        <div className="mb-4 flex items-center justify-between gap-2">
          {title && (
            <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij panel"
            className="ml-auto inline-flex h-11 w-11 -mr-2 items-center justify-center rounded-xl text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-white/10 hover:text-current cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto select-text">{children}</div>
      </div>
    </div>
  );
}
