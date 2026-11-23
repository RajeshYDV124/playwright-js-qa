const totaltests = 40;
const passed = 33;
const skipped = 3;
const failed = totaltests -passed - skipped;
const passRate = (passed / totaltests) * 100;
console.log(`Total : ${totaltests} | Passed : ${passed} | Failed : ${failed} | PassRate :${passRate}%`);

// console.log(7 + 3 * 2);
// console.log((7 + 3) * 2);
// console.log(17 % 5);
// console.log(2 ** 4);
// console.log("3" + 4 + 5);
// console.log( "4"+ 4 +3 + "2");
// console.log (3+6+69+9+"2");
// console.log(10 == "10");
// console.log(10 === "10");
// console.log(null == undefined);
// console.log(null === undefined);
// console.log(5 > 3 && 2 > 4);
// console.log(5 > 3 || 2 > 4);
// console.log(!(10 >= 10));

let bugCount = 0;
bugCount++;
bugCount++;
bugCount++;
bugCount+= 5;
bugCount--;
console.log(bugCount);









