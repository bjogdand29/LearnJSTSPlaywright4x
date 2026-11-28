function validateStatusCode(Status){
    if(Status >= 200 && Status < 300){
        console.log("Success");    
}   
}
validateStatusCode(200);

//convert the above function to expression function
const validateStatusCode = function(Status){
    if(Status >= 200 && Status < 300){
        console.log("Success");    
    }   
}
validateStatusCode(200);    

//convert the above function to arrow function
const valaidateStatusCode = (Status) => {
    if(Status >= 200 && Status < 300){
        console.log("Success");    
    }   
}
valaidateStatusCode(200);