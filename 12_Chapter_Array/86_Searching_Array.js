let status = ["pass", "fail", "pass", "Skip"];

console.log(status.indexOf("fail")); // 1
console.log(status.indexOf("pass")); // 0 (first occurrence)
console.log(status.indexOf("Skip")); // 3
console.log(status.indexOf("Not Started")); // -1 (not found)   

console.log(status.lastIndexOf("pass")); // 2 (last occurrence)

// Includes method checks if an element exists in the array and returns true or false
console.log(status.includes("fail")); // true
console.log(status.includes("Not Started")); // false   