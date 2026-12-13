# Nx React and NestJS workspace

A minimal fullstack health check. `apps/web` is a React SPA built with Vite
and React Router. `apps/api` is a NestJS service using the Fastify adapter. `web-e2e` and `api-e2e`
verify the built applications and their HTTP boundary with Playwright.

## Get started

Use Node.js 24.22.3 LTS from `.nvmrc` and pnpm 11.5.1 from `package.json`.
With Node's Corepack enabled, it selects this pnpm version for the workspace.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm dev
```

On Linux, use `pnpm exec playwright install --with-deps chromium` to provision
Chromium's system libraries on a fresh machine. The coverage targets use
standard POSIX `grep`. Tests use loopback and need no
configured accounts or services.

Open http://127.0.0.1:4200. The page starts with “Checking API…” and changes to
“Healthy” when `GET /api/health` returns HTTP 200 with `{"status":"ok"}`. A failed
request shows “API unavailable.” The API is also available directly at
http://127.0.0.1:3000/api/health.

Both Vite dev and preview proxy the relative `/api` path to
`http://127.0.0.1:3000`. Set `PORT` for the API and `API_ORIGIN` for the
frontend to use a different backend port. The API binds to `127.0.0.1` by
default and accepts a `HOST` override. The web app can start on its own and
displays the unavailable state until a backend is reachable and the page reloads.

## Commands

| Command                 | What it runs                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------- |
| `pnpm dev`              | Start both applications in watch mode.                                                    |
| `pnpm dev:web`          | Start Vite on port 4200.                                                                  |
| `pnpm dev:api`          | Start NestJS on port 3000 by default.                                                     |
| `pnpm build`            | Build both apps to their own `dist/` directories.                                         |
| `pnpm lint`             | Check all four projects with ESLint and fail on warnings.                                 |
| `pnpm typecheck`        | Check project TypeScript configurations without bundling.                                 |
| `pnpm format`           | Apply Prettier formatting.                                                                |
| `pnpm format:check`     | Check formatting without modifying files.                                                 |
| `pnpm test`             | Run both Vitest unit suites once.                                                         |
| `pnpm test:watch`       | Watch both Vitest unit suites.                                                            |
| `pnpm test:coverage`    | Run both unit suites and validate source-mapped LCOV and the 85% branch gate in each app. |
| `pnpm test:integration` | Run Supertest against a Nest HTTP listener on an ephemeral port.                          |
| `pnpm e2e`              | Run Playwright Chromium and API suites, including automatic server startup and teardown.  |
| `pnpm e2e:ui`           | Open the browser suite in Playwright UI mode.                                             |
| `pnpm check`            | Run format check, lint, typecheck and unit tests.                                         |
| `pnpm verify`           | Run check, build, coverage, integration and E2E.                                          |

The two Nx `test-coverage` targets run Vitest’s per-app branch gate and
require a hit in each generated LCOV report. Reports are in
`coverage/apps/<app>/lcov.info`. Playwright diagnostics
are in each E2E project's `test-output/playwright/`. The E2E jobs reserve
ports 4310 and 3310 for web and its API, and 3311 for standalone API tests.
Set `E2E_WEB_PORT`, `E2E_WEB_API_PORT` and `E2E_API_PORT` to avoid local conflicts.

Write a failing test before implementing new behavior. Keep the two apps
independent across the HTTP boundary and require approval for dependency or
lockfile changes. See the [workspace instructions](AGENTS.md) and
[constitution](.specify/constitution.md).
