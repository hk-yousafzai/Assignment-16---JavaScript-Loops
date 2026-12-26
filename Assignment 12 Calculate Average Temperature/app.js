// Assignment 12
let temperatures = [30, 35, 32, 40];
let total = 0;
for (let i = 0; i < temperatures.length; i++) { total += temperatures[i]; }
let average = total / temperatures.length;
document.querySelector("#averageTemp").innerHTML = average;
