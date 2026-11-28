let browsers = ["Chrome", "Firefox", "Edge", "Safari","Opera"]; 
console.log(browsers.length); // 5

browsers.pop(); // Removes the last element from the array
console.log(browsers); // ["Chrome", "Firefox", "Edge", "Safari"]

browsers.shift(); // Removes the first element from the array
console.log(browsers); // ["Firefox", "Edge", "Safari"]

for (let i = 0; i < browsers.length; i++) {
    console.log(browsers[i]);   
    if(browsers[i] === "opera") {
        console.log("Opera is found");
    }
}