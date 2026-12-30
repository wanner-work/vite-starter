import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

export default function connectTestDatabase(url: string) {
  const connection = postgres(url, {
    connect_timeout: 5,
    max: 1,
    onnotice: () => {}
  })
  return drizzle(connection)
}
