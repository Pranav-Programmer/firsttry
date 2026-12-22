# FirstTry

[![CI](https://github.com/Pranav-Programmer/firsttry/actions/workflows/ci.yml/badge.svg)](https://github.com/Pranav-Programmer/firsttry/actions/workflows/ci.yml) · [Live demo](https://firsttry-kappa.vercel.app) · [Contributor guide](AGENTS.md) · [Codex evidence pack](evidence/CODEX_EVIDENCE_PACK.md)

FirstTry helps older adults in India practice everyday phone tasks in English or Hindi. Start without an account, follow spoken instructions and captions, and try again at your own pace.

**Practice only.** All people, account details and transactions in the lessons are simulated. Use the dummy codes shown on screen. FirstTry never sends money, places an order or shares a photo.

| Simulator | Everyday task | Safety challenge |
| --- | --- | --- |
| PhonePe | Scan a shop code and pay ₹150 | Decline a request for a PIN to receive money |
| YONO SBI | Check a balance and read a mini-statement | Respond to a fake KYC call |
| Blinkit | Order milk and bread with cash on delivery | Spot a suspicious delivery fee link |
| WhatsApp | Share a sample photo and block spam | Report a fake prize message |

**Guided** highlights the next action. **Practice** offers a hint after two missed taps or 12 idle seconds. **Safety Challenge** explains the consequences of each choice.

## Live demo

[Open FirstTry](https://firsttry-kappa.vercel.app) on your phone or computer. Choose **Guided** to start with spoken instructions and captions, or open a simulator directly.

[PhonePe](https://firsttry-kappa.vercel.app/practice/phonepe) · [YONO SBI](https://firsttry-kappa.vercel.app/practice/sbi) · [Blinkit](https://firsttry-kappa.vercel.app/practice/blinkit) · [WhatsApp](https://firsttry-kappa.vercel.app/practice/whatsapp)

## Run locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/Pranav-Programmer/firsttry.git
cd firsttry
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Choose an app and select **Guided** for a first walkthrough. Use **हिन्दी** to switch languages. Captions remain available if the device lacks a matching local voice.

## Verify changes

```sh
npm run typecheck
npm run lint
npm run validate:lessons
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production server on port 3147. Rebuild after app changes. On a fresh Linux machine, use `npx playwright install --with-deps chromium` and install a Devanagari font. [CI](.github/workflows/ci.yml) runs these checks on pushes and pull requests.

## Architecture

- [Next.js App Router](src/app) serves a neutral hub and four simulator routes. [Shared UI](src/components/ui) provides the phone frame, spotlight and voice controls.
- [Lesson JSON](src/data/lessons) defines bilingual steps and safety feedback. [Zod](src/lib/lessonSchema.ts) validates each file before use.
- [Zustand](src/lib/simulator.ts) tracks progress within a lesson. [Hooks](src/hooks) manage hints, speech and local preferences. Only language, mute state and completed modules persist in the browser.
- [Vitest and Playwright](tests) cover state transitions, schema validation, mobile touch input, keyboard navigation and accessibility.

See the [product requirements](PRD.md) for scope and [AGENTS.md](AGENTS.md) for the contribution rules.
