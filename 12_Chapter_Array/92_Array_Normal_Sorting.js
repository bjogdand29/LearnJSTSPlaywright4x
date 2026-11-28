let nums = [10, 1, 21, 2];
console.log(nums.sort((a,b) => a - b )); // [1, 2, 10, 21] - Sorting in ascending order as expected because it is sorting as number     

//Reverse sorting in descending order
console.log(nums.sort((a,b) => b - a )); // [21, 10, 2, 1] - Sorting in descending order as expected because it is sorting as number        

// String sorting in descending order
let Fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(Fruits.sort((a,b) => b.localeCompare(a))); // ["Orange", "Mango", "Banana", "Apple"] - Sorting in descending order as expected because it is sorting as string

// String sorting in ascending order
console.log(Fruits.sort((a,b) => a.localeCompare(b))); // ["Apple", "Banana", "Mango", "Orange"] - Sorting in ascending order as expected because it is sorting as string   
