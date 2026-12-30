import { queryOptions } from '@tanstack/react-query'
import authClient from '@/api/authClient'

export default function sessionQuery() {
  return queryOptions({
    queryKey: ['auth', 'session'],
    retry: false,
    queryFn: async ({ signal }) => {
      const { data, error } = await authClient.getSession({
        fetchOptions: { signal }
      })
      if (error) {
        throw new Error('Could not check the session')
      }
      return data?.user ?? null
    }
  })
}
