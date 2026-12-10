// es6-fundamentals.js
// ----------------------------------------------------
// ES6+ fundamentals for a raw JavaScript developer.
// Each block is fully commented and can be run node.
//
// To run: node es6-fundamentals.js
// ----------------------------------------------------

// 1. let and const (block-scoped variables)
{
  // var is function-scoped; let/const are block-scoped.
  if (true) {
    let blockLet = "I'm inside the block";
    const blockConst = 42;
    // console.log(blockLet); // works
    // console.log(blockConst); // works
  }
  // console.log(blockLet); // ReferenceError: blockLet is not defined
  // console.log(blockConst); // ReferenceError
}

// 2. Arrow functions
{
  // Concise syntax, lexical this binding.
  const add = (a, b) => a + b;
  const double = x => x * 2;
  const getUser = () => ({ name: "Alice", age: 30 });

  // console.log(add(3, 5));      // 8
  // console.log(double(7));     // 14
  // console.log(getUser());     // { name: 'Alice', age: 30 }
}

// 3. Default parameters
{
  function greet(name, greeting = "Hello") {
    return `${greeting}, ${name}!`;
  }
  // console.log(greet("World"));            // "Hello, World!"
  // console.log(greet("World", "Hi"));      // "Hi, World!"
}

// 4. Rest & spread
{
  // Rest collects multiple arguments into an array.
  const sum = (...numbers) => numbers.reduce((tot, n) => tot + n, 0);
  // console.log(sum(1, 2, 3, 4, 5)); // 15

  // Spread expands an array/object into elements/properties.
  const arr1 = [1, 2];
  const arr2 = [...arr1, 3, 4]; // [1,2,3,4]
  // console.log(arr2);
}

// 5. Template literals
{
  const name = "Developer";
  const msg = `Hello, ${name}! Welcome to ES6.`;
  // console.log(msg); // "Hello, Developer! Welcome to ES6."
}

// 6. Destructuring assignment
{
  const user = { first: "Jane", last: "Doe", age: 25 };
  const { first, last } = user;
  // console.log(first, last); // Jane Doe

  const [a, b] = [10, 20];
  // console.log(a, b); // 10 20
}

// 7. Classes (syntactic sugar over prototypes)
{
  class Person {
    constructor(first, last, age) {
      this.first = first;
      this.last = last;
      this.age = age;
    }
    fullName() {
      return `${this.first} ${this.last}`;
    }
  }
  const alice = new Person("Alice", "Smith", 28);
  // console.log(alice.fullName()); // Alice Smith
}

// 7. Modules (export/import) – shown as a comment because this file is standalone.
// import { double } from './math.js'; // in a real project
