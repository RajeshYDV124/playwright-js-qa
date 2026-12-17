// getPriority(severity) returns P1–P4 for Critical, High, Medium and Low, and Unknown otherwise.

// function getPriority(severity) {
//     if (severity === "Critical") return "P1";
//     if (severity === "High") return "P2";
//     if (severity === "Medium") return "P3";
//     if (severity === "Low") return "P4";
//     return "Unknown";
// }

// console.log(getPriority("Critical"));
// console.log(getPriority("High"));
// console.log(getPriority("Medium"));
// console.log(getPriority("Low"));
// console.log(getPriority("Blocker"));

//formatBug(id, title, severity = "Medium") returns Bug #101 [Medium]: Title. Call it once with a severity and once without.

// function formatBug(id, title, severity = "Medium") {
//     return (`Bug #${id} [${severity}]: ${title}`);
// }
// const bug1 = formatBug(101, "Bug Title", "High");
// const bug2 = formatBug(102, "Bug Title2");

// console.log(bug1);
// console.log(bug2);

//An arrow function toRupees(text) turns "₹1,299" into the number 1299.

// const toRupees = (text) => Number(text.replace("$","").replaceAll(",", ""));

// console.log(toRupees("$1,299"));
// console.log(toRupees("$1,299,999"));
// console.log(typeof toRupees("$1,299"));

// function toRupees1(text) {
//     return Number(text.replace("$","").replaceAll(",",""));
// }

// console.log(toRupees1("$1,299"));

//6.An arrow function isWithinLimit(timeMs, limitMs = 2000) returns true/false. Use it with filter on [1200, 950, 2300, 1800, 3100] to 
// get the slow responses.

const isWithinLimit= (timeMs, limitMs = 2000) => timeMs <= limitMs;
// console.log(isWithinLimit(1200));
// console.log(isWithinLimit(2300));

const responseTime = [1200, 950, 2300, 1800, 1100];
const slowResponse = responseTime.filter((time) => !isWithinLimit(time));
console.log(slowResponse);

//Using the Day 7 results data, write getFailedLines(results) that returns an array of lines like TC-03 Add item to cart (Firefox).

const results = [
  { id: "TC-01", name: "Login with valid user", status: "PASS", durationSec: 2.1, browser: "Chrome" },
  { id: "TC-02", name: "Login with wrong password", status: "PASS", durationSec: 1.8, browser: "Chrome" },
  { id: "TC-03", name: "Add item to cart", status: "FAIL", durationSec: 3.4, browser: "Firefox" },
  { id: "TC-04", name: "Apply coupon", status: "SKIP", durationSec: 0, browser: "Firefox" },
  { id: "TC-05", name: "Checkout as guest", status: "PASS", durationSec: 4.2, browser: "Edge" },
  { id: "TC-06", name: "Payment with card", status: "FAIL", durationSec: 5.0, browser: "Chrome" },
  { id: "TC-07", name: "Order confirmation email", status: "PASS", durationSec: 2.6, browser: "Edge" },
  { id: "TC-08", name: "Track order", status: "PASS", durationSec: 1.9, browser: "Chrome" }
];

function getFailedLines(results){
    return results.filter((test) => test.status === "FAIL").map((test) => `${test.id} ${test.name} (${test.browser})`);
}

console.log(getFailedLines(results));