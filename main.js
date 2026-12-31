
// ==========================================
// 1. GAME VARIABLES
// ==========================================

// Total scores of both players
let scores = [0, 0];

// Temporary score of the active player
let current_score = 0;

// 0 = Player 1, 1 = Player 2
let active_player = 0;

// Controls whether the game is still running
let playing = true;

// Checks whether the active player has rolled a valid dice number
let played = false;


// ==========================================
// 2. DOM ELEMENTS
// ==========================================

// Player scores
const score_1 = document.querySelector('#score-1');
const score_2 = document.querySelector('#score-2');

// Current scores
const current_1 = document.querySelector('#current-1');
const current_2 = document.querySelector('#current-2');

// Game buttons and dice
const hold = document.querySelector('#btn-hold');
const roll_dice = document.querySelector('#btn-roll');
const dicePic = document.querySelector('#dice');
const newGame = document.querySelector('#btn-new');
const play_again = document.querySelector('.play-again');

// Winner modal elements
const winner_screen = document.querySelector('.winner-screen');
const modal_overlay = document.querySelector('.modal-overlay');
const winnerName = document.querySelector('.winner-name');

// Player sections
const player1Side = document.querySelector('#player-1');
const player2Side = document.querySelector('#player-2');

// Warning modal elements
const warning_modal = document.querySelector('.warning-overlay');
const gotIt = document.querySelector('.warning-close');


// ==========================================
// 3. RESET GAME FUNCTION
// ==========================================

function playAgain() {

    // Reset game state
    scores = [0, 0];
    current_score = 0;
    active_player = 0;
    playing = true;
    played = false;

    // Reset displayed scores
    score_1.textContent = 0;
    score_2.textContent = 0;
    current_1.textContent = 0;
    current_2.textContent = 0;

    // Hide dice and warning modal
    dicePic.classList.add('hidden');
    warning_modal.classList.add('hidden');

    // Reset player appearance
    player1Side.classList.remove('inactive');
    player2Side.classList.add('inactive');

    // Close winner modal
    modal_overlay.classList.add('hidden');
}


// ==========================================
// 4. ROLL DICE
// ==========================================

roll_dice.addEventListener('click', function () {

    // Stop rolling if the game is over
    if (!playing) return;

    // Generate a random number between 1 and 6
    const mainNumber = Math.floor(Math.random() * 6) + 1;

    // Display the dice image
    dicePic.src = 'dice-pic/dice-' + mainNumber + '.png';
    dicePic.classList.remove('hidden');

    // If the player rolls 1
    if (mainNumber === 1) {

        // Reset temporary score and played state
        played = false;
        current_score = 0;

        // Update the current score display
        if (active_player === 0) {
            current_1.textContent = current_score;
        } else {
            current_2.textContent = current_score;
        }

        // Switch to the other player
        if (active_player === 0) {
            active_player = 1;
        } else {
            active_player = 0;
        }

        // Update active and inactive player appearance
        if (active_player === 0) {
            player1Side.classList.remove('inactive');
            player2Side.classList.add('inactive');
        } else {
            player1Side.classList.add('inactive');
            player2Side.classList.remove('inactive');
        }

    } else {

        // Mark that the player has rolled a valid number
        played = true;

        // Add the dice number to the temporary score
        current_score = current_score + mainNumber;

        // Update the current score display
        if (active_player === 0) {
            current_1.textContent = current_score;
        } else {
            current_2.textContent = current_score;
        }
    }

    // Display the rolled number in the console
    console.log(mainNumber);
});


// ==========================================
// 5. HOLD
// ==========================================

hold.addEventListener('click', function () {

    // Stop holding if the game is over
    if (!playing) return;

    // Check whether the player has rolled a valid number
    if (played === false) {

        // Show warning modal
        warning_modal.classList.remove('hidden');

    } else {

        // Player 1 turn
        if (active_player === 0) {

            // Add temporary score to Player 1 total score
            scores[0] = scores[0] + current_score;

            // Update Player 1 total score
            score_1.textContent = scores[0];

            // Reset Player 1 current score display
            current_1.textContent = 0;

            // Check if Player 1 has won
            if (scores[0] >= 100) {
                playing = false;
                winnerName.textContent = 'Player 1 Wins';
                winner_screen.classList.remove('hidden');
                modal_overlay.classList.remove('hidden');
                return;
            }

            // Switch to Player 2
            active_player = active_player + 1;

        } else {

            // Add temporary score to Player 2 total score
            scores[1] = scores[1] + current_score;

            // Update Player 2 total score
            score_2.textContent = scores[1];

            // Reset Player 2 current score display
            current_2.textContent = 0;

            // Check if Player 2 has won
            if (scores[1] >= 100) {
                playing = false;
                winnerName.textContent = 'Player 2 Wins';
                winner_screen.classList.remove('hidden');
                modal_overlay.classList.remove('hidden');
                return;
            }

            // Switch to Player 1
            active_player = active_player - 1;
        }

        // Update active and inactive player appearance
        if (active_player === 0) {
            player1Side.classList.remove('inactive');
            player2Side.classList.add('inactive');
        } else {
            player1Side.classList.add('inactive');
            player2Side.classList.remove('inactive');
        }

        // Reset temporary score and played state
        played = false;
        current_score = 0;
    }
});


// ==========================================
// 6. CLOSE WARNING MODAL
// ==========================================

gotIt.addEventListener('click', function () {

    // Hide warning modal
    warning_modal.classList.add('hidden');
});


// ==========================================
// 7. NEW GAME
// ==========================================

newGame.addEventListener('click', function () {

    // Reset game variables
    scores = [0, 0];
    current_score = 0;
    active_player = 0;
    playing = true;
    played = false;

    // Reset displayed scores
    score_1.textContent = 0;
    score_2.textContent = 0;
    current_1.textContent = 0;
    current_2.textContent = 0;

    // Reset player appearance
    player1Side.classList.remove('inactive');
    player2Side.classList.add('inactive');

    // Hide dice and warning modal
    dicePic.classList.add('hidden');
    warning_modal.classList.add('hidden');
});


// ==========================================
// 8. PLAY AGAIN BUTTON
// ==========================================

play_again.addEventListener('click', playAgain);
