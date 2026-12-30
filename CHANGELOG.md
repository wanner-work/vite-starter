# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

- Update all dependencies and use stable TSRS for type checking and Oxlint.
- Add TanStack Query and require it for server data in the React app.
- Add the Nitro Vite plugin, a health check and a production start script.
- Add oRPC with Zod and TanStack Query, and persist the demo counter with
  Drizzle and PostgreSQL.
- Add Better Auth email/password accounts and require a session for the
  demo counter.
- Move the frontend to `client/` and document the convention for `shared/`.

## [2.2.0]

### Feature

- Update @wanner.work/oxlint-rules to 1.2.0 and use its built-in `shadcn` option instead of configuring the @shadcn/lint plugin and rules manually
- Update CODESTYLE.md to the latest version from https://rules.wanner.work/CODESTYLE.md
- Simplify the codestyle instruction in AGENTS.md

## [2.1.1]

### Fix

- Update @wanner.work/oxlint-rules to 1.1.2 and @wanner.work/oxfmt-rules to 1.0.1 (fixes the oxfmt peer dependency warning)
- Exclude the freshly released @wanner.work packages from pnpm's minimum release age check in `pnpm-workspace.yaml`

## [2.1.0]

### Feature

- Changing to tsrs (Rust port of TypeScript 7) for type checking and as the type-aware backend for oxlint
- Adding `typecheck` script
- Adding @shadcn/lint as oxlint plugin with all rules enabled
- Adding `primary` theme colors instead of raw Tailwind palette colors
- Adding TanStack Redact as smaller React runtime in the browser (client JS 60.3 KB → 20.6 KB gzip)
- Update all dependencies to latest released (oxc-transform-react stays on 0.156 because of the @vitejs/plugin-react peer range)

## [2.0.0]

### Breaking

- Remove '#/' imports in favor of new tsconfig paths

### Feature

- Changing to stable typescript 7
- Changing to oxc powered react compiler
- Adding @wanner.work/rules to oxlint and oxfmt as well as the codestyle.md
- Update all dependencies to latest released

## [1.1.0]

### Feature

- Changing to stable Vite 8
- Update dependencies to latest stable version
- Cleanup readme
- Create changelog

## [1.0.0]

### Initial

- Minimal starter template to use if SSR is not needed.
  - Typescript v7
  - Vite v8
  - React (React Compiler)
  - Oxlint
  - Oxfmt
