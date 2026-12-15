// function makeTea(sugar){
//     return (`that a example of ${sugar}`);
// }

// const sugarFree = 11;
// console.log(makeTea(sugarFree));


// function checkInTime(seconds){
//     if (seconds <= 3) return "FAST";
//     else return "SLOW"; 
// }

// const time = 4;
// console.log(checkInTime(time));

// function getBugSeverity(severity) {
//     if (severity === "CRITICAL") return "Fix Today";
//     if (severity === "HIGH") return "Fix This Sprint";
//     else return "Backlog";
// }

// const bugSeverity = "CRITICAL";
// console.log(getBugSeverity(bugSeverity)); //Fix Today

// function totalValue(price, percentage){
//     return price - (price * percentage / 100);
// }

// const rate = 1000;
// const discount = 10;
// const finalPrice = totalValue(rate, discount);
// console.log(`Finale price is $${finalPrice}`);

//5. Exam marks to grade 📝 (same chain as your pass-rate code)

function getPercentage(marks,total){
    return (marks / total) * 100 ;
}

function getGrade(marks){
    if (marks >= 90) return "A";
    if (marks >= 75) return "B";
    else return "C";
}

const getMarks = 45;
const totalIs = 50;
const percentageIs = getPercentage(getMarks, totalIs);

console.log(`So ABC got ${percentageIs}% and his Grade is ${getGrade(percentageIs)}`);

function checkStock(quantity) {
  if (quantity === 0) return "Out of stock";
  if (quantity < 5) return "Only few left";
  return "In stock";
}

const itemsLeft = 3;
console.log(checkStock(itemsLeft));