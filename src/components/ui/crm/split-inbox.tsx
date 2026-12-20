"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { cn } from "@/lib/cn";

interface InboxMessage {
  id: string;
  sender: "client" | "me";
  text: string;
  time: string;
  edited?: boolean;
  isNew?: boolean;
}

interface InboxThread {
  id: string;
  name: string;
  company: string;
  initials: string;
  color: string;
  priority: "Wysoki" | "Normalny";
  unread: boolean;
  messages: InboxMessage[];
}

const INITIAL_THREADS: InboxThread[] = [
  {
    id: "t1",
    name: "Anna Kowalczyk",
    company: "NordicPay",
    initials: "AK",
    color: "bg-sky-500",
    priority: "Wysoki",
    unread: true,
    messages: [
      { id: "m1", sender: "client", text: "Hej Kacper! Kiedy możemy ruszyć z wdrożeniem Design Systemu?", time: "10:12" },
      { id: "m2", sender: "me", text: "Cześć Anna! Mamy wolny slot od poniedziałku — wyślę harmonogram dziś o 14:00.", time: "10:15" },
      { id: "m3", sender: "client", text: "Super, czekamy na link i podpisujemy umowę.", time: "10:18" },
    ],
  },
  {
    id: "t2",
    name: "Marek Zieliński",
    company: "Veloce Mobility",
    initials: "MZ",
    color: "bg-amber-500",
    priority: "Normalny",
    unread: false,
    messages: [
      { id: "m4", sender: "client", text: "Czy animacje gestów działają też płynnie na iOS Safari?", time: "Wczoraj" },
      { id: "m5", sender: "me", text: "Tak — wszystko idzie po Pointer Events + GPU transform 1:1 bez ciężkich bibliotek.", time: "Wczoraj" },
    ],
  },
  {
    id: "t3",
    name: "Karolina Nowak",
    company: "Kinetic AI",
    initials: "KN",
    color: "bg-emerald-500",
    priority: "Wysoki",
    unread: true,
    messages: [
      { id: "m6", sender: "client", text: "Potrzebujemy dodatkowy widok Kanban pod nasz zespół sprzedaży.", time: "09:40" },
    ],
  },
];

const AUTO_REPLIES = [
  "Brzmi super! Przekazuję od razu do zespołu.",
  "Idealnie, dziękuję za szybką odpowiedź — widzimy się na callu!",
  "Świetnie, wrzuć jeszcze proszę dostęp do podglądu.",
];

function MessageBubble({
  msg,
  onEdit,
  onDelete,
}: {
  msg: InboxMessage;
  onEdit: (id: string, nextText: string) => void;
  onDelete: (id: string) => void;
}) {
  const [entered, setEntered] = useState(!msg.isNew);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(msg.text);
  const [deleting, setDeleting] = useState(false);
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!msg.isNew) return;
    let r2 = 0;
    const r1 = window.requestAnimationFrame(() => {
      r2 = window.requestAnimationFrame(() => setEntered(true));
    });
    return () => {
      window.cancelAnimationFrame(r1);
      if (r2) window.cancelAnimationFrame(r2);
    };
  }, [msg.isNew]);

  useEffect(() => {
    if (editing) {
      editInputRef.current?.focus();
      editInputRef.current?.select();
    }
  }, [editing]);

  const commitEdit = () => {
    const clean = draft.trim();
    setEditing(false);
    if (clean && clean !== msg.text) {
      onEdit(msg.id, clean);
    } else {
      setDraft(msg.text);
    }
  };

  const triggerDelete = () => {
    setDeleting(true);
    window.setTimeout(() => onDelete(msg.id), 250);
  };

  const isMe = msg.sender === "me";

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)]",
        deleting ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
      )}
    >
      <div className="overflow-hidden">
        <div
          style={{
            transform: !entered
              ? `translate3d(${isMe ? "10px" : "-10px"}, 14px, 0) scale(0.92)`
              : deleting
                ? "scale(0.9)"
                : "translate3d(0, 0, 0) scale(1)",
            opacity: entered && !deleting ? 1 : 0,
            filter: entered ? "blur(0px)" : "blur(4px)",
          }}
          className={cn(
            "group mb-2.5 flex flex-col transition-[transform,opacity,filter] duration-360 ease-[cubic-bezier(0.22,1.12,0.36,1)] will-change-[transform,opacity,filter]",
            isMe ? "items-end" : "items-start"
          )}
        >
          <div
            className={cn(
              "flex max-w-[85%] items-center gap-1.5",
              isMe ? "flex-row" : "flex-row-reverse"
            )}
          >
            {/* Hover / Focus Actions on own messages */}
            {isMe && !editing && (
              <div className="flex items-center gap-0.5 opacity-0 transition-opacity duration-180 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => {
                    setDraft(msg.text);
                    setEditing(true);
                  }}
                  aria-label="Edytuj wiadomość"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[var(--stage-muted,var(--foreground-muted))] hover:bg-zinc-950/6 hover:text-current dark:hover:bg-white/10 cursor-pointer"
                >
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={triggerDelete}
                  aria-label="Usuń wiadomość"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[var(--stage-muted,var(--foreground-muted))] hover:bg-rose-500/12 hover:text-rose-500 cursor-pointer"
                >
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                  </svg>
                </button>
              </div>
            )}

            {editing ? (
              <div className="flex items-center gap-1.5 rounded-[14px] border border-[var(--stage-fg,var(--foreground))]/35 bg-[var(--stage-card-nested,var(--surface-muted))] p-1.5">
                <input
                  ref={editInputRef}
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitEdit();
                    if (e.key === "Escape") {
                      setDraft(msg.text);
                      setEditing(false);
                    }
                  }}
                  className="h-7 w-52 bg-transparent px-2 text-xs focus:outline-none"
                />
                <button
                  type="button"
                  onClick={commitEdit}
                  className="h-7 rounded-[8px] bg-[var(--stage-fg,var(--foreground))] px-2.5 text-[10px] font-semibold text-[var(--stage-bg,var(--background))] cursor-pointer"
                >
                  Zapisz
                </button>
              </div>
            ) : (
              <div
                className={cn(
                  "rounded-[16px] px-3.5 py-2 text-xs leading-relaxed shadow-2xs",
                  isMe
                    ? "rounded-br-[5px] bg-[var(--stage-fg,var(--foreground))] text-[var(--stage-bg,var(--background))]"
                    : "rounded-bl-[5px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/80"
                )}
              >
                {msg.text}
              </div>
            )}
          </div>

          <span className="mt-1 px-1 font-mono text-[9px] text-[var(--stage-muted,var(--foreground-muted))]">
            {msg.time}
            {msg.edited && " · edytowano"}
          </span>
        </div>
      </div>
    </div>
  );
}

export function SplitInbox({ className }: { className?: string }) {
  const [threads, setThreads] = useState<InboxThread[]>(INITIAL_THREADS);
  const [activeId, setActiveId] = useState<string>(INITIAL_THREADS[0].id);
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const [reply, setReply] = useState("");
  const [typingThreadId, setTypingThreadId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyCounterRef = useRef(0);

  const active = threads.find((t) => t.id === activeId) ?? threads[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [active.messages.length, typingThreadId, activeId]);

  const selectThread = (id: string) => {
    setActiveId(id);
    setMobileShowThread(true);
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unread: false } : t))
    );
  };

  const sendReply = (e: FormEvent) => {
    e.preventDefault();
    const clean = reply.trim();
    if (!clean) return;
    const targetId = active.id;

    setThreads((prev) =>
      prev.map((t) =>
        t.id === targetId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: "me",
                  text: clean,
                  time: "teraz",
                  isNew: true,
                },
              ],
            }
          : t
      )
    );
    setReply("");

    // Simulated live client typing indicator + incoming reply
    setTypingThreadId(targetId);
    window.setTimeout(() => {
      const text =
        AUTO_REPLIES[replyCounterRef.current % AUTO_REPLIES.length];
      replyCounterRef.current += 1;
      setTypingThreadId((cur) => (cur === targetId ? null : cur));
      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `reply-${Date.now()}`,
                    sender: "client",
                    text,
                    time: "teraz",
                    isNew: true,
                  },
                ],
              }
            : t
        )
      );
    }, 1350);
  };

  const editMessage = (msgId: string, nextText: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === active.id
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === msgId ? { ...m, text: nextText, edited: true } : m
              ),
            }
          : t
      )
    );
  };

  const deleteMessage = (msgId: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === active.id
          ? { ...t, messages: t.messages.filter((m) => m.id !== msgId) }
          : t
      )
    );
  };

  return (
    <div
      className={cn(
        "ui-elevation-md ui-border-gradient grid h-[460px] w-full max-w-3xl overflow-hidden rounded-[20px] bg-[var(--stage-card,var(--surface))] sm:grid-cols-[240px_1fr]",
        className
      )}
    >
      {/* Left: Threads List */}
      <div
        className={cn(
          "flex flex-col border-r border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/35",
          mobileShowThread ? "hidden sm:flex" : "flex"
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--stage-border,var(--border))] px-3.5 py-3">
          <span className="text-xs font-semibold">Skrzynka CRM</span>
          <span className="font-mono text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
            {threads.length} wątki
          </span>
        </div>

        <div className="flex-1 divide-y divide-[var(--stage-border,var(--border))] overflow-y-auto">
          {threads.map((t) => {
            const isSelected = t.id === active.id;
            const lastMsg = t.messages[t.messages.length - 1];
            const isTypingHere = typingThreadId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectThread(t.id)}
                className={cn(
                  "flex w-full items-start gap-2.5 px-3.5 py-3 text-left transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[var(--stage-card,var(--surface))]"
                    : "hover:bg-zinc-950/[0.03] dark:hover:bg-white/[0.04]"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white",
                    t.color
                  )}
                >
                  {t.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-xs font-semibold">
                      {t.name}
                    </span>
                    {t.unread && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#0a84ff]" />
                    )}
                  </div>
                  <div className="text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                    {t.company}
                  </div>
                  <p className="mt-1 truncate text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                    {isTypingHere ? "pisze wiadomość..." : lastMsg?.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Active Conversation */}
      <div
        className={cn(
          "flex min-h-0 flex-col",
          mobileShowThread ? "flex" : "hidden sm:flex"
        )}
      >
        {/* Thread Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--stage-border,var(--border))] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileShowThread(false)}
              aria-label="Wróć do listy"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-zinc-950/6 dark:hover:bg-white/10 sm:hidden cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <div>
              <div className="text-xs font-semibold">{active.name}</div>
              <div className="text-[10px] text-[var(--stage-muted,var(--foreground-muted))]">
                {typingThreadId === active.id
                  ? "pisze..."
                  : active.company}
              </div>
            </div>
          </div>

          <StatusBadge tone={active.priority === "Wysoki" ? "warning" : "neutral"}>
            {active.priority}
          </StatusBadge>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          {active.messages.map((m) => (
            <MessageBubble
              key={m.id}
              msg={m}
              onEdit={editMessage}
              onDelete={deleteMessage}
            />
          ))}

          {/* Live iOS Typing Indicator Bubble */}
          {typingThreadId === active.id && (
            <div className="mb-2 flex items-start">
              <div className="inline-flex items-center gap-1 rounded-[16px] rounded-bl-[5px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/80 px-3.5 py-2.5">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:140ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:280ms]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Reply Composer */}
        <form
          onSubmit={sendReply}
          className="flex items-center gap-2 border-t border-[var(--stage-border,var(--border))] p-3"
        >
          <input
            type="text"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder={`Napisz do ${active.name} (najedź na swoją wiadomość aby edytować/usunąć)...`}
            className="h-9 flex-1 rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 px-3 text-xs transition-colors focus:border-zinc-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!reply.trim()}
            className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[var(--stage-fg,var(--foreground))] px-3.5 text-xs font-semibold text-[var(--stage-bg,var(--background))] transition-[transform,scale,opacity] duration-150 active:scale-[0.97] disabled:opacity-35 cursor-pointer"
          >
            Wyślij
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 2-7 20-4-9-9-4Z" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
