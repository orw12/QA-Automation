import { test, expect } from '@playwright/test';

test('Successful Login', async ({ page }) => {

  // Open login page
  await page.goto('https://the-internet.herokuapp.com/login');

  // Enter username
  await page.locator('#username').fill('tomsmith');

  // Enter password
  await page.locator('#password').fill('SuperSecretPassword!');

  // Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify successful login
  await expect(page).toHaveURL(/secure/);

  // Verify success message
  await expect(page.locator('#flash')).toContainText(
    'You logged into a secure area!'
  );


});


