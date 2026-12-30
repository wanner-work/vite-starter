import { runnerImport } from 'vite'

interface DatabaseTask {
  default: () => unknown
}

// Vite resolves the extensionless TypeScript imports that plain Node cannot.
async function run(path: string) {
  const { module } = await runnerImport<DatabaseTask>(path, {
    configFile: false,
    logLevel: 'error'
  })
  await module.default()
}

await run('./tests/methods/database/startTestDatabase.ts')
await run('./tests/methods/database/migrateTestDatabase.ts')
await run('./tests/methods/database/resetTestDatabase.ts')
console.log('Seeded the test database on port 54321.')
