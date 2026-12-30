import { createORPCClient } from '@orpc/client'
import { RPCLink } from '@orpc/client/fetch'
import type { RouterClient } from '@orpc/server'
import type router from '../../server/router'

const client: RouterClient<typeof router> = createORPCClient(
  new RPCLink({ url: '/rpc' })
)

export default client
