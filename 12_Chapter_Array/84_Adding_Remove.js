let statuses = ["pass", "fail", "Skip"];

//Adding an element to the array
statuses[3] = "In Progress";
console.log(statuses); // ["pass", "Blocked", "Skip", "In Progress"]

//Adding an element to the end of the array
statuses.push("Completed");
console.log(statuses); // ["pass", "Blocked", "Skip", "In Progress", "Completed"]

//Removing the last element from the array
statuses.pop();
console.log(statuses); // ["pass", "Blocked", "Skip", "In Progress"]

//Removing the first element from the array
statuses.shift();
console.log(statuses); // ["Blocked", "Skip", "In Progress"]

//Adding an element to the beginning of the array
statuses.unshift("Not Started");
console.log(statuses); // ["Not Started", "Blocked", "Skip", "In Progress"]             

//Splice 
statuses.splice(1, 1); // Removes 1 element at index 1
console.log(statuses); // ["Not Started", "Skip", "In Progress"]

statuses.splice(1, 0, "Blocked"); // Adds "Blocked" at index 1 without removing any elements
console.log(statuses); // ["Not Started", "Blocked", "Skip", "In Progress"] 
