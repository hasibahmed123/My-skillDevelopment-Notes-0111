// basics.ts
// TypeScript fundamentals: variable declarations, type annotations, and basic types.

// 1. Explicit type annotation
let message: string = "Hello TypeScript";

// 2. Type inference (no annotation needed)
let count = 10; // inferred as number

// 3. Multiple primitive types
let isDone: boolean = false;
let nickName: string | null = null; // union type

// 4. Array types
let list: number[] = [1, 2, 3];
let listGeneric: Array<number> = [4, 5, 6];

// 5. Tuple – fixed-length array with known types
let tuple: [string, number] = ["Alice", 25];

// 6. Enum – named constants
enum Color {
  Red = "#ff0000",
  Green = "#00ff00",
  Blue = "#0000ff",
}
let c: Color = Color.Green;

// 7. Any – disable type checking (use sparingly)
let notSure: any = 4;
notSure = "maybe a string later";
notSure = false; // okay, because it's any

// 8. Void – return type of functions that don't return a value
function warnUser(): void {
  console.log("This is a warning");
}

// 9. Never – the function never returns (always throws or infinite loop)
function error(message: string): never {
  throw new Error(message);
}

// 10. Default parameters
function add(a: number, b: number = 0): number {
  return a + b;
}

console.log(message);
console.log(count);
console.log(nickName);
console.log(list);
console.log(listGeneric);
console.log(tuple);
console.log(c);
console.log(add(5));       // 5
console.log(add(5, 3));    // 8
console.log(error("oops")); // never reached
