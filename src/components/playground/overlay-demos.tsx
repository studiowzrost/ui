"use client";

import { useEffect, useState } from "react";
import { Copy, Layers, Settings, Sparkles } from "lucide-react";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";
import { BottomSheet } from "@/components/ui/overlays/bottom-sheet";
import { Drawer } from "@/components/ui/overlays/drawer";
import { Dialog } from "@/components/ui/overlays/dialog";
import { DropdownMenu } from "@/components/ui/overlays/dropdown-menu";
import { Tooltip } from "@/components/ui/overlays/tooltip";

export function BottomSheetDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col items-center gap-3">
      <PrimaryButton onClick={() => setOpen(true)}>
        Otwórz Bottom Sheet
      </PrimaryButton>
      <p className="text-xs text-[var(--stage-muted)]">
        Chwyć arkusz i przeciągnij w dół (1:1) lub rzuć szybko — zamyka się na
        dystans lub prędkość.
      </p>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        contained
        title="Szybkie akcje projektu"
        description="Przeciągnij w dół, aby zamknąć, albo pociągnij w górę, żeby poczuć opór rubber-band."
      >
        <div className="space-y-2">
          {[
            { label: "Udostępnij podgląd klientowi", meta: "Link publiczny" },
            { label: "Eksportuj tokeny CSS", meta: "globals.css" },
          ].map((row) => (
            <button
              key={row.label}
              type="button"
              onClick={() => setOpen(false)}
              className="ui-concentric-inner flex min-h-11 w-full items-center justify-between bg-[var(--stage-card-nested)] px-3.5 py-2.5 text-left text-xs font-medium transition-colors hover:bg-zinc-500/15 cursor-pointer"
            >
              <span>{row.label}</span>
              <span className="font-mono text-[10px] text-[var(--stage-muted)]">
                {row.meta}
              </span>
            </button>
          ))}
        </div>
      </BottomSheet>
    </div>
  );
}

export function DrawerDemo({ side }: { side: "right" | "left" }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col items-center gap-3">
      <PrimaryButton onClick={() => setOpen(true)}>
        Otwórz Drawer ({side === "right" ? "z prawej" : "z lewej"})
      </PrimaryButton>
      <p className="text-xs text-[var(--stage-muted)]">
        Przesuń panel w bok, aby zamknąć go gestem 1:1.
      </p>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        contained
        title="Ustawienia sekcji"
      >
        <div className="space-y-2.5">
          {[
            { title: "Układ kontenera", desc: "Maksymalna szerokość 1200px" },
            { title: "Koncentryczne rogi", desc: "R_zew 12px → R_wew 6px" },
            { title: "Animacja wejścia", desc: "Ease-out-expo 450ms" },
          ].map((item) => (
            <div
              key={item.title}
              className="ui-concentric-inner border border-[var(--stage-border)] bg-[var(--stage-card-nested)] p-3"
            >
              <div className="text-xs font-medium">{item.title}</div>
              <div className="mt-0.5 text-[11px] text-[var(--stage-muted)]">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </Drawer>
    </div>
  );
}

export function DialogDemo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setOpen(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <PrimaryButton onClick={() => setOpen(true)}>Otwórz Dialog</PrimaryButton>
      <p className="text-xs text-[var(--stage-muted)]">
        Skala + backdrop blur + Escape + koncentryczne rogi (24px → 8px).
      </p>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        contained
        title="Opublikować nową wersję?"
        description="Zmiany w systemie komponentów zostaną natychmiast udostępnione dla zespołu."
        footer={
          <>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="ui-concentric-inner min-h-10 px-3.5 text-xs font-medium text-[var(--stage-muted)] transition-colors hover:bg-white/10 hover:text-current cursor-pointer"
            >
              Anuluj
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="ui-concentric-inner min-h-10 bg-zinc-950 px-4 text-xs font-medium text-white transition-transform active:scale-[0.97] dark:bg-white dark:text-zinc-950 cursor-pointer"
            >
              Opublikuj
            </button>
          </>
        }
      >
        <div className="ui-concentric-inner border border-[var(--stage-border)] bg-[var(--stage-card-nested)] p-3 text-xs text-[var(--stage-muted)]">
          Wersja <span className="font-mono text-[var(--stage-fg)]">v0.2.0</span>{" "}
          • 18 komponentów • 0 KB bibliotek animacji
        </div>
      </Dialog>
    </div>
  );
}

export function DropdownDemo({
  align,
  variant,
}: {
  align: "left" | "right";
  variant: "merged" | "detached";
}) {
  const [lastAction, setLastAction] = useState<string>("Brak akcji");

  return (
    <div className="flex flex-col items-center gap-4 pb-44 pt-4">
      <DropdownMenu
        align={align}
        variant={variant}
        label="Opcje komponentu"
        items={[
          {
            id: "copy",
            label: "Kopiuj kod TSX",
            shortcut: "⌘C",
            onSelect: () => setLastAction("Skopiowano kod TSX"),
          },
          {
            id: "dup",
            label: "Duplikuj wariant",
            shortcut: "⌘D",
            onSelect: () => setLastAction("Zduplikowano wariant"),
          },
          {
            id: "export",
            label: "Eksportuj tokeny CSS",
            shortcut: "⌘E",
            onSelect: () => setLastAction("Wyeksportowano tokeny CSS"),
          },
          {
            id: "delete",
            label: "Usuń z projektu",
            shortcut: "⌫",
            destructive: true,
            onSelect: () => setLastAction("Usunięto z projektu"),
          },
        ]}
      />
      <span className="font-mono text-[11px] text-[var(--stage-muted)]">
        Ostatnia akcja: {lastAction}
      </span>
    </div>
  );
}

export function TooltipDemo({
  side,
  delayMs,
}: {
  side: "top" | "bottom";
  delayMs: number;
}) {
  const tools = [
    { label: "Kopiuj tokeny (⌘C)", icon: Copy },
    { label: "Warstwy i cienie", icon: Layers },
    { label: "Efekty ruchu", icon: Sparkles },
    { label: "Ustawienia sceny", icon: Settings },
  ];

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="inline-flex items-center gap-1 rounded-2xl border border-[var(--stage-border)] bg-[var(--stage-card)] p-1.5 shadow-sm">
        {tools.map(({ label, icon: Icon }) => (
          <Tooltip key={label} content={label} side={side} delayMs={delayMs}>
            <button
              type="button"
              aria-label={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-[var(--stage-fg)] transition-colors hover:bg-zinc-950/6 dark:hover:bg-white/10 cursor-pointer"
            >
              <Icon className="h-4 w-4" />
            </button>
          </Tooltip>
        ))}
      </div>
      <p className="text-center text-xs text-[var(--stage-muted)]">
        Najedź na pierwszą ikonę (czeka {delayMs}ms), a potem szybko przejdź na
        sąsiednie — pojawią się natychmiast!
      </p>
    </div>
  );
}
