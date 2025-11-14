// Task 1.1: Creating and Accessing Arrays
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log("Original array:", fruits);
console.log("First fruit:", fruits[0]); // "Apple"
console.log("Last fruit:", fruits[fruits.length - 1]); // "Grapes"

fruits.push("Kiwi");
console.log("After adding Kiwi:", fruits);

fruits.splice(1, 1); // Starts at index 1, removes 1 element
console.log("After removing second fruit:", fruits);

console.log("Array length:", fruits.length);

// Using a for loop
console.log("--- Fruits (for loop) ---");
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// Using forEach
console.log("--- Fruits (forEach loop) ---");
fruits.forEach(function(fruit) {
  console.log(fruit);
});


