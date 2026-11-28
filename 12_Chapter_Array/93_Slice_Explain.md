# What Is Array Slicing?

Slicing means taking a small part of an array and copying it into a new array.
It is like cutting a few pages from a book: you get the selected pages, but the
original book stays the same.

```javascript
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
```

## Counting positions

In JavaScript, array positions start from 0:

| Apple | Banana | Mango | Orange | Grapes |
|---|---|---|---|---|
| 0 | 1 | 2 | 3 | 4 |

## Syntax

```javascript
array.slice(startIndex, endIndex);
```

- `startIndex` is included.
- `endIndex` is not included.
- `slice()` does not change the original array.

## Example

```javascript
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

const selected = fruits.slice(1, 4);

console.log(selected); // ["Banana", "Mango", "Orange"]
console.log(fruits);   // ["Apple", "Banana", "Mango", "Orange", "Grapes"]
```

We start at index `1` and stop before index `4`, so we get `Banana`, `Mango`,
and `Orange`.

## Other useful examples

```javascript
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

fruits.slice(2);     // ["Mango", "Orange", "Grapes"]
fruits.slice(0, 2);  // ["Apple", "Banana"]
fruits.slice(-2);    // ["Orange", "Grapes"]
fruits.slice();      // ["Apple", "Banana", "Mango", "Orange", "Grapes"]
```

- If no end index is given, slicing continues to the last item.
- `slice(0, 2)` gets the first two items.
- Negative indexes count from the end of the array.
- `slice()` with no values makes a copy of the array.

## Slicing from the end

Negative numbers count backward from the end of the array:

```javascript
const colors = ["Red", "Green", "Blue", "Yellow"];

console.log(colors.slice(-1));    // ["Yellow"]
console.log(colors.slice(-3));    // ["Green", "Blue", "Yellow"]
console.log(colors.slice(-3, -1)); // ["Green", "Blue"]
```

For `-3`, JavaScript starts at the third item from the end. For `-1`, it starts
at the last item.

## When the indexes go out of range

`slice()` is friendly. It adjusts indexes that are too large or too small:

```javascript
const letters = ["A", "B", "C"];

console.log(letters.slice(1, 100)); // ["B", "C"]
console.log(letters.slice(-100, 2)); // ["A", "B"]
console.log(letters.slice(20, 30)); // []
console.log(letters.slice(3, 1)); // []
```

If the start index is after the end index, `slice()` returns an empty array.

## Copying the whole array

Calling `slice()` without indexes creates a shallow copy:

```javascript
const original = ["A", "B", "C"];
const copy = original.slice();

copy.push("D");

console.log(original); // ["A", "B", "C"]
console.log(copy);     // ["A", "B", "C", "D"]
```

A shallow copy copies the array itself, but it does not automatically copy
nested arrays or objects.

```javascript
const groups = [["A"], ["B"]];
const copy = groups.slice();

copy[0].push("C");

console.log(groups); // [["A", "C"], ["B"]]
console.log(copy);   // [["A", "C"], ["B"]]
```

Here, both arrays refer to the nested array `["A"]`, so changing it affects the
copy and the original.

## Real-life examples

### Get the first three students

```javascript
const students = ["Aarav", "Siya", "Rohan", "Neha", "Kabir"];

console.log(students.slice(0, 3));
// ["Aarav", "Siya", "Rohan"]
```

### Get the last two students

```javascript
console.log(students.slice(-2));
// ["Neha", "Kabir"]
```

### Keep or remove items

```javascript
const colors = ["Red", "Green", "Blue", "Yellow"];

console.log(colors.slice(0, 2)); // Keep ["Red", "Green"]
console.log(colors.slice(2));   // Remove ["Blue", "Yellow"]
```

## Remember

- `slice()` makes a new array.
- The start index is included.
- The end index is not included.
- Negative indexes count from the end.
- `slice()` does not change the original array.
- A shallow copy is enough for simple values, but nested objects or arrays are
  shared by reference.
