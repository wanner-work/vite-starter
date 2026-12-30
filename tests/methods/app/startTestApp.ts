import { execFileSync, spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { setTimeout } from 'node:timers/promises'
import TEST_APP from '../../constants/TEST_APP'
import TEST_DATABASE from '../../constants/TEST_DATABASE'

// Builds the app, serves it against the test database and returns how to stop it.
export default async function startTestApp() {
  execFileSync('pnpm', ['build'], { stdio: 'inherit', timeout: 120_000 })

  const portCheck = createServer()
  await once(portCheck.listen(TEST_APP.port, TEST_APP.host), 'listening')
  await once(portCheck.close(), 'close')

  const server = spawn(process.execPath, ['.output/server/index.mjs'], {
    env: {
      ...process.env,
      NITRO_HOST: TEST_APP.host,
      NITRO_PORT: String(TEST_APP.port),
      DATABASE_URL: TEST_DATABASE.url,
      DATABASE_URL_UNPOOLED: '',
      BETTER_AUTH_URL: TEST_APP.url,
      BETTER_AUTH_SECRET: randomBytes(32).toString('hex')
    },
    stdio: 'inherit'
  })
  await once(server, 'spawn')
  const exited = once(server, 'exit')
  const stop = async () => {
    server.kill()
    await exited
  }

  try {
    const deadline = Date.now() + 15_000
    while (
      Date.now() < deadline &&
      server.exitCode === null &&
      !server.signalCode
    ) {
      const response = await fetch(`${TEST_APP.url}/api/health`, {
        signal: AbortSignal.timeout(1_000)
      }).catch(() => null)
      await response?.body?.cancel()
      if (response?.ok && server.exitCode === null) {
        return stop
      }
      await setTimeout(100)
    }
    throw new Error(`The test app did not become ready at ${TEST_APP.url}`)
  } catch (error) {
    await stop()
    throw error
  }
}
