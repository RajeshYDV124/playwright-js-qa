const suiteName = "Checkout Regression";
const total = 50;
const passed = 46;
const failed = 3;
const avgDurationSec = 2.4;

// === Checkout Regression ===
// Total: 50
// Passed: 46 | Failed: 3 | Skipped: 1
// Pass rate: 92%
// Total run time: 120 sec
// Release ready: false
// isReleaseReady = passRate is at least 95

const skipped = total - passed - failed;
// console.log(skipped);
const totalRunTime = avgDurationSec * total;
// console.log(totalRunTime);
const passRate = (passed/total) * 100;
// console.log(passRate);
const isReleaseReady = passRate >= 95;
// console.log(isReleaseReady);
const report = `=== Checkout Regression ===
Total: ${total}
Passed : ${passed} | Failed : ${failed} | Skipped : ${skipped}
pass rate : ${passRate}%
Total run time : ${totalRunTime} sec
Release ready : ${isReleaseReady}`;
console.log(report);