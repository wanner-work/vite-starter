import { sql } from 'drizzle-orm'
import connectTestDatabase from './connectTestDatabase'
import seedTestDatabase from './seedTestDatabase'

// Clears every table in the public schema, so new tables need no change here.
export default async function resetTestDatabase() {
  const database = connectTestDatabase()
  try {
    await database.transaction(async (transaction) => {
      const tables = await transaction.execute<{ tablename: string }>(
        sql`SELECT tablename FROM pg_tables WHERE schemaname = 'public'`
      )
      if (tables.length > 0) {
        const names = tables.map(({ tablename }) => sql.identifier(tablename))
        await transaction.execute(
          sql`TRUNCATE TABLE ${sql.join(names, sql`, `)} RESTART IDENTITY CASCADE`
        )
      }
      await seedTestDatabase(transaction)
    })
  } finally {
    await database.$client.end({ timeout: 5 })
  }
}
