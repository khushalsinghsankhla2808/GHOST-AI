# UI Context

## Theme

Dark only. No light mode. The visual language is a dark cinematic winter workspace — deep midnight-navy backgrounds, layered cold surfaces, and icy arctic-blue accent colors for interactive elements.

All colors are defined as CSS custom properties in `globals.css` and mapped to Tailwind tokens via `@theme inline`. Components must use these tokens — no hardcoded hex values or raw Tailwind color classes like `zinc-*`.

| Role | CSS Variable | Hex / Value |
|---|---|---|
| Page background | `--bg-base` | `#04080F` |
| Surface | `--bg-surface` | `#090F1A` |
| Elevated surface | `--bg-elevated` | `#0E1625` |
| Subtle surface | `--bg-subtle` | `#131D2E` |
| Default border | `--border-default` | `#1C2A40` |
| Subtle border | `--border-subtle` | `#243550` |
| Primary text | `--text-primary` | `#EEF4FF` |
| Secondary text | `--text-secondary` | `#A8BDD6` |
| Muted text | `--text-muted` | `#5C7A99` |
| Faint text | `--text-faint` | `#334D66` |
| Brand accent | `--accent-primary` | `#72D9F5` (arctic ice) |
| Brand dim | `--accent-primary-dim` | `rgba(114, 217, 245, 0.10)` |
| AI accent | `--accent-ai` | `#4A6FE8` (glacial blue) |
| AI text | `--accent-ai-text` | `#7E9FF5` |
| Error | `--state-error` | `#FF5A5F` |
| Success | `--state-success` | `#3DD68C` |
| Warning | `--state-warning` | `#F5A623` |

Tailwind utility names map to these variables. Use `bg-base`, `bg-surface`, `text-copy-primary`, `text-copy-muted`, `border-surface-border`, `text-brand`, `bg-accent-dim`, etc.

---

## Typography

| Role | Font | CSS Variable |
|---|---|---|
| UI text | Geist Sans | `--font-geist-sans` |
| Code/mono | Geist Mono | `--font-geist-mono` |

Both fonts are loaded via `next/font/google` and applied as CSS variables on the `<html>` element. The base body uses Geist Sans with `antialiased`.

---

## Border Radius

Radius increases with surface depth — smaller for inner elements, larger for outer containers.

| Context | Class |
|---|---|
| Inline / small UI | `rounded-xl` |
| Cards / panels | `rounded-2xl` |
| Modal / overlay | `rounded-3xl` |

---

## Canvas

### Node Color Palette

8 defined color pairs. Each pair specifies a dark node fill and a vivid contrasting text color tuned for readability on the dark canvas. Defined in `types/canvas.ts` as `NODE_COLORS`.

| Node fill | Text color | Character |
|---|---|---|
| `#0E1625` | `#EEF4FF` | Neutral dark (default) |
| `#0A1A30` | `#72D9F5` | Arctic blue |
| `#0F1535` | `#7E9FF5` | Glacial indigo |
| `#1A1400` | `#F5C842` | Frozen amber |
| `#200A0B` | `#FF7A7E` | Frost red |
| `#1A0A14` | `#F07AB0` | Ice pink |
| `#091A12` | `#3DD68C` | Pine green |
| `#04100E` | `#0AC7B4` | Teal mist |

Default node color: `#0E1625` with `#EEF4FF` text.

### Edge Style

Smooth-step path with an arrow marker. Default edge color: `#EEF4FF`. Stroke width is thin — edges are visually secondary to nodes.

### Node Shapes

6 supported shapes, defined in `types/canvas.ts` as `NODE_SHAPES`. Complex shapes (diamond, hexagon, cylinder) are rendered as inline SVGs rather than CSS borders.

- `rectangle` — default general-purpose node
- `diamond` — decision / gateway
- `circle` — event / endpoint
- `pill` — service / process
- `cylinder` — database / storage
- `hexagon` — external system / boundary

### Connection Handles

Small white circular handles, hidden by default, revealed on node hover. Appear at all four sides of a node.

### Canvas Background

React Flow `<Background>` component. Canvas sits on the base background color.

---

## Component Library

shadcn/ui on top of Tailwind. No custom design system. Components live in `components/ui/`. Use the shadcn CLI to add new components rather than writing them from scratch.

---

## Layout Patterns

- **Editor workspace:** full-viewport layout — floating sidebar overlay on the left, center canvas, slide-over AI sidebar on the right.
- **Sidebars:** floating overlay with dark semi-transparent background and subtle border.
- **Modals and dialogs:** centered overlay, `rounded-3xl`, dark background with backdrop blur.
- **Navbar:** top bar with dark background and bottom border.

---

## Icons

Lucide React. Stroke-based icons only — no filled variants. Icon sizes: `h-4 w-4` for inline, `h-5 w-5` for buttons, `h-8 w-8` for feature icons in empty states.