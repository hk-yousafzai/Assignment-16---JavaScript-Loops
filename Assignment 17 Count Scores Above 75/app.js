// Assignment 17
let scores = [80, 60, 90, 70];
let count = 0;
for (let i = 0; i < scores.length; i++) { if (scores[i] > 75) { count++; } }
document.querySelector("#highScores").innerHTML = count;
