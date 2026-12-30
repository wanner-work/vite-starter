import { defineHandler, HTTPError } from 'nitro/h3'

export default defineHandler(() => {
  // Unknown API URLs should return an error instead of the SPA shell.
  throw new HTTPError({ status: 404, message: 'API endpoint not found' })
})
