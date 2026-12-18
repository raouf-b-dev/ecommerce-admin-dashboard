# ADR-0009: Node.js Runtime Floor vs Recommended LTS

- **Status**: Accepted
- **Date**: 2026-12-18
- **Deciders**: Engineering Core Team
- **Context**: `devEngines.runtime` required `>=26.0.0` with `onFail: "error"`, so Node 24, still an LTS line, could not run any npm script in this repo, and Dependabot's vulnerability auditor, which runs npm on Node 24, failed on transitive security updates
- **Related**: `ecommerce-store-api` ADR-0010 (the same policy for the API)

---

## 1. Context & Problem Statement

One setting served two purposes: the newest LTS we recommend and the oldest runtime we support. Pinning it to the newest LTS rejected every machine on Node 24, which upstream still supports. Dependabot's vulnerability auditor was one of them, so security updates for transitive dependencies failed.

## 2. Decision Outcomes

### Decision 1: The supported floor is Node 24

`engines.node` and `devEngines.runtime.version` are `>=24.0.0`, with `devEngines.runtime.onFail: "error"`. Node 24 must run `npm ci`, `npm run check:agent`, `npm run verify` and the build.

### Decision 2: `.nvmrc` and the Docker image are the recommended runtime

They may pin a newer LTS (26 today). CI and production images use it.

### Decision 3: Raising the floor needs a new ADR

Moving the floor to 26 or later supersedes this ADR, and updates `engines.node`, `devEngines.runtime.version` and the docs that cite the floor in one PR. Bumping `.nvmrc` or the image alone does not need one.

## 3. Alternatives Considered

- **Keep the floor at 26 and set `devEngines.runtime.onFail: "warn"`, checking the floor in CI.** Rejected: contributors on Node 24 would see a warning on every command for a runtime we can support, and the floor would be enforced in two places.
- **Floor always equals `.nvmrc`.** Rejected: every LTS bump would lock out machines still on the previous LTS.

## 4. Consequences

- Node 24 works locally. CI runs only the `.nvmrc` major, so code must not use APIs that exist only in newer Node majors.
- When Node 24 reaches end of life, raise the floor with a new ADR.
