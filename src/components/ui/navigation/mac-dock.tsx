"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface DockItem {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface MacDockProps {
  items: DockItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  baseSize?: number;
  maxSize?: number;
  distance?: number;
  className?: string;
}

export function MacDock({
  items,
  activeId,
  onSelect,
  baseSize = 44,
  maxSize = 66,
  distance = 135,
  className,
}: MacDockProps) {
  const dockRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Physics state stored in refs -> 120fps rAF with ZERO React re-renders per mousemove
  const mouseXRef = useRef<number | null>(null);
  const currentSizesRef = useRef<number[]>(items.map(() => baseSize));
  const rafRef = useRef<number | null>(null);

  const startLoop = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const mouseX = mouseXRef.current;
      let stillMoving = false;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        let target = baseSize;

        if (mouseX !== null) {
          const rect = el.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const dist = Math.abs(mouseX - centerX);
          if (dist < distance) {
            // Smooth cosine bell curve magnification
            const factor = Math.cos((dist / distance) * (Math.PI / 2));
            target = baseSize + (maxSize - baseSize) * factor * factor;
          }
        }

        const current = currentSizesRef.current[idx] ?? baseSize;
        const next = current + (target - current) * 0.24;
        currentSizesRef.current[idx] = next;

        if (Math.abs(target - next) > 0.15) {
          stillMoving = true;
        }

        const lift = ((next - baseSize) / (maxSize - baseSize)) * 10;
        el.style.width = `${next.toFixed(1)}px`;
        el.style.height = `${next.toFixed(1)}px`;
        el.style.transform = `translate3d(0, ${(-lift).toFixed(1)}px, 0)`;
      });

      if (stillMoving || mouseX !== null) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    mouseXRef.current = e.clientX;
    startLoop();
  };

  const handleMouseLeave = () => {
    mouseXRef.current = null;
    setHoveredId(null);
    startLoop();
  };

  return (
    <div
      ref={dockRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      role="toolbar"
      aria-label="Dock"
      className={cn(
        // Concentric: outer 22px - 8px padding = 14px inner icons
        "ui-elevation-lg ui-border-gradient inline-flex h-[62px] items-end gap-2 rounded-[22px] bg-[var(--stage-card,var(--surface))]/85 p-2 backdrop-blur-xl select-none",
        className
      )}
    >
      {items.map((item, idx) => {
        const isActive = item.id === activeId;
        const isHovered = item.id === hoveredId;

        return (
          <div key={item.id} className="relative flex flex-col items-center">
            {/* Floating Tooltip above icon */}
            <span
              role="tooltip"
              className={cn(
                "pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-white shadow-md transition-[opacity,translate,scale] duration-180 ease-[var(--ui-ease-out-expo)] dark:bg-white dark:text-zinc-950",
                isHovered
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-1 scale-95 opacity-0"
              )}
            >
              {item.label}
            </span>

            <button
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              aria-label={item.label}
              onMouseEnter={() => setHoveredId(item.id)}
              onClick={() => onSelect?.(item.id)}
              style={{
                width: `${baseSize}px`,
                height: `${baseSize}px`,
              }}
              className={cn(
                "flex items-center justify-center rounded-[14px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))] text-[var(--stage-fg,var(--foreground))] shadow-xs transition-[background-color,border-color] duration-150 active:scale-92 will-change-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
                isActive && "border-zinc-500/50 bg-zinc-950/10 dark:bg-white/15"
              )}
            >
              {item.icon}
            </button>

            {/* Active dot */}
            <span
              aria-hidden="true"
              className={cn(
                "mt-1 h-1 w-1 rounded-full bg-[var(--stage-fg,var(--foreground))] transition-[opacity,scale] duration-200",
                isActive ? "scale-100 opacity-90" : "scale-0 opacity-0"
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
