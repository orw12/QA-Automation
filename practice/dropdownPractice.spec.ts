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
// Example 12 - Verify Dropdown Selection Using a Loop
// --------------------------------------------------------

// שלב 1: צור טסט חדש בשם Example 12.
// קבל את dropdownPage מה-Fixture.
test('Example 12 - Selecting Option 1 and Option 2 Sets Values 1 and 2', async ({ dropdownPage }) => {

  // שלב 2: צור מערך בשם values.
  // המערך יכיל את הערכים '1' ו-'2'.
  const values = [1, 2];

  // שלב 3: צור לולאת for...of.
  // הלולאה תעבור על כל ערך במערך values.
  for (const value of values) {
    await dropdownPage.selectByLabel(`Option ${value}`);
    await expect(dropdownPage.dropdown).toHaveValue(value.toString());
  }

});





// --------------------------------------------------------
// Example 13 - Verify Dropdown Using Array of Objects
// --------------------------------------------------------

// שלב 1:
// יצירת טסט חדש.
// שם הטסט: Example 13.
// קבלת אובייקט העמוד מתוך ה-Fixture.

test('Example 13 - Option Labels Map to Their Expected Values', async ({ dropdownPage }) => {

  // שלב 2:
  // יצירת מערך בשם:
  // optionsData
  //
  // המערך מכיל שני אובייקטים.
  //
  // כל אובייקט מכיל שני שדות:
  // label - שם האפשרות שמוצגת למשתמש.
  // value - הערך של האפשרות.
  //
  // האובייקט הראשון:
  // label = 'Option 1'
  // value = '1'
  //
  // האובייקט השני:
  // label = 'Option 2'
  // value = '2'

  const optionsData = [
    {
      label: 'Option 1',
      value: '1'
    },
    {
      label: 'Option 2',
      value: '2'
    }
  ];

  // שלב 3:
  // יצירת לולאה מסוג:
  // for...of
  //
  // הלולאה עוברת על כל אובייקט במערך.
  //
  // בכל סיבוב:
  // המשתנה option מכיל אובייקט אחד.
  //
  // בסיבוב הראשון:
  // option.label = 'Option 1'
  // option.value = '1'
  //
  // בסיבוב השני:
  // option.label = 'Option 2'
  // option.value = '2'

  for (const option of optionsData) {

    // שלב 4:
    // בחירת האפשרות מתוך הרשימה.
    //
    // המתודה שבה משתמשים:
    // selectByLabel()
    //
    // מעבירים למתודה את שם האפשרות.
    //
    // בסיבוב הראשון נבחרת Option 1.
    // בסיבוב השני נבחרת Option 2.

    await dropdownPage.selectByLabel(option.label);

    // שלב 5:
    // בדיקה שהאפשרות הנכונה נבחרה.
    //
    // המתודה שבה משתמשים:
    // toHaveValue()
    //
    // משווים את הערך שנבחר לערך שבאובייקט.
    //
    // בסיבוב הראשון מצפים לערך '1'.
    // בסיבוב השני מצפים לערך '2'.

    await expect(dropdownPage.dropdown).toHaveValue(option.value);
  }

});



// --------------------------------------------------------
// Example 14 - Verify Dropdown Label and Value
// --------------------------------------------------------


// שלב 1: צור טסט חדש בשם Example 14.
// קבל את dropdownPage מה-Fixture.
test('Example 14 - Verify Dropdown Label and Value', async ({ dropdownPage }) => {

  // שלב 2: צור מערך בשם optionsData.
  // המערך יכיל שני אובייקטים.
  // לכל אובייקט יהיו שני שדות: label ו-value.
  //
  // אובייקט ראשון:
  // label = 'Option 1'
  // value = '1'
  //
  // אובייקט שני:
  // label = 'Option 2'
  // value = '2'
  const optionsData =
    [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' }
    ];

  // שלב 3: צור לולאת for...of.
  // עבור על כל אובייקט במערך optionsData.
  for (const option of optionsData) {

    // שלב 4: בתוך הלולאה, בחר את האפשרות.
    // השתמש ב-selectByLabel().
    // העבר את השדה label.

    await dropdownPage.selectByLabel(option.label);


    // שלב 5: אמת את הערך שנבחר.
    // השתמש ב-dropdown וב-toHaveValue().
    // העבר את השדה value.
    await expect(dropdownPage.dropdown).toHaveValue(option.value);


    // שלב 6: אמת את הטקסט של האפשרות שנבחרה.
    // השתמש ב-selectedOption וב-toHaveText().
    // העבר את השדה label.
    await expect(dropdownPage.selectedOption).toHaveText(option.label);

  }

});



// --------------------------------------------------------
// Example 15 - Data Driven Testing With Soft Assertions
// --------------------------------------------------------

// שלב 1: צור טסט חדש בשם Example 15.
// קבל את dropdownPage מה-Fixture.
test('Example 15 - Each Selection Matches Its Expected Label and Value', async ({ dropdownPage }) => {

  // שלב 2: צור מערך בשם optionsData.
  // המערך יכיל שני אובייקטים.
  // לכל אובייקט יהיו השדות label ו-value.
  //
  // אובייקט ראשון:
  // label = 'Option 1'
  // value = '1'
  //
  // אובייקט שני:
  // label = 'Option 2'
  // value = '2'
  const optionsData = [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' }
  ];


  // שלב 3: צור לולאת for...of.
  // עבור על כל האובייקטים במערך optionsData.
  for (const option of optionsData) {

    // שלב 4: בתוך הלולאה, בחר אפשרות.
    // השתמש בפונקציה selectByLabel().
    // העבר את השדה label.
    await dropdownPage.selectByLabel(option.label);

    // שלב 5: אמת את הערך שנבחר באמצעות expect.soft().
    // השתמש ב-dropdown וב-toHaveValue().
    // העבר את השדה value.
    await expect.soft(dropdownPage.dropdown).toHaveValue(option.value);

    // שלב 6: אמת את הטקסט שנבחר באמצעות expect.soft().
    // השתמש ב-selectedOption וב-toHaveText().
    // העבר את השדה label.
    await expect.soft(dropdownPage.selectedOption).toHaveText(option.label);

  }

});






// --------------------------------------------------------
// Example 16 - Hard and Soft Assertions
// --------------------------------------------------------

// שלב 1: צור טסט חדש בשם Example 16.
// קבל את האובייקט מה-Fixture.
//
// שם האובייקט:
// dropdownPage
test('Example 16 - Visible Three-Option Dropdown Reports the Selected Label and Value', async ({ dropdownPage }) => {


  // שלב 2: ודא שרשימת הבחירה מופיעה על המסך.
  // בצע אימות רגיל.
  //
  // האובייקט לבדיקה:
  // dropdownPage.dropdown
  //
  // פקודות לשימוש:
  // expect()
  // toBeVisible()
  await expect(dropdownPage.dropdown).toBeVisible();


  // שלב 3: ודא שקיימות בדיוק 3 אפשרויות ברשימה.
  // בצע אימות רגיל.
  //
  // האובייקט לבדיקה:
  // dropdownPage.options
  //
  // פקודות לשימוש:
  // expect()
  // toHaveCount(3)
  await expect(dropdownPage.options).toHaveCount(3);


  // שלב 4: צור מערך המכיל שני אובייקטים.
  // כל אובייקט יכיל שם אפשרות וערך צפוי.
  //
  // שם המערך:
  // optionsData
  //
  // שדות בכל אובייקט:
  // label
  // value
  //
  // אובייקט ראשון:
  // label = 'Option 1'
  // value = '1'
  //
  // אובייקט שני:
  // label = 'Option 2'
  // value = '2'
  const optionsData =
    [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' }
    ];


  // שלב 5: צור לולאה שעוברת על כל האובייקטים.
  // בכל סיבוב השתמש באובייקט הנוכחי.
  //
  // סוג הלולאה:
  // for...of
  //
  // שם המערך:
  // optionsData
  for (const option of optionsData) {



    // שלב 6: בתוך הלולאה, בחר אפשרות ברשימה.
    // בחר לפי שם האפשרות באובייקט הנוכחי.
    //
    // פונקציה לשימוש:
    // selectByLabel()
    //
    // הערך להעברה:
    // option.label
    await dropdownPage.selectByLabel(option.label);


    // שלב 7: בדוק שהערך שנבחר נכון.
    // בצע אימות רך כדי לאפשר המשך בדיקות.
    //
    // האובייקט לבדיקה:
    // dropdownPage.dropdown
    //
    // פקודות לשימוש:
    // expect.soft()
    // toHaveValue()
    //
    // הערך הצפוי:
    // option.value
    await expect.soft(dropdownPage.dropdown).toHaveValue(option.value);


    // שלב 8: בדוק שהטקסט של האפשרות שנבחרה נכון.
    // בצע אימות רך.
    //
    // האובייקט לבדיקה:
    // dropdownPage.selectedOption
    //
    // פקודות לשימוש:
    // expect.soft()
    // toHaveText()
    //
    // הטקסט הצפוי:
    // option.label
    await expect.soft(dropdownPage.selectedOption).toHaveText(option.label);

  }

});



// --------------------------------------------------------
// Example 17 - Organizing Tests With test.step
// --------------------------------------------------------

// שלב 1: צור טסט חדש בשם Example 17.
// קבל את האובייקט מה-Fixture.
//
// שם האובייקט:
// dropdownPage
test('Example 17 - Visible Three-Option Dropdown Switches from Option 1 to Option 2', async ({ dropdownPage }) => {

  // שלב 2: צור שלב בדיקה ראשון.
  // תן לשלב את השם:
  // Verify Dropdown Initial State
  //
  // פקודה לשימוש:
  // test.step()
  //
  // בתוך השלב:
  // ודא שהרשימה מופיעה על המסך.
  // ודא שיש בדיוק 3 אפשרויות.
  //
  // אובייקטים לבדיקה:
  // dropdownPage.dropdown
  // dropdownPage.options
  //
  // פקודות אימות:
  // expect()
  // toBeVisible()
  // toHaveCount()
  await test.step('Verify Dropdown Initial State', async () => {

    await expect(dropdownPage.dropdown).toBeVisible();
    await expect(dropdownPage.options).toHaveCount(3);

  });



  // שלב 3: צור שלב בדיקה שני.
  // תן לשלב את השם:
  // Select Option 1
  //
  // פקודה לשימוש:
  // test.step()
  //
  // בתוך השלב:
  // בחר את Option 1.
  // אמת שהערך שנבחר הוא '1'.
  //
  // פונקציה לבחירה:
  // selectByLabel()
  //
  // פקודת אימות:
  // toHaveValue()

  await test.step('Select Option 1', async () => {

    await dropdownPage.selectByLabel('Option 1');
    await expect(dropdownPage.dropdown).toHaveValue('1');

  });

  // שלב 4: צור שלב בדיקה שלישי.
  // תן לשלב את השם:
  // Select Option 2
  //
  // פקודה לשימוש:
  // test.step()
  //
  // בתוך השלב:
  // בחר את Option 2.
  // אמת שהערך שנבחר הוא '2'.
  // אמת שהטקסט הנבחר הוא Option 2.
  //
  // פונקציה לבחירה:
  // selectByLabel()
  //
  // פקודות אימות:
  // toHaveValue()
  // toHaveText()



  await test.step('Select Option 2', async () => {

    await dropdownPage.selectByLabel('Option 2');
    await expect(dropdownPage.dropdown).toHaveValue('2');
    await expect(dropdownPage.selectedOption).toHaveText('Option 2');

  });

});




// --------------------------------------------------------
// Example 18 - Dynamic Test Steps Using a Loop
// --------------------------------------------------------

// 1. צור טסט שמקבל את האובייקט מה-Fixture.
// dropdownPage
test('Example 18 - Visible Dropdown Reports the Label and Value of Each Choice', async ({ dropdownPage }) => {

  // 2. ודא שרשימת הבחירה מוצגת.
  // dropdown
  // expect()
  // toBeVisible()
  await expect(dropdownPage.dropdown).toBeVisible();


  // 3. צור מערך עם שני אובייקטים.
  // optionsData
  // { label: 'Option 1', value: '1' }
  // { label: 'Option 2', value: '2' }
  const optionsData = [

    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' }

  ];

  // 4. צור לולאה שעוברת על המערך.
  // for...of
  for (const option of optionsData) {

    // 5. בתוך הלולאה, צור שלב בדיקה דינמי.
    // await test.step()
    // `Select and Verify ${option.label}`
    await test.step(`Select and Verify ${option.label}`, async () => {

      // 6. בחר את האפשרות הנוכחית.
      // selectByLabel()
      // option.label
      await dropdownPage.selectByLabel(option.label);


      // 7. אמת את הערך שנבחר.
      // dropdown
      // expect()
      // toHaveValue()
      // option.value
      await expect(dropdownPage.dropdown).toHaveValue(option.value);

      // 8. אמת את הטקסט שנבחר.
      // selectedOption
      // expect()
      // toHaveText()
      // option.label
      await expect(dropdownPage.selectedOption).toHaveText(option.label);

    });

  }

});





// --------------------------------------------------------
// Example 19 - Stable Dropdown Test
// --------------------------------------------------------

// 1. צור טסט שמקבל את האובייקט מה-Fixture.
// dropdownPage
test('Example 19 - Visible and Enabled Dropdown Reports Each Selected Label', async ({ dropdownPage }) => {

  // 2. ודא שהרשימה מוצגת ופעילה.
  // dropdownPage.dropdown
  // toBeVisible()
  // toBeEnabled()
  await expect(dropdownPage.dropdown).toBeVisible();
  await expect(dropdownPage.dropdown).toBeEnabled();

  // 3. צור מערך של שמות האפשרויות.
  // labels
  // 'Option 1'
  // 'Option 2'
  const labels = ['Option 1', 'Option 2'];

  // 4. צור לולאה על המערך.
  // for...of
  for (const label of labels) {

    // 5. צור שלב דינמי לכל אפשרות.
    // await test.step()
    // optionLabel
    await test.step(`Select and Verify ${label}`, async () => {


      // 6. בחר את האפשרות הנוכחית.
      // await
      // selectByLabel()
      // optionLabel
      await dropdownPage.selectByLabel(label);


      // 7. אמת שהטקסט הנבחר נכון.
      // selectedOption
      // toHaveText()
      // optionLabel
      await expect(dropdownPage.selectedOption).toHaveText(label);

    });

  };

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

// הערות העשרה לתרגילי הבחירה

// סדר וכמות (10)
// ודא שהטקסט של כל שלוש האפשרויות נכון.
// התאמה מלאה למערך בודקת גם את הסדר ואת הכמות.
// toHaveText(expectedOptionLabels)

// ערך מוגדר ומצב נוכחי (7, 11, 21)
// לפני הבחירה בדוק את מאפיין הערך של כל אפשרות.
// toHaveAttribute('value', option.value)
// לאחר הבחירה בדוק את הערך הנוכחי של הרשימה.
// toHaveValue(option.value)
// התאמת הטקסט החדש שוללת את הטקסט הקודם. כדי לוודא שהבחירה הקודמת בוטלה,
// אתר את האפשרות לפי ערכה ובדוק את המצב החי שלה בדפדפן.
// getOptionByValue(previousOption.value)
// toHaveJSProperty('selected', false)

// בדיקות עצמאיות לעומת רצף באותו עמוד (6, 20, 24, 36)
// עבור על כל האפשרויות במערך הנתונים החיצוני.
// צור טסט עצמאי עם שם דינמי עבור האפשרות הנוכחית.
// לשם כך הגדר את הבדיקה בתוך הלולאה. לכל מקרה יהיו עמוד ודיווח משלו.
// לבדיקת מעברים שמור את הלולאה בתוך בדיקה אחת, כמו בתרגיל 23.
// צור שלב לבדיקת מצב התחלתי. ודא שברירת המחדל נבחרה וחסומה ושהאפשרות הראשונה פעילה.
// כלול את מספר הבחירה ואת התווית בשם השלב כדי להבדיל בין בחירות חוזרות.
// test.step(`Selection ${index + 1} - ${option.label}`, ...)

// גישה בטוחה לבחירה הקודמת (24)
// בסיבוב הראשון בדוק שברירת המחדל בוטלה. בהמשך, גישה לפי אינדקס מחושב עלולה להחזיר ערך חסר.
// האימות בתרגיל 23 מכשיל את הבדיקה אם הנתון חסר ומצמצם את הטיפוס לפני הגישה לערך.
// assert(previousOption !== undefined)
