// getPriority(severity) returns P1–P4 for Critical, High, Medium and Low, and Unknown otherwise.

// function getPriority(severity) {
//     if (severity === "Critical") return "P1";
//     if (severity === "High") return "P2";
//     if (severity === "Medium") return "P3";
//     if (severity === "Low") return "P4";
//     return "Unknown";
// }

// console.log(getPriority("Critical"));
// console.log(getPriority("High"));
// console.log(getPriority("Medium"));
// console.log(getPriority("Low"));
// console.log(getPriority("Blocker"));

//formatBug(id, title, severity = "Medium") returns Bug #101 [Medium]: Title. Call it once with a severity and once without.

// function formatBug(id, title, severity = "Medium") {
//     return (`Bug #${id} [${severity}]: ${title}`);
// }
// const bug1 = formatBug(101, "Bug Title", "High");
// const bug2 = formatBug(102, "Bug Title2");

// console.log(bug1);
// console.log(bug2);

//An arrow function toRupees(text) turns "₹1,299" into the number 1299.

const toRupees = (text) => Number(text.replace("$","").replaceAll(",", ""));

console.log(toRupees("$1,299"));
console.log(toRupees("$1,299,999"));
console.log(typeof toRupees("$1,299"));

function toRupees1(text) {
    return Number(text.replace("$","").replaceAll(",",""));
}

console.log(toRupees1("$1,299"));