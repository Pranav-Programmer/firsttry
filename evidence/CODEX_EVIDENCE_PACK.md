# Codex Evidence Pack — FirstTry (1-Month Build Challenge)

**Project:** FirstTry — Zero-Risk Digital App Simulator for Indian Seniors  
**Repository:** `<Add your public GitHub URL>`  
**Live URL:** `<Add your Vercel URL>`  
**Timeline:** `<Start Date>` to `<End Date>`

---

## 1. Lifecycle Coverage Summary (All 8 Stages)

| Stage | Status | Key Artifacts & Commits |
| :--- | :---: | :--- |
| **1. Understand** | 🟡 In Progress | `PRD.md`, senior user pain points & scope boundaries |
| **2. Plan** | ⚪ Pending | Milestone plan, `AGENTS.md` v1.0, initial repo setup |
| **3. Architect** | ⚪ Pending | Next.js App Router layout, Zod lesson schema, Zustand state machine |
| **4. Build** | ⚪ Pending | Simulator Engine, Voice Hook, PhonePe, SBI, Blinkit, WhatsApp modules |
| **5. Test** | ⚪ Pending | Vitest unit/schema tests + Playwright E2E flows |
| **6. Review** | ⚪ Pending | Codex PR reviews, accessibility & touch-target audit, refactors |
| **7. Deploy** | ⚪ Pending | Vercel production deployment + mobile PWA verification |
| **8. Automate** | ⚪ Pending | GitHub Actions CI (lint/typecheck/test/E2E) + JSON lesson validator |

---

## 2. Model & Reasoning-Effort Discipline Policy

To avoid wasting high reasoning on trivial boilerplate—and to reserve deep reasoning for architecture, debugging, and security/accessibility reviews—I follow this discipline:

* **Low Reasoning:** Scaffolding files, Tailwind styling tweaks, JSON copy/translations, simple unit tests, README updates.
* **Medium Reasoning:** Component implementation (Simulator Engine, PhonePe/SBI/Blinkit/WhatsApp screens), Zustand store logic, Playwright E2E test authoring.
* **High Reasoning:** System architecture design, complex state-machine edge cases (idle hints + scam-spotter branching), accessibility/code reviews, CI/CD debugging.

---

## 3. Task Execution Log (Update After Every Major Codex Session)

> **Tip:** Log entries as you build! Link the exact commit hash or PR for verifiable evidence.

| Date | Stage | Task Description | Model Used | Reasoning Effort | Why This Model / Effort? | Commit / PR |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `YYYY-MM-DD` | 1. Understand | Drafted `PRD.md` and scoped 4 MVP modules | `<model>` | Low / Med | Clear problem framing and structured spec | `<commit>` |
| `YYYY-MM-DD` | 2. Plan | Created Day-1 `AGENTS.md` and Evidence Pack | `<model>` | Low | Straightforward repo contract setup | `<commit>` |
| `YYYY-MM-DD` | 3. Architect | Designed Zod lesson schema & Zustand state machine | `<model>` | High | Core engine contract; prevents rework across 4 modules | `<commit>` |
| `YYYY-MM-DD` | 4. Build | Built `SpotlightOverlay` & `useVoiceAssistant` | `<model>` | Medium | Interactive browser APIs + SSR safety | `<commit>` |

---

## 4. Evolution of `AGENTS.md`
Document key moments where Codex hit an issue and you updated `AGENTS.md` to prevent it from happening again:
* **v1.0:** Initial setup with Next.js, Tailwind, and senior accessibility rules.
* **v1.1 (Example):** *(Add note when you update `AGENTS.md`—e.g., "Added strict rule for `data-target-id` after Playwright selector mismatch.")*