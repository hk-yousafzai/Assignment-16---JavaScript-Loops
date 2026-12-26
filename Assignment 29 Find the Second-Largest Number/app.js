// Assignment 29
let numbers = [10, 99, 23, 87, 56];
let largest = numbers[0];
let secondLargest = numbers[0];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) { secondLargest = largest; largest = numbers[i]; }
    else if (numbers[i] > secondLargest && numbers[i] != largest) { secondLargest = numbers[i]; }
}
console.log("Second-largest number: " + secondLargest);
