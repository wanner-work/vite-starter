import { RPCHandler } from '@orpc/server/fetch'
import { defineHandler } from 'nitro/h3'
import router from '../../router'

const rpc = new RPCHandler(router)

export default defineHandler(async (event) => {
  const result = await rpc.handle(event.req, {
    prefix: '/rpc',
    context: { headers: event.req.headers }
  })
  return result.matched ? result.response : new Response(null, { status: 404 })
})
