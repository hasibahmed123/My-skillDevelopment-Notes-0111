// functions.ts
// TypeScript function types, optional & default parameters, rest parameters, and overloaded signatures.

// 1. Function type annotation
type MathOperation = (a: number, b: number) => number;
const multiply: MathOperation = (a, b) => a * b;

// 2. Optional parameters – can be omitted at call site
function greet(name: string, greeting?: string): string {
  return greeting ? `${greeting}, ${name}!` : `Hello, ${name}!`;
}
console.log(greet("Alice"));               // Hello, Alice!
console.log(greet("Bob", "Good morning")); // Good morning, Bob!

// 3. Default parameter values
function add(a: number, b: number = 0): number {
  return a + b;
}
console.log(add(5));      // 5
console.log(add(5, 3));   // 8

// 4. Rest parameters – collect remaining arguments into an array
function sumFirstTwo(...nums: number[]): number {
  // nums contains all arguments beyond the first two (if any)
  return nums.reduce((total, n) => total + n, 0);
}
console.log(sumFirstTwo(1, 2));            // 3
console.log(sumFirstTwo(1, 2, 3, 4, 5));   // 15

// 5. Overloaded function signatures – provide multiple type contracts
function find(arr: number[]): number; // return the first number
function find(arr: string[]): string; // return the first string
function find(arr: any[]): any {
  return arr[0];
}
console.log(find([1, 2, 3]));   // 1
console.log(find(["a", "b"]));  // "a"

// 6. Generic identity function
function identity<T>(arg: T): T {
  return arg;
}
console.log(identity<string>("hello"));      // "hello"
console.log(identity<number>(42));           // 42

// 7. Higher‑order function – takes or returns a function
function applyCallback<T>(value: T, callback: (arg: T) => T): T {
  return callback(value);
}
const result = applyCallback(7, (x) => x * 2);
console.log(result); // 14

// 8. This context in callbacks – use arrow functions to preserve this
const calculator = {
  base: 10,
  multiply: function (factor: number) {
    // traditional function – 'this' depends on call site
    return this.base * factor;
  },
  multiplyArrow: (factor: number) => {
    // arrow function – captures 'this' from enclosing scope
    return this.base * factor; // 'this' refers to calculator
  },
};
console.log(calculator.multiply(5));       // 50 (if called as method, 'this' is calculator)
console.log(calculator.multiplyArrow(5));  // 50 (arrow preserves 'this')

console.log("functions.ts OK");
