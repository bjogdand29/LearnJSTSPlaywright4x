# Lexicographic Order (Dictionary Order)

**Lexicographic** is a long word for putting text in order by comparing its
characters from left to right. It is similar to how words are arranged in a
dictionary.

Imagine comparing two words one letter at a time:

1. Compare their first letters.
2. If the first letters match, compare their second letters.
3. Keep going until the letters are different.
4. The word with the earlier letter comes first. If one word ends while all
   its letters still match, the shorter word comes first.

For example, `"apple"` comes before `"banana"` because `a` comes before `b`.
`"ant"` comes before `"apple"` because they start with `a` and `p`, then `ant`
ends before the next letter in `apple`.

## Sorting words in JavaScript

JavaScript's `sort()` method sorts array items as text by default:

```javascript
const fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.sort();

console.log(fruits);
// ["Apple", "Banana", "Mango", "Orange"]
```

For these capitalized English names, the result is in alphabetical order.
`sort()` changes the original array.

## Why numbers can look out of order

By default, JavaScript treats numbers like text while sorting. It compares
their characters from left to right instead of comparing their numeric sizes:

```javascript
const numbers = [10, 1, 21, 2];
numbers.sort();

console.log(numbers);
// [1, 10, 2, 21]
```

This happens because, as text, `"10"` starts with `"1"`, so it comes before
`"2"`. This is lexicographic order, not numeric order.

## Sort numbers by their value

Give `sort()` a comparison function to tell it to compare numbers by size:

```javascript
const numbers = [10, 1, 21, 2];

numbers.sort((a, b) => a - b);
console.log(numbers);
// [1, 2, 10, 21]
```

- `a - b` sorts numbers from smallest to largest (ascending).
- `b - a` sorts numbers from largest to smallest (descending).

```javascript
const scores = [4, 12, 2, 9];
scores.sort((a, b) => b - a);

console.log(scores);
// [12, 9, 4, 2]
```

## Remember

- Lexicographic order compares text character by character, like a dictionary.
- `array.sort()` uses this kind of text order by default, even for numbers.
- Use `(a, b) => a - b` when sorting numbers in ascending order.
- `sort()` changes the array it is called on.