"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

export type ToastTone = "default" | "success" | "warning" | "error";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: ToastTone;
}

export interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
  className?: string;
}

function ToastCard({
  toast,
  index,
  expanded,
  onDismiss,
}: {
  toast: ToastItem;
  index: number;
  expanded: boolean;
  onDismiss: (id: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Trigger silky transition-based entry on next animation frame (100% gesture-interruptible)
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    vx: 0,
    vy: 0,
    dx: 0,
    dy: 0,
  });

  // Base resting transform in stack vs expanded list (interruptible transitions, zero @keyframes!)
  const stackOffsetY = expanded ? index * -76 : index * -10;
  const stackScale = expanded ? 1 : Math.max(0.86, 1 - index * 0.05);
  const stackOpacity = index > 2 && !expanded ? 0 : 1 - index * (expanded ? 0 : 0.14);

  const restTransform = `translate3d(0, ${stackOffsetY}px, 0) scale(${stackScale})`;

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button")) return;

    const el = cardRef.current;
    if (!el) return;

    el.style.transition = "none";
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      vx: 0,
      vy: 0,
      dx: 0,
      dy: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    const el = cardRef.current;
    if (!el) return;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.vx = ((e.clientX - d.lastX) / dt) * 1000;
    d.vy = ((e.clientY - d.lastY) / dt) * 1000;
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    d.lastTime = now;

    const rawX = e.clientX - d.startX;
    const rawY = e.clientY - d.startY;
    // Allow 1:1 swipe right or swipe down (same axis as bottom entry); rubber-band up/left
    const dx = rawX < 0 ? rawX * 0.2 : rawX;
    const dy = rawY < 0 ? rawY * 0.2 : rawY;
    d.dx = dx;
    d.dy = dy;

    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${(stackOffsetY + dy).toFixed(1)}px, 0) scale(${stackScale})`;
    const dismissProgress = Math.min(
      1,
      Math.max(Math.abs(dx) / 140, Math.max(0, dy) / 90)
    );
    el.style.opacity = String((1 - dismissProgress * 0.85).toFixed(3));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;

    const el = cardRef.current;
    if (!el) return;

    const dismissRight = d.dx > 85 || (d.dx > 20 && d.vx > 480);
    const dismissDown = d.dy > 52 || (d.dy > 16 && d.vy > 480);

    el.style.transition =
      "transform 300ms cubic-bezier(0.32, 0.72, 0, 1), opacity 240ms ease-out";

    if (dismissRight || dismissDown) {
      el.style.transform = dismissRight
        ? `translate3d(120%, ${stackOffsetY}px, 0) scale(${stackScale})`
        : `translate3d(0, ${stackOffsetY + 90}px, 0) scale(${stackScale})`;
      el.style.opacity = "0";
      window.setTimeout(() => onDismiss(toast.id), 220);
    } else {
      el.style.transform = restTransform;
      el.style.opacity = String(stackOpacity);
    }
  };

  const tone = toast.tone ?? "default";

  return (
    <div
      ref={cardRef}
      role="status"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        transform: mounted
          ? restTransform
          : "translate3d(0, 38px, 0) scale(0.92)",
        opacity: mounted ? stackOpacity : 0,
        filter: mounted ? "blur(0px)" : "blur(4px)",
        zIndex: 50 - index,
        touchAction: "none",
      }}
      className="ui-elevation-lg ui-border-gradient absolute bottom-0 left-0 right-0 flex items-start gap-3 rounded-[16px] bg-[var(--stage-card,var(--surface))] p-3.5 transition-[transform,opacity,filter] duration-380 ease-[var(--ui-ease-out-expo)] will-change-[transform,opacity,filter] select-none cursor-grab active:cursor-grabbing"
    >
      {/* Tone indicator dot / icon */}
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
          tone === "default" && "bg-zinc-500/15 text-[var(--stage-fg,var(--foreground))]",
          tone === "success" && "bg-emerald-500/15 text-emerald-500",
          tone === "warning" && "bg-amber-500/15 text-amber-500",
          tone === "error" && "bg-rose-500/15 text-rose-500"
        )}
      >
        {tone === "success" ? (
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        ) : tone === "error" ? (
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <span className="h-2 w-2 rounded-full bg-current" />
        )}
      </span>

      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-semibold">{toast.title}</div>
        {toast.description && (
          <div className="mt-0.5 truncate text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
            {toast.description}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Zamknij powiadomienie"
        className="-mr-1 -mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/8 hover:text-current dark:hover:bg-white/10 cursor-pointer"
      >
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

export function ToastStack({ toasts, onDismiss, className }: ToastStackProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={cn("relative h-16 w-full max-w-sm", className)}
    >
      {toasts.slice(0, 4).map((toast, idx) => (
        <ToastCard
          key={toast.id}
          toast={toast}
          index={idx}
          expanded={expanded}
          onDismiss={onDismiss}
        />
      ))}
    </div>
  );
}
