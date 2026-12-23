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

// ===== STEP 1: Build the tools (functions) =====

function countByStatus(results, status) {
  return results.filter((test) => test.status === status).length;
}

function getPassRate(passed, ran){
  return Number(((passed / ran) * 100)).toFixed(2);
}

function getReleaseStatus(passRate){
    if  (passRate >= 95) return "READY";
    if  (passRate >= 85) return "NEED REVIEW";
    return "BLOCKED";
}

// ===== STEP 2: The test data =====

// ===== STEP 3: Use the tools =====





const passed = countByStatus(results, "PASS");
const failed = countByStatus(results, "FAIL");
const skipped = countByStatus(results, "SKIP");

// const passed = countBystatus(results, "PASS").length;
// const failed = countBystatus(results, "FAIL").length;
// const skipped = countBystatus(results, "SKIP").length;
const ran = results.length - skipped;
const rate = getPassRate(passed, ran);

// console.log(countBystatus(results, "PASS").length);
// console.log(countBystatus(results, "FAIL").length);
// console.log(countBystatus(results, "SKIP").length);

// ===== STEP 4: Print the report =====

console.log(`Total: ${results.length} | Passed: ${passed} | Failed:${failed} | Skipped: ${skipped}`);
console.log(`pass rate: ${rate}% | status : ${getReleaseStatus(rate)}`);