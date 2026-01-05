
//Function for getting computer input
function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    return choice; //0 rock , 1 paper, 2 scissors

}

//Function for getting user input
function getHumanChoice(){

    let choice;
    do{
        choice = prompt("Pick one (Rock|Paper|Scissors")
        choice = choice.toLowerCase()
        if (choice === "rock"){
            return 0;
        }
        else if (choice === "paper"){
            return 1;
        }
        else if (choice === "scissors"){
            return 2;
        }
        else{
            alert("Wrong choice, type again")
        }
    }while(choice !== "rock" && choice !== "paper" && choice !== "scissors")
}

let humanScore = 0;
let pcScore = 0;

// Function for playing one round
function round(pcChoice, humanChoice){

    if (pcChoice === humanChoice){
        alert("This round is a tie")
    }
    //rock
    else if (pcChoice === 0){
        //paper
        if (humanChoice === 1){
            alert("You win! Paper covers Rock")
            humanScore++
        }
        //scissors
        else {
            alert("You lose! Rock breaks Scissors")
            pcScore++
        }
    }
    //paper
    else if (pcChoice === 1){
        //rock
        if (humanChoice === 0){
            alert("You lose! Paper covers Rock")
            pcScore++
        }
        //scissors
        else {
            alert("You win! Scissors cuts paper")
            humanScore++
        }
    }
    //scissors
    else {
        //rock
        if (humanChoice === 0){
            alert("You win! Rock breaks Scissors")
            humanScore++
        }
        //paper
        else {
            alert("You lose! Scissors cuts paper")
            pcScore++
        }
    }

}

function game(){

    let computerChoice;
    let hChoice;
    const gamesPlayed = 5;

    for(let i = 0; i < gamesPlayed; i ++){
        computerChoice = getComputerChoice();
        hChoice = getHumanChoice();
        round(computerChoice,hChoice)
    }
    
    if (humanScore > pcScore){
        alert("You won the game")
    }
    else if (humanScore < pcScore) {
        alert("You lost the game")
    }
    else {
        alert("Its a tie")
    }
}



game()







