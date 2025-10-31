let arr = [34, 7, 23, 32, 5, 62];
let smallest = arr[0]; // Assume first element is smallest

for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
        smallest = arr[i]; // Update if current element is smaller
    }
}

document.body.innerHTML = `<h2>Smallest Number: ${smallest}</h2>`;
