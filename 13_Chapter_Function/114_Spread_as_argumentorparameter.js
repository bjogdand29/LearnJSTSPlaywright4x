//Spread pass as argument or parameter.

function hasError(...status) {
    return status.some (c => c>= 400);


}

let responceCodes = [201, 202, 404];
hasError(...responceCodes);

