// // for (let i = 1; i <= 3; i++) {
// //     console.log(`Test tun : ${i}`);
// // }

// // for (let i = 1; i <= 3; i++) {
// //   console.log(`Running test ${i}`);
// }


// const passRate = 95;
// if (passRate >= 96) {
// console.log("Above expected");
// } else if (passRate >= 85) {
//   console.log("Expected");
// } else {
//   console.log("Not Expected");
// }

// const passRate = 95;
// switch (passRate){
//   case (passRate >= 96) :
//   console.log("96");
//   break;
//   case (passRate = 95)
//   console.log("9596");
//   break;
//   default {
//     console.log ("Rajeshssssssss1111sss111"
//   }



// const statusCode = 200;
// const result = statusCode === 200 ? "Ready" : "Not";
// console.log(result);

const results = ["Pass", "fail", "Pass", "Fail", "fail"];
let passed = 0;
let failed = 0;

for (const result of results){
  if (result === "Pass") {
    passed++;
  }
 else {
  failed++;
 }
}
console.log(`Result pass : ${passed} | Result Failed : ${failed}`);