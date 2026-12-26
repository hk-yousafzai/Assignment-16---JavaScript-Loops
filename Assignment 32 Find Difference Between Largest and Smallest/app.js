// Assignment 32
let numbers = [11, 4, 99, 2, 47];
let largest = numbers[0];
let smallest = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) { largest = numbers[i]; }
    if (numbers[i] < smallest) { smallest = numbers[i]; }
}
let difference = largest - smallest;
console.log("Difference: " + difference);
