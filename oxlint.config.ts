import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules(
  {
    // Skip the generated route tree and Nitro output.
    ignorePatterns: ['client/routeTree.gen.ts', '.nitro/**', '.output/**']
  },
  { shadcn: true }
)
