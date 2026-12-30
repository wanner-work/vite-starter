import { drizzleAdapter } from '@better-auth/drizzle-adapter'
import { betterAuth } from 'better-auth/minimal'
import database from '../database/database'
import account from '../database/schema/auth/account'
import session from '../database/schema/auth/session'
import user from '../database/schema/auth/user'
import verification from '../database/schema/auth/verification'

const baseURL = process.env.BETTER_AUTH_URL
const secret = process.env.BETTER_AUTH_SECRET

if (!baseURL) {
  throw new Error('BETTER_AUTH_URL must be set to the public origin')
}
if (!secret || secret.length < 32) {
  throw new Error('BETTER_AUTH_SECRET must be at least 32 characters')
}

const auth = betterAuth({
  baseURL,
  secret,
  database: drizzleAdapter(database, {
    provider: 'pg',
    schema: { account, session, user, verification }
  }),
  emailAndPassword: { enabled: true, minPasswordLength: 12 }
})

export default auth
