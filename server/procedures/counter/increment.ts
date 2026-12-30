import { sql } from 'drizzle-orm'
import { z } from 'zod'
import database from '../../database/database'
import counter from '../../database/schema/counter'
import authenticated from '../authenticated'

const increment = authenticated
  .input(z.strictObject({ by: z.int().min(1).max(10) }))
  .output(z.int().nonnegative())
  .handler(async ({ input }) => {
    const [row] = await database
      .insert(counter)
      .values({ value: input.by })
      .onConflictDoUpdate({
        target: counter.id,
        set: { value: sql`${counter.value} + ${input.by}` }
      })
      .returning({ value: counter.value })

    return row.value
  })

export default increment
