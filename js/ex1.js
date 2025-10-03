function validateInput() {
  let input = prompt("Enter a number between 1 and 100:");

  // Check if input is empty
  if (input === null || input.trim() === "") {
    console.log("Sorry, input is blank. Not a valid entry.");
    return;
  }

  // Try to parse as integer
  let num = Number.parseInt(input);

  if (!isNaN(num) && Number.isInteger(num) && num >= 1 && num <= 100) {
    console.log(`Thank you! You entered ${num}, a valid number.`);
  } else {
    console.log(`Sorry, ${input} is not a valid entry.`);
  }
}

