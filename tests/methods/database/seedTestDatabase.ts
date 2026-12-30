import { hashPassword } from 'better-auth/crypto'
import type { PgDatabase, PgQueryResultHKT } from 'drizzle-orm/pg-core'
import account from '../../../server/database/schema/auth/account'
import user from '../../../server/database/schema/auth/user'
import counter from '../../../server/database/schema/counter'
import SEED_DATA from '../../constants/SEED_DATA'

export default async function seedTestDatabase(
  database: PgDatabase<PgQueryResultHKT>
) {
  const { password, ...seedUser } = SEED_DATA.user

  await database.insert(user).values({ ...seedUser, emailVerified: true })
  // Better Auth stores email and password sign-ins as a credential account.
  await database.insert(account).values({
    id: `${seedUser.id}-credential`,
    accountId: seedUser.id,
    providerId: 'credential',
    userId: seedUser.id,
    password: await hashPassword(password)
  })
  await database.insert(counter).values({ value: SEED_DATA.counter })
}
