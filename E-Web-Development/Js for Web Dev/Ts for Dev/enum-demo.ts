// enum-demo.ts
// TypeScript enumerations – numeric, string, and heterogenous enums.

// 1. Numeric enum (default starts at 0)
enum Status {
  Pending,
  Approved,
  Rejected,
}
console.log(Status.Pending);   // 0
console.log(Status.Approved);  // 1
console.log(Status.Rejected);  // 2

// 2. String enum
enum ColorName {
  Red = "#ff0000",
  Green = "#00ff00",
  Blue = "#0000ff",
}
console.log(ColorName.Red); // "#ff0000"

// 3. Reverse mappings – numeric enum gives name -> value and value -> name
enum Direction {
  Up,
  Down,
  Left,
  Right,
}
console.log(Direction.Up);      // 0
console.log(Direction[0]);    // "Up"

// 4. Heterogeneous enum (mixed numbers and strings) – generally not recommended
enum Mixed {
  A = "hello",
  B = 100,
}
console.log(Mixed.A); // "hello"
console.log(Mixed[100]); // "B"

// 5. const enum – inlined, no runtime code (useful for performance)
const enum EnumConst {
  X,
  Y,
}
let x = EnumConst.X; // compiles to just 0, no runtime object
console.log(x); // 0

// 6. namespace for grouping enums (alternative to top‑level enum)
namespace Directions {
  export enum Cardinal {
    North,
    East,
    South,
    West,
  }
}
console.log(Directions.Cardinal.North); // 0

console.log("enum-demo.ts OK");
