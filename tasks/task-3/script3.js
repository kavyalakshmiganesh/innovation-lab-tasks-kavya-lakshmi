





// Array of numbers
let arr = [10, 25, 3, 7, 89, 14];

// Find the maximum manually
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
}

// Display the maximum number on the page
document.body.innerHTML = `<h2>Maximum Number: ${max}</h2>`;

