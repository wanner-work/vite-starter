import type { Page } from 'playwright'
import type TestUser from '../../interfaces/TestUser'

// Signs in from the start page and waits until the app shows the user.
export default async function signIn(page: Page, user: TestUser) {
  await page.goto('/')
  await page.getByLabel('Email').fill(user.email)
  await page.getByLabel('Password').fill(user.password)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await page.getByText(`Signed in as ${user.email}`).waitFor()
}
