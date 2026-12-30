import { QueryClient } from '@tanstack/react-query'
import { expect, test, vi } from 'vitest'
import sessionQuery from '@/methods/auth/sessionQuery'

const { getSession } = vi.hoisted(() => ({ getSession: vi.fn() }))

vi.mock('@/api/authClient', () => ({
  default: { getSession }
}))

test('returns the current user when a session exists', async () => {
  const user = { id: 'current-user', email: 'current@example.com' }
  getSession.mockResolvedValueOnce({ data: { user }, error: null })

  await expect(new QueryClient().fetchQuery(sessionQuery())).resolves.toEqual(
    user
  )
})

test('returns null for a signed-out session', async () => {
  getSession.mockResolvedValueOnce({ data: null, error: null })

  await expect(new QueryClient().fetchQuery(sessionQuery())).resolves.toBeNull()
})

test('surfaces a failed session lookup without retrying it', async () => {
  getSession.mockResolvedValue({ data: null, error: { status: 503 } })

  await expect(new QueryClient().fetchQuery(sessionQuery())).rejects.toThrow(
    'Could not check the session'
  )
  expect(getSession).toHaveBeenCalledTimes(1)
})
