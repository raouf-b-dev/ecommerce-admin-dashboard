# Audit: Tailwind v4 OKLCH token SoT, semantic primitives, and RTL readiness (ecommerce-admin-dashboard)

Date: 2026-12-16
Repos: `raouf-b-dev/ecommerce-admin-dashboard` at `6b428f6` (`develop`)
Method: Cross-repository UI architecture audit comparing `ecommerce-admin-dashboard`, `ecommerce-store-web`, and `tijara-desktop`.

Verdict: **Strong accessibility plumbing and table-first layout grammar, undermined by Tailwind v3 HSL token drift, domain-coupled badge primitives, physical CSS directional classes, and hard-coded English primitive copy.**

## Request

Harmonize design tokens on Tailwind v4 OKLCH, decouple shared UI primitives from domain models, make layouts and keyboard navigation RTL-safe, and externalize hard-coded English strings from shared layout and feedback primitives.

## Decisions locked

| Id | Decision |
| :--- | :--- |
| D1 | Migrate `ecommerce-admin-dashboard` from Tailwind v3.4 bare HSL (`tailwind.config.js`) to Tailwind v4 CSS-first `@theme inline` OKLCH tokens matching `ecommerce-store-web` and `tijara-desktop`. |
| D2 | Keep `ui/status-badge.tsx` purely semantic (`neutral`, `primary`, `positive`, `warning`, `negative`, `info`) and move order/product/user/inventory status mapping into feature modules. |
| D3 | Replace physical directional utilities (`border-r`, `left-4`, `text-left`, `ml-*`, `mr-*`) with CSS logical properties (`border-e`, `start-4`, `text-start`, `ms-*`, `me-*`) and make `SegmentedControl` arrow keys RTL-aware. |
| D4 | Externalize hard-coded English text inside layout and feedback primitives into configurable props with clean defaults, verified by Playwright RTL and `@axe-core/playwright`. |

## Findings

| Id | Sev | Verdict | Title | Stage |
| :--- | :--- | :--- | :--- | :--- |
| EAD-1 | Medium | Confirmed | Styling uses Tailwind v3.4 HSL channels while storefront and Tijara use Tailwind v4 OKLCH | Stage 1 |
| EAD-2 | Medium | Confirmed | ui/status-badge.tsx couples a shared UI primitive to four domain unions | Stage 1 |
| EAD-3 | Medium | Confirmed | Physical CSS properties and LTR-only SegmentedControl arrow keys break RTL | Stage 2 |
| EAD-4 | Low | Confirmed | Shared layout and feedback primitives hardcode English strings | Stage 2 |

## Milestone plan

- `Stage 1: Canonical Tailwind v4 and OKLCH token alignment`
- `Stage 2: RTL-safe logical CSS and externalized primitive copy`

## Out of scope

- Extracting a separate npm package across React repos (keep parity cleanly via shared token contract and component discipline first).
- Tijara API/Desktop work (tracked in `tijara-api` and `tijara-desktop`).
