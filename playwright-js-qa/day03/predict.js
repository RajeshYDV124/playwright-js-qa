console.log(7 + 3 * 2);        // my guess: 13
console.log((7 + 3) * 2);      // my guess: 20
console.log(17 % 5);           // my guess: 2
console.log(2 ** 4);           // my guess: 16
console.log("3" + 4 + 5);      // my guess: 345
console.log(3 + 4 + "5");      // my guess: 75
console.log(10 == "10");       // my guess: true
console.log(10 === "10");      // my guess: false
console.log(null == undefined);  // my guess: true
console.log(null === undefined); // my guess: false
console.log(5 > 3 && 2 > 4);   // my guess: false
console.log(5 > 3 || 2 > 4);   // my guess: true
console.log(!(10 >= 10));      // my guess: false

Given:

// totalTests = 40
// passed = 33
// skipped = 3

// Calculate:

// failed = total minus passed minus skipped
// passRate = passed ÷ total × 100

// Print exactly:

// Total: 40 | Passed: 33 | Failed: 4 | Skipped: 3 | Pass rate: 82.5%

