import assert from 'node:assert/strict';
import { test, expect } from '@playwright/test';



// --------------------------------------------------------
// Example 25 - Understanding Array Index 
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 25 - Understanding Array Index
test('Example 25 - Understanding Array Index', async () => {

// 2. צור מערך בשם:
// options
// המכיל שלושה אובייקטים לפי הסדר הבא:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
const options = [

  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'}

];

// 3. צור משתנה שישמור את הפריט הראשון במערך.
const firstOption = options[0];
assert(firstOption !== undefined, 'Expected the first option at index 0');

// 4. צור משתנה שישמור את הפריט השני במערך.
const secondOption = options[1];
assert(secondOption !== undefined, 'Expected the second option at index 1');

// 5. ודא שהטקסט של הפריט הראשון הוא:
// Option 1
expect(firstOption.label).toBe('Option 1');

// 6. ודא שהערך של הפריט השני הוא:
// '2'
expect(secondOption.value).toBe('2');



});


// --------------------------------------------------------
// Example 26 - Understanding Current and Previous Index
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 26 - Understanding Current and Previous Index
test('Example 26 - Understanding Current and Previous Index', async () => {

// 2. צור מערך בשם:
// options
// עם שלוש האפשרויות הבאות לפי הסדר:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
const options = [

  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'}

];

// 3. צור משתנה שמייצג את המיקום השלישי במערך.
const index = 2;

// 4. צור משתנה שישמור את הפריט שנמצא
// במיקום שהגדרת בשלב הקודם.
const currentOption = options[index];
assert(currentOption !== undefined, `Expected a current option at index ${index}`);


// 5. צור משתנה נוסף שישמור את הפריט
// שנמצא מיקום אחד לפני הפריט הנוכחי.
const previousOption = options[index - 1];
assert(previousOption !== undefined, `Expected a previous option at index ${index - 1}`);


// 6. ודא שהטקסט של הפריט הנוכחי הוא:
// Option 1
expect(currentOption.label).toBe('Option 1');


// 7. ודא שהטקסט של הפריט הקודם הוא:
// Option 2
expect(previousOption.label).toBe('Option 2');


// 8. ודא שהערך של הפריט הקודם הוא:
// '2'
expect(previousOption.value).toBe('2');

});





// --------------------------------------------------------
// Example 27 - Current and Previous With Loop
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 27 - Current and Previous With Loop
test('Example 27 - Current and Previous With Loop', async () => {

// 2. צור מערך בשם:
// options
// עם שלוש האפשרויות לפי הסדר:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
const options = [
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'}
];
const expectedLabels = ['Option 1', 'Option 2', 'Option 1'];
const expectedValues = ['1', '2', '1'];


// 3. צור לולאה שעוברת על כל הפריטים במערך
// ושומרת גם את המיקום של כל פריט.
for (const [index] of options.entries()){

// 4. בכל סיבוב, ודא שהטקסט של הפריט הנוכחי
// תואם לטקסט הצפוי ב-expectedLabels באינדקס הנוכחי.
assert(options[index] !== undefined, `Expected a current option at index ${index}`);
expect(options[index].label).toBe(expectedLabels[index]);

// 5. רק מהסיבוב השני והלאה,
// שמור את הפריט שנמצא במיקום אחד לפני הנוכחי.
if (index > 0){
  const previousIndex = index - 1;
  assert(options[previousIndex] !== undefined, `Expected a previous option at index ${previousIndex}`);
  const previousOption = options[previousIndex];

// 6. ודא שהערך של הפריט הקודם
// תואם לערך הצפוי ב-expectedValues באינדקס הקודם.
expect(previousOption.value).toBe(expectedValues[previousIndex]);


}


}


});




// --------------------------------------------------------
// Example 28 - Understanding Index and Value
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 28 - Understanding Index and Value
test('Example 28 - Understanding Index and Value', async () => {

// 2. צור מערך בשם:
// options
// עם שלושת האובייקטים הבאים:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
const options = [
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'}
];

// 3. צור משתנה ששומר את המיקום של הפריט השני.
// תן למשתנה את השם:
// index
const index = 1;

// 4. צור משתנה ששומר את האובייקט
// שנמצא במיקום שהגדרת בשלב 3.
// תן למשתנה את השם:
// currentOption
const currentOption = options[index];
assert(currentOption !== undefined, `Expected a current option at index ${index}`);

// 5. בדוק שהטקסט של הפריט הנוכחי הוא:
// Option 2
expect(currentOption.label).toBe('Option 2');


// 6. בדוק שהערך של הפריט הנוכחי הוא:
// '2'
expect(currentOption.value).toBe('2');


// 7. צור משתנה ששומר את האובייקט
// שנמצא מיקום אחד לפני הפריט הנוכחי.
// תן למשתנה את השם:
// previousOption
const previousOption = options[index - 1];
assert(previousOption !== undefined, `Expected a previous option at index ${index - 1}`);


// 8. בדוק שהטקסט של הפריט הקודם הוא:
// Option 1
expect(previousOption.label).toBe('Option 1');


// 9. בדוק שהערך של הפריט הקודם הוא:
// '1'
expect(previousOption.value).toBe('1');


});





// --------------------------------------------------------
// Example 29 - Understanding Index With Loop
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 29 - Understanding Index With Loop
test('Example 29 - Understanding Index With Loop', async () => {

// 2. צור מערך בשם:
// options
// עם שלושת האובייקטים הבאים:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
const options = [
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'}
];
const expectedLabels = ['Option 1', 'Option 2', 'Option 1'];
const expectedValues = ['1', '2', '1'];


// 3. צור לולאה שעוברת על כל הפריטים במערך.
// בכל סיבוב שמור גם את מיקום הפריט.
for (const [index] of options.entries()){

// 4. בכל סיבוב, שמור את האובייקט שנמצא
// במיקום הנוכחי במערך.
// תן למשתנה את השם:
// currentOption
const currentOption = options[index];
assert(currentOption !== undefined, `Expected a current option at index ${index}`);

// 5. ודא שהטקסט של הפריט הנוכחי
// תואם לטקסט הצפוי ב-expectedLabels באינדקס הנוכחי.
expect(currentOption.label).toBe(expectedLabels[index]);

// 6. רק מהסיבוב השני והלאה,
// שמור את האובייקט שנמצא מיקום אחד
// לפני הפריט הנוכחי.
// תן למשתנה את השם:
// previousOption
if (index > 0) {
const previousIndex = index - 1;
assert(options[previousIndex] !== undefined, `Expected a previous option at index ${previousIndex}`);
const previousOption = options[previousIndex];

// 7. ודא שהערך של הפריט הקודם
// תואם לערך הצפוי מתוך מערך הציפיות הנפרד
// expectedValues באינדקס הקודם.
expect(previousOption.value).toBe(expectedValues[previousIndex]);

}


};


});





// --------------------------------------------------------
// Example 30 - Current and Previous Array Values
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 30 - Current and Previous Array Values
test('Example 30 - Current and Previous Array Values', async () => {

// 2. צור מערך בשם:
// options
// עם ארבעת האובייקטים הבאים לפי הסדר:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
// Option 2 - ערך '2'
const options = [
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
];
const expectedLabels = ['Option 1', 'Option 2', 'Option 1', 'Option 2'];
const expectedValues = ['1', '2', '1', '2'];


// 3. צור לולאה שעוברת על כל הפריטים במערך.
// בכל סיבוב שמור גם את המיקום של הפריט.
for (const [index] of options.entries()){

// 4. בכל סיבוב, שמור את האובייקט שנמצא
// במיקום הנוכחי במערך.
// תן למשתנה את השם:
// currentOption
const currentOption = options[index];
assert(currentOption !== undefined, `Expected a current option at index ${index}`);

// 5. ודא שהטקסט של הפריט הנוכחי
// תואם לטקסט הצפוי ב-expectedLabels באינדקס הנוכחי.
expect(currentOption.label).toBe(expectedLabels[index]);

// 6. ודא שהערך של הפריט הנוכחי
// תואם לערך הצפוי ב-expectedValues באינדקס הנוכחי.
expect(currentOption.value).toBe(expectedValues[index]);

// 7. רק מהסיבוב השני והלאה,
// שמור את האובייקט שנמצא
// מיקום אחד לפני הפריט הנוכחי.
// תן למשתנה את השם:
// previousOption
if (index > 0){
 const previousIndex = index - 1;
 assert(options[previousIndex] !== undefined, `Expected a previous option at index ${previousIndex}`);
 const previousOption = options[previousIndex];

// 8. ודא שהטקסט של הפריט הקודם
// תואם לטקסט הצפוי מתוך מערך הציפיות הנפרד
// expectedLabels באינדקס הקודם.
 expect(previousOption.label).toBe(expectedLabels[previousIndex]);


// 9. ודא שהערך של הפריט הקודם
// תואם לערך הצפוי מתוך מערך הציפיות הנפרד
// expectedValues באינדקס הקודם.
expect(previousOption.value).toBe(expectedValues[previousIndex]);
  

}

}

});



// --------------------------------------------------------
// Example 31 - Understanding Index Conditions
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 31 - Understanding Index Conditions
test('Example 31 - Understanding Index Conditions', async () => {

// 2. צור מערך בשם:
// options
// עם ארבעת האובייקטים הבאים לפי הסדר:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
// Option 2 - ערך '2'
const options = [
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'}
];
const expectedValues = ['1', '2', '1', '2'];



// 3. צור לולאה שעוברת על כל הפריטים במערך.
// בכל סיבוב שמור גם את המיקום של הפריט.
for (const [index, option] of options.entries()){

// 4. רק בסיבוב הראשון,
// ודא שהטקסט של הפריט הנוכחי הוא:
// Option 1
if (index === 0) {

  expect(option.label).toBe('Option 1');
}


// 5. רק מהסיבוב השני והלאה,
// שמור את הפריט הקודם.
// תן למשתנה את השם:
// previousOption
if (index > 0){

const previousIndex = index - 1;
assert(options[previousIndex] !== undefined, `Expected a previous option at index ${previousIndex}`);
const previousOption = options[previousIndex];

// 6. בתוך אותו תנאי,
// ודא שהערך של הפריט הקודם
// תואם לערך הצפוי ב-expectedValues באינדקס הקודם.
expect(previousOption.value).toBe(expectedValues[previousIndex]);

}

// 7. רק בסיבוב השלישי,
// ודא שהטקסט של הפריט הנוכחי הוא:
// Option 1
if (index === 2){
  expect(option.label).toBe('Option 1');

}

// 8. רק בסיבוב הרביעי,
// ודא שהערך של הפריט הנוכחי הוא:
// '2'
if (index === 3){

  expect(option.value).toBe('2');
}


}


});



// --------------------------------------------------------
// Example 32 - Understanding Nested Conditions
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 32 - Understanding Nested Conditions
test('Example 32 - Understanding Nested Conditions', async () => {

// 2. צור מערך בשם:
// options
// עם ארבעת האובייקטים לפי הסדר:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
// Option 2 - ערך '2'
const options = [
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'}
];



// 3. צור לולאה שעוברת על כל הפריטים במערך.
// בכל סיבוב שמור גם את המיקום של הפריט.
for (const [index, option] of options.entries()){

// 4. רק מהסיבוב השני והלאה,
// צור תנאי שיאפשר לבצע בדיקות נוספות.
if (index > 0) {

// 5. בתוך התנאי של שלב 4,
// שמור את הפריט שנמצא במיקום הקודם.
// תן למשתנה את השם:
// previousOption
const previousOption = options[index - 1];
assert(previousOption !== undefined, `Expected a previous option at index ${index - 1}`);

// 6. בתוך אותו תנאי,
// רק בסיבוב השלישי,
// ודא שהטקסט של הפריט הקודם הוא:
// Option 2
if (index === 2) {

  expect(previousOption.label).toBe('Option 2');

}

// 7. בתוך התנאי של שלב 4,
// רק בסיבוב הרביעי,
// ודא שהערך של הפריט הקודם הוא:
// '1'
if (index === 3) {

  expect(previousOption.value).toBe('1');
}
  
}

// 8. מחוץ לתנאי של שלב 4,
// אבל עדיין בתוך הלולאה,
// רק בסיבוב הראשון,
// ודא שהערך של הפריט הנוכחי הוא:
// '1'
if (index === 0) {

expect(option.value).toBe('1');

}

}

});



// --------------------------------------------------------
// Example 33 - Current and Previous Selection Conditions
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 33 - Current and Previous Selection Conditions
test('Example 33 - Current and Previous Selection Conditions', async () => {


// 2. צור מערך בשם:
// options
// עם חמשת האובייקטים הבאים לפי הסדר:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
const options = [
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'}
];


// 3. צור לולאה שעוברת על כל הפריטים במערך.
// בכל סיבוב שמור גם את המיקום של הפריט.
for (const [index, option] of options.entries()) {

// 4. בכל סיבוב, שמור את הפריט הנוכחי.
// תן למשתנה את השם:
// currentOption
const currentOption = options[index];
assert(currentOption !== undefined, `Expected a current option at index ${index}`);


// 5. רק בסיבוב הראשון,
// ודא שהטקסט של הפריט הנוכחי הוא:
// Option 1
if (index === 0) {

  expect(currentOption.label).toBe('Option 1');
}

// 6. רק מהסיבוב השני והלאה,
// שמור את הפריט הקודם.
// תן למשתנה את השם:
// previousOption
if (index > 0) {

const previousOption = options[index - 1];
assert(previousOption !== undefined, `Expected a previous option at index ${index - 1}`);

// 7. בתוך התנאי של שלב 6,
// רק בסיבוב השני,
// ודא שהטקסט של הפריט הקודם הוא:
// Option 1
if (index === 1) {

  expect(previousOption.label).toBe('Option 1');
}

// 8. בתוך התנאי של שלב 6,
// רק בסיבוב השלישי,
// ודא שהערך של הפריט הקודם הוא:
// '2'
if (index === 2) {

  expect(previousOption.value).toBe('2');
}


// 9. בתוך התנאי של שלב 6,
// רק בסיבוב החמישי,
// ודא שהטקסט של הפריט הקודם הוא:
// Option 2
if (index === 4) {

  expect(previousOption.label).toBe('Option 2');
}

}

// 10. מחוץ לתנאי של שלב 6,
// אבל עדיין בתוך הלולאה,
// רק בסיבוב הרביעי,
// ודא שהערך של הפריט הנוכחי הוא:
// '2'
if (index === 3) {

  expect(currentOption.value).toBe('2');
}

}

});





// --------------------------------------------------------
// Example 34 - Independent vs Nested Conditions
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 34 - Independent vs Nested Conditions
test('Example 34 - Independent vs Nested Conditions', async () => {

// 2. צור מערך בשם:
// options
// עם חמשת האובייקטים הבאים לפי הסדר:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
const options = [
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'},
  {label: 'Option 2', value: '2'},
  {label: 'Option 1', value: '1'}
];

// 3. צור לולאה שעוברת על כל הפריטים במערך.
// בכל סיבוב שמור גם את המיקום של הפריט.
for (const[index, option] of options.entries()) {

// 4. בכל סיבוב, שמור את הפריט הנוכחי.
// תן למשתנה את השם:
// currentOption
const currentOption = options[index];
assert(currentOption !== undefined, `Expected a current option at index ${index}`);

// 5. רק בסיבוב הראשון,
// ודא שהטקסט של הפריט הנוכחי הוא:
// Option 1
if (index === 0) {

  expect(currentOption.label).toBe('Option 1');

}

// 6. רק מהסיבוב השני והלאה,
// צור תנאי שבתוכו יבוצעו בדיקות נוספות.
if (index > 0) {

// 7. בתוך התנאי של שלב 6,
// שמור את הפריט הקודם.
// תן למשתנה את השם:
// previousOption
const previousOption = options[index - 1];
assert(previousOption !== undefined, `Expected a previous option at index ${index - 1}`);

// 8. בתוך התנאי של שלב 6,
// רק בסיבוב השני,
// ודא שהערך של הפריט הקודם הוא:
// '1'
if (index === 1) {

  expect(previousOption.value).toBe('1');

}


// 9. בתוך התנאי של שלב 6,
// רק בסיבוב הרביעי,
// ודא שהטקסט של הפריט הקודם הוא:
// Option 1
if (index === 3) {

  expect(previousOption.label).toBe('Option 1');
}


}

// 10. מחוץ לתנאי של שלב 6,
// אבל עדיין בתוך הלולאה,
// רק בסיבוב השלישי,
// ודא שהערך של הפריט הנוכחי הוא:
// '1'
if (index === 2) {

  expect(currentOption.value).toBe('1');

}

// 11. מחוץ לתנאי של שלב 6,
// אבל עדיין בתוך הלולאה,
// רק בסיבוב החמישי,
// ודא שהטקסט של הפריט הנוכחי הוא:
// Option 1
if (index === 4) {

  expect(currentOption.label).toBe('Option 1');
}

};

});



// --------------------------------------------------------
// Example 35 - Verify Current and Previous Values
// --------------------------------------------------------

// 1. צור טסט חדש בשם:
// Example 35 - Verify Current and Previous Values
test('Example 35 - Verify Current and Previous Values', async () => {


// 2. צור מערך בשם:
// options
// עם חמשת האובייקטים הבאים לפי הסדר:
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
// Option 2 - ערך '2'
// Option 1 - ערך '1'
const options = [
  {label: 'Option 1' , value: '1'},
  {label: 'Option 2' , value: '2'},
  {label: 'Option 1' , value: '1'},
  {label: 'Option 2' , value: '2'},
  {label: 'Option 1' , value: '1'},
];
const expectedLabels = ['Option 1', 'Option 2', 'Option 1', 'Option 2', 'Option 1'];
const expectedValues = ['1', '2', '1', '2', '1'];



// 3. צור לולאה שעוברת על כל הפריטים במערך.
// בכל סיבוב שמור גם את מיקום הפריט.
for (const [index] of options.entries()) {

// 4. בכל סיבוב, שמור את הפריט הנוכחי.
// תן למשתנה את השם:
// currentOption
const currentOption = options[index];
assert(currentOption !== undefined, `Expected a current option at index ${index}`);


// 5. בכל סיבוב, ודא שהטקסט של הפריט הנוכחי
// תואם לטקסט הצפוי ב-expectedLabels באינדקס הנוכחי.
expect(currentOption.label).toBe(expectedLabels[index]);


// 6. בכל סיבוב, ודא שהערך של הפריט הנוכחי
// תואם לערך הצפוי ב-expectedValues באינדקס הנוכחי.
expect(currentOption.value).toBe(expectedValues[index]);


// 7. רק מהסיבוב השני והלאה,
// שמור את הפריט הקודם.
// תן למשתנה את השם:
// previousOption
if (index > 0) {

const previousOption = options[index - 1];
assert(previousOption !== undefined, `Expected a previous option at index ${index - 1}`);

// 8. בתוך התנאי של שלב 7,
// ודא שהטקסט של הפריט הקודם
// שונה מהטקסט של הפריט הנוכחי.
expect(previousOption.label).not.toBe(currentOption.label);

// 9. בתוך אותו תנאי,
// ודא שהערך של הפריט הקודם
// שונה מהערך של הפריט הנוכחי.
expect(previousOption.value).not.toBe(currentOption.value);

};

// 10. מחוץ לתנאי של שלב 7,
// אבל עדיין בתוך הלולאה,
// רק בסיבוב החמישי,
// ודא שהטקסט של הפריט הנוכחי הוא:
// Option 1
if (index === 4) {
  expect(currentOption.label).toBe('Option 1');


};

};

});

































































































































































































































// 8. סגור את השלב, הלולאה והטסט.



































































































