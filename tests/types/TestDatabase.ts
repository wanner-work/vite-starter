import type { PgDatabase, PgQueryResultHKT } from 'drizzle-orm/pg-core'

// Accepts the test database connection and transactions on it.
type TestDatabase = PgDatabase<PgQueryResultHKT>

export type { TestDatabase as default }
