---
name: human-ui-design
description: Design and review FirstTry hub and simulator screens for familiar mobile behavior and senior accessibility.
---

Use traditional mobile controls, plain language and clear grouping. Avoid generic AI styling.

- Ban decorative gradients, glowing blobs, emoji icons, nested cards and hover-only interactions. Never use glassmorphism or backdrop blur on functional screens.
- Align padding, margins and gaps to an 8px grid. Allow at most one primary call to action per screen. Use only normal (400) and semibold (600) weights.
- Keep the hub warm and neutral with #F8FAFC background and #0F172A text. Scope each brand palette to its simulator only. Use purple for PhonePe, blue for YONO SBI, yellow for Blinkit and green for WhatsApp.
- Give each simulator a fixed top bar, independently scrollable body and fixed bottom navigation. Keep the practice banner visible. Ensure the bars never hide content or focused controls.
- Provide at least 48x48 CSS pixels per tap target and at least 18px for body text. Pair clean lucide-react SVG icons with visible text labels. Never convey meaning through color alone.
- Verify at least 7:1 foreground contrast in each state. Check touch and keyboard access, visible focus and English and Hindi text wrapping on narrow screens.
