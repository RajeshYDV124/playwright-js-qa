// const results = ["PASS", "PASS", "SKIP", "pass", "Fail", "PASS"];
// for (let result of results) {
// // console.log(`Result are = ${result}`);
// if (result === "SKIP"){
//     continue;
// }
// if (result === "Fail"){
//     console.log("Result is failed");
//     break;
// }
// console.log(result);
// }













const browsers = ["Chrome", "Firefox", "Edge", "Safari"];

for (let browser of browsers){
    if (browser === "Firefox"){
        continue;
    }
    if (browser === "Safari"){
        console.log(`it is Mac Browser : ${browser}`);
        continue;
    }
    console.log(`Windows browser is : ${browser}`);
}