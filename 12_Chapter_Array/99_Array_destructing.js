let [a, b, ..rest] = [10, 20, 30, 40, 50];
console.log(a); // 10
console.log(b); // 20
console.log(rest); // [30, 40, 50] - rest operator collects the remaining elements into an array    

let [, , thirdonly] = [10, 20, 30 ];
console.log(thirdonly); // 30 - we can skip elements by leaving the space empty in the destructuring assignment
