import { test, expect } from '@playwright/test';

test('Invalid Login', async ({ page }) => {

  // Open login page
  await page.goto('/login');

  // Enter invalid username
  await page.locator('#username').fill('wronguser');

  // Enter invalid password
  await page.locator('#password').fill('wrongpassword');

  // Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify user remains on login page
  await expect(page).toHaveURL(/\/login$/);

  // Verify error message
  await expect(page.locator('#flash')).toContainText(
    'Your username is invalid!'
  );
});
