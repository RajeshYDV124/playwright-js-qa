const apiResponse = {
  status: 200,
  data: { user: { name: "Ravi", roles: ["Admin", "Finance"] } }
};

//4. Using the same apiResponse, print apiResponse.data.address?.city. What do you get, and why doesn't it crash?

console.log(apiResponse.data.address?.city);   // undefined
//apiResponse.data.address = "Delhi";
//console.log(apiResponse.data.address);

//5. Loop through testCase with Object.entries and print each line as key → value.
const testCase = { id: "TC-01", title: "Login with valid user", status: "PASS" };

for (const [key, value] of Object.entries(testCase)) {
    console.log(`${key} -> ${value}`);
}

//6. Use destructuring to pull status and data out of apiResponse, then print status.

// const apiData = JSON.stringify(apiResponse);
// console.log((JSON.stringify(apiResponse)).status);

const {status, data} = apiResponse;
console.log(status);
console.log(data);

//7. Convert testCase to JSON text with JSON.stringify, print its typeof, then convert it back with JSON.parse and print its title.

const testCaseJson = JSON.stringify(testCase);
console.log(testCaseJson);  // {"id":"TC-01","title":"Login with valid user","status":"PASS"}
console.log(typeof testCaseJson); // string

const testCaseObject = JSON.parse(testCaseJson);
console.log(testCaseObject.title); // Login with valid user
console.log(typeof testCaseObject); // object

console.log(testCaseJson.title);    // undefined, because text has no .title
console.log(testCaseObject.title);  // Login with valid user

//8. Tester's task: given const responseText = '{"status":"ok","count":"3"}';, parse it, and check whether count is strictly 
// equal to the number 3. Print the result, then explain why it's false and fix it.

const responseText = '{"status":"ok","count":"3"}';
const responseTextObject = JSON.parse(responseText);
console.log(responseTextObject.count === 3);

//Look at the original JSON: "count":"3". The 3 is inside quotes, so the API sent it as text ("3"), 
// not a number. === checks the type too, so "3" === 3 is false.

console.log(typeof responseTextObject.count); // string

console.log(Number(responseTextObject.count) === 3);