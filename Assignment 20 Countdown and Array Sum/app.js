// Assignment 20
let countdown = "";
for (let i = 10; i >= 1; i--) { countdown += i + " "; }
document.querySelector("#countdown").innerHTML = countdown;

// Given array: calculate the sum of all elements
let numbers = [5, 10, 15, 20];
let total = 0;
for (let i = 0; i < numbers.length; i++) { total += numbers[i]; }
document.querySelector("#arraySum").innerHTML = total;
