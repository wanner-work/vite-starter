import { sql } from 'drizzle-orm'
import { check, integer, pgTable } from 'drizzle-orm/pg-core'

const counter = pgTable(
  'counter',
  {
    id: integer().primaryKey().default(1),
    value: integer().notNull()
  },
  (table) => [check('counter_single_row', sql`${table.id} = 1`)]
)

export default counter
