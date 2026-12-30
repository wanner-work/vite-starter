# AGENTS.md

## Codestyle

Read and follow [CODESTYLE.md](CODESTYLE.md) before writing or changing code.

## Project layout

- Browser code lives in `client/`, server code in `server/`, and code or
  types used by both in `shared/`.
- Keep `shared/` independent of `client/` and `server/`, with no secrets or
  browser-only or server-only dependencies. `client/` may import only types
  from `server/`, such as the oRPC router type.
- Tests and their helpers live in `tests/`; see [Tests](#tests).

## Routing

- Use TanStack Router with file-based routing in `client/routes/`.
- `__root.tsx` defines the root layout; `index.tsx` is the home route.
- Keep route files thin: export the framework-required named `Route` using
  `createFileRoute`, and put page components in `client/components/` following
  CODESTYLE.md. Use `Outlet` in layouts for nested routes.
- Use TanStack Router's `Link` and navigation APIs for internal navigation.
- `client/main.tsx` creates and registers the typed router.
- The Vite plugin runs before the React plugin and enables automatic code
  splitting. `pnpm dev` and `pnpm build` regenerate `client/routeTree.gen.ts`.
- Commit the generated route tree, but never edit or format it manually.
  It is excluded from linting and formatting because it is generated code.
- After adding or renaming routes, run `pnpm build` before typechecking or
  linting so the generated route types are up to date.

## Server data

- Use TanStack Query for all server data consumed by the React app. Read with
  `useQuery` or `useSuspenseQuery` and write with `useMutation`, using the typed
  `queryOptions` and `mutationOptions` from `client/api/orpc.ts` for app data.
  Keep purely local UI state in React. Never fetch directly in a component
  or in `useEffect`.
- Share `queryOptions` factories in `client/methods/` across consumers. Include
  all inputs that affect the response in the query key. The oRPC integration
  derives the key from the procedure and its input and forwards cancellation.
  Pass the query's `signal` to `fetch` for other HTTP requests. Route loaders
  use `context.queryClient.ensureQueryData` with the same options.
- After a successful mutation, update or invalidate the affected cache entries.
  For apps with sign-in, clear or replace the query cache when the signed-in
  account changes.

## Server

- Nitro runs as a Vite plugin. Put HTTP handlers under `server/api/` and other
  Nitro routes under `server/routes/`. Keep handlers thin and keep
  server-only code and secrets out of `client/` and `shared/`.
- Implement app operations as oRPC v2 procedures in `server/procedures/`,
  one per file, with Zod validation for inputs and outputs. Register them in
  `server/router.ts`. Use dedicated HTTP routes for infrastructure and other
  protocols, such as the health check. `client/api/` holds the typed client and
  query integration; import the server router there as a type only.
- Use Drizzle and PostgreSQL for persistence. Keep schemas under
  `server/database/schema/` and commit migrations from `pnpm db:generate`.
  Apply them with `pnpm db:migrate` before starting a new deployment.
- Better Auth handles authentication under `/api/auth`. Keep its settings in
  `server/handlers/auth.ts` and its Drizzle tables in
  `server/database/schema/auth/`. Build private oRPC procedures on
  `server/procedures/authenticated.ts` and use the verified `context.user`
  for authorization and ownership checks.
- `pnpm build` creates `.output/`. Use `pnpm start` to run the built Node
  server locally.

## Checks

Before finishing code changes, run these checks:

- `pnpm lint` runs the shared rules with type-aware linting and TypeScript
  diagnostics via TSRS.
- `pnpm typecheck` checks the whole TypeScript project, including the
  generated route tree.
- `pnpm format:check` verifies formatting without changing files.
  Use `pnpm format` to apply formatting.
- `pnpm test` runs the code tests.

## Tests

Vitest is the only test runner. `vitest.config.ts` defines two projects:

- `unit` (`pnpm test`, `pnpm test:watch`) runs `tests/unit/**/*.test.{ts,tsx}`
  in Node without a server, database or browser. Test methods, query
  options and procedures there, and replace their dependencies with
  `vi.mock`. Mocks are reset before each test.
- `e2e` (`pnpm test:e2e`) runs `tests/e2e/**/*.test.ts` one at a time in
  Chromium through the Playwright library. Use it for flows across the UI,
  API and database. It needs Docker and no `.env`: the global setup installs
  Chromium if missing, starts the Compose `test-database` on port 54321,
  applies migrations, builds the app and serves it on port 4173.
- `pnpm test:all` runs both projects.

Layout:

```text
tests/
  unit/              code tests
  e2e/               browser tests
    setup/global.ts  starts the app and database for the run
    test.ts          test with database and page fixtures
  constants/         TEST_DATABASE, TEST_APP, TEST_RESULTS
  interfaces/        TestUser
  types/             TestDatabase
  methods/database/  start, migrate and clear the database, create test data
  methods/app/       build and serve the app
  methods/e2e/       shared browser steps such as signIn, trace report
```

- Follow CODESTYLE.md in `tests/` as well. Lint enforces the folder rules
  only in the file-kind folders such as `tests/methods/`,
  `tests/constants/`, `tests/interfaces/` and `tests/types/`, so put every
  shared helper, data object or shape there, never into test or setup
  files.
- Import client code with `@/`, as the client does, and server code and
  other test files with relative paths.
- E2E tests import `test` from `tests/e2e/test.ts` and use its `database`
  and `page` fixtures. The `page` also records the trace.
  Locate elements by role, label or text, as a user would. Wait with
  Playwright's `waitFor` and assert changing values with `expect.poll`.
- Every E2E test starts with an empty database: an automatic fixture
  empties all tables in the public schema, so new tables need no change.
  Each test creates only the data it needs through the `database` fixture,
  e.g. `const user = await createTestUser(database)`. There is no shared
  seed; never rely on data from another test.
- Add a factory in `tests/methods/database/` for each new kind of test data,
  such as `createTestUser` or `setTestCounter`. Insert with the Drizzle
  schemas from `server/database/schema/`, give every field a sensible
  default that is unique where the schema requires it, accept overrides as
  `Options`, and return what the test needs, such as credentials. Never
  point test data at `DATABASE_URL`.
- When an E2E test fails, read its trace before changing code. The run ends
  by listing the files in `test-results/traces/`. Open one with
  `pnpm exec playwright trace open <file>` and inspect it with the `trace`
  subcommands of `pnpm exec playwright`: `summary`, `actions`, `errors`,
  `requests`, `console` and `snapshot <id>`. Run `trace close` when done.
- When the server needs a new environment variable, add a test value in
  `tests/methods/app/startTestApp.ts`.
- Run `pnpm test:e2e` after changes that affect the app's behaviour.

## Commits

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):
one line, `type(scope)?: description` in lowercase English imperative, e.g.
`feat: add a hero intro`, `fix(hero): hide the cursor sooner`,
`docs: update the readme`. Use `!` after the type for breaking changes.

## Frontend-only setup

When setting up a new project from this template, confirm whether it needs
its own backend. For a frontend-only project, simplify the new copy before
adding features:

1. Keep `client/` to preserve the existing Vite, Router and TypeScript paths.
   Replace the login and PostgreSQL-backed counter in
   `client/components/Application.tsx` with the project's frontend. Remove
   the unused auth and counter components, the auth session query in
   `client/methods/auth/`, and the Better Auth and oRPC clients in `client/api/`.
2. Remove the `nitro/vite` import and plugin from `vite.config.ts`. Remove
   `server/`, `docker-compose.yml` and `drizzle.config.ts`. Remove stale
   backend entries from `tsconfig.json` and the lint and format ignore
   lists, keeping the generated route tree excluded.
3. Remove the `start` and `db:*` scripts and the backend `.env.example`
   entries (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `BETTER_AUTH_URL`,
   `BETTER_AUTH_SECRET` and `PORT`). Remove the unused backend dependencies
   so pnpm updates the lockfile:

   ```bash
   pnpm remove nitro @orpc/client @orpc/server @orpc/tanstack-query \
     better-auth @better-auth/drizzle-adapter drizzle-orm drizzle-kit postgres
   ```

   Keep TanStack Query if the frontend calls an external API. If it is unused,
   remove its provider and router context before removing the package. Keep
   Zod if the frontend uses it for validation.

4. Keep the React, Vite, TanStack Router and wanner.work rules setup. Update
   the new project's docs for frontend-only setup. Verify that `pnpm dev`
   works without Docker or backend environment variables, and that
   `pnpm build` generates `dist/`. Run the [checks above](#checks) and use
   `pnpm preview` to check the static build locally.

5. Replace the backend-specific examples in `tests/unit/` and `tests/e2e/`
   with tests for the new frontend. Remove `tests/methods/database/`,
   `tests/methods/e2e/signIn.ts`, `tests/interfaces/TestUser.ts`,
   `tests/types/TestDatabase.ts`, `tests/constants/TEST_DATABASE.ts`, the
   database fixtures in `tests/e2e/test.ts` and the database steps in
   `tests/e2e/setup/global.ts`. In
   `tests/methods/app/startTestApp.ts`, start
   `pnpm preview --host 127.0.0.1 --port 4173` without backend environment
   overrides and wait for the app root. Verify both
   `pnpm test` and `pnpm test:e2e` without Docker.
