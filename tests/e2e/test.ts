import { chromium } from 'playwright'
import { test as baseTest } from 'vitest'
import TEST_APP from '../constants/TEST_APP'
import TEST_DATABASE from '../constants/TEST_DATABASE'
import TEST_RESULTS from '../constants/TEST_RESULTS'
import clearTestDatabase from '../methods/database/clearTestDatabase'
import connectTestDatabase from '../methods/database/connectTestDatabase'

// One browser and database connection per worker. Each test gets an empty
// database and a fresh browser context with its own cookies.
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
  .extend('databaseURL', { scope: 'worker' }, () => TEST_DATABASE.url)
  .extend('database', { scope: 'worker' }, ({ databaseURL }, { onCleanup }) => {
    const database = connectTestDatabase(databaseURL)
    onCleanup(() => database.$client.end({ timeout: 5 }))
    return database
  })
  // Runs for every test, so each one starts from an empty database.
  .extend('emptyDatabase', { auto: true }, async ({ database }) => {
    await clearTestDatabase(database)
  })
  .extend('page', async ({ browser, task }, { onCleanup }) => {
    const context = await browser.newContext({ baseURL: TEST_APP.url })
    // Record every test, but keep the trace only when it fails.
    await context.tracing.start({
      screenshots: true,
      snapshots: true,
      sources: true
    })
    onCleanup(async () => {
      if (task.result?.state === 'fail') {
        const name = `${task.file.name} ${task.name}`
          .replaceAll(/[^\w-]+/g, '-')
          .toLowerCase()
        await context.tracing.stop({
          path: `${TEST_RESULTS.traces}/${name}.zip`
        })
      } else {
        await context.tracing.stop()
      }
      await context.close()
    })
    const page = await context.newPage()
    page.setDefaultTimeout(5_000)
    return page
  })

export default test
