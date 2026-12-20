"use client";

import { useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

export interface ReorderItem {
  id: string;
  title: string;
  tag: string;
}

export interface DragToReorderListProps {
  initialItems: ReorderItem[];
  className?: string;
}

const ROW_HEIGHT = 64;
const ROW_GAP = 8;
const SLOT_STEP = ROW_HEIGHT + ROW_GAP;

export function DragToReorderList({
  initialItems,
  className,
}: DragToReorderListProps) {
  const [items, setItems] = useState<ReorderItem[]>(initialItems);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [targetIndex, setTargetIndex] = useState<number>(-1);

  const rowRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    originIndex: -1,
    currentTarget: -1,
    startY: 0,
    lastY: 0,
    id: "",
  });

  const handlePointerDown = (
    e: PointerEvent<HTMLDivElement>,
    item: ReorderItem,
    index: number
  ) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button[data-no-drag]")) return;

    const el = rowRefs.current.get(item.id);
    if (!el) return;

    el.style.transition = "none";
    el.style.transform = "translate3d(0, 0, 0) scale(1.025)";

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      originIndex: index,
      currentTarget: index,
      startY: e.clientY,
      lastY: e.clientY,
      id: item.id,
    };

    setDraggingId(item.id);
    setTargetIndex(index);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const el = rowRefs.current.get(d.id);
    if (!el) return;

    const dy = e.clientY - d.startY;
    const velocityY = e.clientY - d.lastY;
    d.lastY = e.clientY;

    // 1:1 direct manipulation + subtle velocity-driven micro-tilt (±1.5deg)
    const tilt = Math.max(-1.5, Math.min(1.5, velocityY * 0.12));
    el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) scale(1.025) rotate(${tilt.toFixed(2)}deg)`;

    const offsetSlots = Math.round(dy / SLOT_STEP);
    const nextTarget = Math.max(
      0,
      Math.min(items.length - 1, d.originIndex + offsetSlots)
    );

    if (nextTarget !== d.currentTarget) {
      d.currentTarget = nextTarget;
      setTargetIndex(nextTarget);
    }
  };

  const finishDrag = () => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;

    const el = rowRefs.current.get(d.id);
    if (el) {
      el.style.transform = "";
      el.style.transition = "";
    }

    if (d.originIndex !== d.currentTarget && d.currentTarget >= 0) {
      setItems((prev) => {
        const next = [...prev];
        const [moved] = next.splice(d.originIndex, 1);
        next.splice(d.currentTarget, 0, moved);
        return next;
      });
    }

    setDraggingId(null);
    setTargetIndex(-1);
  };

  const moveByKeyboard = (index: number, delta: -1 | 1) => {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(nextIdx, 0, moved);
      return next;
    });
  };

  return (
    <div
      className={cn(
        "relative w-full max-w-md space-y-2 select-none",
        className
      )}
    >
      {/* Glowing drop-target placeholder slot */}
      {draggingId !== null && targetIndex >= 0 && (
        <div
          aria-hidden="true"
          style={{
            height: `${ROW_HEIGHT}px`,
            transform: `translate3d(0, ${targetIndex * SLOT_STEP}px, 0)`,
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-0 rounded-[14px] border border-dashed border-zinc-400/50 bg-zinc-500/8 transition-transform duration-200 ease-[var(--ui-ease-out-expo)]"
        />
      )}

      {items.map((item, idx) => {
        const isDragged = draggingId === item.id;
        const origin = dragRef.current.originIndex;

        // Smoothly displace neighbor rows while dragging
        let neighborShift = 0;
        if (draggingId && !isDragged && targetIndex !== -1) {
          if (origin < targetIndex && idx > origin && idx <= targetIndex) {
            neighborShift = -SLOT_STEP;
          } else if (
            origin > targetIndex &&
            idx >= targetIndex &&
            idx < origin
          ) {
            neighborShift = SLOT_STEP;
          }
        }

        const displaySlot = isDragged
          ? targetIndex + 1
          : idx + (neighborShift === 0 ? 1 : neighborShift < 0 ? 0 : 2);

        return (
          <div
            key={item.id}
            ref={(el) => {
              if (el) rowRefs.current.set(item.id, el);
              else rowRefs.current.delete(item.id);
            }}
            onPointerDown={(e) => handlePointerDown(e, item, idx)}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            style={{
              height: `${ROW_HEIGHT}px`,
              touchAction: "none",
              transform: isDragged
                ? undefined
                : `translate3d(0, ${neighborShift}px, 0)`,
            }}
            className={cn(
              "ui-border-gradient relative flex items-center justify-between gap-3 rounded-[14px] bg-[var(--stage-card,var(--surface))] px-3.5 will-change-transform cursor-grab active:cursor-grabbing",
              isDragged
                ? "ui-elevation-lg z-30 ring-1 ring-zinc-400/45 shadow-2xl"
                : "ui-elevation-xs z-10 transition-transform duration-240 ease-[var(--ui-ease-out-expo)]"
            )}
          >
            <div className="flex min-w-0 items-center gap-3">
              {/* 6-dot grab handle */}
              <svg
                className="h-4 w-4 shrink-0 text-[var(--stage-muted,var(--foreground-muted))]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="9" cy="6" r="1.5" />
                <circle cx="15" cy="6" r="1.5" />
                <circle cx="9" cy="12" r="1.5" />
                <circle cx="15" cy="12" r="1.5" />
                <circle cx="9" cy="18" r="1.5" />
                <circle cx="15" cy="18" r="1.5" />
              </svg>

              {/* Live Order Badge */}
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] font-mono text-[11px] font-semibold tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
                0{displaySlot}
              </span>

              <div className="min-w-0">
                <div className="truncate text-xs font-semibold">
                  {item.title}
                </div>
                <div className="truncate font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                  {item.tag}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                data-no-drag
                disabled={idx === 0}
                onClick={() => moveByKeyboard(idx, -1)}
                aria-label={`Przesuń ${item.title} w górę`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current disabled:opacity-25 dark:hover:bg-white/10 cursor-pointer"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m18 15-6-6-6 6" />
                </svg>
              </button>
              <button
                type="button"
                data-no-drag
                disabled={idx === items.length - 1}
                onClick={() => moveByKeyboard(idx, 1)}
                aria-label={`Przesuń ${item.title} w dół`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/6 hover:text-current disabled:opacity-25 dark:hover:bg-white/10 cursor-pointer"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
