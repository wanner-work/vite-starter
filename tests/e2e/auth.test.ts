import SEED_DATA from '../constants/SEED_DATA'
import signIn from '../methods/e2e/signIn'
import test from './test'

test('registers a new user and clears the session when signing out', async ({
  page
}) => {
  const email = 'new-user@example.com'

  await page.goto('/')
  await page.getByRole('button', { name: 'Create an account' }).click()
  await page.getByLabel('Name').fill('New User')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill('new-user-password')
  await page.getByRole('button', { name: 'Create account' }).click()
  await page.getByText(`Signed in as ${email}`).waitFor()

  await page.getByRole('button', { name: 'Sign out' }).click()
  await page.getByRole('button', { name: 'Sign in' }).waitFor()
  await page.reload()
  await page.getByRole('button', { name: 'Sign in' }).waitFor()
})

test('rejects an existing email when registering', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Create an account' }).click()
  await page.getByLabel('Name').fill('Duplicate User')
  await page.getByLabel('Email').fill(SEED_DATA.user.email)
  await page.getByLabel('Password').fill('duplicate-user-password')
  await page.getByRole('button', { name: 'Create account' }).click()
  await page
    .getByRole('alert')
    .filter({ hasText: 'Could not create the account.' })
    .waitFor()
})

test('signs in the seeded user and keeps the session after reload', async ({
  page
}) => {
  await signIn(page)
  await page.reload()
  await page.getByText(`Signed in as ${SEED_DATA.user.email}`).waitFor()
})

test('rejects an incorrect password for the seeded user', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Email').fill(SEED_DATA.user.email)
  await page.getByLabel('Password').fill('incorrect-password')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await page
    .getByRole('alert')
    .filter({ hasText: 'Could not sign in.' })
    .waitFor()
  await page.reload()
  await page.getByRole('button', { name: 'Sign in' }).waitFor()
})
