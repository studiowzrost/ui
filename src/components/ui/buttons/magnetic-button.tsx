"use client";

import {
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface MagneticButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
  variant?: "solid" | "outline" | "glass";
}

export function MagneticButton({
  children,
  strength = 0.35,
  variant = "solid",
  className,
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    tx: 0,
    ty: 0,
  });

  const startLoop = () => {
    if (rafRef.current !== null) return;

    const stiffness = 0.16;
    const damping = 0.72;

    const tick = () => {
      const s = stateRef.current;
      s.vx = (s.vx + (s.tx - s.x) * stiffness) * damping;
      s.vy = (s.vy + (s.ty - s.y) * stiffness) * damping;
      s.x += s.vx;
      s.y += s.vy;

      if (buttonRef.current) {
        buttonRef.current.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${(s.x * 0.35).toFixed(2)}px, ${(s.y * 0.35).toFixed(2)}px, 0)`;
      }

      const settled =
        Math.abs(s.tx - s.x) < 0.05 &&
        Math.abs(s.ty - s.y) < 0.05 &&
        Math.abs(s.vx) < 0.05 &&
        Math.abs(s.vy) < 0.05;

      if (settled) {
        s.x = s.tx;
        s.y = s.ty;
        s.vx = 0;
        s.vy = 0;
        if (buttonRef.current) {
          buttonRef.current.style.transform =
            s.x === 0 && s.y === 0
              ? ""
              : `translate3d(${s.x}px, ${s.y}px, 0)`;
        }
        if (labelRef.current) {
          labelRef.current.style.transform =
            s.x === 0 && s.y === 0
              ? ""
              : `translate3d(${s.x * 0.35}px, ${s.y * 0.35}px, 0)`;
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
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (rect) {
        stateRef.current.tx =
          (e.clientX - (rect.left + rect.width / 2)) * strength;
        stateRef.current.ty =
          (e.clientY - (rect.top + rect.height / 2)) * strength;
        startLoop();
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    stateRef.current.tx = 0;
    stateRef.current.ty = 0;
    startLoop();
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-[background-color,border-color,box-shadow,scale] duration-200 active:scale-[0.97] will-change-transform cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500",
        variant === "solid" &&
          "bg-zinc-950 text-white shadow-md hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200",
        variant === "outline" &&
          "border border-zinc-300 bg-transparent text-zinc-900 hover:bg-zinc-900/5 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-white/10",
        variant === "glass" &&
          "border border-white/20 bg-white/10 text-current backdrop-blur-md shadow-sm hover:bg-white/15",
        className
      )}
      {...props}
    >
      <span
        ref={labelRef}
        className="inline-flex items-center gap-2 will-change-transform"
      >
        {children}
      </span>
    </button>
  );
}
