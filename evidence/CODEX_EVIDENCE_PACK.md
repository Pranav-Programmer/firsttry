# Codex Evidence Pack — FirstTry (1-Month Build Challenge)

**Project:** FirstTry — Zero-Risk Digital App Simulator for Indian Seniors  
**Repository:** https://github.com/Pranav-Programmer/firsttry<br>
**Live URL:** `<Add your Vercel URL>`  
**Timeline:** `<Start Date>` to `<End Date>`

---

## 1. Lifecycle Coverage Summary (All 8 Stages)

| Stage | Status | Key Artifacts & Commits |
| :--- | :---: | :--- |
| **1. Understand** | Complete | `PRD.md`, senior user pain points & scope boundaries |
| **2. Plan** | Complete | PRD §7 milestone plan, `AGENTS.md`, repo skills and Next.js scaffold |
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
| 2026-12-22 | 1. Understand | Reviewed and committed the supplied PRD, agent guidelines and evidence template. Added and validated both repo skills. | Codex (GPT-6) | Unreported | Captured senior accessibility and lesson constraints before implementation. | [5daef41](https://github.com/Pranav-Programmer/firsttry/commit/5daef410bb974c010cbfb733f0df80b83d1defb6) |
| 2026-12-22 | 2. Plan | Published the repository and scaffolded Next.js, strict TypeScript, scoped Tailwind palettes and accessibility linting. | Codex (GPT-6) | Unreported | Established checks and a neutral hub for the four planned modules. | [9749f20](https://github.com/Pranav-Programmer/firsttry/commit/9749f209f6ca0aae322570007cdba7a99b8bce6d) |

The session did not expose a reasoning-effort setting. The levels in section 2 describe intended usage.

---

## 4. Evolution of `AGENTS.md`
Document key moments where Codex hit an issue and you updated `AGENTS.md` to prevent it from happening again:
* **v1.0:** Initial setup with Next.js, Tailwind, and senior accessibility rules.
* **v1.1:** Linked both repo skills so contributors can find the design and pre-commit requirements.
