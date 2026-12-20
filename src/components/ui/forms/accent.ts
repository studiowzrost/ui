export type FormAccent = "mono" | "blue" | "emerald" | "amber";

export const FORM_ACCENT: Record<
  FormAccent,
  {
    focusBorder: string;
    focusLabel: string;
    bg: string;
    border: string;
    softBg: string;
    dot: string;
    ring: string;
  }
> = {
  mono: {
    focusBorder:
      "focus:border-zinc-900 focus:ring-3 focus:ring-zinc-900/12 dark:focus:border-white dark:focus:ring-white/15 focus-within:border-zinc-900 focus-within:ring-3 focus-within:ring-zinc-900/12 dark:focus-within:border-white dark:focus-within:ring-white/15",
    focusLabel: "peer-focus:text-zinc-900 dark:peer-focus:text-white",
    bg: "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950",
    border: "border-zinc-900 dark:border-white",
    softBg: "bg-zinc-950/6 dark:bg-white/10",
    dot: "bg-zinc-950 dark:bg-white",
    ring: "ring-zinc-900/20 dark:ring-white/25",
  },
  blue: {
    focusBorder:
      "focus:border-sky-500 focus:ring-3 focus:ring-sky-500/15 focus-within:border-sky-500 focus-within:ring-3 focus-within:ring-sky-500/15",
    focusLabel: "peer-focus:text-sky-500",
    bg: "bg-sky-500 text-white",
    border: "border-sky-500",
    softBg: "bg-sky-500/10",
    dot: "bg-sky-500",
    ring: "ring-sky-500/25",
  },
  emerald: {
    focusBorder:
      "focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 focus-within:border-emerald-500 focus-within:ring-3 focus-within:ring-emerald-500/15",
    focusLabel: "peer-focus:text-emerald-500",
    bg: "bg-emerald-600 text-white",
    border: "border-emerald-500",
    softBg: "bg-emerald-500/10",
    dot: "bg-emerald-500",
    ring: "ring-emerald-500/25",
  },
  amber: {
    focusBorder:
      "focus:border-amber-500 focus:ring-3 focus:ring-amber-500/15 focus-within:border-amber-500 focus-within:ring-3 focus-within:ring-amber-500/15",
    focusLabel: "peer-focus:text-amber-500",
    bg: "bg-amber-500 text-zinc-950",
    border: "border-amber-500",
    softBg: "bg-amber-500/10",
    dot: "bg-amber-500",
    ring: "ring-amber-500/25",
  },
};
