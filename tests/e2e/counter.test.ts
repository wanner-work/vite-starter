import { expect } from 'vitest'
import createTestUser from '../methods/database/createTestUser'
import setTestCounter from '../methods/database/setTestCounter'
import signIn from '../methods/e2e/signIn'
import test from './test'

test('persists an increment after reload', async ({ database, page }) => {
  const user = await createTestUser(database)
  await setTestCounter(database, 42)

  await signIn(page, user)
  const counter = page.getByText(/^\d+$/)
  await expect.poll(() => counter.textContent()).toBe('42')
  await page.getByRole('button', { name: 'Increase' }).click()
  await expect.poll(() => counter.textContent()).toBe('43')

  await page.reload()
  await expect.poll(() => counter.textContent()).toBe('43')
})

test('starts at zero when no count is stored', async ({ database, page }) => {
  const user = await createTestUser(database)

  await signIn(page, user)
  await expect.poll(() => page.getByText(/^\d+$/).textContent()).toBe('0')
})
