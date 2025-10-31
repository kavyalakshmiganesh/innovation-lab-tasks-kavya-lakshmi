function checkEvenOdd() {
  // Get input from user
  let numInput = prompt("Enter a number:");

  // Convert to number
  let number = Number(numInput);

  // Check if input is valid
  if (isNaN(number) || numInput === "") {
    alert("Please enter a valid number!");
  } else if (number % 2 === 0) {
    alert(number + " is an Even number.");
  } else {
    alert(number + " is an Odd number.");
  }
}

// Call the function
checkEvenOdd();
