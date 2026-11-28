//Concat Array in JavaScript
let Fruits = ["Banana", "Orange", "Apple", "Mango"];
let moreFruits = ["Pineapple", "Grapes"];
let allFruits = Fruits.concat(moreFruits);
console.log(allFruits); // ["Banana", "Orange", "Apple", "Mango", "Pineapple", "Grapes"] - Combining two arrays 


let a = [1, 2];
let b = [3, 4];
let c = a.concat(b);
console.log(c); // [1, 2, 3, 4] - Combining two arrays

let d = [5, 6];
let e = c.concat(d);
console.log(e); // [1, 2, 3, 4, 5, 6] - Combining three arrays              

//Spread modern way of combining arrays
let f = [...a, ...b, ...d];
console.log(f); // [1, 2, 3, 4, 5, 6] - Combining three arrays using spread operator    
