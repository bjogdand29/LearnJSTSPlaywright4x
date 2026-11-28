// Slice & combining of Array in JavaScript
let Fruits = ["Banana", "Orange", "Apple", "Mango"];
// Slicing of Array
let citrus = Fruits.slice(1, 3);
console.log(citrus); // ["Orange", "Apple"] - Slicing from index 1 to index 3 (not including index 3)

// Example
let citrus1 = Fruits.slice(2);
console.log(citrus1); // ["Apple", "Mango"] - Slicing from index 2 to the end of the array  

// Example 
let citrus2 = Fruits.slice (-1);
console.log(citrus2);

// Example
let citrus3 = Fruits.slice(0);  
console.log(citrus3);

// Example
let citrus4 = Fruits.slice(-5);
console.log(citrus4); // ["Banana", "Orange", "Apple", "Mango"] - Slicing from index -5 to the end of the array

// Combining of Array
let moreFruits = ["Pineapple", "Grapes"];
let allFruits = Fruits.concat(moreFruits);
console.log(allFruits); // ["Banana", "Orange", "Apple", "Mango", "Pineapple", "Grapes"] - Combining two arrays 

