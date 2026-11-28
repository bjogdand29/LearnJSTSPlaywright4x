let originalArray = [1, 2, 3, 4, 5];
let copiedArray = [...originalArray];
console.log(copiedArray); // [1, 2, 3, 4, 5] - Creating a copy of the array using spread operator      

let deepCopiedArray = originalArray;
deepCopiedArray.push(91);
console.log(originalArray); // [1, 2, 3, 4, 5, 91] - Modifying the deepCopiedArray also modifies the originalArray because they reference the same array in memory

let shallowCopiedArray = originalArray.slice();
shallowCopiedArray.push(92);
console.log(originalArray); // [1, 2, 3, 4, 5, 91] - Modifying the shallowCopiedArray does not affect the originalArray because they are separate arrays in memory      
