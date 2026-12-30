import { randomUUID } from 'node:crypto'
import { hashPassword } from 'better-auth/crypto'
import account from '../../../server/database/schema/auth/account'
import user from '../../../server/database/schema/auth/user'
import type TestUser from '../../interfaces/TestUser'
import type TestDatabase from '../../types/TestDatabase'

interface Options {
  name?: string
  email?: string
  password?: string
}

// Creates a user who can sign in with email and password.
export default async function createTestUser(
  database: TestDatabase,
  options: Options = {}
): Promise<TestUser> {
  const id = randomUUID()
  const testUser = {
    id,
    name: options.name ?? 'Test User',
    email: options.email ?? `user-${id}@example.com`,
    password: options.password ?? 'test-user-password'
  }

  await database.insert(user).values({
    id,
    name: testUser.name,
    email: testUser.email,
    emailVerified: true
  })
  // Better Auth stores email and password sign-ins as a credential account.
  await database.insert(account).values({
    id: randomUUID(),
    accountId: id,
    providerId: 'credential',
    userId: id,
    password: await hashPassword(testUser.password)
  })

  return testUser
}
