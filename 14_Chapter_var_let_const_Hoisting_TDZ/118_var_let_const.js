// Variable is actually traitor
// Let is sincer person
//Const is just const which will not change

//Variable Functioned Scope

var a = 10;
console.log(a);

function sayHello() {
    console.log("The testing Acadmy");
    var a = 20;
    console.log(a);

    if (true) {
        var a = 30;
        console.log(a);
    }
    console.log(a);

}

//console.log(sayHello(a));

sayHello();
