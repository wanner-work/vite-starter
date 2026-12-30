import { migrate } from 'drizzle-orm/postgres-js/migrator'
import connectTestDatabase from './connectTestDatabase'

export default async function migrateTestDatabase() {
  const database = connectTestDatabase()
  try {
    await migrate(database, { migrationsFolder: 'server/database/migrations' })
  } finally {
    await database.$client.end({ timeout: 5 })
  }
}
