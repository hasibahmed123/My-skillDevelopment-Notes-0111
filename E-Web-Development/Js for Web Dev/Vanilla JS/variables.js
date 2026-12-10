// variables.js
// Demonstrates variable declarations, data types, and scoping in JavaScript.

// Variable declarations
const PI = 3.14;          // constant, cannot be reassigned
let radius = 5;         // let, block-scoped, can be reassigned
var oldRadius = 10;     // var, function-scoped (avoid in modern code)

// Basic data types
let name = "JavaScript";      // string
let isFun = true;             // boolean
let score = 95;               // number
let coords = [10, 20];        // array
let point = { x: 10, y: 20 }; // object

// Reassigning a let variable
radius = 7; // valid

// Console logs to show values
console.log("PI:", PI);
console.log("radius after reassignment:", radius);
console.log("name:", name);
console.log("coords array:", coords);
console.log("point object:", point);

// Demonstrating const re-assignment error (uncomment to test)
// PI = 4; // TypeError: Assignment to constant variable.
