// Number Guessing Game

const min = 1; //Minimun guessable number
const max = 100;
/* Generates a random whole number between 'min' and 'max' (inclusive):
   1. Math.random() gives a decimal between 0 and 0.999...
   2. Multiplying by (max - min + 1) scales it to 0 - 99.999...
   3. Math.floor() rounds it down to a whole number (0 - 99)
   4. Adding 'min' shifts the range to 1 - 100
*/
let secretNumber = Math.floor(Math.random() * (max - min + 1)) + min;
let attempts = 0; //This counts how mant times a player has guessed
let guessed = false; //A 'Boolean'

// Connect HTML elements, document.getElemnetById() does that
const guessInput = document.getElementById("guessInput")
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const messageEl = document.getElementById("message");
const attemptsEl = document.getElementById("attempts");


// The guess is the parameter of the function,makeGuess is the function that is defined
function makeGuess() {
    // Check if the game is won
    if (guessed) {
        return; //Exits the code so the code below wount run
    }

    const guess = Number(guessInput.value);


    // If it's not a number, it should print this.
    if (guessInput.value === "" || isNaN(guess)) {
        messageEl.textContent = "Please enter a valid number!";
        return;
    }
    if (guess < min || guess > max) {
        messageEl.textContent = `Your guess must be between ${min} and ${max}!`;
    }
    attempts++;
    attemptsEl.textContent = `Attempts: ${attempts}`;

    
    if (guess < secretNumber) {
        messageEl.textContent = "Too low! Try again.";
    } else if (guess > secretNumber) {
        messageEl.textContent = "Too high! Try again.";
    } else {
        guessed = true;
        messageEl.textContent = `🎉 Correct! You guessed it in ${attempts} attempts!`;
        guessBtn.classList.add("hidden");       // Hide the Guess button
        restartBtn.classList.remove("hidden");  // Show the Play Again
    }


 // Clear the input box and put the cursor back inside for the next guess
    guessInput.value = "";
    guessInput.focus();

}
// --- 4. RESTART THE GAME ---
function restartGame() {
    secretNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    attempts = 0;
    guessed = false;
    messageEl.textContent = "";
    attemptsEl.textContent = "Attempts: 0";
    guessInput.value = "";
    guessBtn.classList.remove("hidden");
    restartBtn.classList.add("hidden");
}

// --- 5. EVENT LISTENERS (Make the buttons work!) ---
// When the user clicks 'guessBtn', run the makeGuess function
guessBtn.addEventListener("click", makeGuess);

// When the user clicks 'restartBtn', run the restartGame function
restartBtn.addEventListener("click", restartGame);

// Bonus: Also let the user press the "Enter" key instead of clicking the button
guessInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        makeGuess();
    }
});