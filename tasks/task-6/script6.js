// String to check
let str = "madam";

// Convert string to lowercase to make it case-insensitive
let normalizedStr = str.toLowerCase();

// Reverse the string
let reversedStr = "";
for (let i = normalizedStr.length - 1; i >= 0; i--) {
    reversedStr += normalizedStr[i];
}

// Check if palindrome
if (normalizedStr === reversedStr) {
    document.body.innerHTML = `<h2>"${str}" is a Palindrome</h2>`;
} else {
    document.body.innerHTML = `<h2>"${str}" is Not a Palindrome</h2>`;
}
