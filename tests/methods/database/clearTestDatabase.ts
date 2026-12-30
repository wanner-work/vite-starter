import { sql } from 'drizzle-orm'
import type TestDatabase from '../../types/TestDatabase'

// Empties every table in the public schema, so new tables need no change here.
export default async function clearTestDatabase(database: TestDatabase) {
  await database.execute(sql`
    DO $$
    DECLARE tables text;
    BEGIN
      SELECT string_agg(format('%I', tablename), ', ') INTO tables
      FROM pg_tables WHERE schemaname = 'public';
      IF tables IS NOT NULL THEN
        EXECUTE 'TRUNCATE TABLE ' || tables || ' RESTART IDENTITY CASCADE';
      END IF;
    END $$
  `)
}
