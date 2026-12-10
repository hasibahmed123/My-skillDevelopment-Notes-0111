// interfaces.ts
// TypeScript interfaces for defining object shapes, extending, and optional/properties.

// 1. Basic interface
interface User {
  id: number;
  name: string;
  email?: string; // optional property
}

// 2. Interface with method signatures
interface Logger {
  (message: string): void;
}
const consoleLogger: Logger = (msg) => {
  console.log("[LOG] ", msg);
};

// 3. Extending interfaces
interface Admin extends User {
  role: "admin" | "superadmin";
}
const admin: Admin = {
  id: 1,
  name: "Super",
  email: "super@example.com",
  role: "admin",
};

// 3. Readonly properties
interface Point {
  readonly x: number;
  readonly y: number;
}
let p: Point = { x: 0, y: 0 };
// p.x = 5; // error

// 4. Function type within interface
interface MathFunction {
  (a: number, b: number): number;
}
const add: MathFunction = (a, b) => a + b;

// 5. Interfaces can describe arrays
interface NumberArray {
  readonly [index: number]: number;
}
let nums: NumberArray = [1, 2, 3];
 // nums[0] = 5; // okay
 // nums.length = 4; // error – length is readonly

// 6. Indexable interfaces
interface StringArray {
  [index: number]: string;
}
let colors: StringArray = ["red", "green", "blue"];

// 7. Interfaces vs type aliases – brief note:
// - Interfaces are open: you can reopen and add new members.
// - Type aliases are closed and can describe primitives, unions, tuples, etc.

// 8. Implementing interface in class
class Person implements User {
  constructor(public id: number, public name: string) {}
  // email is optional, so it's fine if omitted
}
const alice = new Person(101, "Alice");

console.log("interfaces.ts OK");
