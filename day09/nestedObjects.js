//4. Nested objects and arrays inside objects

// const testRun = {
//     suite : "CheckOut"; 
//     env : { name: "Stage", URL : "https://www.abc.com"},
//     browsers : ["Chrome", "Firefox"]
// };

// console.log(testRun.suite);

const testRun = {
  suite: "CheckOut",
  env: { name: "Stage", URL: "https://www.abc.com" },
  browsers: ["Chrome", "Firefox"]
}                       // no ; here, still works ✅

console.log(testRun.suite);   // CheckOut
console.log(testRun.env.name);
console.log(testRun.browsers[1]); // Firefox
console.log(testRun.env.URL); // https://stage.example.com
//Safe reading with ?. (optional chaining): if a level might be missing, ?. returns undefined instead of crashing.
//console.log(testRun.config.timeout);    // ❌ TypeError: Cannot read properties of undefined
console.log(testRun.config?.timeout);   // undefined ✅ (no crash)



//Very useful when an API response is missing a field.
//5. Looping through an object
const bug = {id : 011, severity : "High", status : "Open"};

console.log(Object.keys(bug));
console.log(Object.values(bug));

for (const [key,value] of Object.entries(bug)){
    console.log(`${key} : ${value}`);
}
