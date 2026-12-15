
import { test, expect } from '../../pages/DropdownPage.fixture';


// Example 1 - Select option by VALUE

test('Example 1 - Select by Value', async ({ dropdownPage }) => {

  await dropdownPage.selectOption1();
  await expect(dropdownPage.dropdown).toHaveValue('1');

});




// --------------------------------------------------------
// Example 2 - Select option by LABEL

test('Example 2 - Select by Label', async ({ dropdownPage }) => {

  await dropdownPage.selectByLabel('Option 2');
  await expect(dropdownPage.dropdown).toHaveValue('2');

  await dropdownPage.selectByLabel('Option 1');
  await expect(dropdownPage.dropdown).toHaveValue('1');

});



// --------------------------------------------------------
// Example 3 - Verify default selected option

test('Example 3 - Verify Default Option', async ({ dropdownPage }) => {

  await expect(dropdownPage.selectedOption).toHaveText('Please select an option');

});



// --------------------------------------------------------
// Example 4 -  Verify Disabled and Enabled Options

test('Example 4 - Verify Disabled and Enabled Options', async ({ dropdownPage }) => {

  await expect(dropdownPage.getOptionByIndex(0)).toBeDisabled();
  await expect(dropdownPage.getOptionByIndex(1)).toBeEnabled();

});




// --------------------------------------------------------
// Example 5 -  Verify option 2 is enabled

test('Example 5 - Verify option 2 is enabled', async ({ dropdownPage }) => {

  await expect(dropdownPage.getOptionByIndex(2)).toBeEnabled();
  await dropdownPage.selectByLabel('Option 2');
  await expect(dropdownPage.dropdown).toHaveValue('2');

});



// --------------------------------------------------------
// Example 6 - Switch Between Dropdown Options

// 1. הגדר טסט חדש שמקבל dropdownPage מה-Fixture
test('Example 6 - Switch Between Dropdown Options', async ({ dropdownPage }) => {

  // 2. ודא ש-Option 1 פעילה באמצעות getOptionByIndex
  await expect(dropdownPage.getOptionByIndex(1)).toBeEnabled();

  // 3. בחר את Option 1 באמצעות selectByLabel
  await dropdownPage.selectByLabel('Option 1');

  // 4. ודא שהערך שנבחר הוא '1'
  await expect(dropdownPage.dropdown).toHaveValue('1');

  // 5. בחר את Option 2 באמצעות selectByLabel
  await dropdownPage.selectByLabel('Option 2');

  // 6. ודא שהערך שנבחר הוא '2'
  await expect(dropdownPage.dropdown).toHaveValue('2');

  // 7. ודא שהטקסט של האפשרות הנבחרת הוא 'Option 2'
  //    באמצעות selectedOption ו-toHaveText
  await expect(dropdownPage.selectedOption).toHaveText('Option 2');

});


// --------------------------------------------------------	
// Example 7 - Verify Selected Option Changes

// 1. הגדר טסט חדש שמקבל dropdownPage מה-Fixture
test('Example 7 - Switching to Option 1 Deselects Option 2', async ({ dropdownPage }) => {

  // 2. בחר את Option 2 באמצעות selectByLabel
  await dropdownPage.selectByLabel('Option 2');

  // 3. ודא שהערך הנבחר הוא '2'
  await expect(dropdownPage.dropdown).toHaveValue('2');

  // 4. ודא שהטקסט של selectedOption הוא 'Option 2'
  await expect(dropdownPage.selectedOption).toHaveText('Option 2');

  // 5. בחר את Option 1 באמצעות selectByLabel
  await dropdownPage.selectByLabel('Option 1');

  // 6. ודא שהערך הנבחר השתנה ל-'1'
  await expect(dropdownPage.dropdown).toHaveValue('1');

  // 7. ודא שהטקסט של selectedOption הוא 'Option 1'
  await expect(dropdownPage.selectedOption).toHaveText('Option 1');

  // 8. אתר את האפשרות השנייה לפי הערך שלה
  // וודא שהיא כבר אינה נבחרת.
  await expect(dropdownPage.getOptionByValue('2')).toHaveJSProperty('selected', false);


});

// --------------------------------------------------------
// Example 9 - Verify Dropdown Options and Default Placeholder

// 1. הגדר טסט חדש בשם Example 9 שמקבל dropdownPage מה-Fixture
test('Example 9 - Three Options Include a Disabled Placeholder and Two Enabled Choices', async ({ dropdownPage }) => {

  // 2. ודא שקיימות בדיוק 3 אפשרויות ב-Dropdown
  //    השתמש ב-options וב-toHaveCount
  await expect(dropdownPage.options).toHaveCount(3);

  // 3. ודא שהאפשרות הראשונה (index 0) היא Disabled
  //    השתמש ב-getOptionByIndex
  await expect(dropdownPage.getOptionByIndex(0)).toBeDisabled();

  // 4. ודא שהאפשרות השנייה (index 1) היא Enabled
  await expect(dropdownPage.getOptionByIndex(1)).toBeEnabled();

  // 5. ודא שהאפשרות השלישית (index 2) היא Enabled
  await expect(dropdownPage.getOptionByIndex(2)).toBeEnabled();

  // 6. ודא שהטקסט של האפשרות הראשונה הוא
  //    'Please select an option'
  //    השתמש ב-getOptionByIndex וב-toHaveText
  await expect(dropdownPage.getOptionByIndex(0)).toHaveText('Please select an option');

});



// --------------------------------------------------------
// Example 10 - Verify All Dropdown Options Text

// 1. הגדר טסט חדש שמקבל dropdownPage מה-Fixture
test('Example 10 - Verify All Dropdown Options Text', async ({ dropdownPage }) => {

  // 2. ודא שיש בדיוק 3 אפשרויות ב-Dropdown
  //    התאמה מלאה ב-toHaveText למערך של שלושה טקסטים מאמתת גם את הכמות.

  // 3. ודא שהטקסט של כל שלוש האפשרויות נכון
  //    השתמש ב-options וב-toHaveText
  //    העבר מערך שמכיל לפי הסדר:
  //    'Please select an option'
  //    'Option 1'
  //    'Option 2'
  const options = ['Please select an option', 'Option 1', 'Option 2'];
  await expect(dropdownPage.options).toHaveText(options);

});



// --------------------------------------------------------
// Example 11 - Verify Dropdown Option Values
// --------------------------------------------------------

// שלב 1: צור טסט חדש בשם Example 11.
// הטסט צריך לקבל את dropdownPage מה-Fixture.
test('Example 11 - Verify Dropdown Option Values', async ({ dropdownPage }) => {

  // שלב 2: בדוק שקיימות בדיוק 3 אפשרויות ברשימה.
  // השתמש בפקודות:
  // options
  // toHaveCount()
  await expect(dropdownPage.options).toHaveCount(3);

  // שלב 3: בדוק שהערך של האפשרות הראשונה הוא '1'.
  // השתמש בפקודות:
  // getOptionByIndex(1)
  // toHaveAttribute()
  // שם המאפיין לבדיקה: value
  await expect(dropdownPage.getOptionByIndex(1)).toHaveAttribute('value', '1');

  // שלב 4: בדוק שהערך של האפשרות השנייה הוא '2'.
  // השתמש בפקודות:
  // getOptionByIndex(2)
  // toHaveAttribute()
  // שם המאפיין לבדיקה: value
  await expect(dropdownPage.getOptionByIndex(2)).toHaveAttribute('value', '2');


  // שלב 5: בחר את האפשרות השנייה ברשימה.
  // השתמש בפונקציה:
  // selectByLabel()
  // האפשרות לבחירה: Option 2
  await dropdownPage.selectByLabel('Option 2');


  // שלב 6: ודא שהערך שנבחר ברשימה הוא '2'.
  // השתמש בפקודות:
  // dropdown
  // toHaveValue()
  await expect(dropdownPage.dropdown).toHaveValue('2');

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
// Example 20 - Verify Dropdown State Before and After Selection
// --------------------------------------------------------

// 1. צור טסט שמקבל את האובייקט מה-Fixture.
// dropdownPage
test('Example 20 - Verify Dropdown State Before and After Selection', async ({ dropdownPage }) => {

  // 2. צור שלב לבדיקת מצב התחלתי.
  // test.step()
  // Verify Initial State
  await test.step('Verify Initial State', async () => {


    // 3. בתוך השלב, אמת את טקסט ברירת המחדל.
    // dropdownPage.selectedOption
    // toHaveText()
    // 'Please select an option'
    await expect(dropdownPage.selectedOption).toHaveText('Please select an option');


    // 4. ודא שאפשרות ברירת המחדל חסומה.
    // getOptionByIndex(0)
    // toBeDisabled()
    await expect(dropdownPage.getOptionByIndex(0)).toBeDisabled();

  });



  // 5. צור שלב שני לבחירת אפשרות.
  // test.step()
  // Select Option 1
  await test.step('Select Option 1', async () => {

    // 6. בחר את האפשרות הראשונה הפעילה.
    // selectByLabel()
    // 'Option 1'
    await dropdownPage.selectByLabel('Option 1');

    // 7. אמת את הערך שנבחר.
    // dropdownPage.dropdown
    // toHaveValue()
    // '1'
    await expect(dropdownPage.dropdown).toHaveValue('1');

    // 8. אמת את הטקסט שנבחר.
    // dropdownPage.selectedOption
    // toHaveText()
    // 'Option 1'
    await expect(dropdownPage.selectedOption).toHaveText('Option 1');





  });

});




// --------------------------------------------------------
// Example 21 - Verify Dropdown Selection Changes
// --------------------------------------------------------

// 1. צור טסט חדש.
test('Example 21 - Verify Dropdown Selection Changes', async ({ dropdownPage }) => {

  // 2. צור שלב לבדיקת המצב ההתחלתי.
  await test.step('Verify default option', async () => {


    // 3. ודא שאפשרות ברירת המחדל נבחרה.
    await expect(dropdownPage.selectedOption).toHaveText('Please select an option');


  });
  // 4. צור שלב שני לבחירת Option 1.
  await test.step('Select Option 1', async () => {

    // 5. בחר את Option 1 ואמת שהערך שנבחר הוא '1'.
    await dropdownPage.selectByLabel('Option 1');
    await expect(dropdownPage.dropdown).toHaveValue('1');

  });

  // 6. צור שלב שלישי למעבר ל-Option 2.
  await test.step('Select Option 2', async () => {

    // 7. בחר את Option 2 ואמת שהערך שנבחר הוא '2'.
    await dropdownPage.selectByLabel('Option 2');
    await expect(dropdownPage.dropdown).toHaveValue('2');

    // 8. ודא ש-Option 1 כבר אינה נבחרת.
    await expect(dropdownPage.selectedOption).not.toHaveText('Option 1');


  });


});



