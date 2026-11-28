let test = ["login", "checkout", "Search"];

for (let index = 0; index < test.length; index++) {
    const element = test[index];
    console.log(element);
}

//for of loop
for (const element of test) {
    console.log(element);
}

//for in loop
for (const index in test) {
    console.log(test[index]);
}               