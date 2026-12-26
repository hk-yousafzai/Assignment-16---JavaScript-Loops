// Assignment 21
let numbers = [45, 67, 12, 89, 34];
let largest = numbers[0];
for (let i = 1; i < numbers.length; i++) { if (numbers[i] > largest) { largest = numbers[i]; } }
console.log("Largest number: " + largest);
