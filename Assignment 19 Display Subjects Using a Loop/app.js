// Assignment 19
let subjects = ["Math", "Science", "English"];
let allSubjects = "";
for (let i = 0; i < subjects.length; i++) { allSubjects += subjects[i] + " "; }
document.querySelector("#subjectsList").innerHTML = allSubjects;
