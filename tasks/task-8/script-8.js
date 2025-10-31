let num = 12345;
let temp = num;
let digitCount = 0;

while (temp !== 0) {
    temp = Math.floor(temp / 10); // Remove last digit
    digitCount++;
}

document.body.innerHTML = `<h2>Number of digits in ${num}: ${digitCount}</h2>`;
