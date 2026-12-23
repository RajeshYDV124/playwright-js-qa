const browsers = ["Chrome", "Firefox"];

browsers.push("Safari");

console.log("After push :", browsers);

browsers.pop();


console.log("After Pop :", browsers);

browsers.unshift("Brave");

console.log("After UnShift :", browsers);

browsers.shift();

console.log("After Shift :", browsers);

const queue = ["TC-1","TC-2"];
queue.push("TC-3");
const next = queue.shift();
console.log(next,queue);

