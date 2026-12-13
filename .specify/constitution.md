# Nx React and NestJS Workspace Constitution

## Principles

1. **Keep the workspace reproducible.** Use the pinned Node and pnpm versions.
   Install with `pnpm install --frozen-lockfile`. Obtain approval before adding,
   removing or upgrading dependencies or changing the lockfile. Review manifest
   and lockfile changes together.
2. **Work test-first.** Write and run a failing test for new behavior before
   implementation. Use Vitest for units, Supertest for the HTTP boundary and
   Playwright for running applications. Keep tests deterministic and limit
   network calls during tests to loopback.
3. **Respect project boundaries.** The web app consumes the API over HTTP.
   Keep Nest internals in the API and React internals in the web app. Put
   end-to-end tests in the corresponding E2E projects.
4. **Keep quality gates effective.** Preserve strict types, warning-free lint
   and reproducible formatting. Run `pnpm check` during development and
   `pnpm verify` for changes ready for review. Each app must maintain at least
   85% branch coverage with source-level evidence.
5. **Minimize prerequisites.** Prefer official Nx generators and existing
   patterns when adding projects. Keep secrets out of the repo and document
   commands and interface changes with their implementation.

## Governance

Apply these principles in code review. Record and review proposed amendments
with the related engineering changes.
