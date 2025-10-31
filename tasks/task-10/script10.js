// Input string
let str = "I love JavaScript";

// Split the string by spaces and count the length
let wordCount = str.trim().split(/\s+/).length;

// Display result on the page
document.body.innerHTML = `<h2>Number of words: ${wordCount}</h2>`;
