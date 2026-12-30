# Codestyle

The single codestyle reference for humans and coding agents in projects that
use [`@wanner.work/oxlint-rules`](https://www.npmjs.com/package/@wanner.work/oxlint-rules)
and [`@wanner.work/oxfmt-rules`](https://www.npmjs.com/package/@wanner.work/oxfmt-rules).
Follow it when writing or editing code; lint and format must pass before you
finish.

Short rule IDs such as `component-props-interface` refer to `rules/<id>` in
Oxlint. Conventions are required even when the configured tools cannot
enforce them.

## Quick reference

- Group code by file kind within `client/`, `server/` and optional `shared/`,
  then by domain as needed. Reserve `lib/` for code you did not write.
- In the file-kind folders below, keep one primary definition per file,
  match its name to the filename and export it as default. Framework files
  follow their framework's conventions, such as a named `Route` export.
- Declare components, hooks and top-level methods with `function`. Use arrows
  for functions inside component bodies. Arrow callbacks are also allowed
  elsewhere.
- Use `interface` for object shapes. Put aliases for unions, mapped types and
  other shapes an interface cannot express in `types/`.
- Handle promises, remove unused code and run the lint and format checks.

## Folder structure

- **Enforced:** rules are folder-scoped. They match a path segment
  (`/components/`, `/methods/`, `/hooks/`, `/interfaces/`, `/types/`,
  `/constants/`, `/classes/`) at any depth. The same checks apply whether
  the folder is under `client/`, `server/` or `shared/`.
- **Convention:** put browser code in `client/` and backend code in `server/`
  at the project root. Add `shared/` only for code used by both. Within each
  source tree, create only the folders you need.
- **Convention:** use lowercase folder names (letters, digits, hyphens). Keep
  all stylesheets in `client/styles/`.
- **Convention:** in non-trivial projects, nest by feature or domain as
  needed. Let the folder carry the domain name: use
  `shared/methods/food/addDays.ts` instead of `shared/methods/addFoodDays.ts`.
  Keep CLI-managed `components/ui/` flat.
- **Convention:** the package does not ignore anything by itself. Exclude
  `lib/` under the source roots you use via `ignorePatterns` in
  `oxlint.config.ts`. If you use shadcn/ui, also exclude the generated
  `components/ui/` folder, whose files use named exports.

### `lib/`

Use `lib/` for code you did not write: vendored packages, copied snippets
from a library, generated clients.

- **Convention:** your own code never goes into `lib/`: no domain models, no
  helpers, no wrappers, no API clients you wrote. Split it into
  `interfaces/`, `types/`, `methods/`, `constants/` and `classes/`.
- **Convention:** if a tool requires a fixed path in `lib/` (shadcn/ui
  expects `cn` in `client/lib/utils.ts` via `components.json`), keep that one
  file and list the exception in `AGENTS.md`.

### Framework folders

- **Convention:** follow framework-required filenames and exports in
  `client/routes/`, `server/api/`, `server/routes/` and `server/middleware/`.
  Keep those files thin and put the rest of the code in file-kind folders.
  A catch-all `utils/` folder with many exports per file is not an exception.

## Components

Applies to `.tsx` / `.jsx` files in `/components/`.

- `component-file-extension`: every file in `/components/` must be `.tsx`
  (or `.jsx`). Put helpers in `methods/` and interfaces in `interfaces/`.
- `component-naming-convention`: the default export name starts with an
  uppercase letter and matches the file name.
- `component-require-default-export`: the file must have a default export.
- `component-default-export-function-declaration`: the default export is a
  function declaration, not an arrow function or function expression.
- `component-one-per-file`: one component per file. Every uppercase-named
  function counts as a component.
- `component-props-interface`: if the component takes props, type them with
  a local, non-exported `interface Props` declared above the default export.
  `type Props` and any other interface name are errors. An imported props type
  is also allowed.
- `component-outside-components-folder` (**warning**): uppercase-named
  functions (components) belong in `/components/`. Framework route files in
  `client/routes/` may trigger it; keep their logic in components.
- `method-inside-components-arrow-function`: functions declared inside the
  component body are arrow functions.

```tsx
// client/components/ProfileCard.tsx
interface Props {
  name: string
  onSelect: (name: string) => void
}

export default function ProfileCard({ name, onSelect }: Props) {
  const handleClick = () => {
    onSelect(name)
  }

  return <button onClick={handleClick}>{name}</button>
}
```

## Methods

Applies to `.ts` / `.tsx` files in `/methods/`.

- `method-name-camel-case`: top-level function names are camelCase (no
  leading capital, no underscores).
- `method-one-per-file`: one top-level function per file.
- `method-require-default-export`: the function is the default export.
- `method-outside-components-function-declaration`: use function
  declarations. Top-level arrow functions and function expressions, including
  `export default () => {}`, are errors.
- `method-options-interface`: an `Options` interface is declared locally or
  imported from a `/types/` path, and is never exported from the method file.
- **Convention:** the file name matches the function name
  (`createUser.ts` → `createUser`).

```ts
// server/methods/buildRequest.ts
interface Options {
  includeMetadata: boolean
}

export default function buildRequest(id: string, options: Options) {
  return options.includeMetadata ? `${id}:meta` : id
}
```

## Hooks

Applies to `.ts` / `.tsx` files in `/hooks/`.

- `hook-naming-convention`: the hook name starts with `use`.
- `hook-filename-matches-name`: the file name matches the hook name.
- `hook-one-per-file`: one top-level hook per file.
- `hook-require-default-export`: the hook is the default export.
- `hook-default-export-function-declaration`: the default export is a named
  function declaration, not an arrow function or function expression.
- `hook-options-interface`: same as `method-options-interface`: `Options` is
  local or imported from `/types/`, never exported from the hook file.

## Interfaces

Applies to `.ts` / `.tsx` files in `/interfaces/` **and** `/types/`.

Interfaces are the default for every shape. Reach for `type` only when an
interface cannot express it.

- `interface-name-pascal-case`: interface names are PascalCase.
- `interface-filename-matches-name`: the file name matches the interface name.
- `interface-one-per-file`: one interface per file.
- `interface-require-default-export`: the interface is the default export.
- `interface-no-i-prefix`: no `I` prefix (`UserProfile`, not `IUserProfile`).
- `interface-no-type-alias`: `/interfaces/` contains interfaces only. A
  union used by an interface moves to `/types/`.

```ts
// shared/interfaces/UserProfile.ts
export default interface UserProfile {
  id: string
  name: string
}
```

## Types

Applies to `.ts` / `.tsx` files in `/types/`.

Use `types/` for shared method and hook `Options` interfaces and for aliases
that an interface cannot express: unions, literals, tuples, mapped and
conditional types, and intersections such as `T & { id: string }`.

- `type-name-pascal-case`: type names are PascalCase.
- `type-filename-matches-name`: the file name matches the type name.
- `type-one-per-file`: one type (or interface) per file.
- `type-require-default-export`: `type` cannot be written as
  `export default`, so export it with `export type { Name as default }`.
- `type-prefer-interface` (**warning**, applies everywhere): a type alias
  that only combines or reshapes object types (`A & { b: string }`,
  `Pick<A, 'id'>`, `Partial<A>`) becomes an interface that `extends` it.
- `typescript/consistent-type-definitions`: object literal shapes are
  always interfaces.

```ts
// shared/types/UserRole.ts
type UserRole = 'admin' | 'member'

export type { UserRole as default }
```

## Constants

Applies to `.ts` / `.tsx` files in `/constants/`.

- `constant-single-object`: the default-exported constant is a single plain
  object literal. Primitives, `as const` and `satisfies` are errors.
- `constant-naming-convention`: its name is `UPPER_SNAKE_CASE`.
- `constant-filename-matches-name`: the file name matches its name.
- `constant-require-default-export`: it is the default export.
- `constant-no-mutable-state`: constants are static data. No top-level
  `let` or `var`, no `new Map()` / `new Set()`, no setters, and the file
  never mutates the constant. State that changes at runtime (a clock, a
  cache, listeners) belongs in a class in `classes/` or in a hook.
- Non-exported helper constants used to build the object are allowed. No
  named exports (`export const`) in constant files.
- **Convention:** do not mutate a constant from other files either. Lint can
  only see mutations inside the constant file itself.

```ts
// client/constants/API.ts
const API = {
  path: '/api/v1/',
  port: 4000
}

export default API
```

## Classes

Applies to `.ts` / `.tsx` files in `/classes/`.

Use a class when something holds state that changes over time and exposes
methods to read or change it (a store, a client with a connection, a custom
`Error`). Stateless logic stays in `methods/`.

- `class-name-pascal-case`: class names are PascalCase.
- `class-filename-matches-name`: the file name matches the class name.
- `class-one-per-file`: one top-level class per file.
- `class-require-default-export`: the named class is the default export.

## Styling

These conventions apply to Tailwind CSS projects. Enable `@shadcn/lint` to
check supported conventions automatically.

- Style with Tailwind utility classes and theme tokens. Use semantic tokens
  (`bg-background`, `text-muted-foreground`), never raw palette colors
  (`bg-zinc-100`) or hex values.
- Change the look of a design-system component through its variants and
  sizes, not through `className`. Add a variant in `components/ui/` when
  a treatment recurs. `className` on a component is for layout (margin,
  width, position).
- Add recurring values as `@theme` tokens instead of arbitrary values like
  `w-[25rem]`.
- Use CSS custom properties for dynamic values: assign `--progress` and let
  `w-(--progress)` set the width, rather than assigning `width` inline.
- No feature CSS files and no custom class names (`.nexus-field`,
  `.card__title`). CSS files are reserved for the theme (`@theme`, CSS
  variables), fonts, keyframes, `@utility` definitions, global base rules
  and prose styles for rendered markdown.
- Import global stylesheets once in the entry file, not in components.

Enable the checks with the `shadcn` option (requires `@shadcn/lint` and
oxlint 1.80+):

```ts
// oxlint.config.ts
import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules({}, { shadcn: true })
```

This turns on all six `shadcn/*` rules (`no-restyle` and
`no-arbitrary-values` allow layout classes) and relaxes them for
`components/ui/**`, where primitives style their own internals.

## Other enforced rules

Enabled by `defineConfigWithRules` in addition to the rules above:

- `func-style` (`declaration`, arrows allowed): prefer function declarations
  over traditional function expressions such as `const name = function () {}`.
  Follow the stricter folder-specific rules where applicable.
- `typescript/consistent-type-definitions`: use `interface` for object
  shapes. Keep `type` for unions, tuples and mapped types (see Types).
- `typescript/no-floating-promises`: `await`, `return` or `.catch()` every
  promise; mark intentional fire-and-forget with `void`.
- `no-unused-vars`: no unused variables, parameters or imports. Delete them,
  do not prefix them to hide them.

Plugins `import`, `eslint`, `typescript`, `react`, `unicorn` and `oxc` are on,
with type-aware linting and type checking enabled. Install `tsrs` with
Oxlint 1.92 or later to check types during lint using your `tsconfig.json`.
For a check of the full TypeScript project, run `pnpm exec tsrs --noEmit`.

## Formatting

Handled by oxfmt with `@wanner.work/oxfmt-rules`. Never format by hand against
it; run the formatter.

- `printWidth: 80`
- `semi: false`
- `singleQuote: true`
- `trailingComma: 'none'`
- `sortPackageJson: true`
- `sortImports`, no blank lines between groups, in this order:
  1. builtin (`node:fs`)
  2. external (`react`)
  3. internal, subpath (`@/...`, `#...`)
  4. parent, sibling, index (`../`, `./`)
  5. unknown
  6. one blank line, then stylesheets

## Before you finish

1. Run the project's lint check and fix every error and warning you introduced.
2. Verify formatting with the project's format check. If it fails, apply the
   formatter and run the check again.
3. Never add `oxlint-disable` comments, turn rules off in `oxlint.config.ts`,
   or override formatter options to make a check pass. Change the code
   instead.
4. Limit exclusions and rule overrides to generated, vendored or CLI-managed
   files. Scope exclusions to exact paths and overrides to exact paths and
   rules. Add a comment with the reason.
5. If a rule seems impossible to satisfy in your own code, stop and ask
   before adding any exception.
