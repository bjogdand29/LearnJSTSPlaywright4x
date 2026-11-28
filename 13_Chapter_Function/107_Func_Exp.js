//Function as Expression
//Function Expression is a function that is assigned to a variable. 
//Function Expression can be anonymous or named. 
//Anonymous Function Expression does not have a name, while Named Function Expression has a name.

function greetName(name) {
    return `Hello, ${name}!`
}

//Anonymous Function Expression
const greetName1 = function(name) {
    return `Hello, ${name}!`
}

console.log(greetName("Balaji"));
console.log(greetName1("Vasant"));  