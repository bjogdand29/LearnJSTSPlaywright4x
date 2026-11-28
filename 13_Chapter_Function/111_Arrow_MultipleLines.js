function getResult(score) {
    if (score >= 70) return "Pass";
    else return "Fail";
}

let result = getResult(80);
console.log(result);