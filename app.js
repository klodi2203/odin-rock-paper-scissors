
//Function for getting computer input
function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    return choice; //0 rock , 1 paper, 2 scissors

}

//Function for getting user input
function getHumanChoice(event) {



    if (event === "rock") {
        return 0;
    }
    else if (event === "paper") {
        return 1;
    }
    else if (event === "scissors") {
        return 2;
    }


}



let humanScore = 0;
let pcScore = 0;

// Function for playing one round
function round(pcChoice, humanChoice = undefined) {

    const gameMessage = document.querySelector(".gameMessage");
    const playerScore = document.querySelector(".playerScore");
    const compScore = document.querySelector(".pcScore");

    if (humanChoice === undefined) {
        gameMessage.textContent = "Please click inside the boxes";
    }
    else {
        if (pcChoice === humanChoice) {
            gameMessage.textContent = "This round is a tie";
        }
        //rock
        else if (pcChoice === 0) {
            //paper
            if (humanChoice === 1) {
                gameMessage.textContent = "You win! Paper covers Rock";
                humanScore++
                playerScore.textContent = humanScore;
                playerScore.classList.add("change");
                setTimeout(() => {
                    playerScore.classList.remove("change")
                }, 200)
            }
            //scissors
            else {
                gameMessage.textContent = "You lose! Rock breaks Scissors";
                pcScore++
                compScore.textContent = pcScore;
            }
        }
        //paper
        else if (pcChoice === 1) {
            //rock
            if (humanChoice === 0) {
                gameMessage.textContent = "You lose! Paper covers Rock";
                pcScore++
                compScore.textContent = pcScore;
            }
            //scissors
            else {
                gameMessage.textContent = "You win! Scissors cuts paper";
                humanScore++
                playerScore.textContent = humanScore;
                playerScore.textContent = humanScore;
                playerScore.classList.add("change");
                setTimeout(() => {
                    playerScore.classList.remove("change")
                }, 500)
            }
        }
        //scissors
        else {
            //rock
            if (humanChoice === 0) {
                gameMessage.textContent = "You win! Rock breaks Scissors";
                humanScore++
                playerScore.textContent = humanScore;
                playerScore.textContent = humanScore;
                playerScore.classList.add("change");
                setTimeout(() => {
                    playerScore.classList.remove("change")
                }, 200)

            }
            //paper
            else {
                gameMessage.textContent = "You lose! Scissors cuts paper";
                pcScore++
                compScore.textContent = pcScore;
            }
        }

    }

    const winnerText = winnerDecider(humanScore, pcScore);
    if (winnerText) {
        gameMessage.textContent = winnerText
        setTimeout(() => gameMessage.textContent = "Play again!!!", 2000)
        humanScore = 0;
        pcScore = 0;
        setTimeout(() =>
            playerScore.textContent = humanScore, 2000
        )
        setTimeout(() =>
            compScore.textContent = pcScore, 2000
        )

    }


}


function winnerDecider(pScore, pcScore) {
    if (pScore === 5) {
        return "You won"
    }
    else if (pcScore === 5) {
        return "PC won"
    }
}


const buttons = document.querySelector(".buttons");

buttons.addEventListener("click", (e) => {


    const humanChoice = getHumanChoice(e.target.value);
    const pcChoice = getComputerChoice();
    round(pcChoice, humanChoice);

})


