let fruits = [];
console.log(typeof fruits); // object

const browsers = ["Chrome", "Firefox", "Edge", "Safari"];
console.log(typeof browsers); // object 

console.log(browsers.at(-1)); // Safari

console.log(browsers [-1]); //because -1 is not a valid index, it returns undefined
console.log(browsers.at(-2)); // at is support for negative index.
