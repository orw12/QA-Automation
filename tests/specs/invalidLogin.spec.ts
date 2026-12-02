import { test, expect } from '@playwright/test';

test('Invalid Login', async ({ page }) => {

  // Open login page
  await page.goto('https://the-internet.herokuapp.com/login');

  // Enter invalid username
  await page.locator('#username').fill('wronguser');

  // Enter invalid password
  await page.locator('#password').fill('wrongpassword');

  // Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Get error message from website
  const errorMessage = await page.locator('#flash').innerText();

  //Print error message to Terminal
  console.log('Login Error Message:', errorMessage.replace('×', '').trim());

  // Verify user remains on login page
  await expect(page).toHaveURL(/\/login$/);

  // Verify error message
  await expect(page.locator('#flash')).toContainText(
    'Your username is invalid!'
  );
});