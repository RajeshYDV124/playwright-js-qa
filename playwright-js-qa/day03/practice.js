// const totalTests = 40;
// const passed = 33;
// const skipped = 3;
// const failed = totalTests - passed - skipped;
// const  passRate = (passed / totalTests) * 100;
// console.log(`Total: ${totalTests} | Passed: ${passed} | Failed: ${failed} | Skipped: ${skipped} | Pass rate: ${passRate}%`);

// Start with let bugCount = 0;
// Use ++ three times to add 3 bugs.
// Use += to add 5 more.
// Use -- once to close one bug.
// Print: Open bugs: 7

let bugCount = 0;
bugCount++;
bugCount++;
bugCount++;
bugCount += 5;
bugCount--;
console.log(`Open bugs: ${bugCount}`);

// Add below Task 2:

// Create const expectedStatus = 200; (a number).
// Create const actualStatus = "200"; (text, the way APIs sometimes return it).
// Print the strict comparison:
// Strict match: false
// Convert actualStatus to a number and compare again:
// After conversion: true

const expectedStatus = 200;
const actualStatus = "200";
console.log(`Strict match: ${expectedStatus === actualStatus}`);

const actualStatusNum = Number(actualStatus);
console.log(`After Conversion : ${expectedStatus === actualStatusNum}`);

// Create responseTimeMs = 1850 and limitMs = 2000.
// Print Within limit: true using a comparison.
// Then change responseTimeMs to 2400, run again, and confirm it prints Within limit: false.

const responseTimeMs = 2400;
const limitMs = 2000;
console.log(`Within limit: ${responseTimeMs <= limitMs}`);

// Task 5: Release decision

// A release is ready only if the pass rate is at least 95% and there are no critical bugs.

// Create passRate = 96 and criticalBugs = 0.
// Print Release ready: true using one combined condition.
// Before running each, predict the result for these combinations:

// const passRate = 96;
// const criticalBugs = 0;
// console.log(`Release Ready : ${passRate >= 95 && criticalBugs === 0}`);

// Task 6: Price check

// First, the concept: .replace()
// .replace() finds some text inside a string and swaps it for something else.

// console.log("$1,500".replace("$","").replace(",",""));
// console.log("$1,500".replace("$", "").replace(",", "")); 

// const word = "Hello World";
// console.log(word.replace("World","QA"));
// console.log(word.replace("o", ""));

// A product page shows "₹1,299". With 2 items, the cart total should be 2598.

// const priceText = "$1,299";
// const price = Number(priceText.replace("$","").replace(",",""));
// // console.log(price, typeof(price));
// console.log(`Total is: ${price *2}`);
// console.log(`Cart Total Correct : (${price * 2  === 2598})`);

// const pricetext = "$1,300";
// const price = Number(pricetext.replace("$","").replace(",",""));
// console.log(`Total is : ${price * 2}`);
// console.log(`Compare is : ${price * 2 === 2610}`);

// Task 7: Even or odd

// Concept recap: % gives the remainder after dividing.

// 14 % 2 → 0 (divides evenly, so it's even)
// 15 % 2 → 1 (1 left over, so it's odd)

// Your task

// Create const testNumber = 14;
// Print Is even: true by checking whether testNumber % 2 is strictly equal to 0.
// Change it to 15, run again, and confirm it prints Is even: false.

// Hint: combine % and === inside ${ }.

const testNumber = 14;
console.log(`Print Is even : ${testNumber % 2 === 0}`);
console.log(`Print Is odd : ${testNumber % 2 !== 0}`);