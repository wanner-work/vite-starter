import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import TEST_DATABASE from '../../constants/TEST_DATABASE'

export default function connectTestDatabase() {
  const connection = postgres(TEST_DATABASE.url, {
    connect_timeout: 5,
    max: 1,
    onnotice: () => {}
  })
  return drizzle(connection)
}
