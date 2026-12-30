import { ORPCError, os } from '@orpc/server'
import auth from '../handlers/auth'

interface RequestContext {
  headers: Headers
}

const authenticated = os.$context<RequestContext>().use(async (options) => {
  const session = await auth.api.getSession({
    headers: options.context.headers,
    query: { disableRefresh: true }
  })

  if (!session) {
    throw new ORPCError('UNAUTHORIZED')
  }

  return options.next({ context: { user: session.user } })
})

export default authenticated
