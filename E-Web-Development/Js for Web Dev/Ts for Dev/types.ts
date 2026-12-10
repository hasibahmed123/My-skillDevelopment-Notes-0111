// types.ts
// Advanced TypeScript type primitives: union, intersection, literal, type aliases.

// 1. Union type – a value can be one of several types
type Id = string | number;
let id: Id = "abc123"; // okay
id = 42; // okay

// 2. Intersection type – combine multiple types into one
type Person = { name: string; age: number };
type Developer = { skills: string[]; yearsOfExperience: number };
type SeniorDeveloper = Person & Developer;
let senior: SeniorDeveloper = {
  name: "Mia",
  age: 30,
  skills: ["TypeScript", "JavaScript"],
  yearsOfExperience: 5,
};

// 3. Literal types – restrict a value to a specific literal
type Direction = "up" | "down" | "left" | "right";
let moveDir: Direction = "up";
// moveDir = "diagonal"; // error

// 4. Type alias – give a name to a type
type Point = { x: number; y: number };
let p: Point = { x: 10, y: 20 };

// 5. Readonly – make properties immutable
type Coordinates = { readonly x: number; readonly y: number };
let crd: Coordinates = { x: 0, y: 0 };
// crd.x = 5; // error: cannot assign to readonly property

// 6. Partial – make all properties optional
type PartialPerson = Partial<Person>;
let partialPerson: PartialPerson = { name: "Joe" }; // age is optional

// 7. Required – make all properties required (opposite of Partial)
type RequiredPerson = Required<PartialPerson>;
// const r: RequiredPerson = partialPerson; // would need age

// 8. ReadonlyArray – array where elements cannot be reassigned
let readonlyNums: ReadonlyArray<number> = [1, 2, 3];
// readonlyNums.push(4); // error

// 9. Omit – create a type omitting certain keys
type OmitId<T> = { [K in keyof T as K extends "id" ? never : K]: T[K] };
type PersonWithoutId = OmitId<Person>;

// 10. Pick – create a type picking specific keys
type PersonName = Pick<Person, "name">;
let nameOnly: PersonName = { name: "Zoe" };

console.log("types.ts compiled / checked OK");
