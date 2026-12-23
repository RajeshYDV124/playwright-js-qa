const suiteName = "Checkout Regression";

const results = [
  { id: "TC-01", name: "Login with valid user",   status: "PASS", durationSec: 2.1, browser: "Chrome" },
  { id: "TC-02", name: "Login with wrong password", status: "PASS", durationSec: 1.8, browser: "Chrome" },
  { id: "TC-03", name: "Add item to cart",        status: "FAIL", durationSec: 3.4, browser: "Firefox" },
  { id: "TC-04", name: "Apply coupon",            status: "SKIP", durationSec: 0,   browser: "Firefox" },
  { id: "TC-05", name: "Checkout as guest",       status: "PASS", durationSec: 4.2, browser: "Edge" },
  { id: "TC-06", name: "Payment with card",       status: "FAIL", durationSec: 5.0, browser: "Chrome" },
  { id: "TC-07", name: "Order confirmation email", status: "PASS", durationSec: 2.6, browser: "Edge" },
  { id: "TC-08", name: "Track order",             status: "PASS", durationSec: 1.9, browser: "Chrome" }
];

console.log(`=== ${suiteName} ===`);

// Step 1: Counts
const total = results.length;
const passed = results.filter((pass) => pass.status === "PASS").length;
const failed = results.filter((fail) => fail.status === "FAIL").length;
const skipped = results.filter((skip) => skip.status === "SKIP").length;

console.log(`Total: ${total} | Passed: ${passed} | Failed: ${failed} | Skipped: ${skipped}`);

// Step 2: Pass rate (of tests that ran)
const passRate = Number((passed / (total - skipped) * 100).toFixed(2));
console.log(`Pass rate: ${passRate}%`);

// Step 3: Total run time
let totalDuration = 0;
for (const result of results) {
  totalDuration += result.durationSec;
}
console.log(`Total run time: ${totalDuration} sec`);

// Step 5: Slowest test
const slowestTest = results.find((test) => test.durationSec === 5.0);
console.log(`Slowest: ${slowestTest.id} ${slowestTest.name} (${slowestTest.durationSec} sec)`);

// Step 4: Failed tests
console.log("Failed tests:");
const failedTests = results.filter((fail) => fail.status === "FAIL");
const failedLines = failedTests.map((fail) => `${fail.id} ${fail.name} (${fail.browser})`);
console.log(failedLines.join("\n"));

// Step 6: Status
let status;
if (passRate >= 95) {
  status = "READY";
} else if (passRate >= 85) {
  status = "NEEDS REVIEW";
} else {
  status = "BLOCKED";
}
console.log(`Status: ${status}`);