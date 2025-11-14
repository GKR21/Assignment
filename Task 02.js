// Task 2.1: Transforming Arrays
const numbers = [2, 5, 8, 10, 12];
const doubledNumbers = numbers.map(num => num * 2);
console.log("Doubled numbers:", doubledNumbers);

const numbersGreaterThan6 = numbers.filter(num => num > 6);
console.log("Numbers > 6:", numbersGreaterThan6);

// (accumulator, currentValue) => accumulator + currentValue, initialValue
const sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum of numbers:", sum);

const has8 = numbers.includes(8);
console.log("Does the array include 8?", has8); // true

const indexOf10 = numbers.indexOf(10);
console.log("Index of 10:", indexOf10); // 3

const sortedNumbers = numbers.sort((a, b) => a - b);
console.log("Sorted numbers:", sortedNumbers);

