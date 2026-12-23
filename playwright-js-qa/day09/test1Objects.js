const testCase = {
  id: "TC-01",
  title: "Login with valid user",
  priority: "High",
  isAutomated: false
};

console.log(testCase.title);         // Login with valid user
console.log(testCase["priority"]);   // High
console.log(testCase.priority);   // High

testCase.isAutomated = true;    // change
testCase.owner = "Rajesh";      // add
delete testCase.priority;       // delete
console.log(testCase);

// Task 3: Read nested data
const apiResponse = {
  status: 200,
  data: { user: { name: "Ravi", roles: ["Admin", "Finance"] } }
};

console.log(apiResponse.data.user.name);      // Ravi
console.log(apiResponse.data.user.roles[1]);   // Finance