
// 3.Multiplication table or guner namta:
let n = 5;
for (let i= 1; i <= n; i++) {
let result = n*i;
console.log(i + "X" + n + "=" + result);

}

// 4. Multiplication table from 1 to 10
for (let i = 1; i <= 10; i++) {           // Outer loop: controls the first number (1 to 10)
    for (let j = 1; j <= 10; j++) {       // Inner loop: multiplies i by numbers 1 to 10
        let result = i * j;               // Calculate the multiplication result
        console.log(i + " x " + j + " = " + result);
    }
    console.log(""); // Empty line after each table for better readability
}

// 5.Sum of numbers from 1 to N
let n = Number(prompt("Enter a number N:")); // Ask for N
let sum = 0;

for (let i = 1; i <= n; i++) {
    sum += i; // Add i to sum
}

console.log("The sum of numbers from 1 to " + n + " is: " + sum);

// 5.1 Sum of ANY N numbers
let n = Number(prompt("How many numbers do you want to add?"));
let sum = 0;

for (let i = 1; i <= n; i++) {
    let value = Number(prompt("Enter number " + i + ":"));
    sum += value; // Add the entered value to sum
}

console.log("The sum of the " + n + " numbers is: " + sum);

