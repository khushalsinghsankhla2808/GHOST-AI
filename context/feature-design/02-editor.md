# Editor Shell Foundation — Navigation, Sidebar & Dialog Architecture

## Objective

Build the foundational layout components that will be reused across every editor screen in the application. These components should establish a scalable architecture for future editor features while maintaining a premium, modern, and consistent UI.

---

# 1. Editor Navbar

Create:

```text
components/editor/editor-navbar.tsx
```

## Requirements

### Layout

* Fixed-height top navigation bar.
* Three clearly separated sections:

  * Left
  * Center
  * Right
* Responsive across desktop and tablet layouts.

### Left Section

Include a sidebar toggle button.

Behavior:

* Show `PanelLeftOpen` when the sidebar is closed.
* Show `PanelLeftClose` when the sidebar is open.
* Toggle the project sidebar smoothly.

### Center Section

Reserve this area for future editor controls.

Do not add functionality yet.

### Right Section

Leave empty for now.

This space will later contain user actions, collaboration controls, AI tools, export options, and settings.

### Styling

Use the existing design system.

Requirements:

* Dark editor background
* Subtle bottom border using existing color tokens
* Proper horizontal spacing
* Premium hover and transition effects
* Consistent height
* Sticky/fixed positioning at the top

---

# 2. Project Sidebar

Create:

```text
components/editor/project-sidebar.tsx
```

## Behavior

The sidebar should behave like a floating panel.

Requirements:

* Slides in smoothly from the left
* Does NOT push or resize the editor canvas
* Appears above page content
* Proper z-index layering
* Smooth open/close animation
* Overlay click should support closing (if overlay is implemented)

Props:

```ts
interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}
```

---

## Header

Include:

* **Projects** title
* Close button aligned to the right
* Close button triggers `onClose`

---

## Tabs

Use **shadcn/ui Tabs**.

Tabs:

1. My Projects
2. Shared

Each tab should display a polished empty state including:

* icon
* title
* short descriptive text
* centered layout
* muted colors using existing design tokens

No project functionality yet.

---

## Footer

Pinned to the bottom of the sidebar.

Contains:

A full-width primary button.

Requirements:

* Plus icon
* Label:

  ```
  New Project
  ```
* Uses existing button variants and theme tokens.

---

# 3. Shared Dialog Foundation

Prepare a reusable dialog pattern for future features.

Do **NOT** implement any real dialogs yet.

Create a reusable structure/components that supports:

* Dialog title
* Dialog description
* Dialog body/content
* Footer action area
* Primary action
* Secondary action

Requirements:

* Use existing color variables from `globals.css`
* Follow the application's design language
* Consistent spacing
* Accessible structure
* Easy to extend across future editor features

This dialog foundation will later power:

* Delete Project
* Rename Project
* Share Project
* Export
* AI Actions
* Settings
* Confirmations

---

# 4. Code Quality Requirements

Before considering this task complete, verify that:

* All components compile successfully.
* Zero TypeScript errors.
* Zero ESLint warnings/errors.
* Proper typing throughout.
* Clean and reusable component architecture.
* No duplicated styling.
* Consistent naming conventions.
* Responsive behavior is preserved.
* Accessibility best practices are followed.
* Components are production-ready.

---

# Expected Deliverables

```
components/
└── editor/
    ├── editor-navbar.tsx
    ├── project-sidebar.tsx
    └── (shared dialog foundation if needed)
```

---

# Technical Guidelines

* Use TypeScript.
* Use React functional components.
* Use shadcn/ui components where appropriate.
* Use Lucide React icons.
* Reuse existing utility functions (`cn`, etc.).
* Use existing design tokens from `globals.css`.
* Avoid hardcoded colors whenever possible.
* Keep components modular and extensible.
* Write clean, maintainable code suitable for long-term scaling.

---

# Definition of Done

The implementation is considered complete only when:

* ✅ Editor Navbar is fully functional.
* ✅ Project Sidebar opens and closes smoothly.
* ✅ Sidebar floats above the editor without affecting layout.
* ✅ Tabs render correctly with polished placeholder states.
* ✅ New Project button is positioned at the bottom.
* ✅ Shared dialog foundation is ready for future implementation.
* ✅ No TypeScript errors.
* ✅ No ESLint issues.
* ✅ Components are responsive, accessible, and production-ready.
