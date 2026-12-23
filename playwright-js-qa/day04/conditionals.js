// const statusCode = 121;

// if (statusCode === 200){
//     console.log("Status is perfect");
// }
// else{
//     console.log("Failed");
// }

// const statusCode = 200;

// if (statusCode === 200) {
//   console.log("Request succeeded");
// }

// ==================================================================================================================================

// 3. else if: more than two paths
// const passedRate = 84;
// if (passedRate >= 95){
//     console.log("It is passed");
// }else if(passedRate >= 85){
//     console.log("Need improvement");
// }else{
//     console.log("Blocked");
// }

// ==================================================================================================================================

// 4. Combining conditions with && and ||
// const statusCode = 200;
// const responseTimeMs = 1800;

// if(statusCode === 200 && responseTimeMs <= 2000){
//     console.log("OK");
// }else{
//     console.log("Failed");
// }

// ==================================================================================================================================

//5. Truthy and falsy inside if

// Any value can go in the condition, and JS treats it as true or false (Day 2's falsy list):

// const errorMessage = "123";

// if(errorMessage){
//     console.log(`Error message is : ${errorMessage}`);
// }else{
//     console.log("None");
// }

// ==================================================================================================================================

//6. Ternary operator: a one-line if...else
// condition ? valueIfTrue : valueIfFalse
// isPassed → the condition being checked
// ? → "if that's true, use…"
// "PASS" → the value used when true
// : → "otherwise, use…"
// "FAIL" → the value used when false

// const value = true;
// const result = value ? "itIsTrue" : "itIsFalse";
// console.log(result);

// const bottle = false;
// const result = bottle ? "Yes" : "No";
// console.log(result);

// const statusCode = 200;
// const result = statusCode === 200 ? "Passed" : "Failed";
// console.log(result);
// ==================================================================================================================================
// 7. switch: one value, many exact matches
// const browser = "xx";
// switch (browser){
//     case "chrome" : 
//     console.log("it is chrome");
//     break;

//     case "Firefox" :
//         console.log("it is Firefx");
//         break;

//     case "Safari" :
//         console.log("It is safari");
//         break;

//     default : 
//     console.log("None")
// }

// ==================================================================================================================================

// const statusCode = 404;
// if (statusCode === 200){
//     console.log("ok");
// }else if (statusCode === 404){
//     console.log("Not Found");
// }else if (statusCode === 500){
//     console.log("Server side issue");
// }else {
//     console.log("Unknown");
// }

// const passRate = 92;
// const result = passRate >= 95 ? "Above" : "Below";
// console.log(`Status code is : ${result}`);


//Grade a test run: given passRate, print READY (≥ 95), NEEDS REVIEW (≥ 85) or BLOCKED (below 85). Test it with 98, 90 and 70.

// const passRate = 70;
// if (passRate >= 95){
//     console.log("Ready");
// } else if (passRate >= 85) {
//     console.log("Need Review");
// } else {
//     console.log("Blocked");
// }

// Task 2: Severity → priority with switch

// Given const severity = "High";, print:

// "Critical" → P1
// "High" → P2
// "Medium" → P3
// "Low" → P4
// anything else → Unknown severity

// const severity = "High";
// switch (severity) {
// case ("Critical") :
//     console.log("P1");
//     break;
// case ("High") :
//     console.log("P2");
//     break;
// case ("Medium") :
//     console.log("P3")
//     break;
// case ("Low") : 
// console.log("P4");
// break;
// default : 
// console.log("Unknown severity");
// }

// ==================================================================================================================================

// ================================================================================================================================
// const username = "rajesh";
// const password = "rajesh";

// // if (username !== "" && password !== !""){
// //     console.log("Login Allowed");
// // }else {
// //     console.log("Not Allowed");
// // }

// if (username && password){
//      console.log("Login Allowed");
// }else {
//     console.log("Not Allowed");
// }

// if (username === password){
//     console.log("Both are same");
// }

// ==================================================================================================================================

// Task 4: Title check with a ternary

// const expectedTitle = "Checkout | ZShop";
// const actualTitle = "Checkout | ZShop";

// const result = (expectedTitle === actualTitle) ? "Pass" : "Fail";
// console.log(`Title check : ${result}`);

// ==================================================================================================================================

// Task 5: Upgrade your Day 3 report

// Copy your day03/report.js code into day04/report.js, then add a status line using the rules from Task 1:

// pass rate ≥ 95 → READY
// pass rate ≥ 85 → NEEDS REVIEW
// below 85 → BLOCKED

// Expected output (with the same values as Day 3):

// === Checkout Regression ===
// Total: 50
// Passed: 46 | Failed: 3 | Skipped: 1
// Pass rate: 92%
// Total run time: 120 sec
// Status: NEEDS REVIEW

const suiteName = "Checkout Regression";
const total = 50;
const passed = 46;
const failed = 3;
const avgDurationSec = 2.4;

const skipped = total - passed - failed;
const passRate = (passed / total) * 100;
const totalRunTime = avgDurationSec * total;
const isReleaseReady = passRate >= 95;
// const result = (passRate >= 95 ? "Ready" : "Need review");

let status;
if (passRate >= 95){
    status = "Ready";
} else if ( passRate >= 85 ){
    status = "Need Review";
}else {
    status = "Blocked";
}

const report = `=== ${suiteName} ===
Total: ${total}
Passed: ${passed} | Failed: ${failed} | Skipped: ${skipped}
Pass rate: ${passRate}%
Total run time: ${totalRunTime} sec
Release ready: ${isReleaseReady}
Status : ${status}`;

console.log(report);
