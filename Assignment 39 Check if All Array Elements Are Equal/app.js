// Assignment 39
let numbers = [2, 2, 2, 2, 2];
let allEqual = true;
for (let i = 1; i < numbers.length; i++) { if (numbers[i] != numbers[0]) { allEqual = false; } }
console.log("Are all elements equal? " + allEqual);
