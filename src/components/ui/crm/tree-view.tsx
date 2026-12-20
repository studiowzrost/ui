"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface TreeNode {
  id: string;
  name: string;
  type: "folder" | "file";
  meta?: string;
  children?: TreeNode[];
}

const TREE_DATA: TreeNode[] = [
  {
    id: "f-clients",
    name: "Klienci 2026",
    type: "folder",
    children: [
      {
        id: "f-nordic",
        name: "NordicPay",
        type: "folder",
        children: [
          { id: "doc-1", name: "Oferta_Q1_2026.pdf", type: "file", meta: "1.4 MB" },
          { id: "doc-2", name: "Design_System.fig", type: "file", meta: "6.8 MB" },
        ],
      },
      {
        id: "f-kinetic",
        name: "Kinetic AI",
        type: "folder",
        children: [
          { id: "doc-3", name: "Audyt_CWV.pdf", type: "file", meta: "840 KB" },
        ],
      },
    ],
  },
  {
    id: "f-templates",
    name: "Szablony umów",
    type: "folder",
    children: [
      { id: "doc-4", name: "Umowa_SaaS_SLA.docx", type: "file", meta: "210 KB" },
      { id: "doc-5", name: "NDA_Dwustronne.pdf", type: "file", meta: "160 KB" },
    ],
  },
  { id: "doc-6", name: "Cennik_WzrostStudio.pdf", type: "file", meta: "520 KB" },
];

function TreeBranch({
  node,
  depth,
  expandedIds,
  selectedId,
  onToggle,
  onSelect,
}: {
  node: TreeNode;
  depth: number;
  expandedIds: Set<string>;
  selectedId: string;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
}) {
  const isFolder = node.type === "folder";
  const isOpen = expandedIds.has(node.id);
  const isSelected = selectedId === node.id;

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          onSelect(node.id);
          if (isFolder) onToggle(node.id);
        }}
        style={{ paddingLeft: `${depth * 16 + 10}px` }}
        className={cn(
          "flex h-9 w-full items-center gap-2 rounded-[8px] pr-3 text-left text-xs transition-colors cursor-pointer",
          isSelected
            ? "bg-[var(--stage-fg,var(--foreground))] font-semibold text-[var(--stage-bg,var(--background))]"
            : "hover:bg-zinc-950/6 dark:hover:bg-white/8"
        )}
      >
        {isFolder ? (
          <svg
            className={cn(
              "h-3.5 w-3.5 shrink-0 transition-transform duration-220 ease-[cubic-bezier(0.32,0.72,0,1)]",
              isOpen && "rotate-90"
            )}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        ) : (
          <span className="w-3.5 shrink-0" />
        )}

        {isFolder ? (
          <svg
            className="h-3.5 w-3.5 shrink-0 opacity-75"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
          </svg>
        ) : (
          <svg
            className="h-3.5 w-3.5 shrink-0 opacity-70"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
            <path d="M14 2v6h6" />
          </svg>
        )}

        <span className="min-w-0 flex-1 truncate">{node.name}</span>
        {node.meta && (
          <span
            className={cn(
              "shrink-0 font-mono text-[10px]",
              isSelected
                ? "opacity-75"
                : "text-[var(--stage-muted,var(--foreground-muted))]"
            )}
          >
            {node.meta}
          </span>
        )}
      </button>

      {isFolder && node.children && (
        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-240 ease-[cubic-bezier(0.32,0.72,0,1)]",
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            {node.children.map((child) => (
              <TreeBranch
                key={child.id}
                node={child}
                depth={depth + 1}
                expandedIds={expandedIds}
                selectedId={selectedId}
                onToggle={onToggle}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function TreeView({ className }: { className?: string }) {
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(["f-clients", "f-nordic"])
  );
  const [selectedId, setSelectedId] = useState<string>("doc-1");

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-md rounded-[20px] bg-[var(--stage-card,var(--surface))] p-3.5",
        className
      )}
    >
      <div className="mb-2 flex items-center justify-between px-2">
        <span className="text-xs font-semibold">Repozytorium plików CRM</span>
        <span className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
          Tree Explorer
        </span>
      </div>

      <div className="space-y-0.5">
        {TREE_DATA.map((node) => (
          <TreeBranch
            key={node.id}
            node={node}
            depth={0}
            expandedIds={expanded}
            selectedId={selectedId}
            onToggle={toggle}
            onSelect={setSelectedId}
          />
        ))}
      </div>
    </div>
  );
}
