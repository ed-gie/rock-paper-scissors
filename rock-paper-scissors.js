"use strict";
// Random number generator for the computer choice
function getComputerChoice() {
    let random = Math.floor(Math.random() * 100);
    let choice = "";
    
    if (random >= 0 && random < 33) {
        choice = "rock";
    }
    else if (random >= 33 && random < 66) {
        choice = "paper";
    }
    else {
        choice = "scissors";
    }
    return choice;
}

// Prompt for human choice
function getHumanChoice() {
    let choice = prompt("Choose Rock, Paper or Scissors");
    return choice;
}

// Score Counter
let computerScore = 0;
let humanScore = 0

const results = document.querySelector(".results")
// Plays one round and adds score to the winner
function playRound(computerChoice, humanChoice) {
    humanChoice = humanChoice.toLowerCase();
    let winner = "";
    
    if (computerChoice === humanChoice) {
        winner = "It's a Draw!";
    }
    else if (
        (computerChoice === "rock" && humanChoice === "scissors") ||
        (computerChoice === "paper" && humanChoice === "rock") ||
        (computerChoice === "scissors" && humanChoice === "paper")
    ) {
        winner = `You lose! ${computerChoice} beats ${humanChoice}`
        ++computerScore;
    }
    else {
        winner = `You win! ${humanChoice} beats ${computerChoice}`
        ++humanScore;
    }

    const p = document.createElement("p");
    p.textContent = `Player chooses ${humanChoice}.
     Computer chooses ${computerChoice}.
     ${winner}`;
    results.appendChild(p);
}

const div = document.querySelector("div");
const hScore = document.querySelector(".hScore");
const cScore = document.querySelector(".cScore");
const winner = document.querySelector(".winner");

let gameOver = false;

div.addEventListener("click", function(event) {

    let playerChoice = "";
    let target = event.target;

    if (gameOver === false) {

        if (target.classList.contains("rock")) {
            playerChoice = "rock";
        }
        else if (target.classList.contains("paper")) {
            playerChoice = "paper";
        }
        else if (target.classList.contains("scissors")) {
            playerChoice = "scissors";
        }

        playRound(getComputerChoice(), playerChoice);
        hScore.textContent = `Human Score: ${humanScore}`;
        cScore.textContent = `Computer Score: ${computerScore}`;
        
        if (humanScore === 5) {
            winner.textContent = "Player wins!";
            gameOver = true;
        }
        else if (computerScore === 5) {
            winner.textContent = "Computer wins!";
            gameOver = true;
        }
    }
})



/* p elements to keep player and computer score
change textContent depending on the score */

/* if statement to determine if either reaches 5 points
*/



// Plays a game of 5 rounds
// function playGame() {
//     for (let i = 0; i < 5; i++) {
//         playRound(getComputerChoice(), getHumanChoice());
//     }
//     console.log(`Score: Player ${humanScore} Computer ${computerScore}`);
// }

// playGame();