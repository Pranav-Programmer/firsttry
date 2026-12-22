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
| **3. Architect** | Complete | Strict Zod schema, Zustand sessions, local preferences and bilingual speech |
| **4. Build** | Requested flows complete | Four educational simulators, bilingual lesson data and safety challenges |
| **5. Test** | Passed | 19 unit and schema tests, 38 Playwright tests and directory validation |
| **6. Review** | Automated audit complete | Bilingual UI, keyboard focus, contrast, touch targets and accessible names |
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
| 2026-12-22 | 3. Architect | Built the schema, session store, voice hook and eight bilingual lessons. | Codex (GPT-6) | Unreported | Share validation and transitions across apps and modes. | [53583a5](https://github.com/Pranav-Programmer/firsttry/commit/53583a5eb7b02438cce885950c8169ed204d486a) |
| 2026-12-22 | 4. Build | Connected the hub, mobile shell, spotlight, voice controls and primary button to four practice routes. | Codex (GPT-6) | Unreported | Check accessibility and speech fallback in working examples. | [feat(stage-4): build the accessible home hub and simulator controls](https://github.com/Pranav-Programmer/firsttry/commits/main/src/components/ui/MobileShell.tsx) |
| 2026-12-22 | 4. Build | PhonePe · QR scan, ₹150, dummy PIN, receipt and ₹5,000 scam | Codex (GPT-6) | Unreported | The keypad tracks matching digits only. The collect request never opens a PIN prompt. | [6a072c1](https://github.com/Pranav-Programmer/firsttry/commit/6a072c17a9758d69c7d666baefc4a62c7dab00af) |
| 2026-12-22 | 4. Build | YONO SBI · MPIN, balance, mini-statement, sign-out and KYC alert | Codex (GPT-6) | Unreported | Fictional transactions and a simulated caller let learners rehearse checking activity without disclosing an OTP. | [c7cbc68](https://github.com/Pranav-Programmer/firsttry/commit/c7cbc6886129e830cd2123710e6253ee88a70dfd) |
| 2026-12-23 | 4. Build | Blinkit · local search, basket, address check and cash payment | Codex (GPT-6) | Unreported | A fixed ₹70 total and a sample address let learners verify the order without entering personal details. | [9a0112a](https://github.com/Pranav-Programmer/firsttry/commit/9a0112ab330916f82da2d4acc8e932338168f59e) |
| 2026-12-23 | 4. Build | WhatsApp · family chat, sample photo and spam reporting | Codex (GPT-6) | Unreported | A bundled illustration replaces personal media. The unknown sender and report stay local. | [f01ff1a](https://github.com/Pranav-Programmer/firsttry/commit/f01ff1aab9408c86ec37bf782ac0b2db3fcbab1a) |
| 2026-12-23 | 6. Test | Required bilingual voice scripts, validated the full lesson directory and tested the simulator hook directly. | Codex (GPT-6) | Unreported | Catch incomplete lessons and timer regressions before release. | [49b9693](https://github.com/Pranav-Programmer/firsttry/commit/49b9693628a1d52fe1ca3c6a7b498ffe314cf113) |
| 2026-12-23 | 7. Harden and review | Audited mobile and desktop flows, fixed accessibility issues and updated AGENTS.md. | Codex (GPT-6) | Unreported | Check both languages, keyboard navigation and intermediate feedback states. | [49b9693](https://github.com/Pranav-Programmer/firsttry/commit/49b9693628a1d52fe1ca3c6a7b498ffe314cf113) |

### Stages 6 and 7 · Test, harden and review

These work stages cover Test and Review in the original PRD lifecycle table. Deployment remains pending.

* Typecheck, ESLint and production build passed. The directory validator checked four files, eight lessons and 31 steps. A temporary extra file missing a step ID and a voice script caused exit code 1 and reported both field paths.
* All 19 Vitest cases passed. Hook tests exercise guided advancement and restart, the two-miss threshold, the 12-second idle timer, cleanup on unmount and safety feedback.
* All 38 Playwright cases passed in Chromium at 390×844 with touch emulation and 1280×900 on desktop. Both English and Hindi journeys covered all four apps in Guided, Practice and Safety Challenge modes. Desktop tests used Tab and Enter to verify focus and reachability of lesson targets.
* Each journey runs axe checks and measures rendered touch targets (48×48 CSS pixels), visible text (18px), foreground contrast (7:1) and horizontal overflow. The audit includes empty search, wrong digits, unsafe actions, completion and saved progress.
* The empty Blinkit placeholder measured 3.41:1. It now uses the secondary text color. WhatsApp photo artwork no longer duplicates the button name. The KYC message is a labeled group, returning to mode selection restores focus and PIN progress announces counts. Extra digits on a complete keypad no longer produce a blank hint.
* Automated checks cover browser semantics and simulated speech controls. Physical devices, live screen readers and voice pronunciation remain untested.

### Earlier core architecture verification

* Typecheck, ESLint, lesson validation and production build passed. All 11 Vitest tests passed.
* All 14 Playwright checks passed in Chrome at 360×740 and 1280×900. After building, run `npm run test:e2e` with Playwright Chromium installed or set `PLAYWRIGHT_CHANNEL=chrome` for local Chrome.
* Checked guided completion, scam warnings, progress, 48px targets, hints after two misses or 12 idle seconds, and Hindi captions with speech disabled. A mock verified the 0.85 speech rate, language switch, repeat and mute. Device pronunciation was not evaluated.
* The expanded lessons share Guided and Practice modes. Each module also has a Safety Challenge. All four passed typecheck and lint before their respective pushes. The full browser run covered guided completion and challenge decisions in English at both viewport sizes. Hindi checks covered voice controls and captions on PhonePe.

The session did not expose a reasoning-effort setting. The levels in section 2 describe intended usage.

---

## 4. Evolution of `AGENTS.md`
Document key moments where Codex hit an issue and you updated `AGENTS.md` to prevent it from happening again:
* **v1.0:** Initial setup with Next.js, Tailwind, and senior accessibility rules.
* **v1.1:** Linked both repo skills so contributors can find the design and pre-commit requirements.
* **v1.2:** Documented the shared schema entry point and the paired introduction and challenge files.
* **v1.3:** Added bilingual voice validation, keyboard navigation and accessibility regression rules.
