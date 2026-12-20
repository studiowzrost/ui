"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

/* ============================================================================
 * 1. MATRYCA STANÓW, A11Y I MOTYWÓW (q-states, q-themes, q-a11y, q-rwd)
 * ============================================================================ */

const STATES = [
  {
    key: "default",
    label: "Default",
    desc: "Spokojny stan bazowy z czytelnym kontrastem",
  },
  {
    key: "hover",
    label: "Hover",
    desc: "Subtelne uniesienie za (hover: hover)",
  },
  {
    key: "focus",
    label: "Focus-visible",
    desc: "Wyraźny ring 2px dla nawigacji Tab",
  },
  {
    key: "active",
    label: "Active",
    desc: "Natychmiastowy wcisk scale(0.97)",
  },
  {
    key: "loading",
    label: "Loading",
    desc: "Zablokowana akcja + płynny spinner",
  },
  {
    key: "error",
    label: "Error",
    desc: "Wyraźny sygnał błędu + komunikat",
  },
  {
    key: "disabled",
    label: "Disabled",
    desc: "Obniżony kontrast, brak reakcji pointera",
  },
] as const;

export function QualityStatesA11yLab({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const [lastKey, setLastKey] = useState<string>("Naciśnij Tab / Enter / Esc");
  const [pulseCount, setPulseCount] = useState(0);

  return (
    <div
      onKeyDown={(e) => {
        if (["Tab", "Enter", "Escape", " "].includes(e.key)) {
          setLastKey(e.key === " " ? "Space" : e.key);
        }
      }}
      className="w-full max-w-3xl space-y-5"
    >
      {/* Top A11y & Motion HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-[var(--stage-border)] bg-[var(--stage-card)] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="font-medium">
            {reducedMotion
              ? "Symulacja: prefers-reduced-motion: reduce (tylko fade)"
              : "Ruch pełny: 60 fps transform + opacity"}
          </span>
        </div>
        <span className="rounded-md border border-[var(--stage-border)] bg-[var(--stage-card-nested)] px-2 py-0.5 font-mono text-[10px] text-[var(--stage-muted)]">
          Klawiatura: {lastKey}
        </span>
      </div>

      {/* 7 States Matrix */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {STATES.map((st) => (
          <div
            key={st.key}
            className="ui-border-gradient flex flex-col justify-between gap-3 rounded-[16px] bg-[var(--stage-card)] p-3.5"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--stage-muted)]">
                {st.label}
              </span>
              <p className="mt-0.5 text-[11px] leading-snug text-[var(--stage-muted)]">
                {st.desc}
              </p>
            </div>

            <button
              type="button"
              disabled={st.key === "disabled"}
              onClick={() => setPulseCount((c) => c + 1)}
              className={cn(
                "inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] px-3 text-xs font-semibold transition-[transform,opacity,background-color,box-shadow] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500",
                reducedMotion ? "duration-150" : "duration-220 ease-[var(--ui-ease-out-expo)]",
                st.key === "default" &&
                  "bg-[var(--stage-fg)] text-[var(--stage-bg)]",
                st.key === "hover" &&
                  cn(
                    "bg-[var(--stage-fg)] text-[var(--stage-bg)] shadow-md",
                    !reducedMotion && "-translate-y-0.5"
                  ),
                st.key === "focus" &&
                  "bg-[var(--stage-fg)] text-[var(--stage-bg)] outline-2 outline-offset-2 outline-sky-500",
                st.key === "active" &&
                  cn(
                    "bg-[var(--stage-fg)] text-[var(--stage-bg)]",
                    !reducedMotion && "scale-[0.96]"
                  ),
                st.key === "loading" &&
                  "bg-[var(--stage-fg)]/85 text-[var(--stage-bg)]",
                st.key === "error" &&
                  "border border-rose-500/40 bg-rose-500/15 text-rose-500",
                st.key === "disabled" &&
                  "cursor-not-allowed bg-zinc-500/20 text-[var(--stage-muted)] opacity-55"
              )}
            >
              {st.key === "loading" && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent",
                    !reducedMotion && "animate-spin"
                  )}
                />
              )}
              {st.key === "error"
                ? "Błąd zapisu"
                : st.key === "loading"
                  ? "Zapisywanie..."
                  : "Zapisz zmiany"}
            </button>
          </div>
        ))}

        {/* Interactive Hit Target Check (44x44px) */}
        <div className="ui-border-gradient flex flex-col justify-between gap-3 rounded-[16px] bg-[var(--stage-card)] p-3.5">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-500">
              Hit Target ≥ 44×44
            </span>
            <p className="mt-0.5 text-[11px] leading-snug text-[var(--stage-muted)]">
              Każdy przycisk ma min. 44px wysokości pod dotyk.
            </p>
          </div>
          <div className="flex items-center justify-between rounded-[10px] border border-dashed border-emerald-500/40 bg-emerald-500/8 px-3 py-2 font-mono text-[11px] tabular-nums">
            <span>Kliknięcia</span>
            <span className="font-semibold text-emerald-500">{pulseCount}</span>
          </div>
        </div>
      </div>

      {/* Dual Theme Parity (Light + Dark side-by-side) */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[18px] border border-zinc-200 bg-zinc-50 p-4 text-zinc-950 shadow-sm">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            <span>Light Mode Parity</span>
            <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 font-semibold text-emerald-700">
              WCAG AAA
            </span>
          </div>
          <div className="mt-3 rounded-[10px] border border-zinc-200 bg-white p-3.5 shadow-xs">
            <div className="text-xs font-semibold">Karta w jasnym motywie</div>
            <p className="mt-1 text-[11px] text-zinc-600">
              Miękkie cienie warstwowe i wyraźna krawędź 1px bez mętnej szarości.
            </p>
          </div>
        </div>

        <div className="rounded-[18px] border border-white/10 bg-zinc-950 p-4 text-zinc-50 shadow-sm">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            <span>Dark Mode Parity</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-400">
              WCAG AAA
            </span>
          </div>
          <div className="mt-3 rounded-[10px] border border-white/10 bg-zinc-900/90 p-3.5 shadow-lg">
            <div className="text-xs font-semibold">Karta w ciemnym motywie</div>
            <p className="mt-1 text-[11px] text-zinc-400">
              Subtelny border-highlight i czysta separacja powierzchni bez neonu.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. KONCENTRYCZNE ZAOKRĄGLENIA (q-concentric-radius)
 * ============================================================================ */

export function QualityConcentricLab({
  outerRadius = 24,
  padding = 12,
}: {
  outerRadius?: number;
  padding?: number;
}) {
  const innerRadius = Math.max(4, outerRadius - padding);

  return (
    <div className="w-full max-w-2xl space-y-5">
      {/* Live Formula HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--stage-border)] bg-[var(--stage-card)] px-4 py-2.5 font-mono text-xs tabular-nums">
        <span>
          R<sub>wew</sub> = max(4px,{" "}
          <strong className="text-sky-400">{outerRadius}px</strong> −{" "}
          <strong className="text-amber-400">{padding}px</strong>) ={" "}
          <strong className="text-emerald-400">{innerRadius}px</strong>
        </span>
        <span className="text-[10px] text-[var(--stage-muted)]">
          calc(var(--ui-radius) - var(--ui-pad))
        </span>
      </div>

      {/* Side-by-side comparison */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* GOOD: Concentric */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-emerald-500">
              Standard Wzrost Studio
            </span>
            <span className="font-mono text-[10px] text-[var(--stage-muted)]">
              {outerRadius}px → {innerRadius}px
            </span>
          </div>

          <div
            style={{
              borderRadius: `${outerRadius}px`,
              padding: `${padding}px`,
            }}
            className="ui-elevation-md ui-border-gradient bg-[var(--stage-card)] transition-[border-radius,padding] duration-240 ease-[var(--ui-ease-out-expo)]"
          >
            <div
              style={{ borderRadius: `${innerRadius}px` }}
              className="flex h-40 flex-col justify-between bg-gradient-to-br from-emerald-700 via-emerald-900 to-zinc-950 p-4 text-white transition-[border-radius] duration-240 ease-[var(--ui-ease-out-expo)]"
            >
              <span className="w-fit rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md">
                Równa grubość ramki
              </span>
              <div>
                <div className="text-sm font-semibold">Koncentryczne rogi</div>
                <div className="text-[11px] text-white/75">
                  Oba łuki mają ten sam środek krzywizny.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BAD: Same radius */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-rose-500">
              Częsty błąd (ten sam promień)
            </span>
            <span className="font-mono text-[10px] text-[var(--stage-muted)]">
              {outerRadius}px → {outerRadius}px
            </span>
          </div>

          <div
            style={{
              borderRadius: `${outerRadius}px`,
              padding: `${padding}px`,
            }}
            className="ui-elevation-md border border-rose-500/25 bg-[var(--stage-card)] transition-[border-radius,padding] duration-240 ease-[var(--ui-ease-out-expo)]"
          >
            <div
              style={{ borderRadius: `${outerRadius}px` }}
              className="flex h-40 flex-col justify-between bg-gradient-to-br from-rose-700 via-rose-950 to-zinc-950 p-4 text-white transition-[border-radius] duration-240 ease-[var(--ui-ease-out-expo)]"
            >
              <span className="w-fit rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md">
                Nierówne narożniki
              </span>
              <div>
                <div className="text-sm font-semibold">Optyczne wybrzuszenie</div>
                <div className="text-[11px] text-white/75">
                  W narożnikach powstaje pusta szpara.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. 60 FPS, PRZERWALNOŚĆ I GESTY 1:1 (q-fps, q-interrupt, q-gestures)
 * ============================================================================ */

function rubberBand(offset: number, limit: number): number {
  const abs = Math.abs(offset);
  if (abs <= limit) return offset;
  const over = abs - limit;
  const damped = limit + (over * 0.55 * limit) / (over + 0.55 * limit);
  return Math.sign(offset) * damped;
}

export function QualityMotionGesturesLab() {
  // Live FPS telemetry
  const [fps, setFps] = useState(60);
  const [interruptOpen, setInterruptOpen] = useState(false);

  // 1:1 Gesture pad refs (zero setState during pointermove!)
  const knobRef = useRef<HTMLDivElement>(null);
  const telemetryRef = useRef<HTMLSpanElement>(null);
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    dx: 0,
  });
  const [phase, setPhase] = useState<"IDLE" | "TRACK (1:1)" | "RELEASE">(
    "IDLE"
  );

  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let rafId = 0;

    const loop = (now: number) => {
      frames += 1;
      if (now - last >= 500) {
        setFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const MAX_TRAVEL = 110;

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = knobRef.current;
    if (!el) return;
    el.style.transition = "none";
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      dx: 0,
    };
    setPhase("TRACK (1:1)");
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.velocityX = ((e.clientX - d.lastX) / dt) * 1000;
    d.lastX = e.clientX;
    d.lastTime = now;

    const rawDx = e.clientX - d.startX;
    const clampedDx = rubberBand(rawDx, MAX_TRAVEL);
    d.dx = clampedDx;

    if (knobRef.current) {
      knobRef.current.style.transform = `translate3d(${clampedDx.toFixed(1)}px, 0, 0) scale(1.04)`;
    }
    if (telemetryRef.current) {
      telemetryRef.current.textContent = `dx: ${clampedDx.toFixed(0)}px · v: ${Math.round(d.velocityX)} px/s`;
    }
  };

  const onPointerUp = () => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    setPhase("RELEASE");

    if (knobRef.current) {
      knobRef.current.style.transition =
        "transform 420ms cubic-bezier(0.32, 0.72, 0, 1)";
      knobRef.current.style.transform = "translate3d(0, 0, 0) scale(1)";
    }
    if (telemetryRef.current) {
      telemetryRef.current.textContent = `release v: ${Math.round(d.velocityX)} px/s → snap 0px`;
    }
    window.setTimeout(() => setPhase("IDLE"), 420);
  };

  return (
    <div className="w-full max-w-2xl space-y-4">
      {/* Live FPS + GPU compositor bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-[var(--stage-border)] bg-[var(--stage-card)] px-4 py-2.5 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="tabular-nums font-semibold">{fps} FPS</span>
          <span className="text-[var(--stage-muted)]">
            · tylko transform / opacity / clip-path
          </span>
        </div>
        <span className="text-[10px] text-emerald-500">0 layout thrash</span>
      </div>

      {/* 1:1 Gesture Track Pad */}
      <div className="ui-elevation-xs ui-border-gradient rounded-[20px] bg-[var(--stage-card)] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <div className="font-semibold">
              Gesty 1:1 + Rubber-Band (/gestures)
            </div>
            <div className="text-[11px] text-[var(--stage-muted)]">
              Przeciągnij kartę w lewo/prawo poza krawędź — 0 re-renderów Reacta w trakcie ruchu.
            </div>
          </div>
          <span className="rounded-full border border-[var(--stage-border)] bg-[var(--stage-card-nested)] px-2.5 py-0.5 font-mono text-[10px]">
            {phase}
          </span>
        </div>

        <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-[12px] border border-dashed border-[var(--stage-border)] bg-[var(--stage-bg)]">
          <div
            ref={knobRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ touchAction: "pan-y" }}
            className="ui-elevation-md flex h-14 w-44 cursor-grab items-center justify-center gap-2 rounded-[12px] bg-[var(--stage-fg)] px-4 text-xs font-semibold text-[var(--stage-bg)] select-none will-change-transform active:cursor-grabbing"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m18 8 4 4-4 4M6 8l-4 4 4 4M2 12h20" />
            </svg>
            Przeciągnij 1:1
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[var(--stage-muted)]">
          <span ref={telemetryRef}>dx: 0px · v: 0 px/s</span>
          <span>touch-action: pan-y</span>
        </div>
      </div>

      {/* Interruptibility Stress Test */}
      <div className="ui-elevation-xs ui-border-gradient rounded-[20px] bg-[var(--stage-card)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold">
              Test przerwalności (Interruptibility)
            </div>
            <div className="text-[11px] text-[var(--stage-muted)]">
              Klikaj szybko wielokrotnie w trakcie lotu — animacja zawraca płynnie z bieżącej pozycji.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setInterruptOpen((v) => !v)}
            className="h-9 rounded-full bg-[var(--stage-fg)] px-4 text-xs font-semibold text-[var(--stage-bg)] transition-transform active:scale-95 cursor-pointer"
          >
            Przerwij / Przełącz
          </button>
        </div>

        <div className="mt-4 h-12 overflow-hidden rounded-[10px] border border-[var(--stage-border)] bg-[var(--stage-bg)] p-1.5">
          <div
            style={{
              transform: interruptOpen
                ? "translate3d(200%, 0, 0)"
                : "translate3d(0, 0, 0)",
            }}
            className="h-full w-1/3 rounded-[6px] bg-gradient-to-r from-sky-500 to-emerald-500 transition-transform duration-700 ease-[var(--ui-ease-out-expo)] will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
