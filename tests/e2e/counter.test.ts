import { expect } from 'vitest'
import SEED_DATA from '../constants/SEED_DATA'
import signIn from '../methods/e2e/signIn'
import test from './test'

test('starts at the seeded count and persists an increment after reload', async ({
  page
}) => {
  await signIn(page)

  const counter = page.getByText(/^\d+$/)
  await expect.poll(() => counter.textContent()).toBe(String(SEED_DATA.counter))
  await page.getByRole('button', { name: 'Increase' }).click()
  await expect
    .poll(() => counter.textContent())
    .toBe(String(SEED_DATA.counter + 1))

  await page.reload()
  await expect
    .poll(() => counter.textContent())
    .toBe(String(SEED_DATA.counter + 1))
})

test('starts every test from the seeded count again', async ({ page }) => {
  await signIn(page)
  await expect
    .poll(() => page.getByText(/^\d+$/).textContent())
    .toBe(String(SEED_DATA.counter))
})
