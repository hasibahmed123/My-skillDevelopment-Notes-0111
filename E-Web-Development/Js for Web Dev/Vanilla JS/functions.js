// functions.js
// Demonstrates function declaration, expression, arrow functions, and parameters.

// Function declaration (hoisted)
function greet(name) {
  // Returns a greeting string
  return `Hello, ${name}!`;
}

// Function expression (not hoisted until assigned)
const farewell = function(name) {
  return `Goodbye, ${name}.`;
};

// Arrow function (concise syntax)
const add = (a, b) => a + b;

// Arrow function with block body
const multiply = (a, b) => {
  const result = a * b;
  return result;
};

// Function with default parameter
function power(base, exp = 2) {
  // exp defaults to 2 if not provided
  let result = 1;
  for (let i = 0; i < exp; i++) {
    result *= base;
  }
  return result;
}

// Rest parameter: collects remaining arguments into an array
function sum(...numbers) {
  // ...numbers is an array of all extra arguments
  return numbers.reduce((total, num) => total + num, 0);
}

// Immediately Invoked Function Expression (IIFE)
(function IIFEExample() {
  // Runs automatically once when loaded
  console.log("IIFE executed, message hidden from global scope");
})();

// Demonstrating usage
console.log("greet('Alice'):", greet("Alice"));
console.log("farewell('Bob'):", farewell("Bob"));
console.log("add(3, 5):", add(3, 5));
console.log("multiply(4, 6):", multiply(4, 6));
console.log("power(3, 4):", power(3, 4)); // 3^4 = 81
console.log("sum(1, 2, 3, 4, 5):", sum(1, 2, 3, 4, 5));
