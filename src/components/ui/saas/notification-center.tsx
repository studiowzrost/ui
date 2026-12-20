"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

export interface IosNotification {
  id: string;
  app: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  icon: "deal" | "mention" | "billing" | "alert";
  iconBg: string;
  isNew?: boolean;
}

const INITIAL_NOTIFICATIONS: IosNotification[] = [
  {
    id: "ios-1",
    app: "Wzrost CRM",
    title: "NordicPay podpisał ofertę",
    body: "Kontrakt na 42 000 zł przeszedł na etap Wygrany. Gratulacje!",
    time: "teraz",
    unread: true,
    icon: "deal",
    iconBg: "from-emerald-400 to-emerald-600",
  },
  {
    id: "ios-2",
    app: "Zespół",
    title: "Marta Kowalska",
    body: "@kacper wrzucisz link do prototypu przed spotkaniem o 15:00?",
    time: "4 min",
    unread: true,
    icon: "mention",
    iconBg: "from-sky-400 to-blue-600",
  },
  {
    id: "ios-3",
    app: "Stripe Billing",
    title: "Faktura #FV-2026/04 opłacona",
    body: "Płatność 1 490 zł zaksięgowana automatycznie na koncie Pro.",
    time: "18 min",
    unread: true,
    icon: "billing",
    iconBg: "from-zinc-700 to-zinc-950",
  },
  {
    id: "ios-4",
    app: "API Monitor",
    title: "Zużycie API przekroczyło 85%",
    body: "Kinetic AI wykorzystało 85 400 z 100 000 zapytań w tym cyklu.",
    time: "1 godz.",
    unread: false,
    icon: "alert",
    iconBg: "from-amber-400 to-orange-500",
  },
];

const EXTRA_NOTIFICATIONS: Omit<IosNotification, "id">[] = [
  {
    app: "Wzrost CRM",
    title: "Nowy lead z formularza",
    body: "Veloce Mobility · budżet 30 000 zł · prośba o demo w tym tygodniu.",
    time: "teraz",
    unread: true,
    icon: "deal",
    iconBg: "from-emerald-400 to-emerald-600",
  },
  {
    app: "Zespół",
    title: "Tomasz Nowak",
    body: "Zatwierdziłem finalny widok Kanban na mobile — śmiga w 120 fps.",
    time: "teraz",
    unread: true,
    icon: "mention",
    iconBg: "from-sky-400 to-blue-600",
  },
];

function AppGlyph({ icon }: { icon: IosNotification["icon"] }) {
  const cls = "h-4.5 w-4.5 text-white";
  switch (icon) {
    case "deal":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case "mention":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        </svg>
      );
    case "billing":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="3" />
          <path d="M2 10h20" />
        </svg>
      );
    case "alert":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
        </svg>
      );
  }
}

function rubberBand(offset: number, limit: number): number {
  const abs = Math.abs(offset);
  if (abs <= limit) return offset;
  const over = abs - limit;
  return Math.sign(offset) * (limit + (over * 0.45 * limit) / (over + 0.45 * limit));
}

const CARD_HEIGHT = 76;
const CARD_GAP = 10;

function IosNotificationCard({
  item,
  index,
  total,
  collapsed,
  onExpand,
  onRead,
  onDismiss,
}: {
  item: IosNotification;
  index: number;
  total: number;
  collapsed: boolean;
  onExpand: () => void;
  onRead: (id: string) => void;
  onDismiss: (id: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const [swipedOpen, setSwipedOpen] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [entered, setEntered] = useState(!item.isNew);
  const [freshGlow, setFreshGlow] = useState(Boolean(item.isNew));

  useEffect(() => {
    if (!item.isNew) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setEntered(true));
    });
    const glowTimer = window.setTimeout(() => setFreshGlow(false), 900);
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      window.clearTimeout(glowTimer);
    };
  }, [item.isNew]);

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    baseOffset: 0,
    lastX: 0,
    lastTime: 0,
    vx: 0,
    dx: 0,
  });

  const ACTION_SNAP = -132;
  const FULL_DISMISS = -195;

  const setVisualOffset = (x: number, animated: boolean) => {
    const card = cardRef.current;
    const actions = actionsRef.current;
    if (card) {
      card.style.transition = animated
        ? "transform 360ms cubic-bezier(0.32, 0.72, 0, 1)"
        : "none";
      card.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
    }
    if (actions) {
      const reveal = Math.min(1, Math.max(0, -x / 110));
      actions.style.transition = animated
        ? "opacity 240ms cubic-bezier(0.32, 0.72, 0, 1), transform 320ms cubic-bezier(0.32, 0.72, 0, 1)"
        : "none";
      actions.style.opacity = reveal.toFixed(3);
      actions.style.transform = `scale(${(0.86 + reveal * 0.14).toFixed(3)})`;
    }
  };

  const triggerDismiss = () => {
    if (exiting) return;
    setExiting(true);
    if (cardRef.current) {
      cardRef.current.style.transition =
        "transform 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms ease";
      cardRef.current.style.transform = "translate3d(-115%, 0, 0)";
      cardRef.current.style.opacity = "0";
    }
    if (actionsRef.current) {
      actionsRef.current.style.opacity = "0";
    }
    window.setTimeout(() => onDismiss(item.id), 270);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (exiting) return;
    if (collapsed) {
      onExpand();
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target?.closest("button[data-ios-action]")) return;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      baseOffset: swipedOpen ? ACTION_SNAP : 0,
      lastX: e.clientX,
      lastTime: performance.now(),
      vx: 0,
      dx: swipedOpen ? ACTION_SNAP : 0,
    };
    setVisualOffset(dragRef.current.baseOffset, false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.vx = ((e.clientX - d.lastX) / dt) * 1000;
    d.lastX = e.clientX;
    d.lastTime = now;

    const raw = d.baseOffset + (e.clientX - d.startX);
    const next = raw > 0 ? rubberBand(raw, 22) : raw;
    d.dx = next;
    setVisualOffset(next, false);
  };

  const onPointerUp = () => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;

    const moved = Math.abs(d.dx - d.baseOffset);

    if (d.dx < FULL_DISMISS || (d.dx < -95 && d.vx < -680)) {
      triggerDismiss();
      return;
    }

    if (d.dx < -58 || (d.vx < -380 && d.dx < -24)) {
      setSwipedOpen(true);
      setVisualOffset(ACTION_SNAP, true);
      return;
    }

    setSwipedOpen(false);
    setVisualOffset(0, true);
    if (moved < 6 && !swipedOpen && item.unread) {
      onRead(item.id);
    }
  };

  // Continuous position calculation for smooth fold/unfold animation
  // Index 0 = latest notification on top of the stack (least transparent = opacity 1)
  const expandedY = index * (CARD_HEIGHT + CARD_GAP);
  const stackDepth = Math.min(index, 2);
  const collapsedY = stackDepth * 10;
  const collapsedScale = 1 - stackDepth * 0.045;
  const collapsedOpacity =
    index === 0 ? 1 : index === 1 ? 0.88 : index === 2 ? 0.72 : 0;

  return (
    <div
      style={{
        transform: !entered
          ? "translate3d(0, -34px, 0) scale(0.9)"
          : collapsed
            ? `translate3d(0, ${collapsedY}px, 0) scale(${collapsedScale})`
            : `translate3d(0, ${expandedY}px, 0) scale(1)`,
        opacity: !entered || exiting ? 0 : collapsed ? collapsedOpacity : 1,
        filter: !entered ? "blur(8px)" : "blur(0px)",
        zIndex: total - index,
        pointerEvents: collapsed && index > 0 ? "none" : "auto",
        transitionTimingFunction: !entered
          ? "cubic-bezier(0.32, 0.72, 0, 1)"
          : item.isNew && index === 0
            ? "cubic-bezier(0.22, 1.12, 0.36, 1)"
            : "cubic-bezier(0.32, 0.72, 0, 1)",
      }}
      className="absolute inset-x-0 top-0 origin-top transition-[transform,opacity,filter] duration-460 will-change-[transform,opacity,filter]"
    >
      <div className="relative flex items-center" style={{ height: CARD_HEIGHT }}>
        {/* iOS Floating Action Pills revealed behind the card */}
        <div
          ref={actionsRef}
          style={{ opacity: 0, transform: "scale(0.86)" }}
          className="absolute right-0 top-0 bottom-0 flex items-center gap-1.5 pl-2 will-change-transform"
        >
          <button
            type="button"
            data-ios-action
            onClick={() => {
              onRead(item.id);
              setSwipedOpen(false);
              setVisualOffset(0, true);
            }}
            className="flex h-full w-[58px] items-center justify-center rounded-[18px] bg-zinc-900/10 text-[11px] font-medium backdrop-blur-xl transition-[transform,scale] duration-150 active:scale-[0.97] dark:bg-white/12 cursor-pointer"
          >
            {item.unread ? "Przecz." : "OK"}
          </button>
          <button
            type="button"
            data-ios-action
            onClick={triggerDismiss}
            className="flex h-full w-[62px] items-center justify-center rounded-[18px] bg-rose-500 text-[11px] font-semibold text-white shadow-sm transition-[transform,scale] duration-150 active:scale-[0.97] cursor-pointer"
          >
            Usuń
          </button>
        </div>

        {/* Foreground iOS Glass Notification Card */}
        <div
          ref={cardRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{ touchAction: "pan-y" }}
          className={cn(
            "relative z-10 flex h-full w-full items-center gap-3 rounded-[22px] border border-black/[0.06] px-3.5 py-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl select-none will-change-transform transition-[box-shadow,border-color] duration-500 dark:border-white/[0.1] dark:shadow-[0_10px_28px_-10px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)]",
            freshGlow && "ring-1 ring-[#0a84ff]/45",
            // Front/latest card when collapsed is maximally solid (least transparent)
            collapsed && index === 0
              ? "bg-white dark:bg-zinc-900 cursor-pointer"
              : "bg-white/88 dark:bg-zinc-900/84 cursor-grab active:cursor-grabbing"
          )}
        >
          {/* iOS Squircle App Icon */}
          <div
            className={cn(
              "flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-b shadow-sm",
              item.iconBg
            )}
          >
            <AppGlyph icon={item.icon} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5">
                {item.unread && (
                  <span
                    aria-label="Nieprzeczytane"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#0a84ff]"
                  />
                )}
                <span className="truncate text-[13px] font-semibold leading-tight tracking-[-0.01em] text-zinc-950 dark:text-white">
                  {item.title}
                </span>
              </div>
              <span className="shrink-0 text-[11px] text-zinc-500 dark:text-zinc-400">
                {item.time}
              </span>
            </div>

            <p className="mt-0.5 line-clamp-2 text-[12px] leading-[1.35] text-zinc-600 dark:text-zinc-300">
              {item.body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NotificationCenter({ className }: { className?: string }) {
  const [items, setItems] = useState<IosNotification[]>(INITIAL_NOTIFICATIONS);
  const [expanded, setExpanded] = useState(true);
  const [confirmClear, setConfirmClear] = useState(false);
  const extraIdxRef = useRef(0);

  const markRead = (id: string) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, unread: false } : i))
    );

  const dismissOne = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setConfirmClear(false);
  };

  const pushDemoNotification = () => {
    const tpl =
      EXTRA_NOTIFICATIONS[extraIdxRef.current % EXTRA_NOTIFICATIONS.length];
    extraIdxRef.current += 1;
    setItems((prev) => [
      { ...tpl, id: `ios-live-${Date.now()}`, isNew: true },
      ...prev,
    ]);
    setConfirmClear(false);
  };

  const handleClearClick = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setItems([]);
    setConfirmClear(false);
  };

  const stackHeight =
    items.length === 0
      ? 0
      : expanded
        ? items.length * CARD_HEIGHT + Math.max(0, items.length - 1) * CARD_GAP
        : CARD_HEIGHT + Math.min(items.length - 1, 2) * 10;

  return (
    <div className={cn("w-full max-w-[390px]", className)}>
      {/* iOS Section Header */}
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-semibold tracking-tight">
            Centrum powiadomień
          </span>
          {items.length > 0 && (
            <span className="rounded-full bg-zinc-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
              {items.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => {
                setExpanded((e) => !e);
                setConfirmClear(false);
              }}
              className="inline-flex h-7 items-center gap-1 rounded-full bg-zinc-950/8 px-2.5 text-[11px] font-medium backdrop-blur-md transition-colors hover:bg-zinc-950/12 dark:bg-white/12 dark:hover:bg-white/18 cursor-pointer"
            >
              <svg
                className={cn(
                  "h-3 w-3 transition-transform duration-320 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  !expanded && "rotate-180"
                )}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
              <span>{expanded ? "Zwiń" : "Rozwiń"}</span>
            </button>
          )}

          {/* Two-step iOS Clear button: × -> Wyczyść */}
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClearClick}
              onBlur={() => setConfirmClear(false)}
              aria-label="Wyczyść wszystkie powiadomienia"
              className={cn(
                "inline-flex h-7 items-center justify-center rounded-full bg-zinc-950/8 text-[11px] font-medium backdrop-blur-md transition-[width,padding,background-color] duration-260 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-zinc-950/14 dark:bg-white/12 dark:hover:bg-white/18 cursor-pointer",
                confirmClear ? "px-3" : "w-7 px-0"
              )}
            >
              {confirmClear ? (
                <span>Wyczyść</span>
              ) : (
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Unified Animated Stack Container (smoothly transitions height + card positions) */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center rounded-[22px] border border-dashed border-[var(--stage-border,var(--border))] py-10 text-center">
          <span className="text-xs font-medium text-[var(--stage-muted,var(--foreground-muted))]">
            Brak nowych powiadomień
          </span>
          <button
            type="button"
            onClick={() => setItems(INITIAL_NOTIFICATIONS)}
            className="mt-3 rounded-full bg-zinc-950/8 px-3.5 py-1.5 text-[11px] font-medium hover:bg-zinc-950/14 dark:bg-white/12 dark:hover:bg-white/18 cursor-pointer"
          >
            Przywróć przykładowe
          </button>
        </div>
      ) : (
        <div
          style={{ height: stackHeight }}
          className="relative transition-[height] duration-420 ease-[cubic-bezier(0.32,0.72,0,1)]"
        >
          {items.map((item, idx) => (
            <IosNotificationCard
              key={item.id}
              item={item}
              index={idx}
              total={items.length}
              collapsed={!expanded}
              onExpand={() => setExpanded(true)}
              onRead={markRead}
              onDismiss={dismissOne}
            />
          ))}
        </div>
      )}

      {/* Quick Demo Footer */}
      <div className="mt-3 flex items-center justify-between px-1">
        <span className="text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
          {expanded
            ? "Przesuń w lewo (pigułki) lub mocno (usuń)"
            : `+${Math.max(0, items.length - 1)} w stosie · stuknij aby rozwinąć`}
        </span>
        <button
          type="button"
          onClick={pushDemoNotification}
          className="rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-3 py-1 text-[11px] font-medium transition-[transform,scale] duration-150 active:scale-[0.97] cursor-pointer"
        >
          + Nowe
        </button>
      </div>
    </div>
  );
}
