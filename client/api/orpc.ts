import { createTanstackQueryUtils } from '@orpc/tanstack-query'
import client from './client'

const orpc = createTanstackQueryUtils(client)

export default orpc
