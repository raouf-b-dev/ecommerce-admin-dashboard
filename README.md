# E-commerce Admin Dashboard

<p align="center">
  <a href="https://github.com/raouf-b-dev/ecommerce-admin-dashboard/actions"><img src="https://github.com/raouf-b-dev/ecommerce-admin-dashboard/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black" alt="React"></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"></a>
  <a href="https://tanstack.com/query"><img src="https://img.shields.io/badge/TanStack-Query-FF4154?style=flat&logo=react-query&logoColor=white" alt="TanStack Query"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License"></a>
</p>

> Admin UI for the [E-commerce Store API](https://github.com/raouf-b-dev/ecommerce-store-api). Operators manage catalog, stock, orders, and access. Business rules stay in the API.

<p align="center">
  <img src="docs/assets/dashboard-walkthrough.webp" alt="Admin dashboard walkthrough" width="800" />
</p>

## What this is

A Vite + React operator console. Screens are typed from the API OpenAPI spec: dashboard, products, categories, inventory, orders, users, and roles.

The UI hides nav or shows a forbidden page when a permission is missing. Authorization still happens on the API. There is no BFF.

Payments use a mock adapter behind a swappable hexagonal port. `npm run dev:mock` is for UI work; Playwright still needs a live API. Full local stack: [ecommerce-platform](https://github.com/raouf-b-dev/ecommerce-platform).

## Demo

Run the full stack locally with the [ecommerce-platform](https://github.com/raouf-b-dev/ecommerce-platform) repo (`docker compose up`). A hosted public demo is in progress (viewer-only when live).

Sign-in accounts for a local run: [platform README](https://github.com/raouf-b-dev/ecommerce-platform#local-demo-sign-in-demo_read_onlyfalse). Seed env keys: [API SEEDING.md](https://github.com/raouf-b-dev/ecommerce-store-api/blob/develop/docs/development/SEEDING.md).

## Quick start

Supports Node.js 24 or newer (recommended: `.nvmrc`, currently 26) with npm 12 (pinned in `package.json` `devEngines.packageManager`; install it with `npm install -g npm@12.2.1`).

```bash
git clone https://github.com/raouf-b-dev/ecommerce-admin-dashboard.git
cd ecommerce-admin-dashboard
npm install
npm run env:init
```

### Without the API

MSW. No Docker, Postgres, Redis, or API process.

```bash
npm run dev:mock
```

Open `http://localhost:5174` and use **Demo 1-Click Login**. Mock data resets on full reload.

### Against a local API

Needs a running [ecommerce-store-api](https://github.com/raouf-b-dev/ecommerce-store-api) (default `http://localhost:3000`).

```bash
npm run dev
```

Open `http://localhost:5174`. Sign in with a seeded administrator from the API [seeding guide](https://github.com/raouf-b-dev/ecommerce-store-api/blob/master/docs/development/SEEDING.md). The first login requires a password change.

After the API contract changes, run `npm run api:generate` while the API is up.

### Docker image (GHCR)

Published as `ghcr.io/raouf-b-dev/ecommerce-admin-dashboard` on pushes to `master` and on `v*` tags (linux/amd64 and linux/arm64). The container listens on **8080** and requires `API_BASE_URL` at start (absolute `http://` or `https://` origin the browser will call).

```bash
docker pull ghcr.io/raouf-b-dev/ecommerce-admin-dashboard:0.9.0
docker run --rm -p 8080:8080 -e API_BASE_URL=http://localhost:3000 ghcr.io/raouf-b-dev/ecommerce-admin-dashboard:0.9.0
```

Error tracking with Sentry is off by default. Set `SENTRY_DSN` (and optionally `SENTRY_ENVIRONMENT` and `SENTRY_RELEASE`) on the container, or `VITE_SENTRY_DSN` at build time, to report render and unhandled errors. Events carry the stack and the page path only; headers, cookies, query strings and user data stay out ([`src/lib/error-tracking.ts`](src/lib/error-tracking.ts)). Without a DSN the SDK is never downloaded.

For the full stack (API, Postgres, Redis, storefront), use [ecommerce-platform](https://github.com/raouf-b-dev/ecommerce-platform).

## Screenshots

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/screenshot-dashboard-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/screenshot-dashboard-light.png">
    <img alt="Dashboard" src="docs/assets/screenshot-dashboard-dark.png" width="800" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/screenshot-inventory-detail-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/screenshot-inventory-detail-light.png">
    <img alt="Inventory" src="docs/assets/screenshot-inventory-detail-dark.png" width="800" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/screenshot-rbac-matrix-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/screenshot-rbac-matrix-light.png">
    <img alt="Roles and permissions" src="docs/assets/screenshot-rbac-matrix-dark.png" width="800" />
  </picture>
</p>

## Where to look

| Topic | Path |
| :---- | :--- |
| OpenAPI client and silent refresh | [`src/lib/api/client.ts`](src/lib/api/client.ts) |
| Session and permission chrome | [`src/lib/auth/auth-context.tsx`](src/lib/auth/auth-context.tsx) |
| Role permission editor | [`src/features/roles/components/edit-role-dialog.tsx`](src/features/roles/components/edit-role-dialog.tsx) |

Checkout SAGA, inventory locks, and module boundaries: [ecommerce-store-api](https://github.com/raouf-b-dev/ecommerce-store-api).

## Architecture

Browser → Vite SPA (React Router) → versioned HTTP API.

- Access token in memory; refresh cookie is HttpOnly.
- Permissions come from the API session. The UI hides chrome; it does not grant access.
- Lists and mutations use TanStack Query and the generated OpenAPI client.
- `dev:mock` is an in-browser MSW replica of those same HTTP contracts.

Longer write-up: [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md).

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e    # live API; see e2e/README.md
```

PR CI runs one Verify job (lint, typecheck, unit tests, build) and Dependency Review; docs-only PRs run only the prose lint. Playwright runs on PRs into `main`/`master` and on `workflow_dispatch`. Push to those branches and feature PRs into `develop` skip Playwright. The full `npm audit` runs weekly and on PRs into `master`.

## Stack

Vite, React 19, TypeScript, Tailwind + shadcn/ui, TanStack Query, TanStack Table, React Hook Form + Zod, Recharts, Socket.IO, `openapi-fetch`, Vitest, Playwright.

## Docs

[`CHANGELOG.md`](CHANGELOG.md) · [`docs/README.md`](docs/README.md) · [`CONTRIBUTING.md`](CONTRIBUTING.md) · [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) · [`SECURITY.md`](SECURITY.md) · [`docs/API-INTEGRATION.md`](docs/API-INTEGRATION.md) · [ADRs](docs/architecture/adr/README.md)

## Related repositories

| Repository | Role |
| :-- | :-- |
| [`ecommerce-store-api`](https://github.com/raouf-b-dev/ecommerce-store-api) | Backend API |
| [`ecommerce-store-web`](https://github.com/raouf-b-dev/ecommerce-store-web) | Customer storefront |

Each repository runs independently. Clone companions from the table when you need a full local stack.

```
src/
├── app/          # router, navigation
├── features/     # auth, products, orders, dashboard, ...
├── components/   # shell, theme, shared UI
└── lib/          # OpenAPI client, auth, WebSocket
```

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Please follow the [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE)

Built by [Abderaouf Bouzerara](https://github.com/raouf-b-dev) · [Issues](https://github.com/raouf-b-dev/ecommerce-admin-dashboard/issues)
