"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  /** Render inside a relative preview stage instead of fixed full viewport */
  contained?: boolean;
  className?: string;
}

const IOS_SHEET_TRANSITION =
  "transform 420ms cubic-bezier(0.32, 0.72, 0, 1)";
const RUBBER_SNAP_TRANSITION =
  "transform 460ms var(--ui-ease-spring-snappy, cubic-bezier(0.22, 1.35, 0.36, 1))";
const OVERLAY_TRANSITION = "opacity 320ms cubic-bezier(0.32, 0.72, 0, 1)";

function rubberBand(distance: number, maxStretch = 48): number {
  const abs = Math.abs(distance);
  return (
    Math.sign(distance) *
    maxStretch *
    (1 - 1 / (1 + abs / (maxStretch * 1.4)))
  );
}

export function BottomSheet({
  open,
  onClose,
  title,
  description,
  children,
  contained = false,
  className,
}: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startY: 0,
    lastY: 0,
    lastTime: 0,
    velocityY: 0,
    offsetY: 0,
  });

  // Escape key closes sheet
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // Reset inline drag transforms whenever open state changes
  useEffect(() => {
    const sheet = sheetRef.current;
    const overlay = overlayRef.current;
    if (!sheet || !overlay) return;

    sheet.style.transition = IOS_SHEET_TRANSITION;
    overlay.style.transition = OVERLAY_TRANSITION;

    if (open) {
      sheet.style.transform = "translate3d(0, 0, 0)";
      overlay.style.opacity = "1";
    } else {
      sheet.style.transform = "translate3d(0, 105%, 0)";
      overlay.style.opacity = "0";
    }
  }, [open]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // Allow interactive children to opt out of drag
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, input, textarea, select, [data-no-drag]")) {
      return;
    }

    const sheet = sheetRef.current;
    const overlay = overlayRef.current;
    if (!sheet || !overlay) return;

    // Interrupt any in-flight transition cleanly
    const computedMatrix = new DOMMatrixReadOnly(
      window.getComputedStyle(sheet).transform
    );
    const currentY = Number.isFinite(computedMatrix.m42)
      ? computedMatrix.m42
      : 0;

    sheet.style.transition = "none";
    overlay.style.transition = "none";
    sheet.style.transform = `translate3d(0, ${currentY}px, 0)`;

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

    const sheet = sheetRef.current;
    const overlay = overlayRef.current;
    if (!sheet || !overlay) return;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.velocityY = ((e.clientY - d.lastY) / dt) * 1000; // px/s
    d.lastY = e.clientY;
    d.lastTime = now;

    const rawDelta = e.clientY - d.startY;
    // Non-linear iOS rubber-band resistance when pulling upward past 0
    const nextY = rawDelta < 0 ? rubberBand(rawDelta, 48) : rawDelta;
    d.offsetY = nextY;

    // Track phase: 1:1 direct transform write, zero React re-renders
    sheet.style.transform = `translate3d(0, ${nextY.toFixed(1)}px, 0)`;

    // Linked overlay opacity derived directly from drag progress
    const height = Math.max(180, sheet.offsetHeight);
    const progress = Math.min(1, Math.max(0, nextY / height));
    overlay.style.opacity = String((1 - progress).toFixed(3));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;

    const sheet = sheetRef.current;
    const overlay = overlayRef.current;
    if (!sheet || !overlay) return;

    const height = Math.max(180, sheet.offsetHeight);
    const shouldDismiss =
      d.offsetY > height * 0.35 || (d.offsetY > 24 && d.velocityY > 520);

    sheet.style.transition =
      d.offsetY < 0 ? RUBBER_SNAP_TRANSITION : IOS_SHEET_TRANSITION;
    overlay.style.transition = OVERLAY_TRANSITION;

    if (shouldDismiss) {
      sheet.style.transform = "translate3d(0, 105%, 0)";
      overlay.style.opacity = "0";
      onClose();
    } else {
      sheet.style.transform = "translate3d(0, 0, 0)";
      overlay.style.opacity = "1";
    }
  };

  return (
    <div
      aria-hidden={!open}
      className={cn(
        contained ? "absolute inset-0" : "fixed inset-0",
        "z-40 flex items-end justify-center",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      {/* Linked Backdrop */}
      <div
        ref={overlayRef}
        onClick={onClose}
        style={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
      />

      {/* Draggable Sheet — Concentric radius: outer 24px, padding 16px -> inner 8px */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={title ?? "Dolny arkusz"}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: "translate3d(0, 105%, 0)",
          touchAction: "none",
          "--ui-radius-outer": "24px",
          "--ui-radius-pad": "16px",
        } as React.CSSProperties}
        className={cn(
          "relative z-10 w-full max-w-lg rounded-t-[24px] border-x border-t border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-4 pb-6 shadow-2xl will-change-transform select-none cursor-grab active:cursor-grabbing after:pointer-events-none after:absolute after:inset-x-[-1px] after:top-full after:h-32 after:border-x after:border-[var(--stage-border,var(--border))] after:bg-[var(--stage-card,var(--surface))]",
          className
        )}
      >
        {/* Drag Handle (44px vertical touch zone) */}
        <div className="mx-auto -mt-2 mb-2 flex h-7 w-full items-center justify-center">
          <div className="h-1.5 w-10 rounded-full bg-zinc-400/50 dark:bg-zinc-600" />
        </div>

        {(title || description) && (
          <div className="mb-4 px-1">
            {title && (
              <h3 className="text-base font-semibold tracking-tight">
                {title}
              </h3>
            )}
            {description && (
              <p className="mt-1 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="select-text">{children}</div>
      </div>
    </div>
  );
}
