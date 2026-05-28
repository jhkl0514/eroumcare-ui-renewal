---
name: eroumcare-design
description: Use this skill to generate well-branded interfaces and assets for EroumCare (이로움Care) — a B2B long-term care institution platform — either for production or throwaway prototypes, mocks, slides, and marketing artifacts. Contains essential design guidelines, colors, type, SUIT fonts, logos, and a PC + mobile UI kit for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files (`colors_and_type.css`, `components.css`, `ui_kits/eroumcare-web/`, `preview/`, `assets/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc.), copy assets out and create static HTML files for the user to view. Link `colors_and_type.css` + `components.css`, drop SUIT `@font-face` via `fonts/suit.css`, and pull UI chrome from `ui_kits/eroumcare-web/`.

If working on production code, read the rules in `README.md` (Content Fundamentals + Visual Foundations) and the token file to become an expert in designing with this brand. Key constraints: 14 px minimum body, SUIT font, #323DA3 primary, 1060 px PC shell with sidebar GNB, 390/360 px mobile with back-button header, no emoji, no gradients on brand surfaces, restrained motion.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask a few clarifying questions (PC or mobile? which of 수급자 관리 / 복지용구 / 정산 flows? interactive or static?), and act as an expert designer who outputs HTML artifacts — or production-grade code — depending on the need.
