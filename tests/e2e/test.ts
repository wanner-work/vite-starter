import { chromium } from 'playwright'
import { test as baseTest } from 'vitest'
import TEST_APP from '../constants/TEST_APP'

// One browser for the run, and a fresh context with its own cookies per test.
const test = baseTest
  .extend('browserType', { scope: 'worker' }, () => chromium)
  .extend(
    'browser',
    { scope: 'worker' },
    async ({ browserType }, { onCleanup }) => {
      const browser = await browserType.launch()
      onCleanup(() => browser.close())
      return browser
    }
  )
  .extend('page', async ({ browser }, { onCleanup }) => {
    const context = await browser.newContext({ baseURL: TEST_APP.url })
    onCleanup(() => context.close())
    const page = await context.newPage()
    page.setDefaultTimeout(5_000)
    return page
  })

export default test
