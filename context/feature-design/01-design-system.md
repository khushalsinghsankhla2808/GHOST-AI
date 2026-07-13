# Agent Instructions

## Before Starting

Read `AGENTS.md` in full before executing any step. Do not skip ahead.

---

## Task — Design System & UI Primitive Components

### Goal

Install and configure `shadcn/ui`. Add the required component primitives. Create the `cn()` utility. Ensure everything integrates cleanly with the existing dark theme defined in `globals.css`.

---

## Steps

### 1. Install & Configure shadcn/ui

Run the shadcn/ui init command and follow the prompts. Accept all defaults unless they conflict with the existing project structure.

```bash
npx shadcn-ui@latest init
```

- Style: Default
- Base color: Slate (will be overridden by `globals.css` tokens anyway)
- CSS variables: Yes
- Do **not** overwrite `globals.css` if prompted — the existing dark theme tokens must be preserved.

---

### 2. Install Lucide React

```bash
npm install lucide-react
```

No configuration needed. Import icons directly from `lucide-react` in components.

---

### 3. Add shadcn Components

Run each add command individually. Do **not** modify the generated files after installation.

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add input
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add scroll-area
```

All generated files land in `components/ui/`. Leave them untouched after generation.

---

### 4. Create `lib/utils.ts`

Create the file at `lib/utils.ts` with the `cn()` helper for merging Tailwind classes:

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

Install the required dependencies if not already present:

```bash
npm install clsx tailwind-merge
```

---

### 5. Theme Compatibility

The existing `globals.css` defines all colors as CSS custom properties. The shadcn components use CSS variables internally, so they will inherit the dark theme automatically — no manual overrides needed.

Verify the following are present and untouched in `globals.css`:

- `--bg-base`, `--bg-surface`, `--bg-elevated`, `--bg-subtle`
- `--border-default`, `--border-subtle`
- `--text-primary`, `--text-secondary`, `--text-muted`, `--text-faint`
- `--accent-primary`, `--accent-primary-dim`, `--accent-ai`, `--accent-ai-text`
- `--state-error`, `--state-success`, `--state-warning`

Do **not** add a `.light` class block or any light mode overrides anywhere.

---

## Completion Checklist

Before marking this task done, verify all of the following:

- [ ] `shadcn/ui` is initialized and `components.json` exists at the project root
- [ ] All 7 components exist under `components/ui/` — `button.tsx`, `card.tsx`, `dialog.tsx`, `input.tsx`, `tabs.tsx`, `textarea.tsx`, `scroll-area.tsx`
- [ ] None of the generated `components/ui/*` files have been manually edited
- [ ] `lucide-react` is listed in `package.json` dependencies
- [ ] `lib/utils.ts` exports a working `cn()` function
- [ ] `clsx` and `tailwind-merge` are installed
- [ ] All components import without TypeScript errors
- [ ] No default light styling appears in the browser — background must be dark on first render
- [ ] `globals.css` dark theme tokens are intact and unchanged

---

## Constraints

- Do **not** modify any file under `components/ui/` after shadcn generates it.
- Do **not** introduce any light mode styles or `prefers-color-scheme` media queries.
- Do **not** hardcode hex values or raw Tailwind color classes like `zinc-*` in any new file.
- All new code must use the CSS variable tokens defined in `globals.css`.
