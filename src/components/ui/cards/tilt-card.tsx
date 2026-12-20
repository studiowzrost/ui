"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TiltCardProps {
  children: ReactNode;
  maxTilt?: number;
  glare?: boolean;
  className?: string;
}

export function TiltCard({
  children,
  maxTilt = 10,
  glare = true,
  className,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const stateRef = useRef({
    rx: 0,
    ry: 0,
    trx: 0,
    try: 0,
    gx: 50,
    gy: 50,
    tgx: 50,
    tgy: 50,
    active: false,
  });

  const startLoop = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const s = stateRef.current;
      s.rx += (s.trx - s.rx) * 0.16;
      s.ry += (s.try - s.ry) * 0.16;
      s.gx += (s.tgx - s.gx) * 0.16;
      s.gy += (s.tgy - s.gy) * 0.16;

      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(900px) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg) scale3d(${s.active ? "1.015, 1.015, 1.015" : "1, 1, 1"})`;
      }
      if (glare && glareRef.current) {
        glareRef.current.style.opacity = s.active ? "1" : "0";
        glareRef.current.style.background = `radial-gradient(280px circle at ${s.gx.toFixed(1)}% ${s.gy.toFixed(1)}%, rgba(255,255,255,0.22), transparent 68%)`;
      }

      const settled =
        !s.active &&
        Math.abs(s.trx - s.rx) < 0.04 &&
        Math.abs(s.try - s.ry) < 0.04;

      if (settled) {
        if (cardRef.current) cardRef.current.style.transform = "";
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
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

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1

    const s = stateRef.current;
    s.active = true;
    s.trx = (0.5 - py) * maxTilt * 2;
    s.try = (px - 0.5) * maxTilt * 2;
    s.tgx = px * 100;
    s.tgy = py * 100;
    startLoop();
  };

  const handlePointerLeave = () => {
    const s = stateRef.current;
    s.active = false;
    s.trx = 0;
    s.try = 0;
    startLoop();
  };

  return (
    /* Concentric: outer 22px - 12px padding = 10px inner */
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--ui-radius-outer": "22px",
          "--ui-radius-pad": "12px",
        } as React.CSSProperties
      }
      className={cn(
        "ui-elevation-md ui-border-gradient relative overflow-hidden rounded-[22px] bg-[var(--stage-card,var(--surface))] p-3 will-change-transform",
        className
      )}
    >
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
