// JavaScript strings
// Strings can use single quotes, double quotes, or template literals.
const helloWorld = "Hello World";
const singleQuoted = 'Hello World';
const name = "World";
const templateGreeting = `Hello ${name}!`;

console.log("double quoted:", helloWorld);
console.log("single quoted:", singleQuoted);
console.log("template literal:", templateGreeting);
console.log("String() conversion:", String(123));

// Strings are immutable: string methods return new values instead of
// changing the original string.
console.log("original:", helloWorld);
console.log("uppercase copy:", helloWorld.toUpperCase());
console.log("original is unchanged:", helloWorld);

// Length and character access
console.log("length:", helloWorld.length); // 11 (spaces count as characters)
console.log("at(0):", helloWorld.at(0)); // H
console.log("at(-1):", helloWorld.at(-1)); // d; at() accepts negative indexes
console.log("charAt(1):", helloWorld.charAt(1)); // e
console.log("charAt(50):", helloWorld.charAt(50)); // empty string
console.log("charCodeAt(0):", helloWorld.charCodeAt(0)); // UTF-16 code unit for H
console.log("codePointAt(0):", helloWorld.codePointAt(0)); // Unicode code point

// Searching is case-sensitive. Search methods return a position, boolean,
// match result, or -1/null when there is no match.
console.log("includes('World'):", helloWorld.includes("World")); // true
console.log("startsWith('Hello'):", helloWorld.startsWith("Hello")); // true
console.log("endsWith('!'):", helloWorld.endsWith("!")); // false
console.log("indexOf('o'):", helloWorld.indexOf("o")); // first matching position
console.log("lastIndexOf('o'):", helloWorld.lastIndexOf("o")); // last matching position
console.log("search(/World/):", helloWorld.search(/World/)); // 6
console.log("match(/l/g):", helloWorld.match(/l/g)); // all matching letters
console.log(
    "matchAll(/l/g):",
    [...helloWorld.matchAll(/l/g)].map((match) => match.index)
); // positions of every l

// Extracting text
console.log("slice(0, 5):", helloWorld.slice(0, 5)); // Hello; end index is excluded
console.log("slice(-5):", helloWorld.slice(-5)); // World; negative indexes count from the end
console.log("substring(6, 11):", helloWorld.substring(6, 11)); // World
console.log("substring(11, 6):", helloWorld.substring(11, 6)); // swaps the indexes

// Changing case and removing surrounding whitespace
console.log("toUpperCase():", helloWorld.toUpperCase());
console.log("toLowerCase():", helloWorld.toLowerCase());
console.log("toLocaleUpperCase():", helloWorld.toLocaleUpperCase());
const paddedGreeting = "  Hello World  ";
console.log("trim():", paddedGreeting.trim());
console.log("trimStart():", paddedGreeting.trimStart());
console.log("trimEnd():", paddedGreeting.trimEnd());

// Replacing text: replace() changes the first match; replaceAll() changes all.
const repeatedText = "Hello World, hello again!";
console.log("replace():", repeatedText.replace("hello", "Hi"));
console.log("replaceAll():", repeatedText.replaceAll("l", "L"));
console.log("regex replace():", helloWorld.replace(/o/g, "0"));

// Creating and combining strings
console.log("concat():", "Hello".concat(" ", "World", "!"));
console.log("split():", helloWorld.split(" ")); // returns an array
console.log("repeat():", "Ha! ".repeat(2));
console.log("padStart():", "42".padStart(5, "0")); // 00042
console.log("padEnd():", "Hi".padEnd(5, ".")); // Hi...

// Comparing strings: localeCompare() returns a negative number, zero, or a
// positive number, depending on the locale's sort order.
console.log("localeCompare():", "apple".localeCompare("banana"));

// Static String methods
console.log("String.fromCharCode():", String.fromCharCode(72, 105)); // Hi
console.log("String.fromCodePoint():", String.fromCodePoint(0x1f44b)); // 👋