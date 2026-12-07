import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules({
  categories: {
    correctness: 'error'
  },
  jsPlugins: ['@shadcn/lint'],
  settings: {
    shadcn: {
      componentImports: ['^@/components/']
    }
  },
  rules: {
    'shadcn/no-restyle': 'error',
    'shadcn/no-raw-colors': 'error',
    'shadcn/no-arbitrary-values': 'error',
    'shadcn/no-inline-styles': 'error',
    'shadcn/no-unknown-classes': 'error',
    'shadcn/require-static-classes': 'error'
  }
})
