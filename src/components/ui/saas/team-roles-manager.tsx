"use client";

import { useState, type FormEvent } from "react";
import { FloatingInput } from "@/components/ui/forms/floating-input";
import { StatusBadge } from "@/components/ui/feedback/status-badge";
import { cn } from "@/lib/cn";

type Role = "Owner" | "Admin" | "Member" | "Viewer";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  initials: string;
  color: string;
  role: Role;
  pending?: boolean;
}

const INITIAL_MEMBERS: TeamMember[] = [
  { id: "m1", name: "Kacper Orziński", email: "kacper@wzrost.studio", initials: "KO", color: "bg-emerald-500", role: "Owner" },
  { id: "m2", name: "Marta Kowalska", email: "marta@wzrost.studio", initials: "MK", color: "bg-sky-500", role: "Admin" },
  { id: "m3", name: "Tomasz Nowak", email: "tomasz@wzrost.studio", initials: "TN", color: "bg-amber-500", role: "Member" },
  { id: "m4", name: "Julia Zielińska", email: "julia@nordicpay.io", initials: "JZ", color: "bg-zinc-600", role: "Viewer", pending: true },
];

const ASSIGNABLE_ROLES: Role[] = ["Admin", "Member", "Viewer"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function TeamRolesManager({ className }: { className?: string }) {
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_MEMBERS);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteError, setInviteError] = useState<string | undefined>();
  const [inviteShake, setInviteShake] = useState(0);
  const [inviteRole, setInviteRole] = useState<Role>("Member");
  const [openRoleId, setOpenRoleId] = useState<string | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  const handleInvite = (e: FormEvent) => {
    e.preventDefault();
    const clean = inviteEmail.trim();
    if (!EMAIL_RE.test(clean)) {
      setInviteError("Podaj poprawny e-mail (np. anna@firma.pl)");
      setInviteShake((k) => k + 1);
      return;
    }
    setInviteError(undefined);
    const prefix = clean.split("@")[0];
    const initials = prefix.slice(0, 2).toUpperCase();
    setMembers((prev) => [
      {
        id: `m-${Date.now()}`,
        name: prefix.charAt(0).toUpperCase() + prefix.slice(1),
        email: clean,
        initials,
        color: "bg-sky-600",
        role: inviteRole,
        pending: true,
      },
      ...prev,
    ]);
    setInviteEmail("");
  };

  const updateRole = (id: string, role: Role) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
    setOpenRoleId(null);
  };

  const removeMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    setConfirmRemoveId(null);
  };

  return (
    /* Single clean surface — no nested card-in-card */
    <div
      className={cn(
        "ui-elevation-sm ui-border-gradient w-full max-w-2xl rounded-[20px] bg-[var(--stage-card,var(--surface))] p-4",
        className
      )}
    >
      {/* Invite Form using FloatingInput + validation */}
      <form
        onSubmit={handleInvite}
        noValidate
        className="mb-4 flex flex-wrap items-start gap-2.5"
      >
        <div className="min-w-[210px] flex-1">
          <FloatingInput
            label="Zaproś członka zespołu (e-mail)"
            type="email"
            value={inviteEmail}
            error={inviteError}
            shakeKey={inviteShake}
            onChange={(e) => {
              setInviteEmail(e.target.value);
              if (inviteError) setInviteError(undefined);
            }}
          />
        </div>

        <div className="flex h-12 items-center gap-1 rounded-[12px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 p-1">
          {ASSIGNABLE_ROLES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setInviteRole(r)}
              className={cn(
                "h-full rounded-[8px] px-2.5 text-[11px] font-medium transition-colors cursor-pointer",
                inviteRole === r
                  ? "bg-[var(--stage-card,var(--surface))] text-[var(--stage-fg,var(--foreground))] shadow-2xs"
                  : "text-[var(--stage-muted,var(--foreground-muted))] hover:text-current"
              )}
            >
              {r}
            </button>
          ))}
        </div>

        <button
          type="submit"
          className="h-12 rounded-[12px] bg-[var(--stage-fg,var(--foreground))] px-4 text-xs font-semibold text-[var(--stage-bg,var(--background))] transition-[scale,opacity] duration-150 active:scale-[0.97] cursor-pointer"
        >
          Zaproś
        </button>
      </form>

      {/* Members List */}
      <div className="divide-y divide-[var(--stage-border,var(--border))] border-t border-[var(--stage-border,var(--border))]">
        {members.map((m) => {
          const roleMenuOpen = openRoleId === m.id;
          return (
            <div
              key={m.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white",
                    m.color
                  )}
                >
                  {m.initials}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-xs font-semibold">
                      {m.name}
                    </span>
                    {m.pending && (
                      <StatusBadge tone="warning">Oczekuje</StatusBadge>
                    )}
                  </div>
                  <div className="truncate text-[11px] text-[var(--stage-muted,var(--foreground-muted))]">
                    {m.email}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Custom Role Popover (no raw browser select) */}
                <div className="relative">
                  <button
                    type="button"
                    disabled={m.role === "Owner"}
                    onClick={() =>
                      setOpenRoleId(roleMenuOpen ? null : m.id)
                    }
                    className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card-nested,var(--surface-muted))]/70 px-2.5 text-xs font-medium disabled:opacity-55 cursor-pointer"
                  >
                    <span>{m.role}</span>
                    {m.role !== "Owner" && (
                      <svg
                        className={cn(
                          "h-3 w-3 text-[var(--stage-muted,var(--foreground-muted))] transition-transform duration-180",
                          roleMenuOpen && "rotate-180"
                        )}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    )}
                  </button>

                  {m.role !== "Owner" && (
                    <div
                      className={cn(
                        "ui-elevation-lg absolute right-0 top-[calc(100%+4px)] z-30 w-28 origin-top-right rounded-[10px] border border-[var(--stage-border,var(--border))] bg-[var(--stage-card,var(--surface))] p-1 transition-[opacity,translate,scale] ease-[var(--ui-ease-out-expo)]",
                        roleMenuOpen
                          ? "translate-y-0 scale-100 opacity-100 duration-200"
                          : "pointer-events-none -translate-y-1 scale-95 opacity-0 duration-160"
                      )}
                    >
                      {ASSIGNABLE_ROLES.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => updateRole(m.id, r)}
                          className={cn(
                            "flex w-full items-center justify-between rounded-[6px] px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer",
                            m.role === r
                              ? "bg-zinc-950/8 font-semibold dark:bg-white/10"
                              : "hover:bg-zinc-950/5 dark:hover:bg-white/6"
                          )}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {m.role !== "Owner" &&
                  (confirmRemoveId === m.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => removeMember(m.id)}
                        className="h-8 rounded-[8px] bg-rose-500 px-2.5 text-[11px] font-semibold text-white cursor-pointer"
                      >
                        Usuń
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmRemoveId(null)}
                        className="h-8 rounded-[8px] border border-[var(--stage-border,var(--border))] px-2 text-[11px] cursor-pointer"
                      >
                        Anuluj
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmRemoveId(m.id)}
                      aria-label={`Usuń ${m.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--stage-muted,var(--foreground-muted))] transition-colors hover:bg-rose-500/12 hover:text-rose-500 cursor-pointer"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                      </svg>
                    </button>
                  ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
