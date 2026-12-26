// Assignment 36
let numbers = [1, 2, 3, 4, 5, 6];
let firstNumber = numbers[0];
numbers[0] = numbers[numbers.length - 1];
numbers[numbers.length - 1] = firstNumber;
console.log(numbers);
