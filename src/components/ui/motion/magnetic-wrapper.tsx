"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface MagneticWrapperProps {
  children: ReactNode;
  strength?: number;
  /** Maximum magnetic displacement in px so wide elements stay controlled */
  maxOffset?: number;
  className?: string;
}

export function MagneticWrapper({
  children,
  strength = 0.35,
  maxOffset = 26,
  className,
}: MagneticWrapperProps) {
  // Stationary outer hitbox: NEVER transformed, so getBoundingClientRect()
  // is 100% stable and pointerLeave never flickers.
  const hitRef = useRef<HTMLDivElement>(null);
  const moverRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const s = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 });

  const startLoop = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const cur = s.current;
      cur.vx = (cur.vx + (cur.tx - cur.x) * 0.16) * 0.72;
      cur.vy = (cur.vy + (cur.ty - cur.y) * 0.16) * 0.72;
      cur.x += cur.vx;
      cur.y += cur.vy;

      if (moverRef.current) {
        moverRef.current.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
      }

      const settled =
        Math.abs(cur.tx - cur.x) < 0.05 &&
        Math.abs(cur.ty - cur.y) < 0.05 &&
        Math.abs(cur.vx) < 0.05 &&
        Math.abs(cur.vy) < 0.05;

      if (settled) {
        cur.x = cur.tx;
        cur.y = cur.ty;
        cur.vx = 0;
        cur.vy = 0;
        if (moverRef.current) {
          moverRef.current.style.transform =
            cur.tx === 0 && cur.ty === 0
              ? ""
              : `translate3d(${cur.tx.toFixed(2)}px, ${cur.ty.toFixed(2)}px, 0)`;
        }
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = hitRef.current?.getBoundingClientRect();
    if (!rect) return;

    const rawX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const rawY = (e.clientY - (rect.top + rect.height / 2)) * strength;

    s.current.tx = Math.max(-maxOffset, Math.min(maxOffset, rawX));
    s.current.ty = Math.max(-maxOffset, Math.min(maxOffset, rawY));
    startLoop();
  };

  const handlePointerLeave = () => {
    s.current.tx = 0;
    s.current.ty = 0;
    startLoop();
  };

  return (
    <div
      ref={hitRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("inline-block", className)}
    >
      <div ref={moverRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
