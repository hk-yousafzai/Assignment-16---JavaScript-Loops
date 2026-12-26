// Assignment 38
let numbers = [5, 10, 15, 20, 25];
let total = 0;
for (let i = 0; i < numbers.length; i++) { total += numbers[i]; }
let average = total / numbers.length;
let count = 0;
for (let i = 0; i < numbers.length; i++) { if (numbers[i] >= average) { count++; } }
console.log("Average: " + average);
console.log("Numbers greater than or equal to average: " + count);
