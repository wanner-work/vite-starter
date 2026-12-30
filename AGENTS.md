# AGENTS.md

## Codestyle

Read and follow CODESTYLE.md before writing or changing code.

## Project layout

- This starter uses the split source tree from `CODESTYLE.md`: browser code
  in `client/` and server code in `server/`. A frontend-only copy can keep
  `client/` to preserve the existing Vite, Router and TypeScript paths.
- Add `shared/` only when both sides need the same code or types. Follow the
  same file-kind and domain structure as in `client/` and `server/`, for
  example `shared/methods/dates/formatDate.ts`.
- Keep `shared/` independent of `client/` and `server/`, with no secrets or
  browser-only or server-only dependencies. `client/` may import only types
  from `server/`, such as the oRPC router type.

## Frontend-only setup

When setting up a new project from this template, confirm whether it needs
its own backend. For a frontend-only project, simplify the new copy before
adding features:

1. Replace the login and PostgreSQL-backed counter in
   `client/components/Application.tsx` with the project's frontend. Remove
   the unused auth and counter components, the auth session query in
   `client/methods/auth/`, and the Better Auth and oRPC clients in `client/api/`.
2. Remove the `nitro/vite` import and plugin from `vite.config.ts`. Remove
   `server/`, `docker-compose.yml` and `drizzle.config.ts` from the new copy.
   Remove their entries from `tsconfig.json` and the lint and format ignore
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
   the new project's docs to describe its frontend-only setup. Verify that
   `pnpm dev` works without Docker or backend environment variables, and that
   `pnpm build` generates `dist/`. Run `pnpm lint`, `pnpm typecheck` and
   `pnpm format:check`. Use `pnpm preview` to check the static build locally.

## Commits

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):
one line, `type(scope)?: description` in lowercase English imperative, e.g.
`feat: add a hero intro`, `fix(hero): hide the cursor sooner`,
`docs: update the readme`. Use `!` after the type for breaking changes.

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

- `pnpm lint` uses the shared rules' type-aware linting and TypeScript
  diagnostics via TSRS. Run `pnpm typecheck` for a standalone TSRS check of
  the whole TypeScript project, including the generated route tree.
