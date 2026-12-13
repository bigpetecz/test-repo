# Workspace instructions

Use Node and pnpm from `.nvmrc` and `package.json`. Install with
`pnpm install --frozen-lockfile`. Request approval before changing dependencies
or the lockfile. Keep all Nx packages on the same release.

- `apps/web` is the React and Vite frontend. It calls `/api/health` through the
  same-origin proxy. Keep API internals out of the frontend.
- `apps/api` is the NestJS backend with Fastify and owns the HTTP contract. Keep React
  internals out of the backend.
- `apps/web-e2e` and `apps/api-e2e` run Playwright against real local processes.
  Unit tests use Vitest. API integration tests use Supertest.
- Write a failing test before implementing behavior. Run the smallest relevant
  Nx target while working. Use `pnpm check` for a quick local check and
  `pnpm verify` for the full check before review.
- Keep checks finite except the documented dev, watch and E2E UI commands.
  Preserve strict TypeScript, warning-free ESLint and both coverage gates.
- Use deterministic fixtures and loopback in tests. Provision Chromium with
  `pnpm exec playwright install chromium`. Keep secrets out of source control.

See the [README](README.md) for all commands and
[the constitution](.specify/constitution.md) for workspace engineering rules.
