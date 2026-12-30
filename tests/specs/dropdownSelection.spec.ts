import { test, expect } from '../../pages/DropdownPage.fixture';
import { dropdownOptions, expectedOptionLabels, expectedPlaceholderText } from '../../data/dropdown.data';

test('DROPDOWN-001 - Verify Default State and Available Dropdown Options', async ({ dropdownPage }) => {
  await expect(dropdownPage.dropdown).toBeVisible();
  await expect(dropdownPage.dropdown).toBeEnabled();
  // Keep the count fixed even if the expected labels change.
  await expect(dropdownPage.options).toHaveCount(3);
  await expect(dropdownPage.selectedOption).toHaveCount(1);
  await expect(dropdownPage.selectedOption).toHaveText(expectedPlaceholderText);

  await expect(dropdownPage.getOptionByIndex(0)).toBeDisabled();
  await expect(dropdownPage.getOptionByIndex(1)).toBeEnabled();
  await expect(dropdownPage.getOptionByIndex(2)).toBeEnabled();

  await expect(dropdownPage.options).toHaveText(expectedOptionLabels);

  await expect(dropdownPage.getOptionByIndex(1)).toHaveAttribute('value', dropdownOptions[0].value);
  await expect(dropdownPage.getOptionByIndex(2)).toHaveAttribute('value', dropdownOptions[1].value);
});

test('DROPDOWN-002 - Select an Option by Value and Verify Its Displayed Label', async ({ dropdownPage }) => {
  const option = dropdownOptions[0];
  await dropdownPage.selectByValue(option.value);

  await expect(dropdownPage.dropdown).toHaveValue(option.value);
  await expect(dropdownPage.selectedOption).toHaveCount(1);
  await expect(dropdownPage.selectedOption).toHaveText(option.label);
  await expect(dropdownPage.getOptionByIndex(0)).toHaveJSProperty('selected', false);
});

test('DROPDOWN-005 - Switching from Option 2 to Option 1 Deselects Option 2', async ({ dropdownPage }) => {
  const [option1, option2] = dropdownOptions;

  await expect(dropdownPage.dropdown).toBeVisible();
  await expect(dropdownPage.dropdown).toBeEnabled();
  await expect(dropdownPage.selectedOption).toHaveText(expectedPlaceholderText);

  await dropdownPage.selectByLabel(option2.label);
  await expect(dropdownPage.dropdown).toHaveValue(option2.value);
  await expect(dropdownPage.selectedOption).toHaveCount(1);
  await expect(dropdownPage.selectedOption).toHaveText(option2.label);
  await expect(dropdownPage.getOptionByIndex(0)).toHaveJSProperty('selected', false);

  await dropdownPage.selectByLabel(option1.label);
  await expect(dropdownPage.dropdown).toHaveValue(option1.value);
  await expect(dropdownPage.selectedOption).toHaveCount(1);
  await expect(dropdownPage.selectedOption).toHaveText(option1.label);
  await expect(dropdownPage.getOptionByValue(option2.value)).toHaveJSProperty('selected', false);
});
