//Very useful when an API response is missing a field.
//5. Looping through an object
const bug = {id : 011, severity : "High", status : "Open"};

console.log(`Keys are : ${Object.keys(bug)}`);
console.log(Object.values(bug));

for (const [keys,values] of Object.entries(bug)){
    console.log(`${keys} : ${values}`);
}

//6. Destructuring: unpacking values into variables
const zuru = {
    name : "Rajesh",
    role : "Admin",
    email : "abc@gmail.com"
};
const {name, role} = zuru;
console.log(name, role);

//It's the same as writing const name = user.name; and const role = user.role;, just shorter.

//Why it matters: every Playwright test starts with this: