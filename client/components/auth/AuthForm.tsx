import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import authClient from '@/api/authClient'
import sessionQuery from '@/methods/auth/sessionQuery'

export default function AuthForm() {
  const [register, setRegister] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const queryClient = useQueryClient()
  const submit = useMutation({
    networkMode: 'always',
    // Read credentials here so they never become mutation variables.
    mutationFn: async () => {
      const form = formRef.current
      if (!form) {
        throw new Error('Missing credentials')
      }

      const fields = new FormData(form)
      const name = fields.get('name') ?? ''
      const email = fields.get('email')
      const password = fields.get('password')
      if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        typeof name !== 'string'
      ) {
        throw new Error('Missing credentials')
      }
      const result = register
        ? await authClient.signUp.email({ name, email, password })
        : await authClient.signIn.email({ email, password })
      if (result.error) {
        throw new Error('Authentication failed')
      }
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: sessionQuery().queryKey })
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    submit.mutate()
  }

  const toggleMode = () => {
    submit.reset()
    setRegister(!register)
  }

  return (
    <form ref={formRef} className="grid max-w-sm gap-3" onSubmit={handleSubmit}>
      {register && (
        <label className="grid gap-1">
          Name
          <input
            className="border px-2 py-1"
            name="name"
            autoComplete="name"
            required
          />
        </label>
      )}
      <label className="grid gap-1">
        Email
        <input
          className="border px-2 py-1"
          name="email"
          type="email"
          autoComplete="username"
          required
        />
      </label>
      <label className="grid gap-1">
        Password
        <input
          key={String(register)}
          className="border px-2 py-1"
          name="password"
          type="password"
          autoComplete={register ? 'new-password' : 'current-password'}
          minLength={register ? 12 : undefined}
          required
        />
      </label>
      {register && <p>Use at least 12 characters.</p>}
      {submit.isError && (
        <p role="alert">
          {register ? 'Could not create the account.' : 'Could not sign in.'}
        </p>
      )}
      <button
        className="bg-primary text-primary-foreground px-2 py-1"
        disabled={submit.isPending}
        type="submit"
      >
        {register ? 'Create account' : 'Sign in'}
      </button>
      <button
        className="justify-self-start underline"
        disabled={submit.isPending}
        onClick={toggleMode}
        type="button"
      >
        {register ? 'Already have an account?' : 'Create an account'}
      </button>
    </form>
  )
}
