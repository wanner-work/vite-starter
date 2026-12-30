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

See [AGENTS.md](AGENTS.md) and [CODESTYLE.md](CODESTYLE.md) for project conventions.
