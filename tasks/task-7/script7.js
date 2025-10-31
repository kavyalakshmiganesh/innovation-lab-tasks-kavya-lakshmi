// Array of numbers
let arr = [12, 45, 7, 89, 23];

// Sort the array in descending order
let sortedArr = arr.slice().sort((a, b) => b - a);

// The second largest number is at index 1
let secondLargest = sortedArr[1];

// Display the result on the page
document.body.innerHTML = `<h2>Second Largest Number: ${secondLargest}</h2>`;
