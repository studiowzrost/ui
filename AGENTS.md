<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Wzrost Studio UI/UX Rules

1. **Zero-dependency components (`src/components/ui/`)**: Do not add `motion` or heavy animation libraries. Use pure modern CSS (`linear()` spring, `cubic-bezier(0.32, 0.72, 0, 1)`, `transform`/`opacity`/`clip-path`, `prefers-reduced-motion`) and lightweight native JS (`requestAnimationFrame` / Pointer Events / `IntersectionObserver`) where needed.
2. **Concentric border radius (`R_inner = R_outer - padding`)**: Never reuse the same `border-radius` on nested elements. When a container has radius `R` and padding `P`, inner cards, images, and buttons must use `max(4px, R - P)` (via CSS `calc(var(--ui-radius) - var(--ui-pad))` or exact Tailwind pairs, e.g. `rounded-2xl` 16px + `p-3` 12px → inner `rounded-[4px]`, or `rounded-[20px]` + `p-3` 12px → inner `rounded-lg` 8px).
3. **Gesture-driven UI (`/gestures`)**:
   - **Track phase (pointer down)**: 1:1 direct manipulation — write `transform` directly on the dragged element (never React state per move, never inherited CSS vars on parents), no easing/spring during tracking, rubber-band resistance at edges.
   - **Release phase (pointer up)**: Finish with velocity-seeded spring or iOS sheet curve (`cubic-bezier(0.32, 0.72, 0, 1)`), dismiss on distance OR velocity, never use CSS `@keyframes` on anything a gesture can interrupt.
   - **Touch ergonomics**: `touch-action` on the drag axis, hit targets ≥ 44×44px, gate hover-only effects behind `@media (hover: hover) and (pointer: fine)`, hold gestures use `linear` fill + fast `ease-out` cancel.
4. **Motion & UX Craft (Wzrost Studio 20 Rules)**:
   - **Timing & Easing**: Ease-out for entrances, ease-in-out for positional moves, **exits 20% shorter** than entrances, dropdowns/popovers at **150–250ms** starting at **scale 0.95** from the trigger (`transform-origin`), **no bounce on everyday UI**, stagger list rows by **30ms**.
   - **Tactile Micro-Details**: Scale to **0.97 on press**, stretch moving toggle knobs ~12%, **pulse to confirm success**, **crossfade icons with blur** (`blur(4px) → 0`), overlap old & new states, expand the same element (FLIP / View Transitions), reveal with masks, **don't tween while held**.
   - **UX Psychology**: Stage the focus (clear visual hierarchy), **Fitts's law** (generous targets, primary actions close), **Hick's law** (minimize choices per view), **Doherty threshold** (<400ms immediate visual feedback on every click).
