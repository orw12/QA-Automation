import assert from 'node:assert/strict';
import { test, expect } from '../../pages/DropdownPage.fixture';
import { dropdownSelectionScenarios, dropdownSelectionSequence, expectedPlaceholderText } from '../../data/dropdown.data';

for (const { testId, option } of dropdownSelectionScenarios) {
  test(`${testId} - Select ${option.label} by Label and Verify Its Value`, async ({ dropdownPage }) => {
    const placeholder = dropdownPage.getOptionByIndex(0);
    const target = dropdownPage.getOptionByValue(option.value);

    await expect(dropdownPage.dropdown).toBeVisible();
    await expect(dropdownPage.dropdown).toBeEnabled();
    await expect(dropdownPage.options).toHaveCount(3);
    await expect(dropdownPage.selectedOption).toHaveText(expectedPlaceholderText);
    await expect(placeholder).toBeDisabled();
    await expect(target).toHaveCount(1);
    await expect(target).toBeEnabled();

    await dropdownPage.selectByLabel(option.label);

    await expect(dropdownPage.dropdown).toHaveValue(option.value);
    await expect(dropdownPage.selectedOption).toHaveCount(1);
    await expect(dropdownPage.selectedOption).toHaveText(option.label);
    await expect(placeholder).toHaveJSProperty('selected', false);
  });
}

test('DROPDOWN-006 - Verify Selection Integrity Across Repeated Dropdown Changes', async ({ dropdownPage }) => {
  const placeholder = dropdownPage.getOptionByIndex(0);

  await expect(dropdownPage.dropdown).toBeVisible();
  await expect(dropdownPage.dropdown).toBeEnabled();
  await expect(dropdownPage.options).toHaveCount(3);
  await expect(dropdownPage.selectedOption).toHaveText(expectedPlaceholderText);
  await expect(placeholder).toBeDisabled();
  await expect(dropdownPage.getOptionByIndex(1)).toBeEnabled();

  for (const [index, option] of dropdownSelectionSequence.entries()) {
    await test.step(`Selection ${index + 1} - ${option.label}`, async () => {
      await dropdownPage.selectByLabel(option.label);
      await expect(dropdownPage.dropdown).toHaveValue(option.value);
      await expect(dropdownPage.selectedOption).toHaveCount(1);
      await expect(dropdownPage.selectedOption).toHaveText(option.label);

      if (index === 0) {
        await expect(placeholder).toHaveJSProperty('selected', false);
      } else {
        const previousOption = dropdownSelectionSequence[index - 1];
        assert(previousOption !== undefined, `Expected a previous dropdown option at index ${index - 1}`);
        await expect(dropdownPage.getOptionByValue(previousOption.value)).toHaveJSProperty('selected', false);
      }
    });
  }
});
