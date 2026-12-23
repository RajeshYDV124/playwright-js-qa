const browsers = ["Chrome", "Firefox", "Safari"];
console.log(browsers.length);
console.log(browsers[0]);  // Chrome (counting starts at 0)

console.log(browsers.length - 1); // 2 

console.log(browsers[browsers.length -1]); // Safari


browsers.push("Edge");
console.log(browsers); // ["Chrome", "Firefox", "Safari", "Edge"]

browsers.pop();
console.log(browsers); // ["Chrome", "Firefox", "Safari"]

browsers.unshift("Brave");
console.log(browsers); // ["Brave", "Chrome", "Firefox", "Safari"]

browsers.shift();
console.log(browsers); // ["Chrome", "Firefox", "Safari"]