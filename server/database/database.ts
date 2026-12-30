import { drizzle } from 'drizzle-orm/postgres-js'
import { useNitroHooks } from 'nitro/app'
import postgres from 'postgres'

const url = process.env.DATABASE_URL
if (!url) {
  throw new Error('DATABASE_URL is required to use PostgreSQL')
}

const connection = postgres(url)
const database = drizzle(connection)

useNitroHooks().hook('close', () => connection.end({ timeout: 5 }))

export default database
