# wanner.work/vite-starter

Vite + React with TanStack Router and Query, TSRS, and
[wanner.work rules](https://rules.wanner.work). The full-stack setup adds
Nitro, oRPC with Zod, Drizzle/PostgreSQL and Better Auth.

## Prompt for your coding agent

```text
Set up a new project from https://github.com/wanner-work/vite-starter.
Before making changes, ask me: Do you need a frontend with its own backend,
or just a frontend?
If I choose frontend only, follow "Frontend-only setup" in AGENTS.md and
verify that the app runs without a backend. Otherwise, keep the full stack
and follow the README setup.
```

## Getting started

Requires Node.js 22.22+ and pnpm. The full-stack setup also uses Docker Compose
for local PostgreSQL.

```bash
pnpx giget@latest gh:wanner-work/vite-starter ./vite-starter
cd vite-starter
pnpm install
```

### Frontend only

Follow the [frontend-only checklist](AGENTS.md#frontend-only-setup) to remove
Nitro, the database, auth and the server-dependent demo. Then run `pnpm dev`.
`pnpm build` produces a static site in `dist/`; no `.env` or database is
needed for the frontend-only starter.

### Frontend and backend

```bash
cp .env.example .env
printf 'BETTER_AUTH_SECRET=%s\n' "$(openssl rand -base64 32)" >> .env
pnpm db:up
pnpm db:migrate
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173). Use `pnpm build` and
`pnpm start` to run the full-stack production build locally.

## Testing

- `pnpm test` runs the Vitest code tests in `tests/unit/` without a running
  app or database. Use `pnpm test:watch` while editing.
- `pnpm test:e2e` runs Vitest's separate `e2e` project in `tests/e2e/`.
  The Playwright library drives Chromium against the production build.
  It needs Docker and no `.env`. Vitest installs Chromium if it is missing,
  starts the Compose `test-database` on port 54321, applies migrations,
  builds the app and serves it on port 4173. Afterwards it stops the app,
  and the database too if the run started it; the database keeps no data
  after it stops.
- Every E2E test records a Playwright trace. Traces of failed tests are kept
  in `test-results/traces/`, and the run ends by listing them. Open one with
  `pnpm exec playwright show-trace <file>`, or inspect it in the terminal
  with `pnpm exec playwright trace open <file>` followed by
  `pnpm exec playwright trace actions`. Each run deletes the traces of the
  previous one.
- Before every E2E test, the test database is emptied and seeded with
  `tests/constants/SEED_DATA.ts`, so tests never depend on each other.
- `pnpm db:seed:test` starts, migrates and seeds the test database by hand
  and leaves it running, for example to inspect the seeded state. Seeds and
  resets only ever target the test database, never the `DATABASE_URL` from
  `.env`.
- `pnpm test:all` runs both projects.

```text
tests/
  unit/              code tests, no app or database
  e2e/               browser tests
    setup/           start the app and database, reset before each test
    test.ts          test with a fresh browser page per test
  constants/         seed data, test database and app address
  methods/database/  start, migrate, reset and seed the test database
  methods/app/       build and serve the app for E2E tests
  methods/e2e/       shared browser steps such as signing in
  scripts/seed.ts    entry point for pnpm db:seed:test
```

See [AGENTS.md](AGENTS.md) and [CODESTYLE.md](CODESTYLE.md) for project conventions.
