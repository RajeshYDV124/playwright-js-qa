// //includes()

// const roles = ["Manager", "Admin", "HR"];
// const userRole = ("Manager");

// if (roles.includes(userRole)) {
//     console.log("Access Granted");
// } else {
//     console.log("Access Denied");
// }

// //indexof()

// const colors = ["Red", "Blue", "White"];
// const colorRed = "Red";
// const colorGreen = "Green";

// const findRed = colors.indexOf(colorRed);
// const findGreen = colors.indexOf(colorGreen);

// if (findRed !== -1) {
//     console.log (`Position is : ${findRed + 1} `);
// } else {
//     console.log (`It is not part of Colors`);
// }

// if (findGreen !== -1) {
//     console.log (`Position is : ${findGreen + 1} `);
// } else {
//     console.log (`${colorGreen} It is not part of Colors`);
// }

// const supportedBrowsers = ["Chrome", "Firefox", "Edge"];

// includes() — "Is it there?"

// Returns: true or false

// Use when: you only need a yes/no answer.

// console.log(supportedBrowsers.includes("Edge"));    // true
// console.log(supportedBrowsers.includes("Safari"));  // false

//Role

// const Jobs = ["Manager", "Admin"];
// const findRole = "QA";

// console.log(Jobs.includes(findRole) ? "Yes" : "No");

const apiCalls = [200, 201, 204];
const statusCalls = 201;

if (apiCalls.includes(statusCalls)) {
    console.log("Yes, it is there");
} else {
    console.log("No, It is not there");
}

// indexOf() — "Where is it?"

// Returns: the position (starting at 0), or -1 if not found

// Use when: you need the location, or want to know the order.

const steps = ["Login", "Search", "AddToCart", "CheckOut"];

const number = steps.indexOf("CheckOut");
console.log(number);
console.log(steps.indexOf("payments"));

const failedStep = "AddToCart";
const failedOne = steps.indexOf("AddToCart");
console.log(`Failed steps is : ${failedOne + 1}`);

console.log(`AddToCart : ${failedOne}`);
console.log(` checkout : ${number}`);

if (failedOne < number) {
    console.log(`The steps are corrrect`);
} else {
    console.log(`Issue on the steps.`);
}








// const testSteps = ["Login", "Search", "AddToCart", "CheckOut"];
// const failedStep = ("AddToCart");
// const failed = ("Payment");

// const failedStepPosition  = testSteps.indexOf(failedStep);
// const failedPosition  = testSteps.indexOf(failed);

// if (failedStepPosition !== -1){
//     console.log(`Failed position is ${failedStepPosition + 1} : ${failedStep}`);
// } else {
//     console.log(`${failedStep} is not part of TestSteps`);
// }

// if (failedPosition !== -1){
//     console.log(`Failed position is ${failedPosition + 1} : ${failed}`);
// } else {
//     console.log(`${failed} is not part of TestSteps`);
// }