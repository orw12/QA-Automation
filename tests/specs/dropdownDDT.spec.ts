import assert from 'node:assert/strict';
import { test, expect } from '../../pages/DropdownPage.fixture';
import { dropdownOptions, dropdownSelectionSequence } from '../../data/dropdown.data';


// --------------------------------------------------------
// Example 24 - Current and Previous Dropdown Selection
// --------------------------------------------------------

// 1. צור טסט חדש.
test('Example 24 - Current and Previous Dropdown Selection', async ({ dropdownPage }) => {

    // 2. ודא שהרשימה מוצגת ופעילה.
    await expect(dropdownPage.dropdown).toBeVisible();
    await expect(dropdownPage.dropdown).toBeEnabled();


    // 3. צור לולאה שעוברת על כל האפשרויות
    // ושומרת גם את מספר המיקום של כל אפשרות.
    for (const [index, option] of dropdownSelectionSequence.entries()) {

        // 4. צור שלב בדיקה דינמי לכל סיבוב.
        await test.step(`Selection ${index + 1} - ${option.label}`, async () => {

            // 5. בחר את האפשרות הנוכחית.
            await dropdownPage.selectByLabel(option.label);

            // 6. ודא שהערך והטקסט תואמים לאפשרות הנוכחית.
            await expect(dropdownPage.dropdown).toHaveValue(option.value);
            await expect(dropdownPage.selectedOption).toHaveText(option.label);

            // 7. החל מהסיבוב השני, מצא את האפשרות
            // שנבחרה בסיבוב הקודם.
            if (index > 0) {
                const previousOption = dropdownSelectionSequence[index - 1];
                assert(previousOption !== undefined, `Expected a previous dropdown option at index ${index - 1}`);

                // 8. ודא שהאפשרות הקודמת כבר אינה נבחרת.
                await expect(dropdownPage.getOptionByValue(previousOption.value)).toHaveJSProperty('selected', false);

            }

        });

    }

});






// --------------------------------------------------------
// Example 36 - Parameterized Dropdown Selection
// --------------------------------------------------------


// 1. עבור על כל האפשרויות במערך הנתונים החיצוני.

for (const option of dropdownOptions) {


    // 2. צור טסט עצמאי עם שם דינמי עבור האפשרות הנוכחית.

    test(`Example 36 - Selecting ${option.label} Sets Its Label and Value ${option.value}`, async ({ dropdownPage }) => {


        // 3. ודא שהרשימה הנפתחת מוצגת.

        await expect(dropdownPage.dropdown).toBeVisible();


        // 4. ודא שהרשימה הנפתחת פעילה.

        await expect(dropdownPage.dropdown).toBeEnabled();


        // 5. ודא שהרשימה מכילה שלוש אפשרויות.

        await expect(dropdownPage.options).toHaveCount(3);


        // 6. בחר את האפשרות הנוכחית.

        await dropdownPage.selectByLabel(option.label);


        // 7. ודא שהערך הנבחר תואם לערך הצפוי.

        await expect(dropdownPage.dropdown).toHaveValue(option.value);


        // 8. ודא שהטקסט הנבחר תואם לטקסט הצפוי.

        await expect(dropdownPage.selectedOption).toHaveText(option.label);


        // 9. שים לב שבדיקת הטקסט המדויקת בשלב 8 כבר שוללת את בחירת אפשרות ברירת המחדל.





    });

}



















