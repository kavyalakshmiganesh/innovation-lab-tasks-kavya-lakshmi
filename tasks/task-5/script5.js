// Number to find factorial of
let num = 5;
let factorial = 1;

// Calculate factorial using a loop
for (let i = 1; i <= num; i++) {
    factorial *= i; // factorial = factorial * i
}

// Display the result on the page
document.body.innerHTML = `<h2>Factorial of ${num} is: ${factorial}</h2>`;
