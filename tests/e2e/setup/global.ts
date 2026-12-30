import { execFileSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import TEST_RESULTS from '../../constants/TEST_RESULTS'
import startTestApp from '../../methods/app/startTestApp'
import migrateTestDatabase from '../../methods/database/migrateTestDatabase'
import startTestDatabase from '../../methods/database/startTestDatabase'
import reportTraces from '../../methods/e2e/reportTraces'

export default async function setup() {
  // Keep only the traces of the current run.
  rmSync(TEST_RESULTS.traces, { recursive: true, force: true })
  // Finishes quickly when Chromium is already installed.
  execFileSync('pnpm', ['exec', 'playwright', 'install', 'chromium'], {
    stdio: 'inherit'
  })
  const stopDatabase = startTestDatabase()

  try {
    await migrateTestDatabase()
    const stopApp = await startTestApp()
    return async () => {
      await stopApp()
      stopDatabase()
      reportTraces()
    }
  } catch (error) {
    stopDatabase()
    throw error
  }
}
