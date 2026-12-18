# Frontend Architecture & Design System

This document describes the UI architecture, visual tokens, typography, and component boundaries for Jeremiah Manalang’s portfolio (`jeres_portfolio_v2`).

The interface synthesizes two architectural references into one cohesive dark-first system:
- **`yhel.online`** — Calm matte outer canvas, zero-padded counts, expandable peek-masked project lists, and clean hairline dossier rows.
- **`akoder.xyz`** — Full-height `border-x` framed reading column collared by subtle `18px` architectural margin rails, ordered Bayer-dithered horizon wave banner, `Instrument Serif` editorial mastheads, dashed structural section bands, hover-revealed `2×2` crosshatch blueprint grids, and tactile hardware keycap controls.

---

## 1. Visual System & Tokens

Defined in `app/globals.css` and mapped to Tailwind utilities in `tailwind.config.ts`. Dark mode is the default (`<html class="dark">` + inline pre-hydration theme sync script in `app/layout.tsx`).

| Token | Dark Mode (Default) | Light Mode | Tailwind Utility | Role |
|---|---|---|---|---|
| `--folio-canvas` | `#08080a` | `#fafafa` | `bg-canvas` | Outer gutter canvas behind the framed column |
| `--folio-paper` | `#000000` | `#ffffff` | `bg-paper` / `.folio-sheet` | Opaque plain black (`#000000`) framed `740px` sheet |
| `--folio-surface` | `#161619` | `#ffffff` | `bg-surface` | Floating sidebar, modals, interactive inputs |
| `--folio-soft` | `#1e1e22` | `#efeff1` | `bg-soft` | Active nav pills, dashed section bands, hover fills |
| `--folio-ink` | `#f5f5f7` | `#09090b` | `text-ink` | Primary headings, copy, high-contrast CTAs |
| `--folio-muted` | `#9898a2` | `#63636e` | `text-muted` | Secondary copy, timestamps, labels |
| `--folio-line` | `rgba(255,255,255,0.1)` | `rgba(9,9,11,0.1)` | `border-line` | Solid hairlines & dashed structural rules |
| `--folio-accent` | `#54a2ff` | `#1447e6` | `text-accent`, `bg-accent` | Single restrained Signal Cobalt accent |
| `--folio-status` | `#1cce79` | `#16a34a` | `bg-status` | Subtle live availability indicator |

### Tactile & Architectural Utilities (`app/globals.css`)
- **`.outer-gutter-dots`** (`components/PortfolioShell.tsx`): Restrained `16px` monochrome dot matrix (`14%` dark / `16%` light, radial-vignetted) rendered strictly **outside** the opaque `740px` `<main>` sheet and `<aside>` sidebar — zero dots inside content surfaces or cards.
- **`.tactile-surface`**: Hardware keycap surface with top inner specular highlight, `1px` crisp rim, and subtle drop shadow (`CommandMenu` trigger, sidebar circular icon buttons, `WilconStatusBadge`, stack chips, `ExpandableList` toggle).
- **`.blueprint-cell`**: Hover-only `45°` micro-crosshatch texture (`2%` ink) used on flush `3-cell` metrics and `2×2` grid cells (`Building lately`, `ContactBlock`) so the reading sheet remains crisp at rest.

---

## 2. Typography Triad (`Instrument Serif` + `DM Sans` + `Geist Mono`)

Configured via `next/font/google` in `app/layout.tsx`:

| Role | Font Family | Tailwind Class | Styling Notes |
|---|---|---|---|
| **Editorial Display** | `Instrument Serif` | `font-serif` | Masthead `h1`, page titles, `At a glance` stat numerals, and contact callout (`tracking-[-0.015em]`) |
| **UI & Reading Body** | `DM Sans` | `font-sans`, `font-display` | Smooth geometric humanist sans without harsh sharp edges (`14.5px–15px`, `leading-[1.68–1.72]`) |
| **Metadata & Shortcuts** | `Geist Mono` | `font-mono` | Section counts (`04`, `10`), dates, `⌘K` / `E` shortcut badges, and technical tags with `.tabular-nums` |

---

## 3. Unified Layout Shell

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Outer Viewport Gutter: #0a0a0b + 16px Dot Matrix                        │
│                                                                          │
│                 ┃────────────────────────────────────────┃               │
│                 ┃ Framed Reading Sheet (max 740px)       ┃               │
│                 ┃ border-x border-line bg-paper          ┃               │
│                 ┃ • HeroWaveStage (Bayer 4x4 dither)     ┃               │
│                 ┃ • Instrument Serif Masthead + Wilcon   ┃               │
│                 ┃ • Dashed Section Bands (--folio-soft)  ┃               │
│                 ┃ • Flush 2x2 Blueprint & Hairline Rows  ┃               │
│                 ┃ • Dashed Minimal Footer                ┃               │
│                 ┃────────────────────────────────────────┃               │
└──────────────────────────────────────────────────────────────────────────┘
```

- **Primary Shell (`components/PortfolioShell.tsx`)**: Shared across **all** routes—including `/`, `/?tab=resume`, `/projects`, `/experiences`, `/work`, and long-form stories (`/work/[slug]`, `/companies/[slug]`, `/blogs/[slug]` via `DetailView.tsx`).
- **Loading State (`app/loading.tsx`)**: Renders flush dashed header + hairline row skeletons inside `PortfolioLayout` to eliminate layout shift during navigation.

---

## 4. Component Architecture

### Editorial & Canvas Primitives (`components/editorial/`)
- `HeroWaveStage.tsx` — Absolute-positioned `<canvas>` (`215px–235px` tall) overlapping behind `<header id="hero">`, rendering a slow ordered Bayer `4×4` dithered horizon wave that dissolves smoothly into solid `#000000` black (`#ffffff` in light mode) behind the name, location, role, and Wilcon Depot badge.
- `SectionHeading.tsx` — Full-bleed `border-y border-dashed border-line bg-soft/40` structural header band with title, optional action link, and zero-padded count (`04`, `10`).
- `ExpandableList.tsx` — Flush hairline list with faded preview row (`.list-peek-mask`) and `.tactile-surface` expand/collapse pill.
- `WilconStatusBadge.tsx` + `components/icons/WilconLogo.tsx` — Tactile `"Systems Developer at Wilcon Depot, Inc."` badge featuring the custom Wilcon Depot SVG emblem and Radix `Tooltip`.
- `AwardsList.tsx` — Flush `16:10` thumbnail rows opening a Radix `Dialog` certificate lightbox.
- `ContactBlock.tsx` — `Instrument Serif` callout + `2×2` flush `.blueprint-cell` grid (`Email` one-click copy with keyboard shortcut `E` + Sonner toast, `GitHub`, `LinkedIn`, `Instagram`).

### Shadcn / Radix UI Primitives (`components/ui/`)
All Radix primitives are bound directly to `--folio-*` CSS variables:
- `tabs.tsx` — Segmented filter/section bars in `BackgroundDossier.tsx` and `ResumeProjects.tsx`.
- `accordion.tsx` — Animated full-bleed hairline accordions in `BackgroundDossier.tsx`.
- `dialog.tsx` — Accessible modals for `CommandMenu.tsx`, `AwardsList.tsx`, and `ImageModal.tsx`.
- `tooltip.tsx` — Instant tooltips for sidebar controls and the Wilcon Depot badge.
- `badge.tsx` & `button.tsx` — Restrained monochrome and semantic variants (`cva`).

---

## 5. Data Separation Contract

UI components read strictly from immutable data modules in `data/`:
- `data/portfolio.ts` — `profile`, `projects`, `selectedProjects`, `experience`, `education`, `leadershipExperience`, `awards`, `certifications`, `techStack`.
- `data/currentWork.ts` — `currentWork` items rendered in `Building lately`.
- `data/blogs.ts` & `data/companyStories.ts` — Long-form articles and company/project case studies rendered via `StoryArticle.tsx`.

UI changes must never hardcode or mutate portfolio records in `data/`.

---

## 6. Accessibility, Motion & Build Commands

- **Accessibility**: `.skip-link` to `#main-content`, semantic landmarks, `aria-current="page"`, keyboard shortcuts (`⌘K` / `Ctrl+K` command menu, `E` copy email when unfocused), and high-contrast Signal Cobalt `:focus-visible` rings.
- **Reduced Motion**: `HeroWaveStage`, `AmbientCanvas`, and CSS transitions honor `@media (prefers-reduced-motion: reduce)`.
- **Commands**:
  - Dev server: `npm run dev` (`next dev --webpack`)
  - Typecheck: `npm run typecheck`
  - Production build (Windows): `npx next build --webpack`
