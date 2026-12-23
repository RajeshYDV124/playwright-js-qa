const title = "   CheckOut   ";
console.log(title.trim());

const newTitle = title.trim();

console.log(title.length);
console.log(newTitle.length);

// 1. Length and reading characters

const status = "PASSED";
console.log(status.length);// 6
console.log(status[0]); // P (counted from 0, like arrays)
console.log(status.at(-1)); // D (last character)

//2. Cleaning: trim()

const fromPage = "        Order Placed SuccessFully    ";
console.log(fromPage.trim()); // "Order placed successfully"

//3. Changing case: toLowerCase() / toUpperCase()

const severity = "High"; 
console.log(severity.toLowerCase());// high
console.log(severity.toUpperCase()); // HIGH

const actual = "LOGIN SUCCESSFULL";
const expected = "Login successfull";

console.log(actual === expected);  // false 
console.log(actual.toLowerCase === expected.toLowerCase); // true

//4. Searching: includes(), startsWith(), endsWith(), indexOf()
const url = "https://stage.example.com/checkout?step=2";
console.log(url.includes("stage")); // true: user is on the checkout page
console.log(url.startsWith("https")); // true: secure connection
console.log(url.endsWith("2")); // true
console.log(url.indexOf("t")); //1
console.log(url.indexOf("stage")); //8

// 5. Replacing: replace() and replaceAll()
//Issue 2: .replace() only works on text

const amount = "1,22,222";
const amount1 = 122222;
console.log(amount.replace(",", ""));  //122,222
console.log(amount.replaceAll(",","")); //122222

console.log(typeof amount); ///string
console.log(typeof amount1); //number

//6. Cutting: slice()

const orderText = "Order ID: ORD-58213";
console.log(orderText.slice(10)); //from10 ORD-58213 (from position 10 to the end)
console.log(orderText.slice(-5)); //last five 58213 (last 5 characters)
console.log(orderText.slice(0,5));  // Order

//7. Splitting into an array: split()

const tags = "smoke,regression,checkout";
console.log(tags.split(",")); // [ 'smoke', 'regression', 'checkout' ]


const fullName = "Rajesh Yadav 123";
const [first, last] = fullName.split(" "); 
console.log(first, last) // Rajesh Yadav
console.log(typeof(first));  // string

const message = "Total: 3 items";
console.log(message.split(" ")[1]);    // 3 (second word)
console.log(message.split(" ")[2]);    //items  (third word)

//8. Padding and repeating

console.log("7".padStart(3, "0")); // 007 (useful for IDs like TC-007)
console.log("=".repeat(50)); // ==================== (report divider)

//chaining methods

const rawPrice = "  ₹1,299 ";
const cleanPrice = Number(rawPrice.trim().replace("₹","").replaceAll(",",""));
console.log(cleanPrice("  ₹1,299 "));  // 1299
console.log(cleanPrice("₹99"));
console.log(typeof cleanPrice("₹99"));
