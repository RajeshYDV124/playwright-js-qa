//What an object is: a group of named values kept together. You've been reading them since Day 6 (test.status); today you'll create, 
// change and loop through them.

//Why testers need them: test data (a user, a product, a bug) is an object, and every API response is JSON, which turns into objects in JavaScript. In Playwright you'll read API responses and test-data files this way constantly.

// Analogy: an object is like one filled-in bug report form. Each field has a label (severity) and a value ("High").

const bug = {
    id : 101,
    title : "Safari is failed in prod",
    severity : "High",
    isOpen : true
}

console.log(bug.id); 
console.log(bug.title); // Checkout fails on Safari (dot)
console.log(bug.severity); // High (brackets)
console.log(bug["severity"]);
console.log(bug.assignee); // undefined (key doesn't exist; no error)
//When to use brackets: when the key name is stored in a variable.

const field = "severity";
console.log(bug[field]);// High
console.log(bug.field);     // undefined ❌ (looks for a key literally called "field")

// 3. Changing, adding and deleting

bug.severity = "critical"; // change
bug.assignee = "Rajesh"; // add a new key
delete bug.isOpen;  // remove a key

console.log(bug); // { id: 101, title: 'Checkout fails on Safari', severity: 'Critical', assignee: 'Rajesh' }


