import counter from '../../../server/database/schema/counter'
import type TestDatabase from '../../types/TestDatabase'

export default async function setTestCounter(
  database: TestDatabase,
  value: number
) {
  await database
    .insert(counter)
    .values({ value })
    .onConflictDoUpdate({ target: counter.id, set: { value } })
}
