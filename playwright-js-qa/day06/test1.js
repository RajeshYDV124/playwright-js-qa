// //Given const testCases = ["TC-1", "TC-2", "TC-3"];, add "TC-4" to the end and "TC-0" to the start. Print the array and its length.

// const testCases = ["TC-1", "TC-2", "TC-3"];
// testCases.push("TC-4");
// testCases.unshift("TC-0");
// console.log(testCases);
// console.log(testCases.length);

// //Print the first and last test case, using length for the last one.
// console.log("First TC : ", testCases[0]);
// console.log("Last TC : ", testCases[testCases.length - 1]);

//Given const supportedBrowsers = ["Chrome", "Firefox", "Edge"];, print Safari supported: false.

// const supportedBrowsers = ["Chrome", "Firefox", "Edge"];
// console.log("safari supported: ", supportedBrowsers.includes("Safari"));

//Given const scores = [95, 72, 88, 100, 64];, use filter to keep scores of 80 or above. Print them and how many there are.

// const scores = [95, 72, 88, 100, 64];
// const filterScores = scores.filter((score) => score>= 80);
// console.log("Scores above 80:" , filterScores);
// console.log("Number of scores above 80: ", filterScores.length);

//Given const names = ["asha", "ravi", "neel"];, use map to make them uppercase. Hint: .toUpperCase().

// const names = ["asha", "ravi", "neel"];
// const upperCaseNames = names.map((name) => name.toUpperCase());
// console.log("Uppercase names :", upperCaseNames);

//Using the users array from section 6, use find to get the user named "Neel" and print their role.

// const users = [
//   { name: "Asha", role: "Admin" },
//   { name: "Ravi", role: "Finance" },
//   { name: "Neel", role: "Finance" }
// ];

// const neel = users.find((user) => user.name === "Neel");
// console.log(`Neel's role: ${neel.role}`);   // Neel's role: Finance

//Given const results = ["PASS", "FAIL", "PASS", "SKIP", "PASS"];, use filter to print Passed: 3 | Failed: 1 | Skipped: 1, with no loops.

// const results = ["PASS", "FAIL", "PASS", "SKIP", "PASS"];
// const passed = results.filter((result) => result === "PASS");
// const failed = results.filter((result) => result === "FAIL");
// const skipped = results.filter((result) => result === "SKIP");
// console.log(`Passed: ${passed.length} | Failed : ${failed.length} | Skipped : ${skipped.length}`);


const roles = [
    {name:"Asha", role:"Admin"},
    {name:"Ravi", role:"Finance"},
    {name:"Neel", role:"Finance"}
]

const findRole = roles.find((role) => role.name ==="Neel");
console.log("Role of Neel is :", findRole.role);
console.log(`Role of Neel is : ${findRole.role}`);