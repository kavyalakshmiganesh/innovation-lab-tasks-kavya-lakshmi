



// Input string
let str = "hello";

// Reverse the string manually
let reversedStr = "";
for (let i = str.length - 1; i >= 0; i--) {
    reversedStr += str[i];
}

// Display the reversed string on the page
document.body.innerHTML = `<h2>Reversed String: ${reversedStr}</h2>`;
