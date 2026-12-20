"use client";

import { useState } from "react";
import { Check, Copy, FileCode2, Package } from "lucide-react";

interface CodeViewerProps {
  code: string;
  filePath: string;
  dependencies: string[];
}

export function CodeViewer({ code, filePath, dependencies }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const lines = code.trimEnd().split("\n");

  return (
    <div className="code-surface flex flex-col rounded-2xl border border-zinc-800/90 overflow-hidden shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/90 bg-zinc-950/80 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5 font-mono text-zinc-200">
            <FileCode2 className="h-3.5 w-3.5 text-zinc-400" />
            {filePath}
          </span>
          <div className="flex items-center gap-1.5">
            <Package className="h-3.5 w-3.5 text-zinc-500" />
            {dependencies.length === 0 ? (
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[11px] text-emerald-300">
                0 zależności
              </span>
            ) : (
              dependencies.map((dep) => (
                <span
                  key={dep}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] text-zinc-300"
                >
                  {dep}
                </span>
              ))
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800 cursor-pointer"
        >
          {copied ? (
            <span className="ui-state-enter inline-flex items-center gap-1.5 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              Skopiowano
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <Copy className="h-3.5 w-3.5" />
              Kopiuj kod
            </span>
          )}
        </button>
      </div>

      <div className="max-h-[560px] overflow-auto p-4 font-mono text-[13px] leading-6">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.03]">
                <td className="w-10 select-none pr-4 text-right align-top text-xs text-zinc-600">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-zinc-200">{line || " "}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
