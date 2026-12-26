// Assignment 08
let cities = ["Karachi", "Lahore", "Quetta"];
let allCities = "";
for (let i = 0; i < cities.length; i++) { allCities += cities[i] + " "; }
document.querySelector("#cities").innerHTML = allCities;
