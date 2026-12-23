//Given const message = "   Welcome back, Rajesh!   ";, print it trimmed, and print its length before and after trimming.

const message = "   Welcome back, Rajesh!   ";
console.log(`Before trim length : ${message.length}`);
console.log(message.trim());
const afterTrim = message.trim();
console.log(`After Trim Length: ${afterTrim.length}`);

console.log("=".repeat(20));

//Given const actualTitle = "CHECKOUT | ZSHOP"; and const expectedTitle = "Checkout | ZShop";, 
// print Title check: PASS if they match ignoring case.

const actualTitle = "CHECKOUT | ZSHOP";
const expectedTitle = "Checkout | ZShop";

if (actualTitle.toLowerCase() === expectedTitle.toLowerCase()) {
    console.log("Title check: PASS");
} else {
    console.log("Title check: Fail");
}

//Given const url = "https://stage.zshop.com/cart?items=3";, print true/false for: it uses https, it's the stage environment, 
// and it's the cart page.

const url = "https://stage.zshop.com/cart?items=3";
// console.log(`it uses https : ${url.includes("https")}`);
// console.log(`it's the stage environment : ${url.includes("stage")}`);
// console.log(`it's the cart page : ${url.includes("cart")}`);


console.log(`it uses https : ${url.startsWith("https://")}`);
console.log(`it's the stage environment : ${url.includes("://stage")}`);
console.log(`it's the cart page : ${url.includes("/cart")}`);

//Given const confirmation = "Your order ORD-48213 has been placed";, extract just ORD-48213. 
// Try it two ways: with split, and with slice plus indexOf.

const confirmation = "Your order ORD-48213 has been placed";
// const getOrd = confirmation.split("has")[0].split("order")[1];
// console.log(getOrd.trim());

// How to read that line:

// In confirmation, find the next space " ", starting from position start (11).

// Variable	Type	Value
// confirmation	string	"Your order ORD-48213 has been placed"
// start	number	11
// end	number	20

console.log(confirmation.split(" ")[2]); //ORD-48213

const start = confirmation.indexOf("ORD-"); //11
const end = confirmation.indexOf(" ", start); //20
const orderID = confirmation.slice(start, end);

console.log(orderID); //ORD-48213

//Write an arrow function cleanPrice(text) that turns "  ₹2,49,999 " into the number 249999. Test it with "₹99" too.

const price = "  ₹2,49,999 ";
const cleanPrice = (text) => Number(text.trim().replace("₹","").replaceAll(",",""));
console.log(cleanPrice("  ₹2,49,999 ")); // 249999
console.log(cleanPrice("₹99"));     // 99
console.log(typeof cleanPrice("₹99"));  // number

//Given const tags = "smoke, regression ,checkout,  payment";, 
// turn it into a clean array with no spaces around each tag: ['smoke', 'regression', 'checkout', 'payment']. Hint: split, then map with trim.

const tags = "smoke, regression ,checkout,  payment";
const cleanTags = tags.split(",").map((tag) => tag.trim());
console.log(cleanTags);

//Write isValidUsername(name) that returns true only if the username, 
// after trimming, is between 3 and 20 characters and doesn't contain a space. Test it with "rajesh", "ra", "   ", "rajesh yadav" and a 25-character name.

const isValidUsername = (name1) => {
    const clean = name1.trim();
    return clean.length >= 3 && clean.length <= 20 && !clean.includes(" ");
};

console.log(isValidUsername("rajesh"));
console.log(isValidUsername("ra"));             // false
console.log(isValidUsername(" "));              // false
console.log(isValidUsername("rajesh yadav"));   // false
console.log(isValidUsername("a".repeat(25)));

//Tester's task: the page shows "Items in cart: 3". Write code that pulls out the number, converts it, and checks it === 3.

const cartText = "Items in cart: 3";
const findNumber = Number(cartText.split(":")[1].trim());
console.log(findNumber);
if (findNumber === 3){
    console.log("Pass");
} else {
    console.log("Fail");
}
