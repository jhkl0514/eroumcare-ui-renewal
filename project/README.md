# EroumCare Design System

**이로움Care (EroumCare)** — a B2B long-term care institution management platform.
"시니어 세대: 이로움을 켜다." (Turning on the goodness for seniors.)

This design system is the source of truth for EroumCare's web product UI: colors, typography, components, logos, and UI kits.

> Version: **1.0.3** · Target users: 45–65 year-old care-institution administrators · Korean-first.

---

## What is EroumCare?

EroumCare is a **B2B integrated management platform for long-term care institutions** (장기요양기관). It covers three core business areas:

- **수급자 통합 관리** — unified beneficiary / recipient management (contract, grade, assignments, history).
- **복지용구 임대 · 구매** — welfare-equipment rental & purchase workflow.
- **정산 관리** — billing & settlement management.

Primary users are **care-institution administrators aged 45–65** — so every visual decision (14 px minimum body, generous line-height, high-contrast darkblue brand, large hit targets) leans toward **accessibility and scan-ability** over density.

### Surfaces
- **PC web** — 1060 px fixed-width canvas with a left sidebar (GNB) + top header.
- **Mobile web** — 390 px / 360 px. No GNB; back button + page title header instead.

### Stack conventions
- Font: **SUIT** (free Korean sans-serif). Fallback: Apple SD Gothic Neo / system sans.
- Minimum body size: **14 px** (accessibility baseline, per 45–65 target).
- Primary brand color: **#323DA3** (Darkblue). Secondary: **#E3E5F5**.
- Icons: **Lucide** (CDN) used here as a stand-in; the production app also uses a bespoke check / chevron / calendar icon set lifted directly from the Figma design system.
- Border-radius follows the Figma **Shape** token set (2 / 4 / 8 / 12 / 20 / pill).

---

## Sources

- **Figma** — `[이로움Care] 디자인시스템.fig` (mounted as virtual filesystem)
  - `/Cover`, `/Typography`, `/Style-Guide`, `/Component` (24 frames)
  - Design System URL: https://uxuithkc.netlify.app/framework/1.0.3/
- **Fonts** — SUIT 9 weights (.otf) under `uploads/` → compiled into `fonts/`.
- **Attached codebase** — `이로움케어 UI 화면/` (the re-mount required manual path encoding; primary work referenced Figma directly).

---

## Index

| Path | What it is |
|---|---|
| `README.md` | You are here. |
| `SKILL.md` | Agent skill entrypoint — load this first when using the system. |
| `colors_and_type.css` | Design tokens: primitive + semantic colors, type scale, radius, shadows. |
| `components.css` | Ready-to-use component styles (button / badge / chip / field / card / table / modal / toast / tab). |
| `fonts/` | SUIT .otf files + `suit.css` @font-face bundle. |
| `assets/` | Logos + favicon (SVG). |
| `preview/` | Design-system tab cards — one concept per file. |
| `ui_kits/eroumcare-web/` | PC + mobile click-thru UI kit with shared JSX components. |

---

## Content Fundamentals

### Language & voice
- **Korean-first.** All UI copy is in Korean; English appears only in tech labels (e.g. `ⓒEroumcare All rights reserved.`) or transliterated brand names.
- **Formal-polite register** — 요/입니다 endings. Buttons and confirmations use the `-하기` form (`등록하기`, `저장하기`) for actions, and `-하시겠습니까?` for confirmation prompts. No casual banmal (반말).
- **Direct & functional.** Copy tells the admin *what this does* rather than *why* — "계약을 삭제하시겠습니까?" not "정말 삭제하실 거에요?".
- **Terminology is domain-specific.** Use the institutional vocabulary: **수급자** (beneficiary), **등급** (care grade 1–5), **계약** (contract), **정산** (settlement), **복지용구** (welfare equipment). Don't invent synonyms.

### Casing & typography
- Korean sentences use full-width punctuation where idiomatic; English labels (Button, Badge, Status) keep Title Case or lowercase-in-code.
- Numbers with units: always spaced — "₩ 8,420,000" (ledger-style), "2024.03.01 ~ 2025.02.28" (date ranges use `.` as Korean convention).
- No ALL-CAPS body copy. Only the very small eyebrow labels in the preview cards use uppercase English.

### Emoji & decoration
- **No emoji.** The visual vocabulary is strictly typographic + iconographic.
- Small **dot indicators** (•) inside status pills are used instead of emoji for state.

### Tone examples
- Success toast: "저장되었습니다." / "승인이 완료되었습니다."
- Confirm modal: "계약을 삭제하시겠습니까? 삭제 후에는 복구할 수 없습니다."
- Empty state: "등록된 수급자가 없습니다. 우측 상단의 등록하기 버튼을 눌러 추가하세요."
- Error: "번호 형식이 올바르지 않습니다." (short, what's wrong — not how to fix).

---

## Visual Foundations

### Color vibe
- **Darkblue + off-white.** The system is disciplined — one real hue (#323DA3) carries all brand-expressive moments; everything else is neutral grey. The accompanying brand-sub (#E3E5F5) appears as subtle selection / hover fills, never as decoration.
- Semantic colors (info-blue, success-green, caution-orange, danger-red) are reserved strictly for state — never for branding. Accent pink/yellow/lightgreen exist in the scale but are used sparingly (tag dots, highlight chips in charts).
- **No gradients on brand surfaces.** Flat fills only. The one acceptable gradient is a protection overlay on photographic heroes.

### Backgrounds
- Surfaces: **pure white (#FFFFFF)** canvas with **#F5F5F5 / #FAFAFA** for secondary page bg (mobile page scaffolding, grouped-form section breaks).
- **No hand-drawn illustrations, no repeating patterns, no textures.** The aesthetic is clinical + trustworthy — appropriate for a regulated-industry admin tool.
- Hero imagery, when present, is full-bleed photography (older-adult care, equipment) — copied directly from the product team; never generated.

### Type
- **SUIT** everywhere. Weights in active use: 400 Regular, 500 Medium, 600 SemiBold, 700 Bold, 800 ExtraBold, 900 Heavy. Letter-spacing is tight on Korean text (`-0.02em` for headings) — SUIT's defaults run slightly loose.
- Rule: **nothing below 14 px** in body copy. 12 px is reserved for non-essential metadata (timestamps, field hints), and even those are promoted to 14 px on mobile.

### Spacing & layout
- **4 px base grid.** Tokens 1/2/3/4/5/6/8/10/12/16 (×4 px). No off-grid values.
- PC shell: **1060 px fixed** — left GNB (240 px) + content column (~820 px with 24 px gutter).
- Mobile: **390 px primary / 360 px secondary**. 16 px side padding. Header 56 px, bottom CTA bar 72 px (with 44 px button + safe-area).
- **Hit targets ≥ 44 px** on touch, ≥ 36 px on mouse. Compact SM buttons are 36 × 12 px only for table-row inline actions.

### Corner radii
- `2 / 4 / 8 / 12 / 20 / pill`. Default for buttons, inputs, cards: **8 px**. Small chips/badges: **4 px**. Pills (status) are full round. Modal: **12 px**. Avoid anything larger than 20 px except where explicitly pill-shaped.

### Shadows / elevation
- Six tokens from Figma. `shadow1` (0 2 2 / 0.05) = cards at rest. `shadow2` (0 1 2 / 0.12) = subtle lift. `shadow3–4` = floating menus. `shadow5_Left` = right-drawer / side-sheet. `shadow6_Top` = bottom-sheet mobile.
- **Shadows stay soft.** Opacity never above 0.20. No colored shadows. Border + subtle shadow together, never a harsh drop.

### Borders
- Default border: `1 px solid #EEEEEE`. Hovered/selected: `1 px solid #323DA3`. Error: `1 px solid #E53935`.
- Cards use **border + shadow1**, not shadow alone — a flat-but-structured look.

### Hover / press / focus
- **Hover:** primary buttons darken to #2A34A0; secondary/tertiary fill with brand-sub (#E3E5F5); rows fill with grey-50.
- **Press:** primary goes to #141E76 (brand-700); secondary goes to #CED2F4 (darkblue-200); no scale transforms.
- **Focus-visible:** 2 px brand outline, 2 px offset. Never a glowing box-shadow.
- **Disabled:** grey-300 fill or grey-400 text; cursor not-allowed; no reduced opacity (use explicit color tokens).
- Transitions: 120 ms ease on color/bg/border only. **No bouncy springs. No scale-in animations. No shimmer skeletons** — use neutral 1-bar progress or simple "불러오는 중…" text.

### Motion
- Restrained. Fades (opacity 0→1, 180 ms), slide-up for mobile bottom sheets (240 ms cubic-bezier(0.2, 0, 0.2, 1)), toast auto-dismiss after 3 s.
- Respect `prefers-reduced-motion` — all transitions collapse to instant.

### Transparency & blur
- Modal scrim: `rgba(0,0,0,0.5)`, no backdrop-blur.
- Tooltip: solid grey-800 with white text, 95 % opacity. Never glassy.
- Sticky headers don't blur underlying content — they use a solid white fill with a 1 px bottom border.

### Iconography
Documented in full under **Iconography** below.

---

## Iconography

EroumCare uses two icon sources:

1. **Native Figma icon set** — bespoke 24 × 24 glyphs shipped with the design system: `calendar`, `check`, `info`, `close`, `search`, `chevron-*`, `alarm`, `more`, `image`. These are **stroke-based, 1.5 px stroke, rounded caps**, outline style. They live inline as SVG components in the product.
2. **Lucide** (CDN, `lucide-static`) — used here in the recreation UI kit as the closest off-the-shelf match in stroke weight and construction. **Flagged substitution**: in production the team ships their own SVGs; we link Lucide via CDN for fidelity.

### Rules
- **Default icon size: 24 px.** Small inline icons: 16 px. Large feature icons in empty states: 40 px.
- Icon color follows text color — never tint branded unless the icon *is* the brand accent (e.g. logo symbol).
- **No emoji anywhere.** No unicode pictographic characters (★, ✓ etc.) — use SVG.
- **No icon fonts.** Direct inline SVG only. Keeps stroke width consistent across zoom + printing.

### What lives in `assets/`
- `logo-wordmark.svg` — full "이로움" wordmark + heart/leaf symbol, primary brand colors.
- `logo-wordmark-brand.svg` — monochrome brand-blue variant for dark-on-light UI chrome.
- `logo-symbol.svg` — symbol only (32 × 32).
- `favicon.svg` — brand-blue rounded square with white symbol.
- `logo-symbol-green.svg` / `logo-symbol-orange.svg` — source paths for the symbol (green leaf, orange heart), extracted from the Figma file.
- `favicon-*.svg`, `logo-sym24-*.svg` — size variants.

---

## Caveats & open questions

- **No codebase access.** The attached "이로움케어 UI 화면/" folder didn't resolve through the file tool; everything here is sourced from the Figma file. If you re-attach the codebase we can cross-check component implementations.
- **"이로움" wordmark is a vector rebuild.** The Figma file exposed the Korean text as 5 raw SVG path glyphs; the wordmark SVGs in `assets/` render the text as live SUIT ExtraBold for resolution independence. If a pixel-exact vectorized wordmark is required, please provide the official logo artwork.
- **Icons substitute Lucide.** The production app uses custom SVGs; Lucide is the closest CDN match. Please provide the icon sprite / package to replace the substitution.
- **No photography.** No generic full-bleed imagery was in the Figma file; hero slots in the UI kit are left as brand-sub flat fills with the wordmark centered.

---

## Ask

Please review:
1. Logo fidelity — is the Korean wordmark acceptable in SUIT ExtraBold, or do you need the original artwork?
2. Icon direction — link Lucide (current), ship your bespoke set, or import the Figma inline SVGs one-by-one?
3. Any missing component from the list (Button / Badge / Chip / Field / Card / Table / Modal / Tab / Toast / Tooltip)?
