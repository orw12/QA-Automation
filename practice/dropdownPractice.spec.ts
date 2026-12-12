import assert from 'node:assert/strict';
import { test, expect } from '../pages/DropdownPage.fixture';
import { dropdownOptions, dropdownSelectionSequence } from '../data/dropdown.data';

// --------------------------------------------------------
// Example 8 - Verify Dropdown Options Count

// 1. הגדר טסט שמקבל dropdownPage מה-Fixture
test('Example 8 - Verify Dropdown Options Count', async({ dropdownPage }) => {

// 2. השתמש במאתר הקיים במודל העמוד
// כדי לקבל את כל האפשרויות ברשימה הנפתחת.
const options = dropdownPage.options;

// 3. ודא שקיימות בדיוק 3 אפשרויות באמצעות toHaveCount()
await expect(options).toHaveCount(3);

// 4. ודא שהאפשרות הראשונה היא Disabled
//    באמצעות getOptionByIndex()
await expect(dropdownPage.getOptionByIndex(0)).toBeDisabled();

// 5. ודא שהאפשרות השנייה היא Enabled
await expect(dropdownPage.getOptionByIndex(1)).toBeEnabled();

// 6. ודא שהאפשרות השלישית היא Enabled
await expect(dropdownPage.getOptionByIndex(2)).toBeEnabled();

});



// --------------------------------------------------------
// Example 22 - Data-Driven Dropdown Validation
// --------------------------------------------------------

// 1. צור טסט חדש.
test('Example 22 - Data-Driven Dropdown Validation', async ({ dropdownPage}) => {

// 2. ודא שהרשימה מוצגת ושיש בה 3 אפשרויות.
await test.step('Verify dropdown is visible and has 3 options', async () => {

  await expect(dropdownPage.dropdown).toBeVisible();
  await expect(dropdownPage.options).toHaveCount(3);

});

// 3. צור לולאה שעוברת על כל האפשרויות.
for (const option of dropdownOptions){

// 4. צור שלב בדיקה דינמי לכל אפשרות.
// 5. בחר את האפשרות הנוכחית.
// 6. ודא שהערך שנבחר תואם לערך הצפוי.
// 7. ודא שהטקסט שנבחר תואם לטקסט הצפוי.
await test.step(`Select and verify ${option.label}`, async () => {

  await dropdownPage.selectByLabel(option.label);
  await expect(dropdownPage.dropdown).toHaveValue(option.value);
  await expect(dropdownPage.selectedOption).toHaveText(option.label);


});

// 8. ודא שאפשרות ברירת המחדל אינה נבחרת.
await expect(dropdownPage.selectedOption).not.toHaveText('Please select an option');

}

});





// --------------------------------------------------------
// Example 23 - Verify Multiple Dropdown Changes
// --------------------------------------------------------

// 1. צור טסט חדש.
test('Example 23 - Verify Multiple Dropdown Changes', async ({ dropdownPage}) => {

// 2. ודא שהרשימה מוצגת ופעילה.
await expect(dropdownPage.dropdown).toBeVisible();
await expect(dropdownPage.dropdown).toBeEnabled();

for (const [index, option] of dropdownSelectionSequence.entries()){

// 3. צור שלב בדיקה נפרד לכל בחירה.
await test.step(`Selection ${index + 1} - ${option.label}`, async () => {

// 4. בחר את האפשרות הנוכחית.
await dropdownPage.selectByLabel(option.label);

// 5. ודא שהערך הנבחר תואם לאפשרות.
await expect(dropdownPage.dropdown).toHaveValue(option.value);

// 6. ודא שהטקסט הנבחר תואם לאפשרות.
await expect(dropdownPage.selectedOption).toHaveText(option.label);

// 7. ודא שהאפשרות הקודמת אינה נבחרת.
if (index > 0) {
  const previousOption = dropdownSelectionSequence[index - 1];
  assert(previousOption !== undefined, `Expected a previous dropdown option at index ${index - 1}`);

  await expect(dropdownPage.getOptionByValue(previousOption.value)).toHaveJSProperty('selected', false);

}

});

}

});
