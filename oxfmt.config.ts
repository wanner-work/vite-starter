import { defineConfigWithRules } from '@wanner.work/oxfmt-rules'

export default defineConfigWithRules({
  // Keep generated files untouched.
  ignorePatterns: [
    'client/routeTree.gen.ts',
    'server/database/migrations/**',
    '.nitro/**',
    '.output/**'
  ]
})
