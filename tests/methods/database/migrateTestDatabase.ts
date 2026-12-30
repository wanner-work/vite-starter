import { migrate } from 'drizzle-orm/postgres-js/migrator'
import TEST_DATABASE from '../../constants/TEST_DATABASE'
import connectTestDatabase from './connectTestDatabase'

export default async function migrateTestDatabase() {
  const database = connectTestDatabase(TEST_DATABASE.url)
  try {
    await migrate(database, { migrationsFolder: 'server/database/migrations' })
  } finally {
    await database.$client.end({ timeout: 5 })
  }
}
