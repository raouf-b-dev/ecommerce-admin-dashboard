# Security

Security baseline for this admin SPA. The API remains the authority for authn/authz and domain rules.

## Secrets and config

- Never commit `.env`, `.secrets`, or files with real / production credentials.
- `VITE_*` values are exposed to the browser. Never put API secrets, private keys, or long-lived credentials in Vite env vars.
- Published local demo seed passwords may live in `.secrets.example` (and a gitignored `.secrets` copy) for Playwright. Do not put production operator credentials in the repo.

## Trust boundaries

- The browser is untrusted. Permission-aware nav is UX only; the API enforces every mutation and read.
- Do not bypass IDOR or RBAC in the client. A hidden button is not a security control.
- Map API errors to UI carefully. Prefer structured error fields; do not inject raw HTML from responses.

## Auth session

- Follow the API OpenAPI auth contract (cookies and/or bearer as documented).
- Prefer httpOnly, Secure cookies when available. Avoid `localStorage` for refresh/access tokens unless required and documented.
- On `401`, clear session UX and return to login. On `403`, show forbidden without retry loops that hammer the API.

## Admin-specific

- Assume XSS in the admin UI is high impact (operators have elevated privileges). Sanitize/escape user and API-derived strings in the DOM.
- Concurrent edits: honor API `409` / OCC instead of overwriting silently.

## Dependencies and supply chain

- Keep dependencies updated. Dependency Review blocks pull requests that add or change a dependency with a high or critical advisory. The full `npm audit --omit=dev --audit-level=high` runs weekly and on pull requests into `master`. Dependabot opens grouped PRs, weekly for npm and monthly for GitHub Actions (see [`.github/dependabot.yml`](.github/dependabot.yml)).
- CodeQL scans the TypeScript sources and the workflows on pushes and PRs into `master` and `develop`, and weekly ([`.github/workflows/codeql.yml`](.github/workflows/codeql.yml)). Findings show under Security > Code scanning; no required check depends on it.
- Prefer an OpenAPI-generated client so request shapes stay aligned with the server.

## Reporting a vulnerability

**Please do NOT open a public GitHub issue for security vulnerabilities.**

If you discover a security vulnerability in this admin UI or its handling of the API:

1. **Email**: [rbdz@hotmail.fr](mailto:rbdz@hotmail.fr)
2. **Subject**: `[SECURITY] ecommerce-admin-dashboard: Brief description`
3. **Include**: description, steps to reproduce, potential impact, suggested fix (if any)

You can also use GitHub **Private vulnerability reporting** on this repository when exploit detail is sensitive.

### Response timeline

- **Acknowledgment**: Within 48 hours
- **Initial assessment**: Within 5 business days
- **Fix or mitigation**: Dependent on severity
