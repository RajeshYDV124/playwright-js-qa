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
