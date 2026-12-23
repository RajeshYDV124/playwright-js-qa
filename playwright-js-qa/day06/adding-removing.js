const queue = ["TC1", "TC2", "TC3"];
queue.push("TC4"); // Adds "TC4" to the end of the queue
const next = queue.shift();
console.log(next, queue);

console.log(JSON.stringify(queue)); // ["TC-2","TC-3"]



// 3. Searching
// Method	Returns	Example
// includes()	true / false	browsers.includes("Edge") → true
// indexOf()	The position, or -1 if missing	browsers.indexOf("Firefox") → 1

const role = ["Admin", "Manager", "Finance"];
const checkRole = "QA";

if(role.includes(checkRole)){
    console.log("Access Granted");
} else {
    console.log("Not Authorized")
}

console.log(role.indexOf("Manager"));

// 4. Copying part of an array: slice()

const pillow = ["Pillow1", "Pillow2", "Pillow3", "Pillow4"];

console.log(pillow.slice(-2)); // ["Pillow3", "Pillow4"]

console.log(pillow.slice(0,2)); // ["Pillow1", "Pillow2"]

const newPillow = pillow.slice(1,3);
console.log(newPillow.join(", ")); // Pillow2, Pillow3

// 5. Joining into text: join()

console.log(pillow.join(", ")); // Pillow1, Pillow2, Pillow3, Pillow4

