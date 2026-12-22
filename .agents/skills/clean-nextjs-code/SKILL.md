---
name: clean-nextjs-code
description: Implement and review FirstTry Next.js code, lesson data and pre-commit checks.
---

- Use the Next.js App Router and strict TypeScript. Allow zero explicit or implicit `any`. Narrow unknown inputs before use.
- Keep every component under 150 lines. Move stateful behavior into src/hooks/ and reusable logic into src/lib/. Use server components by default and limit client boundaries to interactive features.
- Store every simulator lesson as typed JSON in src/data/lessons/. Validate every file with Zod in src/lib/schemas/lesson.ts before use. Infer the lesson type from the schema. Include English and Hindi instructions and hints. Match every target to both data-target-id and data-testid.
- Before every commit run `npm run typecheck && npm run lint` from the repo root. Fix failures and rerun both checks before committing.
