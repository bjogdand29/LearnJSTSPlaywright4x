// Arrays can be created with array literals, the Array constructor,
// Array.of(), or Array.from().

// An array literal is a simple way to create an array with initial values.
let browsers = ["Chrome", "Firefox", "Edge", "Safari"];

// A single number passed to new Array() sets the array's length.
// It creates empty slots; it does not fill them with that number.
let scores = new Array(3);
scores[0] = 90;
scores[1] = 80;
console.log(scores); // [90, 80, <1 empty slot>]

// With multiple arguments, new Array() uses each argument as an array value.
let scores2 = new Array(3, 90, 80);
console.log(scores2); // [3, 90, 80]

// Array.of() creates an array from the arguments provided.
// It avoids the single-number behavior of new Array().
let numbers = Array.of(10, 20, 30);
console.log(numbers); // [10, 20, 30]

// Array.from() creates a new array from an iterable or array-like value.
// A string is iterable, so each character becomes an array element.
let characters = Array.from("Hello");
console.log(characters); // ['H', 'e', 'l', 'l', 'o']
