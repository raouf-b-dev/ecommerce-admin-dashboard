# ecommerce-admin-dashboard

Operator SPA for `ecommerce-store-api`. Vite, React 19, TypeScript (strict), React Router data router, TanStack Query and Table, React Hook Form + Zod, Tailwind v4 (OKLCH tokens in `src/index.css`) + shadcn-style primitives, `openapi-fetch` client. Vitest + Testing Library, Playwright. Node.js 24 or newer (recommended: `.nvmrc`, currently 26). npm is pinned to 12.2.1 through `devEngines.packageManager` in `package.json` because no Node release bundles npm 12 yet; another npm version fails with `EBADDEVENGINES`, so run `npm install -g npm@12.2.1` first. Never use abbreviated or unknown npm flags (npm 12 rejects them).

## Verify

`npm run verify` is the full gate, run once right before the merge into `develop`, in place of `check:agent` and never on top of it (lint, typecheck, unit tests, and build). Do not run it in this chat unless the user asks. Do not run `test:e2e` or a build here either. The log stays in the transcript and every later step re-reads it.

In this chat a passing command is one line. A failing command is the error block only. While iterating: `npx agent-run -- npx vitest run <path> --reporter=minimal`. Once before you stop: `npm run check:agent`. It covers uncommitted files and commits on this branch since `develop`, or since the `epic/*` branch it was cut from. More than 30 changed code files run the whole unit suite. A docs-only diff skips the suite. Playwright (`npm run test:e2e`) needs a seeded live API: run it only when the user asks, and only for the critical path, keyboard, or a11y behavior.

`check:agent: ok` means those commands ran and passed. `check:agent: skipped` means nothing was proven (nothing to check). Do not run `npm test`, `npm run verify`, `test:e2e`, or a build directly.

In your final message give: what changed, the `check:agent:` line, and open risks or assumptions. Name `npm run verify` as the command the user runs. Do not paste a green log.

## Never

1. Use `as` assertions (except `as const`), `any`, or `@ts-ignore`. Narrow with type guards, Zod, annotations, and `satisfies` (tests: `write-tests` skill). `eslint-suppressions.json` is a frozen baseline of older violations: never add entries. After fixing one run `npm run lint:prune`; `npm run lint:fix` exits 2 when it fixes a baselined violation, so run `lint:prune` then too. Avoid new `!` non-null assertions (not lint-enforced).
2. Write em or en dashes, curly quotes, or the ellipsis character in code, comments, or docs. Use ASCII (`-`, `'`, `"`, `...`); `docs/ai/CONVENTIONS.md` section 19.
3. Put domain rules in the SPA or work around a wrong API contract here: guards and disabled buttons are UX only, and the fix goes in `ecommerce-store-api` (CONVENTIONS section 1).
4. Call the API outside the generated client wrappers (`src/lib/api/client.ts`), or match English error messages: use API `code` values and `src/lib/api/parse-api-error.ts`.
5. Break the layout rules in CONVENTIONS section 2 and 7: `lib/` importing `features/` (ESLint enforces it), barrel `index.ts` files, API calls in pages or components, mutations that skip `lists()` and `detail(id)` invalidation.
6. Store tokens outside memory or put secrets in `VITE_*` variables. Browser env is public.
7. Import `@/lib/mock/*` outside the allowed touchpoints (CONVENTIONS section 15).
8. Ship a behavior change without co-located specs for success, error, and permission paths.
9. Run without explicit user approval: `git push`, `npm publish`, or anything that changes CI or production config. Never edit an accepted ADR body.

Stop and ask when auth or session behavior, API contract meaning, or data integrity is unclear.

## Load only when

Skills are folders `.agents/skills/<name>/SKILL.md`. Open the file when its row applies, even if your tool does not discover skills itself.

| When you are | Load |
| --- | --- |
| Writing or fixing tests, or removing `as`/`any` from a spec | `.agents/skills/write-tests/SKILL.md` |
| Adding a feature, page, hook, API wrapper, form, or table | `.agents/skills/add-feature/SKILL.md` |
| Writing docs, ADRs, or ROADMAP entries | `.agents/skills/write-docs/SKILL.md` |
| Needing layout, routing, auth, Query, error, or mock rules | `docs/ai/CONVENTIONS.md` |
| Reviewing against known bad patterns | `docs/ai/ANTI-PATTERNS.md` |
| Looking for where something lives | `docs/ai/CODE-MAP.md` |
| Calling or changing an API endpoint | `docs/API-INTEGRATION.md` |
| Touching tokens, cookies, env vars, or auth flows | `SECURITY.md`, `docs/architecture/ARCHITECTURE.md` |
| Running or changing Playwright | `e2e/README.md` |

Never load `docs/ROADMAP.md` in full; `rg` for the phase. Other `docs/` files are human reference: open one only when its area is the task.
