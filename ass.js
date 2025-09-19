Assignment: var, let, const in JavaScript


// 5. Code Examples

// Example of var
var age = 20;       // declare with var
var age = 25;       // redeclare is allowed
console.log("var:", age);  // Output: 25


// Example of let
let count = 5;      // declare with let
count = 10;         // we can change value
console.log("let:", count);  // Output: 10
// let count = 15;  // ❌ Error: cannot redeclare


// Example of const
const pi = 3.14;    // declare with const
// pi = 3.1416;     // ❌ Error: cannot change value
console.log("const:", pi);  // Output: 3.14


// Extra: let and const work only inside block {}
if (true) {
    let x = "I am let inside block";
    const y = "I am const inside block";
    console.log(x); // Works
    console.log(y); // Works
}
// console.log(x); // ❌ Error
// console.log(y); // ❌ Error