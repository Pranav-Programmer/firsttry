# AGENTS.md — FirstTry Repository Guidelines

> **Purpose:** This file is the living engineering contract for AI coding agents (Codex) and human contributors working on **FirstTry**. Update this file whenever new architectural rules, edge cases, or conventions are discovered.

## 1. Project Overview
**FirstTry** is a mobile-first, zero-risk interactive web simulator built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. It helps Indian senior citizens practice everyday apps (PhonePe, YONO SBI, Blinkit, WhatsApp) using a JSON-driven simulator engine, spotlight coach-marks, and bilingual (English/Hindi) voice guidance.

## 2. Tech Stack & Architecture
* **Framework:** Next.js (App Router, React Server Components where appropriate; `'use client'` for interactive simulator/voice components)
* **Language:** TypeScript (strict mode enabled; no `any`)
* **Styling:** Tailwind CSS (mobile-first; centered phone viewport on desktop)
* **State:** Zustand (simulator state machine, hint counters, language preference)
* **Validation:** Zod (all lesson JSON files MUST validate against `src/lib/schemas/lesson.ts`)
* **Testing:** Vitest (unit/schema tests) + Playwright (E2E user flows)
* **Package Manager:** `npm` (stick to one lockfile)

## 3. Directory Structure
```text
src/
├── app/                  # Next.js App Router pages & layouts
├── components/
│   ├── simulator/        # Reusable engine: SpotlightOverlay, VoiceBar, PhoneFrame
│   ├── modules/          # App-specific UIs: phonepe/, sbi/, blinkit/, whatsapp/
│   └── ui/               # Senior-friendly accessible primitives (buttons, banners)
├── data/lessons/         # Declarative JSON lesson definitions
├── hooks/                # Custom hooks (e.g., useVoiceAssistant, useIdleHint)
├── lib/schemas/          # Zod schemas for lessons & state
└── store/                # Zustand store for simulator state & localStorage progress
tests/
├── unit/                 # Vitest unit & schema validation tests
└── e2e/                  # Playwright end-to-end lesson walkthroughs
evidence/                 # 1-Month Build Challenge Codex Evidence Pack
```

## 4. Non-Negotiable Product & Accessibility Rules
1. **Safety Banner Everywhere:** Every simulated app screen MUST render the persistent `"PRACTICE SIMULATOR — NO REAL MONEY"` banner.
2. **Senior-First Touch Targets:** All interactive buttons and tap targets MUST be at least `48px × 48px` (`min-h-12 min-w-12` in Tailwind).
3. **Readable Typography:** Minimum `18px` (`text-lg`) for body/instruction text. Always support both English (`en`) and Hindi (`hi`) strings in lesson JSON.
4. **No Punitive Copy:** Never use harsh error messages like "Wrong!" or "Invalid!". Use warm, guiding hints.
5. **Zero External Network Dependencies in Lessons:** All simulated QR codes, balances, products, and chat messages must be 100% local/mocked. Never make real payment or bank API calls.
6. **Graceful Voice Fallback:** `window.speechSynthesis` must safely handle SSR (`typeof window !== 'undefined'`) and browsers without Hindi voices without throwing errors.

7. **Lesson validation:** Each step needs a unique `stepId` within the lesson and explicit, nonblank `voice.en` and `voice.hi`. Keep captions and spoken prompts aligned. Validate the whole directory, including files outside the registry.
8. **Browser checks:** Include empty search placeholders, populated results, keypad errors, hints, warnings, muted controls and completion states. Check 7:1 text contrast, 18px type and 48px bounding boxes. Hide redundant artwork inside named buttons from assistive technology. Announce PIN progress as counts only.
9. **Keyboard navigation:** Move focus to the new heading after step or mode changes. Use Tab and Enter to test reachability. Scope lesson alert assertions to `main` because Next.js also renders a route announcer.

## 5. Standard Commands
Always run the relevant checks before finishing a task:
* **Dev server:** `npm run dev`
* **Typecheck:** `npm run typecheck` (or `npx tsc --noEmit`)
* **Lint:** `npm run lint`
* **Unit & Schema Tests:** `npm run test`
* **E2E Tests:** Install Chromium once with `npx playwright install chromium`. Run `npm run build && npm run test:e2e` for the current production build at 390×844 and 1280×900.
* **Lesson JSON Validator:** `npm run validate:lessons`
* **Production Build:** `npm run build`

## 6. Coding & Git Conventions
* **Atomic Commits:** Keep commits focused on a single lifecycle stage or feature (e.g., `feat(engine): add spotlight overlay component`, `test(phonepe): add e2e scan-and-pay flow`).
* **Data-TestID Discipline:** Every interactive target referenced by a lesson JSON (`targetElementId`) MUST have a matching `data-target-id` (and `data-testid`) attribute so both the Spotlight Engine and Playwright tests can locate it reliably.
* **No Unnecessary Dependencies:** Do not install heavy UI libraries when Tailwind CSS + small custom components suffice.

## 7. Changelog of Agent Rules
* **v1.0 (Day 1):** Initial contract established for Next.js, Tailwind, Zod lesson schemas, and senior accessibility standards.
* **v1.2:** Define lesson types and validation in `src/lib/lessonSchema.ts`. Import the shared schema through `src/lib/schemas/lesson.ts` when loading JSON. Each module file pairs a guided lesson (also used for practice) with a safety challenge.

* **v1.3:** Added explicit bilingual voice requirements and browser audit rules for focus, contrast, alerts and keypad privacy.

## Repo Skills

* [human-ui-design](.agents/skills/human-ui-design/SKILL.md) governs hub and simulator design, mobile navigation and accessibility.
* [clean-nextjs-code](.agents/skills/clean-nextjs-code/SKILL.md) governs App Router code, lesson validation and mandatory pre-commit checks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
