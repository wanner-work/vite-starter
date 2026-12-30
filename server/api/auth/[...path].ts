import { defineHandler } from 'nitro/h3'
import auth from '../../handlers/auth'

export default defineHandler((event) => auth.handler(event.req))
