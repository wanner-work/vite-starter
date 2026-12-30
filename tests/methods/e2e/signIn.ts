import type { Page } from 'playwright'
import SEED_DATA from '../../constants/SEED_DATA'

// Signs in as the seeded user from the start page.
export default async function signIn(page: Page) {
  const { email, password } = SEED_DATA.user

  await page.goto('/')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await page.getByText(`Signed in as ${email}`).waitFor()
}
