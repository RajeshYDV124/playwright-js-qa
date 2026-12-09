// You want to	Use	Returns
// Change every item	map	New array, same length
// Keep some items	filter	New array, maybe shorter
// Get one item	find	One item, or undefined
// Check if something exists	includes	true / false

const number = ["$499", "$1299", "$1399"];

const newNumber = number.map((n) => Number(n.replace("$", "")));

console.log(newNumber);

console.log(JSON.stringify(newNumber)); // [499, 1299, 1399]

const newNumber1 = number.map((n) => n.replace("$", ""));
console.log(newNumber1); // ["499", "1299", "1399"]
console.log(JSON.stringify(newNumber1)); // ["499", "1299", "1399"]


// 2. filter() — keep only the items that match

const responseTime = [200,1200,1233,1400,2500];
const slow = responseTime.filter((t) => t > 1200);

console.log(slow);

//3. find() — get the first item that matches

const responseTime1 = [200,1200,1233,1400,2500,2000, 1111];
const firstSlow = responseTime1.find((t) => t > 1200);
console.log(firstSlow); // 1233