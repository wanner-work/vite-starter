# wanner.work/vite-starter

Minimal starter template to use if SSR is not needed.

It includes:

- Typescript v7 (via [tsrs](https://github.com/oxc-project/tsrs))
- Vite v8
- TanStack Router with file-based routing and automatic code splitting
- React (React Compiler*) running on [TanStack Redact](https://tanstack.com/redact/latest) in the browser
- Oxlint
- Oxfmt
- [@shadcn/lint](https://github.com/shadcn-ui/lint)

(\* We use the newly released `oxc-transform-react` package for react compiler support so we dont have to use the babel
version of it.)

## Getting started

The easiest way to get started is by using [giget](https://github.com/unjs/giget) to get the template:

```bash
pnpx giget@latest gh:wanner-work/vite-starter ./vite-starter
```

## Good to know

### Routing

Routes live in `src/routes/`. Add a route file exporting `Route` via
`createFileRoute` and keep its page component in `src/components/`.
`__root.tsx` provides the root layout, and `index.tsx` renders the home page.
Run `pnpm dev` or `pnpm build` to regenerate `src/routeTree.gen.ts`; commit
that file without editing it manually. See `AGENTS.md` for routing conventions.

### JetBrains IDEs

Install the [Oxc in JetBrains Marketplace](https://plugins.jetbrains.com/plugin/27061-oxc) to get support for Oxlint and
Oxfmt in JetBrains IDEs and enable the auto format on save feature.
