# FirstTry · Codex evidence pack

[Repository](https://github.com/Pranav-Programmer/firsttry) · [README](../README.md) · [PRD](../PRD.md) · [AGENTS.md](../AGENTS.md) · [CI runs](https://github.com/Pranav-Programmer/firsttry/actions/workflows/ci.yml)

**1-Month Build Challenge** · Recorded work on 22–23 December 2026 (IST)

FirstTry helps older adults practice payments, banking, grocery orders and messaging in English and Hindi. The eight lessons use 31 steps and local sample data. [Open the live demo on Vercel](https://firsttry-kappa.vercel.app).

## 1. Lifecycle and reasoning effort

This table follows the eight stages in [PRD section 7](../PRD.md). The testing and hardening request called its work “Stages 6 and 7”. That work covers Test and Review below. The later production deployment and mobile browser verification are recorded under Deploy. Physical-device testing remains outstanding.

| Stage | Outcome and evidence | Model | Reasoning effort | Why the work needed that level |
| --- | --- | --- | --- | --- |
| 1. Understand | Reviewed the supplied [PRD](../PRD.md), the senior personas and the limits of safe simulation. | Codex GPT-6.3 Astra | Medium | Translate fear of irreversible mistakes into concrete limits on data and transactions. |
| 2. Plan | Established milestones, [repo skills](../.agents/skills), contribution rules and the Next.js scaffold. | Codex GPT-6.3 Astra | Medium | Reconcile the existing documents, design rules and project setup. |
| 3. Architect | Built the [Zod schema](../src/lib/lessonSchema.ts), [state machine](../src/lib/simulator.ts) and [hooks](../src/hooks). | Codex GPT-6.3 Astra | High | Coordinate transitions, idle timers, language changes and unavailable device voices. |
| 4. Build | Connected the hub and [shared controls](../src/components/ui) to four [simulators](../src/components/modules). | Codex GPT-6.3 Astra | High for shared UI, Medium for modules | Design reusable focus, voice and navigation behavior, then implement individual lessons within that structure. |
| 5. Test | Passed [19 unit and schema tests](../tests/unit) and [38 browser tests](../tests/e2e). | Codex GPT-6.3 Astra | High | Exercise timing, unsafe choices, keyboard navigation and bilingual layouts across modules. |
| 6. Review | Fixed contrast, accessible names, focus and keypad feedback. Added [automated audit checks](../tests/e2e/accessibility.ts). | Codex GPT-6.3 Astra | High | Separate user-facing defects from measurement and selector errors. |
| 7. Deploy | Published [FirstTry](https://firsttry-kappa.vercel.app) on Vercel from revision `67d4ab7`. | Codex GPT-6.3 Astra | High | Verify the public production alias and distinguish live mobile browser results from local checks. |
| 8. Automate | Added [GitHub Actions](../.github/workflows/ci.yml), local setup instructions and this evidence index. | Codex GPT-6.3 Astra | High | Align production checks across Windows and Linux, verify the hosted workflow and reconcile the commit record. |

The recorded model identifier was `gpt-6.3-astra`. Model and effort settings come from the Codex session metadata matched to the work and commit times. They replace the earlier “Unreported” entries. The last column describes the engineering needs of each task. No recorded work session used Low effort.

## 2. Commit index

Each short hash links to its full revision. Dates use the Git commit timezone.

| Date | Commit | Change |
| --- | --- | --- |
| 2026-12-22 | [`5daef41`](https://github.com/Pranav-Programmer/firsttry/commit/5daef410bb974c010cbfb733f0df80b83d1defb6) | chore(stage-1): add PRD, AGENTS.md, evidence pack, and repo skills |
| 2026-12-22 | [`9749f20`](https://github.com/Pranav-Programmer/firsttry/commit/9749f209f6ca0aae322570007cdba7a99b8bce6d) | feat(stage-2): scaffold Next.js app with design tokens and a11y lint |
| 2026-12-22 | [`ed90eaf`](https://github.com/Pranav-Programmer/firsttry/commit/ed90eaf78c1e8287a895c4d9e64ba138b8f45b3a) | docs(evidence): link the verified stage 2 scaffold commit |
| 2026-12-22 | [`53583a5`](https://github.com/Pranav-Programmer/firsttry/commit/53583a5eb7b02438cce885950c8169ed204d486a) | feat(stage-3): validate bilingual lessons and add simulator and voice hooks |
| 2026-12-22 | [`f0d94aa`](https://github.com/Pranav-Programmer/firsttry/commit/f0d94aade0d810209633d75ab7fdd5315c91e8b2) | feat(stage-4): build the accessible home hub and simulator controls |
| 2026-12-22 | [`6a072c1`](https://github.com/Pranav-Programmer/firsttry/commit/6a072c17a9758d69c7d666baefc4a62c7dab00af) | feat(phonepe): add UPI payment and scam-spotter lessons |
| 2026-12-22 | [`c7cbc68`](https://github.com/Pranav-Programmer/firsttry/commit/c7cbc6886129e830cd2123710e6253ee88a70dfd) | feat(sbi): teach balance checks, mini-statements and KYC scam safety |
| 2026-12-23 | [`9a0112a`](https://github.com/Pranav-Programmer/firsttry/commit/9a0112ab330916f82da2d4acc8e932338168f59e) | feat(blinkit): add grocery search, basket review and cash on delivery |
| 2026-12-23 | [`f01ff1a`](https://github.com/Pranav-Programmer/firsttry/commit/f01ff1aab9408c86ec37bf782ac0b2db3fcbab1a) | feat(whatsapp): practice family photo sharing and blocking and reporting spam |
| 2026-12-23 | [`50a0be0`](https://github.com/Pranav-Programmer/firsttry/commit/50a0be0a215e2636eaca36ce4834ef27a8431575) | docs(evidence): record four simulator commits and verification notes |
| 2026-12-23 | [`49b9693`](https://github.com/Pranav-Programmer/firsttry/commit/49b9693628a1d52fe1ca3c6a7b498ffe314cf113) | test(stages-6-7): validate lessons and harden bilingual simulator accessibility |
| 2026-12-23 | [`1d6e43e`](https://github.com/Pranav-Programmer/firsttry/commit/1d6e43e821e07fcc4974bd4bd462b3c73428d416) | docs(evidence): record stages 6 and 7 tests and accessibility review |
| 2026-12-23 | [`f6851de`](https://github.com/Pranav-Programmer/firsttry/commit/f6851de6ecff999c66b082adfc701ea9b0db3845) | chore(stage-8): add GitHub Actions CI, README, and final evidence pack · [CI run](https://github.com/Pranav-Programmer/firsttry/actions/runs/51141028874) |
| 2026-12-23 | [`67d4ab7`](https://github.com/Pranav-Programmer/firsttry/commit/67d4ab73d6ccf0a86b9198c68675db644ff1ea70) | Linked the Stage 8 CI run. This was the source revision deployed to Vercel. |

## 3. Verification record

### Vercel production verification · 23 December 2026

The Vercel CLI published revision `67d4ab7` to [firsttry-kappa.vercel.app](https://firsttry-kappa.vercel.app). Vercel reported deployment `dpl_2rYrVg1JpR7VFLy6LuHtNgSPYtHX` as ready. The hub and all four direct links returned HTTP 200 without sign-in or redirects. Each module displayed the practice disclaimer.

| Live module | Journey verified in English and Hindi | Safety challenge |
| --- | --- | --- |
| [PhonePe](https://firsttry-kappa.vercel.app/practice/phonepe) | Scan, ₹150 payment and dummy PIN | Declined the ₹5,000 collect request |
| [YONO SBI](https://firsttry-kappa.vercel.app/practice/sbi) | Dummy MPIN, balance, mini-statement and sign-out | Refused to share the OTP |
| [Blinkit](https://firsttry-kappa.vercel.app/practice/blinkit) | Search, basket, address and cash on delivery | Avoided the delivery fee link |
| [WhatsApp](https://firsttry-kappa.vercel.app/practice/whatsapp) | Photo sharing and spam reporting | Blocked a fake prize message |

**19 of 19 mobile tests passed** against the public alias. A temporary Playwright configuration set the base URL to production and disabled the local server. Chromium emulated touch at 390×844. The 16 journey cases covered Guided, Practice and Safety Challenge. Three additional cases checked hints, caption fallback and mocked speech controls.

The deployment used the CLI. Vercel could not connect the GitHub repository for automatic deployments. GitHub Actions continues to run verification on pushes and pull requests.

### Automated checks

- `npm run typecheck`, `npm run lint` and `npm run build` passed locally. The original foundation commit preceded the npm scripts.
- `npm run validate:lessons` checked all four JSON files. A temporary extra file with a missing step ID and voice script returned exit code 1 with both field paths.
- Vitest covered guided advancement, restart, the two-miss hint threshold, the 12-second timer, cleanup and scam feedback.
- Playwright ran against the production build in Chromium at 390×844 with touch emulation and 1280×900 on desktop. Both languages covered Guided, Practice and Safety Challenge. Desktop tests used Tab and Enter to reach lesson targets.
- The [workflow](../.github/workflows/ci.yml) runs on pushes and pull requests. It installs locked dependencies, checks types and lint, validates lessons, runs Vitest, builds the app, installs Chromium and Hindi fonts, then runs Playwright. It has read-only repository permissions.

### Review findings and fixes

| Finding | Change |
| --- | --- |
| Blinkit’s empty search placeholder measured 3.41:1. | Applied the secondary text color and checked the empty and populated states against 7:1. |
| WhatsApp’s photo button announced the image and the button label. | Hid duplicate artwork from assistive technology and checked the accessible name. |
| Keyboard focus could be lost on a mode change. | Restored focus to the heading and tested keyboard navigation. |
| PIN symbols gave little spoken feedback. An extra digit could produce an empty hint. | Announce counts, keep only the matched digit count and ignore extra digits on a complete keypad. |
| A radio button’s inner size excluded its border. The route announcer also matched keypad alerts. | Measure the full 48×48 CSS pixel target and scope alert assertions to the main lesson area. |

The audit also checks visible text at 18px or larger, horizontal overflow, the persistent practice disclaimer and axe accessibility rules. Automated checks cover browser semantics and simulated voice controls. Live screen readers, device pronunciation and physical phones still require verification.

## 4. Engineering decisions

- PhonePe uses a local QR illustration and a dummy keypad. The ₹5,000 scam prompt never opens a PIN entry screen.
- YONO SBI uses fictional transactions and a labeled KYC warning so learners can practice refusing an OTP request.
- Blinkit uses a ₹70 basket and a sample address. WhatsApp uses a bundled illustration and keeps spam reports local.
- The [agent guidelines](../AGENTS.md) evolved from the original stack and safety rules to include both repo skills, one shared schema, explicit voice scripts and keyboard and accessibility regression checks.
