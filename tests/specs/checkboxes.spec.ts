import { test, expect } from '../../pages/CheckboxesPage.fixture';


test('CHECKBOX-001 - Verify Checkbox State Changes', async ({ checkboxesPage }) => {

  await expect(checkboxesPage.checkbox1).not.toBeChecked();
  await expect(checkboxesPage.checkbox2).toBeChecked();

  await checkboxesPage.checkFirstCheckbox();

  await expect(checkboxesPage.checkbox1).toBeChecked();
  await expect(checkboxesPage.checkbox2).toBeChecked();

  await checkboxesPage.uncheckSecondCheckbox();

  await expect(checkboxesPage.checkbox2).not.toBeChecked();
  await expect(checkboxesPage.checkbox1).toBeChecked();

});


test('CHECKBOX-002 - Verify Default Checkbox States', async ({ checkboxesPage }) => {

  await expect(checkboxesPage.checkbox1).not.toBeChecked();
  await expect(checkboxesPage.checkbox2).toBeChecked();

});


test('CHECKBOX-003 - Verify Checkbox Count', async ({ checkboxesPage }) => {

  await expect(checkboxesPage.checkboxes).toHaveCount(2);

});


test('CHECKBOX-004 - Verify Checkboxes Are Visible and Enabled', async ({ checkboxesPage }) => {

  await expect(checkboxesPage.checkbox1).toBeVisible();
  await expect(checkboxesPage.checkbox1).toBeEnabled();
  await expect(checkboxesPage.checkbox2).toBeVisible();
  await expect(checkboxesPage.checkbox2).toBeEnabled();

});


test('CHECKBOX-005 - Check and Uncheck the First Checkbox', async ({ checkboxesPage }) => {

  await expect(checkboxesPage.checkbox1).not.toBeChecked();

  await checkboxesPage.checkFirstCheckbox();

  await expect(checkboxesPage.checkbox1).toBeChecked();

  await checkboxesPage.uncheckFirstCheckbox();

  await expect(checkboxesPage.checkbox1).not.toBeChecked();

});


test('CHECKBOX-006 - Uncheck and Recheck the Second Checkbox', async ({ checkboxesPage }) => {

  await expect(checkboxesPage.checkbox1).not.toBeChecked();
  await expect(checkboxesPage.checkbox2).toBeChecked();

  await checkboxesPage.uncheckSecondCheckbox();

  await expect(checkboxesPage.checkbox2).not.toBeChecked();
  await expect(checkboxesPage.checkbox1).not.toBeChecked();

  await checkboxesPage.checkSecondCheckbox();

  await expect(checkboxesPage.checkbox2).toBeChecked();
  await expect(checkboxesPage.checkbox1).not.toBeChecked();

});


test('CHECKBOX-007 - Verify Both Checkboxes Can Be Unchecked', async ({ checkboxesPage }) => {

  await expect(checkboxesPage.checkbox1).not.toBeChecked();
  await expect(checkboxesPage.checkbox2).toBeChecked();

  await checkboxesPage.uncheckSecondCheckbox();

  await expect(checkboxesPage.checkbox1).not.toBeChecked();
  await expect(checkboxesPage.checkbox2).not.toBeChecked();

});


test('CHECKBOX-008 - Verify Repeated Checkbox State Changes', async ({ checkboxesPage }) => {

  await expect(checkboxesPage.checkbox1).not.toBeChecked();
  await expect(checkboxesPage.checkbox2).toBeChecked();

  for (let i = 0; i < 3; i++) {

    await checkboxesPage.checkFirstCheckbox();

    await expect(checkboxesPage.checkbox1).toBeChecked();
    await expect(checkboxesPage.checkbox2).toBeChecked();

    await checkboxesPage.uncheckFirstCheckbox();

    await expect(checkboxesPage.checkbox1).not.toBeChecked();
    await expect(checkboxesPage.checkbox2).toBeChecked();

  }

});
