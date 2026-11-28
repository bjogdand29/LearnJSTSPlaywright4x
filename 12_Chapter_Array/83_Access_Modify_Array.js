let statuses = ["pass", "fail", "Skip"];

console.log(statuses[0]); // pass
console.log(statuses[2]); // Skip

console.log(statuses.at(-1)); // Skip
console.log(statuses.at(-2)); // fail
console.log(statuses.at(-4)); // Undefined, because index -4 does not exist

//Modifying an array element
statuses[1] = "Blocked";
console.log(statuses); // ["pass", "Blocked", "Skip"]

