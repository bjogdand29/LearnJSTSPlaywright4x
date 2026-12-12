// Temporal Dead Zone (TDZ)
// `let` and `const` bindings are hoisted to the start of their block, but
// they are not initialized until execution reaches their declarations.
// The TDZ is the time between entering the block and that initialization.
// Reading the binding during this time throws a ReferenceError (unlike `var`,
// which is initialized to `undefined`). The same TDZ rule applies to `const`.

{
    try {
        console.log(value); // ReferenceError: value is still in the TDZ
    } catch (error) {
        console.log(error.name);
    }

    let value = "Now initialized";
    console.log(value);
}
