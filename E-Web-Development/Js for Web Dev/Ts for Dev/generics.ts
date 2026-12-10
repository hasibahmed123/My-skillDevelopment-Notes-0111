// generics.ts
// TypeScript generics: reusable components that work with a variety of types.

// 1. Generic function – identity
function identity<T>(arg: T): T {
  return arg;
}
console.log(identity<string>("hello"));
console.log(identity<number>(42));

// 2. Generic with constraint – T must have a length property
interface Lengthwise {
  length: number;
}
function loggingIdentity<T extends Lengthwise>(arg: T): T {
  console.log("Length:", arg.length);
  return arg;
}
loggingIdentity("Hello");           // okay, string has length
loggingIdentity([1, 2, 3]);         // okay, array has length

// 3. Generic class
class GenericStack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
}
const numStack = new GenericStack<number>();
numStack.push(1);
numStack.push(2);
console.log(numStack.pop()); // 2

const strStack = new GenericStack<string>();
strStack.push("a");
console.log(strStack.pop()); // "a"

// 3. Generic interface
interface Container<T> {
  value: T;
}
let numContainer: Container<number> = { value: 123 };
let strContainer: Container<string> = { value: "type" };

// 4. Multiple type parameters
function mapValues<K, V>(obj: { [key: string]: V }, fn: (v: V) => V ): { [key: string]: V } {
  const result: { [key: string]: V } = {};
  for (const k in obj) {
    result[k] = fn(obj[k]);
  }
  return result;
}
const doubled = mapValues({ a: 1, b: 2 }, (n) => n * 2);
console.log(doubled); // { a: 2, b: 4 }

// 5. Generic with default type parameter
function firstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}
console.log(firstElement([1, 2, 3])); // 1
console.log(firstElement<string>(["a"])); // "a"

// 6. Using generics with DOM – example
function createElement<T extends HTMLElement>(tag: string, props?: { [k: string]: any }): T {
  const el = document.createElement(tag) as T;
  if (props) {
    Object.assign(el, props);
  }
  return el;
}
const myDiv: HTMLDivElement = createElement<HTMLDivElement>("div", { id: "app", className: "container" });
document.body.appendChild(myDiv);

console.log("generics.ts OK");
