"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type TextareaHTMLAttributes,
} from "react";
import { FORM_ACCENT, type FormAccent } from "@/components/ui/forms/accent";
import { cn } from "@/lib/cn";

export interface AutoResizeTextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  accent?: FormAccent;
  minHeight?: number;
  maxHeight?: number;
  maxLength?: number;
}

export function AutoResizeTextarea({
  label,
  accent = "mono",
  minHeight = 64,
  maxHeight = 240,
  maxLength,
  value = "",
  onChange,
  id,
  className,
  ...props
}: AutoResizeTextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const mirrorRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(minHeight);
  const a = FORM_ACCENT[accent];

  const stringValue = typeof value === "string" ? value : String(value ?? "");

  useEffect(() => {
    const mirror = mirrorRef.current;
    if (!mirror) return;
    const measured = Math.min(maxHeight, Math.max(minHeight, mirror.scrollHeight));
    setHeight(measured);
  }, [stringValue, minHeight, maxHeight]);

  return (
    <div className={cn("w-full max-w-md", className)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-1.5 block text-xs font-medium text-[var(--stage-muted,var(--foreground-muted))]"
        >
          {label}
        </label>
      )}

      {/* Concentric: outer 16px - 8px padding = 8px inner */}
      <div
        className={cn(
          "relative rounded-[16px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-2 transition-[border-color,box-shadow] duration-200",
          a.focusBorder
        )}
      >
        <div className="relative">
          {/* Hidden mirror measures exact wrapped text height so the real textarea smoothly transitions height */}
          <div
            ref={mirrorRef}
            aria-hidden="true"
            className="pointer-events-none invisible absolute inset-x-0 top-0 whitespace-pre-wrap break-words px-2.5 py-2 text-sm leading-relaxed"
          >
            {stringValue ? `${stringValue}\u200b` : " "}
          </div>

          <textarea
            id={textareaId}
            value={stringValue}
            maxLength={maxLength}
            onChange={onChange}
            style={{
              height: `${height}px`,
              maxHeight: `${maxHeight}px`,
            }}
            className="block w-full resize-none overflow-y-auto rounded-[8px] bg-transparent px-2.5 py-2 text-sm leading-relaxed text-[var(--stage-fg,var(--foreground))] placeholder:text-[var(--stage-muted,var(--foreground-muted))] transition-[height] duration-240 ease-[var(--ui-ease-out-expo)] focus:outline-none"
            {...props}
          />
        </div>

        {maxLength && (
          <div className="flex justify-end px-2 pb-0.5 pt-1">
            <span className="font-mono text-[11px] tabular-nums text-[var(--stage-muted,var(--foreground-muted))]">
              {stringValue.length} / {maxLength}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
