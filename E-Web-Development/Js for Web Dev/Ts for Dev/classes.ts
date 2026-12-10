// classes.ts
// TypeScript classes: modifiers, constructors, inheritance, public/private/protected, getters/setters.

// 1. Basic class with constructor
class Person {
  // Properties can be initialized directly in constructor with access modifiers
  constructor(public name: string, private age: number) {} // public name, private age

  // Method
  getAge(): number {
    return this.age;
  }
}

// 2. Inheritance with extends
class Employee extends Person {
  constructor(name: string, age: number, public title: string) {
    super(name, age); // call parent constructor
  }

  // Override method
  getAge(): number {
    return this.age; // same as parent, but could add logic
  }
}

// 3. Getter and Setter
class Product {
  private _price: number;
  constructor(price: number) { this._price = price; }
  get price(): number { return this._price; }
  set price(val: number) {
    if (val >= 0) this._price = val;
    else console.log("Price cannot be negative");
  }
}

// 4. Abstract class – cannot be instantiated, requires subclasses to implement methods
abstract class Shape {
  abstract getArea(): number;
  commonProp: string = "shape";
}

class Circle extends Shape {
  constructor(public radius: number) { super(); }
  getArea(): number {
    return Math.PI * this.radius ** 2;
  }
}

// 5. Modifiers summary
// - public (default): accessible everywhere
// - private: only within the class
// - protected: within the class and its subclasses

// 6. Example usage
const emp = new Employee("Bob", 30, "Developer");
console.log(emp.name);        // "Bob" (public)
console.log(emp.getAge());    // 30
console.log(emp.title);       // "Developer"

const prod = new Product(199);
console.log(prod.price);      // 199
prod.price = -50;           // triggers setter message
console.log(prod.price);      // 199 (unchanged)

const circle = new Circle(5);
console.log(circle.getArea()); // ~78.54

console.log("classes.ts OK");
