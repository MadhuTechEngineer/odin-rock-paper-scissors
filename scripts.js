function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    
    if (choice === 0) {
        return "rock";
    } else if (choice === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function showChoice(humanChoice, computerChoice) {

    if (humanChoice === "rock") {
        hChoice.textContent = "✊";
    } else if (humanChoice === "paper") {
        hChoice.textContent = "✋";
    } else {
        hChoice.textContent = "✌️";
    }

    if (computerChoice === "rock") {
        cChoice.textContent = "✊";
    } else if (computerChoice === "paper") {
        cChoice.textContent = "✋";
    } else {
        cChoice.textContent = "✌️";
    }
}

function reset() {
    humanScore = 0;
    computerScore = 0;
    hChoice.textContent = "-";
    cChoice.textContent = "-";
    hScore.textContent = "0";
    cScore.textContent = "0";
    result.textContent = "-";
}

function playRound(humanChoice, computerChoice) {

    if (gameOver) {
        reset();
        gameOver = false;
    }

    showChoice(humanChoice, computerChoice);

    if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        humanScore++;
        hScore.textContent = humanScore;
        result.textContent = "You beat the computer! 🫵";
    } else if (
        (humanChoice === 'rock' && computerChoice === 'paper') ||
        (humanChoice === 'paper' && computerChoice === 'scissors') ||
        (humanChoice === 'scissors' && computerChoice === 'rock')
    ) {
        computerScore++;
        cScore.textContent = computerScore;
        result.textContent = "The computer beats you! 🤖";
    } else {
        result.textContent = "It's a Tie! 🤝";
    }

    if (humanScore === 5) {
        result.textContent = "You Win! 🎉";
        gameOver = true;
    } else if (computerScore === 5) {
        result.textContent = "Computer Wins! 🤖";
        gameOver = true;
    }
}

const userChoiceRock = document.querySelector(".btn.rock");
const userChoicePaper = document.querySelector(".btn.paper");
const userChoiceScissors = document.querySelector(".btn.scissors");

const cChoice = document.querySelector("#computerChoice");
const hChoice = document.querySelector("#humanChoice");
const cScore = document.querySelector(".score.computer");
const hScore = document.querySelector(".score.human");

const result = document.querySelector(".result");

let computerScore = 0;
let humanScore = 0;
let gameOver = false;

userChoiceRock.addEventListener('click', () => {
    playRound("rock", getComputerChoice());
})

userChoicePaper.addEventListener('click', () => {
    playRound("paper", getComputerChoice());
})

userChoiceScissors.addEventListener('click', () => {
    playRound("scissors", getComputerChoice());
})


