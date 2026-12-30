import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import authClient from '@/api/authClient'
import AccountQueryProvider from '@/components/auth/AccountQueryProvider'
import AuthForm from '@/components/auth/AuthForm'
import Counter from '@/components/Counter'
import sessionQuery from '@/methods/auth/sessionQuery'

export default function Application() {
  const queryClient = useQueryClient()
  const sessionOptions = sessionQuery()
  const session = useQuery(sessionOptions)
  const signOut = useMutation({
    mutationFn: async () => {
      const { error } = await authClient.signOut()
      if (error) {
        throw new Error('Could not sign out')
      }
    },
    onSuccess: async () => {
      await queryClient.cancelQueries({ queryKey: sessionOptions.queryKey })
      queryClient.setQueryData(sessionOptions.queryKey, null)
    }
  })

  return (
    <>
      <h1>Vite Starter Template</h1>
      {session.isPending && <p role="status">Checking session…</p>}
      {session.isError && (
        <p role="alert">
          Could not check the session.{' '}
          <button className="underline" onClick={() => void session.refetch()}>
            Try again
          </button>
        </p>
      )}
      {session.isSuccess &&
        (session.data ? (
          <>
            <p>Signed in as {session.data.email}</p>
            <button
              className="underline"
              disabled={signOut.isPending}
              onClick={() => signOut.mutate()}
            >
              Sign out
            </button>
            {signOut.isError && <p role="alert">Could not sign out.</p>}
            <AccountQueryProvider key={session.data.id}>
              <Counter />
            </AccountQueryProvider>
          </>
        ) : (
          <AuthForm />
        ))}
    </>
  )
}
