import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules(
  {
    // The route tree is generated and maintained by TanStack Router.
    ignorePatterns: ['src/routeTree.gen.ts']
  },
  { shadcn: true }
)
