let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Step 1: Generate a random target number between 0 and 9
function generateTarget() {
    return Math.floor(Math.random() * 10);
}

// Step 2: Compare guesses
function compareGuesses(humanGuess, computerGuess, target) {
    // Ensure human guess is within range
    if (humanGuess < 0 || humanGuess > 9) {
        alert("Your guess must be between 0 and 9!");
    }

    const humanDifference = Math.abs(humanGuess - target);
    const computerDifference = Math.abs(computerGuess - target);

    // Human wins ties
    return humanDifference <= computerDifference;
}

// Step 3: Update the score
function updateScore(winner) {
    if (winner === 'human') {
        humanScore++;
    } else if (winner === 'computer') {
        computerScore++;
    }
}

// Step 4: Advance the round
function advanceRound() {
    currentRoundNumber++;
}

