// An array stores an ordered collection of values in one variable.
// Create an array by placing its values inside square brackets.
const browsers = ["Chrome", "Firefox", "Edge", "Safari"];

// Array indexes start at 0, so index 0 refers to the first value.
console.log(browsers[0]); // Chrome
console.log(browsers[1]); // Firefox
console.log(browsers[2]); // Edge

// at(-1) returns the last value in the array.
console.log(browsers.at(-1)); // Safari

// The length property tells how many values are in the array.
console.log(browsers.length); // 4

// Change a value by assigning a new value at its index.
browsers[1] = "Brave";
console.log(browsers[1]); // Brave