function getComputerChoice(computerSelection) {
    const randomNumber = Math.random()

    if (randomNumber < 0.33) {
    return("rock")
    } else if (randomNumber < 0.66) {
    return("paper")
    } else {
    return("scissors")
    }
}

function getHumanChoice() {
    let choice = prompt("Type rock, paper, or scissors:");

    return(choice);
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
     humanChoice = humanChoice.toLowerCase();
    
    if (humanChoice === computerChoice) {
        console.log("Its a tie!");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log("You Win!")
        humanScore++;
} else {
    console.log("You lose...")
    computerScore++;
}
    }

    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());

if (humanScore > computerScore) {
    console.log("Human is the winner!")
} else if (computerScore > humanScore) {
    console.log("Computer is the winner!")
} else {
    console.log("This game was a tie!")
}
}
playGame();