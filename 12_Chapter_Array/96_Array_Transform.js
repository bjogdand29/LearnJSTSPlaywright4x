// Everey vs Some method is used to check if all elements in an array pass a test (provided as a function). It returns true if all elements pass the test, otherwise it returns false.
let numbers = [1, 2, 3, 4, 5];

let allPositive = numbers.every(num => num > 0);
console.log(allPositive); // true, because all elements are positive

let someEven = numbers.some(num => num % 2 === 0);
console.log(someEven); // true, because there are even numbers in the array     