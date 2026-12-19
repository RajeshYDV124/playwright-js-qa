//Very useful when an API response is missing a field.
//5. Looping through an object
const bug = {id : 011, severity : "High", status : "Open"};

console.log(`Keys are : ${Object.keys(bug)}`);
console.log(Object.values(bug));

for (const [keys,values] of Object.entries(bug)){
    console.log(`${keys} : ${values}`);
}