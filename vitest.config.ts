import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['tests/unit/**/*.test.{ts,tsx}'],
          mockReset: true
        }
      },
      {
        test: {
          name: 'e2e',
          include: ['tests/e2e/**/*.test.ts'],
          globalSetup: './tests/e2e/setup/global.ts',
          setupFiles: ['./tests/e2e/setup/database.ts'],
          fileParallelism: false,
          testTimeout: 30_000,
          expect: { poll: { timeout: 5_000 } }
        }
      }
    ]
  }
})
