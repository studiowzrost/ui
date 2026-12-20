"use client";

import { useState } from "react";
import {
  ToastStack,
  type ToastItem,
  type ToastTone,
} from "@/components/ui/feedback/toast-stack";
import { SkeletonCard } from "@/components/ui/feedback/skeleton";
import { EmptyState } from "@/components/ui/feedback/empty-state";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import {
  ProgressBar,
  ProgressRing,
} from "@/components/ui/feedback/progress";
import { PrimaryButton } from "@/components/ui/buttons/primary-button";

const SAMPLE_TOASTS: { title: string; description: string; tone: ToastTone }[] = [
  {
    title: "Zmiany zapisane",
    description: "System komponentów zaktualizowany pomyślnie.",
    tone: "success",
  },
  {
    title: "Nowy komentarz klienta",
    description: "„Mega Menu w wersji scalonej siedzi idealnie!”",
    tone: "default",
  },
  {
    title: "Uwaga na limit API",
    description: "Wykorzystano 85% miesięcznego limitu zapytań.",
    tone: "warning",
  },
  {
    title: "Błąd synchronizacji",
    description: "Sprawdź połączenie z internetem i spróbuj ponownie.",
    tone: "error",
  },
];

export function ToastStackDemo() {
  const [counter, setCounter] = useState(2);
  const [toasts, setToasts] = useState<ToastItem[]>([
    {
      id: "init-1",
      title: "Zmiany zapisane",
      description: "Najedź, żeby rozwinąć stos. Przesuń w prawo lub w dół, aby zamknąć.",
      tone: "success",
    },
    {
      id: "init-2",
      title: "Nowa wersja gotowa",
      description: "Faza 1 biblioteki Wzrost Studio ukończona w 100%.",
      tone: "default",
    },
  ]);

  const addToast = (tone?: ToastTone) => {
    const sample =
      SAMPLE_TOASTS.find((t) => t.tone === tone) ??
      SAMPLE_TOASTS[counter % SAMPLE_TOASTS.length];
    setCounter((c) => c + 1);
    setToasts((prev) => [
      {
        id: `t-${Date.now()}-${Math.random()}`,
        title: sample.title,
        description: sample.description,
        tone: sample.tone,
      },
      ...prev,
    ]);
  };

  const dismiss = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <PrimaryButton size="sm" onClick={() => addToast("success")}>
          + Sukces
        </PrimaryButton>
        <PrimaryButton
          size="sm"
          variant="outline"
          onClick={() => addToast("default")}
        >
          + Info
        </PrimaryButton>
        <PrimaryButton
          size="sm"
          variant="outline"
          onClick={() => addToast("error")}
        >
          + Błąd
        </PrimaryButton>
      </div>

      <div className="flex h-48 w-full items-end justify-center pb-2">
        <ToastStack toasts={toasts} onDismiss={dismiss} />
      </div>
    </div>
  );
}

export function SkeletonDemo({ loading }: { loading: boolean }) {
  return loading ? (
    <SkeletonCard />
  ) : (
    <div className="ui-state-enter ui-elevation-xs ui-border-gradient w-full max-w-sm rounded-[20px] bg-[var(--stage-card)] p-3">
      <div className="flex h-36 items-end rounded-[8px] bg-gradient-to-br from-zinc-800 to-zinc-950 p-4 text-white">
        <span className="font-mono text-xs text-zinc-300">
          Wzrost Studio • Case Study
        </span>
      </div>
      <div className="mt-3 flex items-center gap-3 px-1">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950">
          WS
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">
            System Komponentów UI
          </div>
          <div className="text-xs text-[var(--stage-muted)]">
            0 zależności • 99/100 Lighthouse
          </div>
        </div>
      </div>
      <p className="mt-3 px-1 pb-1 text-xs leading-relaxed text-[var(--stage-muted)]">
        Przełącz kontrolkę poniżej, aby zobaczyć płynne przejście między
        szkieletem ładowania a gotową kartą.
      </p>
    </div>
  );
}

export function EmptyStateDemo() {
  const [created, setCreated] = useState(false);

  return (
    <EmptyState
      title={created ? "Projekt utworzony!" : "Brak aktywnych projektów"}
      description={
        created
          ? "Świetnie — możesz teraz dodać pierwsze sekcje z biblioteki Wzrost Studio."
          : "Stwórz pierwszy projekt, aby zapisywać komponenty, tokeny i podglądy dla klientów."
      }
      actionLabel={created ? "Resetuj podgląd" : "Utwórz projekt"}
      onAction={() => setCreated((c) => !c)}
    />
  );
}

export function StatusBadgeDemo({ pulse }: { pulse: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <StatusBadge tone="success" pulse={pulse}>
        Dostępny do współpracy
      </StatusBadge>
      <StatusBadge tone="info" pulse={pulse}>
        Live Preview
      </StatusBadge>
      <StatusBadge tone="warning" pulse={pulse}>
        W trakcie review
      </StatusBadge>
      <StatusBadge tone="error" pulse={pulse}>
        Błąd wdrożenia
      </StatusBadge>
      <StatusBadge tone="neutral">Wersja robocza</StatusBadge>
    </div>
  );
}

export function ProgressDemo({
  value,
  mode,
}: {
  value: number;
  mode: "manual" | "loop";
}) {
  const indeterminate = mode === "loop";
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-7">
      <ProgressRing
        value={value}
        indeterminate={indeterminate}
        label={indeterminate ? "Synchronizacja danych..." : "Ukończenie Fazy 1"}
      />
      <ProgressBar
        value={value}
        indeterminate={indeterminate}
        label={indeterminate ? "Przetwarzanie zasobów" : "Postęp wdrożenia komponentów"}
      />
    </div>
  );
}
