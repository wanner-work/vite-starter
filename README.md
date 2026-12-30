# wanner.work/vite-starter

Starter template for a client-rendered React app with a Nitro server.

It includes:

- TypeScript 7.1 via [TSRS](https://oxc.rs/docs/guide/usage/typechecker.html)
- Vite 8 with Nitro for the API and production server
- React with the React Compiler and [TanStack Redact](https://tanstack.com/redact/latest)
- TanStack Router with file-based routing and automatic code splitting
- TanStack Query and oRPC v2 with Zod validation
- PostgreSQL with Drizzle ORM and Drizzle Kit migrations
- Better Auth for email/password accounts and PostgreSQL-backed sessions
- Oxlint, Oxfmt and [@shadcn/lint](https://github.com/shadcn-ui/lint)

## Getting started

Requires Node.js 22.22.0 or newer, pnpm and Docker Compose for local PostgreSQL.
Create a project with [giget](https://github.com/unjs/giget):

```bash
pnpx giget@latest gh:wanner-work/vite-starter ./vite-starter
cd vite-starter
pnpm install
cp .env.example .env
printf 'BETTER_AUTH_SECRET=%s\n' "$(openssl rand -base64 32)" >> .env
pnpm db:up
pnpm db:migrate
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173). If you already have a
PostgreSQL database, set `DATABASE_URL` in `.env` and skip `pnpm db:up`.
Run `pnpm build` followed by `pnpm start` to run the production build locally.

## Good to know

### Project layout

`client/` holds the browser app. `server/` holds Nitro, the API and the
database schema and migrations. Add `shared/` when both sides need the same
code or types. Use the same file-kind and domain structure in all three;
see [CODESTYLE.md](CODESTYLE.md).

### Routing

Routes live in `client/routes/`. Add a route file exporting `Route` via
`createFileRoute` and keep its page component in `client/components/`.
`pnpm dev` and `pnpm build` regenerate `client/routeTree.gen.ts`; commit the
generated file. See [AGENTS.md](AGENTS.md) for routing conventions.

### Server data

Nitro serves oRPC under `/rpc`. Define procedures with Zod in
`server/procedures/`, register them in `server/router.ts` and use
`client/api/orpc.ts` for typed TanStack Query options.
The demo counter is shared between signed-in accounts and persists in
PostgreSQL. `/api/health` works independently of the database.

### Authentication

Better Auth runs under `/api/auth`. The demo supports open registration with
email and password, without email verification. Protected oRPC procedures use
`server/procedures/authenticated.ts` to check the session on the server.
Set `BETTER_AUTH_URL` to the app's public origin and use a separate
`BETTER_AUTH_SECRET` for each environment.

### Database

- `pnpm db:up` starts local PostgreSQL on `127.0.0.1:54320`; `pnpm db:down`
  stops it and keeps the data.
- Change the schema in `server/database/schema/`, run `pnpm db:generate`,
  and commit the generated files in `server/database/migrations/`.
- Run `pnpm db:migrate` before starting the app with a new or changed schema.
  It uses `DATABASE_URL_UNPOOLED` if set, otherwise `DATABASE_URL`.
  `pnpm db:studio` opens Drizzle Studio.

### Checks

`pnpm lint` runs Oxlint with type-aware rules and TypeScript diagnostics via
TSRS. `pnpm typecheck` checks the whole TypeScript project separately.
`pnpm format:check` checks formatting.

### JetBrains IDEs

Install the [Oxc in JetBrains Marketplace](https://plugins.jetbrains.com/plugin/27061-oxc) to get support for Oxlint and
Oxfmt in JetBrains IDEs and enable the auto format on save feature.
