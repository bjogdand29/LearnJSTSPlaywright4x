let scores = [45, 82, 91, 60, 73];

let grades = scores.map(i => i > 70 ? "Pass" : "Fail"); 
console.log(grades); // ["Fail", "Pass", "Pass", "Fail", "Pass"]

//Filtering an array
let passingScores = scores.filter(i => i > 70);
console.log(passingScores); // [82, 91, 73]

//Reducing an array
let totalScore = scores.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(totalScore); // 351     