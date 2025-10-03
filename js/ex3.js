function playGuessingGame() {
  // Generate a random number between 1 and 100
  let target = Math.floor(Math.random() * 100) + 1;
  let attempts = 0;
  let guess = null;

  console.log("Game started! A random number between 1 and 100 has been chosen.");

  // Keep asking until the correct number is guessed
  while (guess !== target) {
    guess = Number(prompt("Guess a number between 1 and 100:"));
    attempts++;

    if (guess < target) {
      console.log("Too low, guess again.");
    } else if (guess > target) {
      console.log("Too high, guess again.");
    } else {
      console.log(`Correct! It took you ${attempts} attempts to guess the correct number.`);
    }
  }
}
