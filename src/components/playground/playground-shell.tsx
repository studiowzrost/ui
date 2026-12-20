"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckSquare,
  Code2,
  Eye,
  Gauge,
  Menu,
  Monitor,
  Moon,
  RotateCcw,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
  X,
} from "lucide-react";
import type {
  ComponentCategory,
  ControlValues,
  PlaygroundItem,
} from "@/registry/types";
import { ChecklistView } from "@/components/playground/checklist-view";
import { CodeViewer } from "@/components/playground/code-viewer";
import { StageControls } from "@/components/playground/stage-controls";
import { MASTER_CHECKLIST } from "@/registry/checklist";
import { cn } from "@/lib/cn";

type ViewportMode = "desktop" | "tablet" | "mobile";
type ViewTab = "preview" | "code";

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

const SPEED_OPTIONS = [
  { label: "1x", value: 1 },
  { label: "0.5x", value: 2 },
  { label: "0.25x", value: 4 },
];

function getDefaultValues(item: PlaygroundItem): ControlValues {
  return item.controls.reduce<ControlValues>((acc, ctrl) => {
    acc[ctrl.key] = ctrl.defaultValue;
    return acc;
  }, {});
}

interface PlaygroundShellProps {
  items: PlaygroundItem[];
}

export function PlaygroundShell({ items }: PlaygroundShellProps) {
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? "");
  const [activeScreen, setActiveScreen] = useState<"component" | "checklist">(
    "component"
  );
  const [query, setQuery] = useState("");
  const [viewTab, setViewTab] = useState<ViewTab>("preview");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [stageTheme, setStageTheme] = useState<"dark" | "light">("dark");
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [replayKey, setReplayKey] = useState<number>(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [valuesByComponent, setValuesByComponent] = useState<
    Record<string, ControlValues>
  >(() =>
    items.reduce<Record<string, ControlValues>>((acc, item) => {
      acc[item.id] = getDefaultValues(item);
      return acc;
    }, {})
  );

  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeItem = useMemo(
    () => items.find((i) => i.id === selectedId) ?? items[0],
    [items, selectedId]
  );

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        )
      : items;

    const map = new Map<ComponentCategory, PlaygroundItem[]>();
    for (const item of filtered) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [items, query]);

  const handleReplay = () => setReplayKey((k) => k + 1);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (!isTyping && e.key === "/") {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (!isTyping && e.key.toLowerCase() === "r") {
        e.preventDefault();
        setReplayKey((k) => k + 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const totalRoadmapCount = useMemo(
    () =>
      MASTER_CHECKLIST.filter((p) => p.id !== "quality").reduce(
        (sum, phase) =>
          sum + phase.groups.reduce((gSum, g) => gSum + g.items.length, 0),
        0
      ),
    []
  );

  const builtRoadmapCount = useMemo(
    () =>
      MASTER_CHECKLIST.filter((p) => p.id !== "quality").reduce(
        (sum, phase) =>
          sum +
          phase.groups.reduce(
            (gSum, g) => gSum + g.items.filter((i) => i.built).length,
            0
          ),
        0
      ),
    []
  );

  if (!activeItem) return null;

  const activeValues =
    valuesByComponent[activeItem.id] ?? getDefaultValues(activeItem);

  const handleControlChange = (
    key: string,
    value: string | number | boolean
  ) => {
    setValuesByComponent((prev) => ({
      ...prev,
      [activeItem.id]: {
        ...(prev[activeItem.id] ?? getDefaultValues(activeItem)),
        [key]: value,
      },
    }));
  };

  const handleResetControls = () => {
    setValuesByComponent((prev) => ({
      ...prev,
      [activeItem.id]: getDefaultValues(activeItem),
    }));
    setReplayKey((k) => k + 1);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-foreground text-background shadow-xs">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight">
                uicomp
              </span>
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                0-dep
              </span>
            </div>
            <p className="text-[11px] text-foreground-muted">
              Ultra-clean UI & CSS Motion
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="rounded-lg p-1.5 text-foreground-muted hover:bg-surface-muted lg:hidden"
          aria-label="Zamknij menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground-muted" />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj komponentu..."
            className="w-full rounded-xl border border-border bg-surface-muted/70 py-1.5 pl-8 pr-12 text-xs text-foreground placeholder:text-foreground-muted focus:border-foreground/30 focus:outline-none"
          />
          <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-foreground-muted">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="px-3 pb-2">
        <button
          type="button"
          onClick={() => {
            setActiveScreen("checklist");
            setMobileNavOpen(false);
          }}
          className={cn(
            "flex w-full items-center justify-between rounded-xl border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer",
            activeScreen === "checklist"
              ? "border-border bg-surface text-foreground shadow-2xs"
              : "border-transparent bg-surface-muted/50 text-foreground-muted hover:bg-surface-muted hover:text-foreground"
          )}
        >
          <span className="inline-flex items-center gap-2">
            <CheckSquare className="h-3.5 w-3.5" />
            Checklista / Roadmapa
          </span>
          <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-foreground-muted">
            {builtRoadmapCount}/{totalRoadmapCount}
          </span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {filteredGroups.length === 0 ? (
          <p className="px-2 py-6 text-center text-xs text-foreground-muted">
            Brak wyników dla „{query}”
          </p>
        ) : (
          <div className="space-y-5">
            {filteredGroups.map(([category, groupItems]) => (
              <div key={category}>
                <div className="mb-1.5 flex items-center justify-between px-2">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-foreground-muted">
                    {category}
                  </span>
                  <span className="font-mono text-[10px] text-foreground-muted">
                    {groupItems.length}
                  </span>
                </div>
                <ul className="space-y-0.5">
                  {groupItems.map((item) => {
                    const isActive =
                      activeScreen === "component" && item.id === activeItem.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedId(item.id);
                            setActiveScreen("component");
                            setMobileNavOpen(false);
                          }}
                          className={cn(
                            "group relative flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                            isActive
                              ? "border border-border bg-surface text-foreground shadow-2xs"
                              : "border border-transparent text-foreground-muted hover:bg-surface-muted/60 hover:text-foreground"
                          )}
                        >
                          <span className="truncate">{item.name}</span>
                          <span className="ml-2 shrink-0 rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-foreground-muted">
                            {item.priority}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </nav>

      <div className="border-t border-border p-3 text-[11px] text-foreground-muted">
        <button
          type="button"
          onClick={() => {
            setActiveScreen("checklist");
            setMobileNavOpen(false);
          }}
          className="w-full text-left transition-opacity hover:opacity-80 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span>Postęp checklisty</span>
            <span className="font-mono font-medium text-foreground">
              {builtRoadmapCount} / {totalRoadmapCount}
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-foreground transition-all"
              style={{
                width: `${Math.min(100, (builtRoadmapCount / totalRoadmapCount) * 100)}%`,
              }}
            />
          </div>
        </button>
        <p className="mt-2 text-[10px] leading-relaxed text-foreground-muted">
          Skróty: <kbd className="font-mono">R</kbd> replay animacji,{" "}
          <kbd className="font-mono">/</kbd> szukaj
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-68 shrink-0 border-r border-border bg-surface/60 backdrop-blur-sm lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 border-r border-border bg-surface shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-border bg-background/85 px-4 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg border border-border bg-surface p-2 text-foreground lg:hidden"
              aria-label="Otwórz listę komponentów"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-base font-semibold tracking-tight sm:text-lg">
                  {activeScreen === "checklist"
                    ? "Checklista / Roadmapa"
                    : activeItem.name}
                </h1>
                {activeScreen === "component" && (
                  <span className="hidden rounded-md border border-border bg-surface-muted px-1.5 py-0.5 text-[11px] text-foreground-muted sm:inline-block">
                    {activeItem.category}
                  </span>
                )}
              </div>
              <p className="truncate text-xs text-foreground-muted">
                {activeScreen === "checklist"
                  ? "Master lista komponentów i animacji Wzrost Studio (Fazy 0–4)"
                  : activeItem.description}
              </p>
            </div>
          </div>

          {/* Preview / Code Tabs */}
          {activeScreen === "component" && (
            <div className="inline-flex items-center rounded-xl border border-border bg-surface-muted p-1">
              {(
                [
                  { id: "preview", label: "Podgląd", icon: Eye },
                  { id: "code", label: "Kod", icon: Code2 },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = viewTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewTab(id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer",
                      active
                        ? "bg-surface text-foreground shadow-2xs"
                        : "text-foreground-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {/* Content */}
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 p-4 sm:p-6">
          {activeScreen === "checklist" ? (
            <ChecklistView
              onSelectComponent={(componentId) => {
                setSelectedId(componentId);
                setActiveScreen("component");
                setViewTab("preview");
              }}
            />
          ) : viewTab === "preview" ? (
            <>
              {/* Stage Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-surface px-3 py-2">
                {/* Viewport switcher */}
                <div className="inline-flex items-center gap-1">
                  {(
                    [
                      { id: "desktop", label: "Desktop", icon: Monitor },
                      { id: "tablet", label: "Tablet", icon: Tablet },
                      { id: "mobile", label: "Mobile", icon: Smartphone },
                    ] as const
                  ).map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewport(id)}
                      title={label}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        viewport === id
                          ? "bg-surface-muted text-foreground"
                          : "text-foreground-muted hover:text-foreground"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  ))}
                </div>

                {/* Right controls: Speed, Stage Theme, Replay */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Speed selector */}
                  <div className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted/70 p-0.5">
                    <Gauge className="ml-1.5 h-3.5 w-3.5 text-foreground-muted" />
                    {SPEED_OPTIONS.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          setSpeedMultiplier(opt.value);
                          setReplayKey((k) => k + 1);
                        }}
                        className={cn(
                          "rounded-lg px-2 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                          speedMultiplier === opt.value
                            ? "bg-surface text-foreground shadow-2xs"
                            : "text-foreground-muted hover:text-foreground"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Stage Light / Dark */}
                  <div className="inline-flex items-center rounded-xl border border-border bg-surface-muted/70 p-0.5">
                    <button
                      type="button"
                      onClick={() => setStageTheme("dark")}
                      title="Ciemna scena"
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors cursor-pointer",
                        stageTheme === "dark"
                          ? "bg-surface text-foreground shadow-2xs"
                          : "text-foreground-muted hover:text-foreground"
                      )}
                    >
                      <Moon className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setStageTheme("light")}
                      title="Jasna scena"
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors cursor-pointer",
                        stageTheme === "light"
                          ? "bg-surface text-foreground shadow-2xs"
                          : "text-foreground-muted hover:text-foreground"
                      )}
                    >
                      <Sun className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Replay */}
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Replay
                  </button>
                </div>
              </div>

              {/* Stage Canvas */}
              <div className="flex flex-1 items-center justify-center rounded-2xl border border-border bg-surface-muted/40 p-3 sm:p-5">
                <div
                  style={{ width: VIEWPORT_WIDTHS[viewport], maxWidth: "100%" }}
                  data-stage-theme={stageTheme}
                  className={cn(
                    "stage-surface relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-border shadow-sm transition-[width] duration-300 ease-[var(--ui-ease-out-expo)]",
                    activeItem.fullBleed
                      ? "min-h-[560px] p-0"
                      : "stage-dot-grid min-h-[380px] p-8"
                  )}
                >
                  <div
                    key={`${activeItem.id}-${replayKey}`}
                    className={cn(
                      "flex w-full items-center justify-center",
                      activeItem.fullBleed && "h-full min-h-[560px] items-stretch"
                    )}
                  >
                    {activeItem.render({
                      values: activeValues,
                      speed: speedMultiplier,
                      stageTheme,
                    })}
                  </div>
                </div>
              </div>

              {/* Interactive Props / Controls */}
              <StageControls
                controls={activeItem.controls}
                values={activeValues}
                onChange={handleControlChange}
                onReset={handleResetControls}
              />
            </>
          ) : (
            <CodeViewer
              code={activeItem.code}
              filePath={activeItem.filePath}
              dependencies={activeItem.dependencies}
            />
          )}
        </div>
      </main>
    </div>
  );
}
