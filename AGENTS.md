# AGENTS.md

## Codestyle

Read and follow CODESTYLE.md before writing or changing code.

## Project layout

- Keep browser code in `client/` and server code in `server/`.
- Add `shared/` only when both sides need the same code or types. Follow the
  same file-kind and domain structure as in `client/` and `server/`. See
  `CODESTYLE.md` for the dependency boundaries.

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
