// Assignment 10
let numbers = [45, 22, 89, 100];
let largest = numbers[0];
for (let i = 1; i < numbers.length; i++) { if (numbers[i] > largest) { largest = numbers[i]; } }
document.querySelector("#max").innerHTML = largest;
