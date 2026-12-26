// Assignment 14
let animals = ["dog", "cat", "bird"];
let allAnimals = "";
for (let i = 0; i < animals.length; i++) { allAnimals += animals[i] + " "; }
document.querySelector("#animals").innerHTML = allAnimals;
