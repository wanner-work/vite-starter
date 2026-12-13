# AGENTS.md

## Codestyle

Read and follow CODESTYLE.md before writing or changing code.

## Commits

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):
one line, `type(scope)?: description` in lowercase English imperative, e.g.
`feat: add a hero intro`, `fix(hero): hide the cursor sooner`,
`docs: update the readme`. Use `!` after the type for breaking changes.

## Routing

- Use TanStack Router with file-based routing in `src/routes/`.
- `__root.tsx` defines the root layout; `index.tsx` is the home route.
- Keep route files thin: export the framework-required named `Route` using
  `createFileRoute`, and put page components in `src/components/` following
  CODESTYLE.md. Use `Outlet` in layouts for nested routes.
- Use TanStack Router's `Link` and navigation APIs for internal navigation.
- `src/main.tsx` creates and registers the typed router.
- The Vite plugin runs before the React plugin and enables automatic code
  splitting. `pnpm dev` and `pnpm build` regenerate `src/routeTree.gen.ts`.
- Commit the generated route tree, but never edit or format it manually.
  It is excluded from linting and formatting because it is generated code.
- After adding or renaming routes, run `pnpm build` before typechecking or
  linting so the generated route types are up to date.
