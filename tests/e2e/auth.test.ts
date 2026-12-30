import createTestUser from '../methods/database/createTestUser'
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

test('rejects an existing email when registering', async ({
  database,
  page
}) => {
  const user = await createTestUser(database)

  await page.goto('/')
  await page.getByRole('button', { name: 'Create an account' }).click()
  await page.getByLabel('Name').fill('Duplicate User')
  await page.getByLabel('Email').fill(user.email)
  await page.getByLabel('Password').fill('duplicate-user-password')
  await page.getByRole('button', { name: 'Create account' }).click()
  await page
    .getByRole('alert')
    .filter({ hasText: 'Could not create the account.' })
    .waitFor()
})

test('signs in an existing user and keeps the session after reload', async ({
  database,
  page
}) => {
  const user = await createTestUser(database)

  await signIn(page, user)
  await page.reload()
  await page.getByText(`Signed in as ${user.email}`).waitFor()
})

test('rejects an incorrect password', async ({ database, page }) => {
  const user = await createTestUser(database)

  await page.goto('/')
  await page.getByLabel('Email').fill(user.email)
  await page.getByLabel('Password').fill('incorrect-password')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await page
    .getByRole('alert')
    .filter({ hasText: 'Could not sign in.' })
    .waitFor()
  await page.reload()
  await page.getByRole('button', { name: 'Sign in' }).waitFor()
})
