let str = "Hello, how are you?";
let vowels = "aeiouAEIOU";

let count = str
    .split("")                  // convert string to array of characters
    .filter(char => vowels.includes(char))  // filter only vowels
    .length;                     // get the number of vowels

document.body.innerHTML = `<h2>Number of vowels: ${count}</h2>`;
