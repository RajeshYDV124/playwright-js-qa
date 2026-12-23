// function greetTester() {
//     console.log("Hello");
// }
// greetTester();
// greetTester();

// //2. Parameters: giving a function inputs

// function logBug(id, severity){
//     console.log(`Current bug id is ${id} and it's severity is ${severity}`);
// }
// logBug(11, "High");
// logBug(12, "Medium");

//3. return: getting a result back

// function calculatePassRate(passed, total) {
//     return (passed / total ) * 100;
// }

// const rate = calculatePassRate(40, 100);
// console.log(`passrate is ${rate}%`);

//Print vs return (very common mistake):

// function addPrint(a, b) { console.log(a + b); }
// function addReturn(a, b) { return a + b; }

// const x = addPrint(2, 3); 
// console.log(`X = ${x}`);   // shows 5, but x is undefined
// const y = addReturn(2, 3);
// console.log(`Y is ${y}`);   // shows nothing, but y is 5

 //4. Default parameters

//  function openBrowser (browser = "Chrome"){
//     console.log(`Default browser is ${browser}`);
//  }

//  openBrowser();
// openBrowser("firefox");

//5. Arrow functions: the short form

// function double(n) {
//     return n * 2;
// }
// const doubleArrow = (n) => n * 2;

// console.log(double(5));
// console.log(doubleArrow(5));

// 6. Functions inside functions (callbacks)

// const isPassed = (result) => result.status === "PASS";

// const checkResult = [{status : "PASS"}, {status : "FAIL"},{status : "PASS"}];

// console.log(checkResult.filter(isPassed).length);

//7. Scope: where variables live

// function runTest() {
//   const result = "PASS";
//   console.log(result);   // PASS
// }

// runTest();
// console.log(result);

// function runTest() {
//   const result = "PASS";
//   console.log(result);   // PASS
  
// }

// runTest();

//Example 2: getting the value out with return

// function runTest() {
//   return "PASS";
// }
// const result = runTest();
// console.log(result);

//Example 3: an outside variable is visible inside

// const stage = "DEV";

// function runTest() {
//   console.log(stage);
// }
// runTest();

// So it only works one way:

// Outside → inside: allowed ✅
// Inside → outside: not allowed ❌

// Example 4: same name, no clash

// function logInTest() {
//   const result = "PASS";
//   console.log(result);
// }

// function addTocart() {
//   const result = "FAIL";
//   console.log(result);
// }
// logInTest();
// addTocart();

// //Both functions use a variable called result, but each one has its own private copy. They never mix.

// Why this matters in testing

// Every test should be independent: one test's data shouldn't change another test's result. If all tests shared one outside variable:

// let result = "";
// function runTest() {
//   result = "FAIL";
//   console.log(result);
// }

// function runTest1() {
//   console.log(result);
// }

// runTest();
// runTest1();

// Test 1 Write greet(name) that returns Hello, <name>!. Call it with your name and print the result.

// function greet(name) {
//   return `Hello, ${name}`;
// }
// const message = greet("Rajesh");
// console.log(message);

//Write isEven(number) that returns true or false. Test it with 4 and 7.

// function isEven(number) {
//   if (number % 2 === 0){
//     return true;
//   } else {
//     return false;
//   }
// }
// console.log(isEven(4));   // true
// console.log(isEven(7));   // false

function isEven(number) {
  return number % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(7));


