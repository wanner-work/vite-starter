import { call } from '@orpc/server'
import { expect, test, vi } from 'vitest'
import authenticated from '../../server/procedures/authenticated'

const { getSession } = vi.hoisted(() => ({ getSession: vi.fn() }))

vi.mock('../../server/handlers/auth', () => ({
  default: { api: { getSession } }
}))

test('rejects requests without a session before calling the handler', async () => {
  getSession.mockResolvedValueOnce(null)
  const handler = vi.fn()
  const procedure = authenticated.handler(handler)

  await expect(
    call(procedure, undefined, { context: { headers: new Headers() } })
  ).rejects.toMatchObject({ code: 'UNAUTHORIZED' })
  expect(handler).not.toHaveBeenCalled()
})

test('passes the verified user to the handler', async () => {
  const user = { id: 'starter-user' }
  const headers = new Headers({ cookie: 'session=test-session' })
  getSession.mockResolvedValueOnce({ user })
  const procedure = authenticated.handler(({ context }) => context.user.id)

  await expect(
    call(procedure, undefined, { context: { headers } })
  ).resolves.toBe(user.id)
  expect(getSession).toHaveBeenCalledWith({
    headers,
    query: { disableRefresh: true }
  })
})
