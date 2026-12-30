import { execFileSync } from 'node:child_process'
import startTestApp from '../../methods/app/startTestApp'
import migrateTestDatabase from '../../methods/database/migrateTestDatabase'
import startTestDatabase from '../../methods/database/startTestDatabase'

export default async function setup() {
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
    }
  } catch (error) {
    stopDatabase()
    throw error
  }
}
