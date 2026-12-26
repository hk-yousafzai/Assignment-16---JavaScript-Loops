// Assignment 05
let names = ["Ali", "Sara", "Ahmed"];
let allNames = "";
for (let i = 0; i < names.length; i++) {
    allNames += names[i];
    if (i < names.length - 1) { allNames += ", "; }
}
document.querySelector("#names").innerHTML = allNames;
