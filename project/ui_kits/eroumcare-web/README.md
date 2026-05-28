# EroumCare Web — UI Kit

Click-thru recreation of the EroumCare admin console for both PC and mobile. Switch between surfaces with the pill toggle at the bottom.

## Screens
- **PC / 대시보드** — stats grid, monthly settlement mini chart, recent-activity timeline.
- **PC / 수급자 관리** — filter chips, searchable table, row → side-drawer detail with tabs.
- **Mobile / 수급자** — list with chips filter + bottom CTA, tap row → mobile detail screen.

## Components
| File | Purpose |
|---|---|
| `App.jsx` | Root app + PC/mobile switcher. |
| `EcSidebar.jsx` | Sidebar GNB with nested children + footer copyright. |
| `EcHeader.jsx` | Sticky top header — breadcrumbs, search, alerts, user chip. |
| `EcDashboard.jsx` | Dashboard — stats + bar chart + activity feed. |
| `EcRecipientsScreen.jsx` | Recipients table + toolbar + pager. |
| `EcRecipientDetail.jsx` | Right-side drawer with tabs and detail blocks. |
| `EcMobile.jsx` | Mobile list + mobile detail screens. |
| `shell.css` | PC + mobile shell chrome (sidebar, header, page title, stat grid). |

## Design-system deps
Loaded top-down: `colors_and_type.css` → `components.css` → `shell.css`. All colors, spacing, type come from the root tokens.
