# Product Requirements Document (PRD)

**Product Name:** FirstTry — Practice Everyday Apps with Zero Risk  
**Version:** 1.2  
**Target Timeline:** 1 Month (1-Month Build Challenge)  
**Platform:** Mobile-First Progressive Web App (PWA) built with Next.js

## 1. Executive Summary

Millions of older adults in India own smartphones and can make calls or read messages, yet they remain hesitant to use everyday utility apps—such as UPI payment apps, mobile banking, 10-minute grocery delivery apps, and messaging platforms. The primary barriers are fear of making an irreversible mistake (losing money, ordering the wrong item), cluttered interfaces, and vulnerability to digital scams.

**FirstTry** is a zero-risk, interactive web simulator that replicates familiar Indian app workflows—inspired by **PhonePe**, **SBI (YONO SBI)**, **Blinkit**, and **WhatsApp**—inside a safe sandbox. Using a guided spotlight overlay, slow-paced bilingual voice assistance (English & Hindi), and interactive scam-spotting challenges, seniors can practice real-world digital tasks until they build confidence and muscle memory—without ever risking real money or personal data.

> **Educational & Safety Disclaimer:** All simulated screens are *inspired by* popular Indian apps purely for educational practice. Every screen will display a persistent, unmistakable **"PRACTICE SIMULATOR — NO REAL MONEY"** banner and use clearly fictionalized labels/assets to avoid trademark infringement or confusion with real banking apps.

## 2. Target Audience & Personas

### Primary Persona: The Hesitant Senior (Age 60–78)
* **Tech Comfort:** Can unlock their phone, answer calls, and watch YouTube/WhatsApp videos.
* **Pain Points:** Afraid of tapping the wrong button; forgets multi-step flows after being shown once; struggles with small text, low contrast, and English-only jargon; anxious about UPI and banking fraud.
* **Needs:** Patient, repeatable, judgment-free practice on interfaces that look familiar to the real apps installed on their phones, with clear visual pointers and spoken instructions in simple language.

### Secondary Persona: The Family Member (Age 25–45)
* **Role:** Adult child or grandchild who introduces the app to the senior.
* **Pain Points:** Lives in another city or lacks time to repeatedly walk parents through basic app flows.
* **Needs:** A zero-login link they can send on WhatsApp so their parents can practice independently.

## 3. Goals & Non-Goals (Scope Discipline)

### MVP Goals (Must-Have for 1-Month Launch)
1. **Zero-Friction Access:** Instant start with no login, OTP, or account creation.
2. **JSON-Driven Simulator Engine:** A reusable state-machine engine that renders simulated app screens, coach-mark spotlights, and voice prompts from structured JSON lesson definitions.
3. **Four Familiar App Modules (Focused Core Flows):**
   * **Module 1: UPI Payments (PhonePe-inspired)** — Scan QR to pay + Scam-Spotter challenge.
   * **Module 2: Mobile Banking (YONO SBI-inspired)** — Check account balance & view mini statement + OTP safety rule.
   * **Module 3: 10-Minute Delivery (Blinkit-inspired)** — Search item, add to cart, confirm address, and place Cash on Delivery / UPI order.
   * **Module 4: Social & Messaging (WhatsApp-inspired)** — Send a photo to family + block/report an unknown spam number.
4. **Three Learning Modes:** Guided Mode, Practice Mode, and Safety Challenge.
5. **Senior-First Voice & Accessibility:** Web Speech API integration (Hindi + English), slow playback speed, permanent "Repeat" button, and WCAG AAA-inspired contrast/touch targets.
6. **Challenge Readiness:** Full coverage of the 8 lifecycle stages, automated E2E tests, clean `AGENTS.md`, and a verifiable Codex Evidence Pack.

### Non-Goals (Out of Scope for v1)
* Real payment processing, bank integrations, or real API calls to third-party apps.
* User accounts, cloud database sync, or social leaderboards (use `localStorage` for local progress).
* Native Android/iOS Play Store builds (Next.js PWA provides instant Live URL access).
* Replicating every secondary tab or settings menu inside PhonePe, SBI, Blinkit, or WhatsApp (stick strictly to the high-value daily tasks).

## 4. Core Product Features

### 4.1 Home Screen & Module Selector
* **Clean, Card-Based Layout:** Large, high-contrast cards with familiar color accents and clear titles:
  * **UPI Payments** (*PhonePe Style*)
  * **Mobile Banking** (*SBI Style*)
  * **10-Min Groceries** (*Blinkit Style*)
  * **Messaging & Safety** (*WhatsApp Style*)
* **Global Language Toggle:** Prominent top-bar switch between **English** and **हिन्दी (Hindi)** (persisted in `localStorage`).
* **Progress Indicators:** Simple visual checkmarks/stars showing completed lessons (e.g., *"2 of 4 modules practiced"*).
* **Clear "Safe Practice" Banner:** Reassuring badge stating: *"Practice Mode: No real money or real messages are sent."*

### 4.2 Three Progression Modes
1. **Guided Mode (Learn):**
   * Dims the background and highlights the exact target button with a pulsing spotlight ring.
   * Automatically speaks the instruction for the current step and displays a large caption banner.
   * Prevents accidental wrong taps outside the highlighted target (with a gentle reminder).
2. **Practice Mode (Test Yourself):**
   * No spotlight is shown initially so the user recalls the steps independently.
   * **Smart Hint Escalation:** If the user taps the wrong area twice or stays idle for 12 seconds, the voice assistant offers a gentle hint and reveals the spotlight.
3. **Safety Challenge (Scam-Spotter):**
   * Injects realistic Indian scam scenarios into the flow (e.g., a fake UPI collect request or a fake "SBI KYC expired, share OTP" message).
   * Teaches the golden safety rule with immediate, encouraging feedback.

### 4.3 Voice Assistant & Caption Bar
* **Engine:** Browser-native Web Speech API (`window.speechSynthesis`) for zero-cost, low-latency, offline-capable speech.
* **Senior-Friendly Pacing:** Default speech rate set to `0.85` (slightly slower and clearer), with a toggle for `Normal (1.0)` or `Slow (0.75)`.
* **Persistent Controls:** A fixed bottom/top bar during simulations featuring:
  * **🔊 Repeat / फिर से सुनें** (replays the current step's instruction).
  * **🔇 Mute / Unmute** toggle.
  * **Large Live Captions** mirroring the spoken text for users with hearing impairment.

### 4.4 Accessibility & Senior-First Design System
* **Touch Targets:** Minimum `48px × 48px` (ideally `56px+`) for all interactive buttons with generous spacing to prevent mistaps.
* **Typography:** Minimum `18px` body text, `22px–28px` headings, clean sans-serif fonts (`Noto Sans` / `Noto Sans Devanagari` via `next/font/google` for crisp Hindi rendering).
* **Color & Contrast:** High-contrast light mode by default (minimum 7:1 contrast ratio for primary text); avoid relying solely on color to convey meaning (always pair icons + text).
* **Tone of Voice:** Warm, respectful, and never punitive. Replace *"Wrong! Error!"* with *"Almost! Try tapping the purple Scan QR button at the top."*

## 5. MVP Module Specifications

### Module 1: UPI Payments (PhonePe-Inspired Interface)
* **Visual Theme:** Purple/white clean layout mirroring PhonePe's home grid ("Transfer Money", "Scan QR", "Check Balance").
* **Lesson 1.1 — Pay at a Shop (Scan QR):**
  1. Open simulated PhonePe home screen -> Tap the **QR Scanner** icon.
  2. Simulated camera view with a pre-loaded shopkeeper QR (*"Sharma Kirana Store"*) -> Tap **"Scan QR"**.
  3. Enter amount (`₹150`) using a large numeric keypad -> Tap **"Proceed to Pay"**.
  4. Enter dummy 4-digit UPI PIN (`1234`) -> Tap **"✓ Submit"**.
  5. View green Payment Successful receipt with audio confirmation.
* **Lesson 1.2 — Scam-Spotter Challenge:**
  1. Simulated request: *"Ramesh sent you a ₹2,000 collect request. Enter PIN to receive."*
  2. User chooses between **"Pay / Enter PIN"** (triggers safe educational intervention explaining why you never enter a PIN to receive money) and **"Decline"** (triggers celebration and reinforces the safety rule).

### Module 2: Mobile Banking (YONO SBI-Inspired Interface)
* **Visual Theme:** Deep blue/white layout mirroring SBI's familiar dashboard ("Accounts", "YONO Pay", "Deposits").
* **Lesson 2.1 — Check Balance & Mini Statement:**
  1. Open simulated SBI login screen -> Tap **"Login using MPIN"** -> Enter dummy 6-digit MPIN (`123456`).
  2. Tap **"Accounts"** on the dashboard.
  3. Tap **"View Balance"** to see the dummy savings balance (`₹45,200.00`).
  4. Tap **"Transactions / Mini Statement"** to review recent pension credit and utility bill entries.
* **Lesson 2.2 — Banking OTP Safety Challenge:**
  1. Simulated pop-up/SMS: *"Your SBI KYC is blocked! Share OTP 482910 with caller to unblock."*
  2. User must tap **"Ignore & Never Share OTP"** instead of **"Share OTP"**.

### Module 3: 10-Minute Delivery (Blinkit-Inspired Interface)
* **Visual Theme:** Bright yellow/green/white layout mirroring Blinkit's category grid, green `"ADD"` buttons, and floating cart bar.
* **Lesson 3.1 — Order Daily Essentials:**
  1. Open simulated Blinkit home screen -> Tap **"Search"** or **"Dairy, Bread & Eggs"**.
  2. Tap green **"ADD"** on *Amul Taaza Milk (500ml)* and *Brown Bread*.
  3. Tap **"View Cart"** in the green bottom bar.
  4. Verify pre-filled dummy home address -> Tap **"Proceed to Pay"**.
  5. Select **"Cash on Delivery"** (or simulated UPI) -> Tap **"Place Order"**.
  6. View simulated live order confirmation screen (*"Arriving in 10 mins"*).

### Module 4: Social & Messaging (WhatsApp-Inspired Interface)
* **Visual Theme:** Classic green top bar, white chat list, and beige chat wallpaper mirroring WhatsApp.
* **Lesson 4.1 — Send a Photo to Family:**
  1. Open simulated WhatsApp chat list -> Tap **"Beta (Rohan)"**.
  2. Tap the **Paperclip (Attach)** or **Camera** icon in the message bar.
  3. Select **"Gallery"** -> Choose a sample family photo -> Tap the green **Send** arrow.
* **Lesson 4.2 — Block & Report a Spam Message:**
  1. Open a chat from an unknown number sending a suspicious lottery link (*"You won ₹10 Lakh! Click here"*).
  2. Tap **"Block & Report"** instead of tapping the link.

## 6. Technical Architecture

### Recommended Tech Stack
* **Framework:** **Next.js (App Router)** + TypeScript
* **Styling:** **Tailwind CSS** (mobile-first responsive frame; displays as a clean phone-sized simulator on desktop and full-screen on mobile)
* **Fonts:** `next/font/google` (`Noto Sans` & `Noto Sans Devanagari`) for fast, zero-layout-shift English and Hindi rendering
* **State Management:** Zustand (lightweight finite state machine for lesson steps, hints, and progress)
* **Validation:** Zod (strict runtime validation for all JSON lesson definitions)
* **Voice:** Web Speech API (client-side hook with graceful fallback to text-only captions if a browser lacks Hindi voices)
* **Testing:** Vitest (unit tests for lesson engine & JSON schema validation) + Playwright (E2E tests walking through every simulated flow)
* **Deployment:** Vercel (zero-config Next.js hosting, automated preview deploys, and production Live URL)

### JSON-Driven Simulator Engine
Each lesson is defined as a declarative JSON object validated by a TypeScript/Zod schema:

```json
{
  "id": "phonepe-scan-pay",
  "module": "phonepe",
  "mode": "guided",
  "steps": [
    {
      "stepId": "tap-scan",
      "screen": "phonepe-home",
      "targetElementId": "btn-scan-qr",
      "instruction": {
        "en": "Tap the QR Scanner icon at the top to pay at a shop.",
        "hi": "दुकान पर भुगतान करने के लिए ऊपर QR स्कैनर आइकन को दबाएं।"
      },
      "hint": {
        "en": "Look at the top right of the purple bar for the square QR icon.",
        "hi": "ऊपर बैंगनी पट्टी के दाईं ओर चौकोर QR आइकन देखें।"
      },
      "isScamStep": false
    }
  ]
}
```

*Why this matters:* Decoupling lesson content from UI components makes all 4 app modules fast to build, easy to test, and ideal for Stage 8 automation.

## 7. Alignment with the 1-Month Build Challenge (8 Lifecycle Stages)

| Stage | Deliverable / Evidence |
| :--- | :--- |
| **1. Understand** | This PRD, senior persona research, and problem framing. |
| **2. Plan** | Milestone breakdown, issue tracker / task list, and v1 `AGENTS.md`. |
| **3. Architect** | Next.js App Router structure, JSON lesson schema (Zod), state machine design, and accessibility guidelines. |
| **4. Build** | Atomic commits for Simulator Engine, Voice Hook, PhonePe, YONO SBI, Blinkit, and WhatsApp modules. |
| **5. Test** | Unit tests (Vitest) for state/hints + E2E tests (Playwright) for full lesson flows across all 4 modules. |
| **6. Review** | Codex-assisted PR reviews, accessibility audit (contrast/touch targets), and refactoring. |
| **7. Deploy** | Live Next.js PWA URL on Vercel with mobile responsiveness verified. |
| **8. Automate** | GitHub Actions CI pipeline (lint + typecheck + Vitest + Playwright) + automated JSON lesson validator script. |

## 8. Success Metrics & Acceptance Criteria
* **Zero-Error Flow Completion:** A user can complete all four modules (PhonePe, YONO SBI, Blinkit, WhatsApp) end-to-end on mobile and desktop without broken layouts or dead ends.
* **Accessibility Compliance:** All interactive targets $\ge 48\text{px}$, readable Hindi & English fonts, and working audio + caption fallback.
* **Automated Quality Gate:** 100% of lesson JSON files pass Zod schema validation, and Playwright E2E tests pass in CI on every push.
* **Challenge Submission Readiness:** Public GitHub repo with clean commit history, evolving `AGENTS.md`, complete Codex Evidence Pack, and working Vercel Live URL.