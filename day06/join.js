const browsers = ["Chrome", "FireFox", "Edge"];
console.log(browsers);
console.log(browsers.join(", ")); // "Chrome, Firefox, Edge"
console.log(browsers.join(" | ")); // "Chrome | Firefox | Edge"
console.log(browsers.join(" -> ")); // "Chrome → Firefox → Edge"
console.log(browsers.join("\n"));   // each on a new line
console.log(browsers.join());       // "Chrome,Firefox,Edge"  (default: comma, no space)
console.log(browsers.join(""));   // "ChromeFirefoxEdge"   (no separator)


console.log(`Tested on : ${browsers.join(", ")}`);
console.log(`Tested on : ${browsers.join("\n")}`);


const steps = ["Login", "Passwors", "Home page", "Check footer"];
console.log(`Repro steps are : ${steps.join(" -> " )}`);

const failedTests = ["TC-03 Login", "TC-07 Checkout", "TC-12 Search"];
console.log(`List failed at : \n${failedTests.join("\n")}`);

const web = ["en-US", "Products", "Kettle"];
console.log(`/${web.join("/ ")}`);

// The opposite is split() — it turns a string back into an array:

console.log("Chrome, Firefox, Edge".split(", "));   // [ 'Chrome', 'Firefox', 'Edge' ]