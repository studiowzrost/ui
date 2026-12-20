export const UI_EASE = {
  /** Ease-out for entrances (Rule #1 — no bounce on everyday UI) */
  enter: "var(--ui-ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1))",
  outExpo: "var(--ui-ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1))",
  outQuint: "var(--ui-ease-out-quint, cubic-bezier(0.22, 1, 0.36, 1))",
  /** Ease-in-out for positional moves (Rule #9) */
  move: "var(--ui-ease-move, cubic-bezier(0.4, 0, 0.2, 1))",
  /** Clean crisp exit (Rule #15 — paired with 20% shorter exit duration) */
  exit: "var(--ui-ease-exit, cubic-bezier(0.4, 0, 1, 1))",
  /** iOS sheet / gesture release curve */
  iosSheet: "var(--ui-ease-ios-sheet, cubic-bezier(0.32, 0.72, 0, 1))",
  spring: "var(--ui-ease-spring, cubic-bezier(0.34, 1.56, 0.64, 1))",
  springSnappy:
    "var(--ui-ease-spring-snappy, cubic-bezier(0.22, 1.35, 0.36, 1))",
} as const;

export const UI_DURATION = {
  /** Dropdowns & popovers: 150–250ms, exits 20% shorter */
  popoverIn: 200,
  popoverOut: 160,
  /** Everyday UI entrances & 20% shorter exits */
  enter: 260,
  exit: 208,
  /** List row stagger: 30ms (Rule #3) */
  staggerRow: 30,
  fast: 200,
  base: 420,
  slow: 680,
} as const;
