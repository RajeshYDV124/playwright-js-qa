// Bug A: should print 15
let total = "10";
console.log(Number(total) + 5);

// // Bug B: should print true
const status = 404;
console.log(`${status === 404}`);

// // Bug C: should print Passed: 8
let passed = 7;
passed += 1;
console.log(`Passed: ${passed}`);

// // Bug D: should print true only when both are true
const loggedIn = true;
const hasCart = false;
console.log(loggedIn && hasCart);