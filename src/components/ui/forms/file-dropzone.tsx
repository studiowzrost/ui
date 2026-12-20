"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

export interface UploadedItem {
  id: string;
  name: string;
  ext: string;
  sizeKb: number;
  progress: number;
  previewUrl?: string;
  removing?: boolean;
}

export interface FileDropzoneProps {
  accept?: string;
  maxFiles?: number;
  accent?: FormAccent;
  className?: string;
}

const SAMPLE_FILES = [
  { name: "hero-concept-v4.fig", ext: "FIG", sizeKb: 2480 },
  { name: "brand-system-2026.pdf", ext: "PDF", sizeKb: 1340 },
  { name: "landing-preview.webp", ext: "IMG", sizeKb: 420 },
  { name: "motion-tokens.css", ext: "CSS", sizeKb: 18 },
];

export function FileDropzone({
  accept = "image/*,.pdf,.fig,.css",
  maxFiles = 4,
  accent = "mono",
  className,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const rafsRef = useRef<Map<string, number>>(new Map());
  const sampleIdxRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<UploadedItem[]>([]);
  const a = FORM_ACCENT[accent];

  useEffect(() => {
    const rafs = rafsRef.current;
    return () => {
      rafs.forEach((id) => window.cancelAnimationFrame(id));
      rafs.clear();
    };
  }, []);

  const animateUpload = (item: UploadedItem) => {
    const duration = 950 + Math.random() * 550;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth ease-out-cubic progress curve
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);

      setFiles((prev) =>
        prev.map((f) => (f.id === item.id ? { ...f, progress: pct } : f))
      );

      if (t < 1) {
        const rafId = window.requestAnimationFrame(step);
        rafsRef.current.set(item.id, rafId);
      } else {
        rafsRef.current.delete(item.id);
      }
    };

    const rafId = window.requestAnimationFrame(step);
    rafsRef.current.set(item.id, rafId);
  };

  const enqueueItems = (incoming: UploadedItem[]) => {
    setFiles((prev) => [...incoming, ...prev].slice(0, maxFiles));
    incoming.forEach(animateUpload);
  };

  const addFileList = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const mapped: UploadedItem[] = Array.from(list)
      .slice(0, maxFiles)
      .map((file) => {
        const rawExt = file.name.split(".").pop()?.toUpperCase() ?? "FILE";
        const isImage = file.type.startsWith("image/");
        return {
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          name: file.name,
          ext: isImage ? "IMG" : rawExt.slice(0, 4),
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
          progress: 0,
          previewUrl: isImage ? URL.createObjectURL(file) : undefined,
        };
      });
    enqueueItems(mapped);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    addFileList(e.dataTransfer.files);
  };

  const addSampleFile = () => {
    const pick = SAMPLE_FILES[sampleIdxRef.current % SAMPLE_FILES.length];
    sampleIdxRef.current += 1;
    enqueueItems([
      {
        id: `${pick.name}-${Date.now()}`,
        name: pick.name,
        ext: pick.ext,
        sizeKb: pick.sizeKb,
        progress: 0,
      },
    ]);
  };

  const removeFile = (id: string) => {
    const rafId = rafsRef.current.get(id);
    if (rafId !== undefined) {
      window.cancelAnimationFrame(rafId);
      rafsRef.current.delete(id);
    }

    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, removing: true } : f))
    );

    window.setTimeout(() => {
      setFiles((prev) => {
        const target = prev.find((f) => f.id === id);
        if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
        return prev.filter((f) => f.id !== id);
      });
    }, 240);
  };

  const clearAll = () => {
    files.forEach((f) => removeFile(f.id));
  };

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-md rounded-[22px] bg-[var(--stage-card,var(--surface))] p-3",
        className
      )}
    >
      {/* Concentric inner drop area: 22px - 12px = 10px */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "group/drop relative flex flex-col items-center justify-center overflow-hidden rounded-[10px] border border-dashed px-5 py-8 text-center transition-[border-color,background-color,transform,box-shadow] duration-320 ease-[var(--ui-ease-out-expo)] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
          dragging
            ? cn(
                "scale-[1.012] border-solid shadow-inner",
                a.border,
                a.softBg
              )
            : "border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/55 hover:border-zinc-400/70 dark:hover:border-zinc-500/80"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          onChange={(e) => {
            addFileList(e.target.files);
            e.target.value = "";
          }}
          className="sr-only"
        />

        {/* Ambient radial glow that wakes up on hover / drag */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.09),transparent_68%)] transition-opacity duration-360",
            dragging ? "opacity-100" : "opacity-0 group-hover/drop:opacity-70"
          )}
        />

        {/* Layered 3-card fan illustration */}
        <div
          aria-hidden="true"
          className="relative mb-4 flex h-14 w-20 items-center justify-center"
        >
          {/* Left card */}
          <span
            className={cn(
              "absolute h-11 w-9 rounded-[8px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] shadow-xs transition-transform duration-380 ease-[var(--ui-ease-spring-snappy)]",
              dragging
                ? "-translate-x-6 -translate-y-1.5 -rotate-16 scale-105"
                : "-translate-x-3.5 translate-y-0.5 -rotate-10 group-hover/drop:-translate-x-5 group-hover/drop:-translate-y-1 group-hover/drop:-rotate-14"
            )}
          />
          {/* Right card */}
          <span
            className={cn(
              "absolute h-11 w-9 rounded-[8px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] shadow-xs transition-transform duration-380 ease-[var(--ui-ease-spring-snappy)]",
              dragging
                ? "translate-x-6 -translate-y-1.5 rotate-16 scale-105"
                : "translate-x-3.5 translate-y-0.5 rotate-10 group-hover/drop:translate-x-5 group-hover/drop:-translate-y-1 group-hover/drop:rotate-14"
            )}
          />
          {/* Center hero card */}
          <span
            className={cn(
              "relative z-10 flex h-12 w-10 items-center justify-center rounded-[9px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] shadow-md transition-transform duration-380 ease-[var(--ui-ease-spring-snappy)]",
              dragging
                ? "-translate-y-2.5 scale-110"
                : "group-hover/drop:-translate-y-1.5 group-hover/drop:scale-105"
            )}
          >
            <svg
              className={cn(
                "h-4.5 w-4.5 text-[var(--stage-fg,var(--foreground))] transition-transform duration-300 ease-[var(--ui-ease-out-expo)]",
                dragging && "-translate-y-0.5"
              )}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 16V5" />
              <path d="m7.5 9.5 4.5-4.5 4.5 4.5" />
              <path d="M5 19h14" />
            </svg>
          </span>
        </div>

        <p className="relative z-10 text-sm font-medium tracking-tight">
          {dragging ? "Upuść, aby przesłać pliki" : "Przeciągnij pliki lub kliknij"}
        </p>
        <p className="relative z-10 mt-1 text-xs text-[var(--stage-muted,var(--foreground-muted))]">
          PNG, WEBP, PDF, FIG • maks. {maxFiles} pliki
        </p>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addSampleFile();
          }}
          className="relative z-10 mt-4 inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] px-3.5 py-1 text-[11px] font-medium text-[var(--stage-muted,var(--foreground-muted))] shadow-2xs transition-[color,border-color,transform] duration-200 hover:border-zinc-400/70 hover:text-[var(--stage-fg,var(--foreground))] active:scale-[0.97] cursor-pointer"
        >
          <span>+ Symuluj plik</span>
        </button>
      </div>

      {/* Uploaded Files List with smooth enter & collapse exit */}
      {files.length > 0 && (
        <div className="mt-2.5">
          <div className="mb-1.5 flex items-center justify-between px-1 text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
            <span className="font-mono tabular-nums">
              Pliki ({files.filter((f) => !f.removing).length}/{maxFiles})
            </span>
            <button
              type="button"
              onClick={clearAll}
              className="transition-colors hover:text-[var(--stage-fg,var(--foreground))] cursor-pointer"
            >
              Wyczyść
            </button>
          </div>

          <ul className="space-y-1.5">
            {files.map((file) => {
              const done = file.progress >= 100;
              return (
                <li
                  key={file.id}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity,transform] duration-260 ease-[var(--ui-ease-out-expo)]",
                    file.removing
                      ? "grid-rows-[0fr] scale-[0.97] opacity-0"
                      : "grid-rows-[1fr] scale-100 opacity-100"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="ui-state-enter flex items-center gap-3 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/65 p-2.5">
                      {/* Thumbnail or File Ext Badge (concentric 10px - 4px = 6px) */}
                      {file.previewUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={file.previewUrl}
                          alt={file.name}
                          className="h-9 w-9 shrink-0 rounded-[6px] object-cover ring-1 ring-[var(--stage-border,var(--border))]"
                        />
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] font-mono text-[10px] font-semibold tracking-tight text-[var(--stage-muted,var(--foreground-muted))]">
                          {file.ext}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-medium">
                            {file.name}
                          </span>
                          <span className="shrink-0 font-mono text-[10px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
                            {done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-500">
                                <svg
                                  className="h-3.5 w-3.5"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path
                                    d="M5 13l4 4L19 7"
                                    className="ui-check-path"
                                  />
                                </svg>
                                Gotowe
                              </span>
                            ) : (
                              `${file.progress}%`
                            )}
                          </span>
                        </div>

                        <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
                          {file.sizeKb >= 1024
                            ? `${(file.sizeKb / 1024).toFixed(1)} MB`
                            : `${file.sizeKb} KB`}
                        </div>

                        {/* Smoothly collapses away once upload completes */}
                        <div
                          className={cn(
                            "grid transition-[grid-template-rows,opacity,margin] duration-320 ease-[var(--ui-ease-out-expo)]",
                            done
                              ? "mt-0 grid-rows-[0fr] opacity-0"
                              : "mt-1.5 grid-rows-[1fr] opacity-100"
                          )}
                        >
                          <div className="overflow-hidden">
                            <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-300/60 dark:bg-zinc-700/60">
                              <div
                                style={{ width: `${file.progress}%` }}
                                className={cn("h-full rounded-full", a.dot)}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFile(file.id)}
                        aria-label={`Usuń ${file.name}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-zinc-950/8 hover:text-[var(--stage-fg,var(--foreground))] active:scale-90 dark:hover:bg-white/10 cursor-pointer"
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        >
                          <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
