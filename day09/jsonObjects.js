const bug = {
    id : 101,
    severity : "High"
};

const text = JSON.stringify(bug);  // object → JSON text
console.log(bug);
console.log(text); // {"id":101,"severity":"High"}
console.log(typeof text); // string

const back = JSON.parse(text); // JSON text → object
console.log(back);  // High
console.log(typeof back); // object

//Common mistake: you can't read fields from JSON text.

// const text = '{"severity":"High"}';
// console.log(text.severity);                // undefined ❌ (it's a string)
// console.log(JSON.parse(text).severity);    // High ✅