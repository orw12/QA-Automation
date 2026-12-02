import { test, expect } from '@playwright/test';

test('Checkboxes Test', async ({ page }) => {

  //Open Checkboxes page
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const firstCheckBox = page.locator('input[type="checkbox"]').nth(0);
  const secondCheckBox = page.locator('input[type="checkbox"]').nth(1);

  //Verify first checkbox is unchecked
  await expect(firstCheckBox).not.toBeChecked();

  //Check first checkbox
  await firstCheckBox.check();

  //Verify first checkbox is checked
  await expect(firstCheckBox).toBeChecked();

  //Uncheck second checkbox
  await secondCheckBox.uncheck();

  //Verify second checkbox is unchecked
  await expect(secondCheckBox).not.toBeChecked();

});