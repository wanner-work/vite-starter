import { defineConfigWithRules } from '@wanner.work/oxfmt-rules'

export default defineConfigWithRules({
  // Keep the router generator's output untouched.
  ignorePatterns: ['src/routeTree.gen.ts']
})
