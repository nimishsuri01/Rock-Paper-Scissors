let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscore = document.querySelector("#user-score");
const compscore = document.querySelector("#comp-score");

const drawgame = () => {
    msg.innerText = "Game Draw";
    msg.style.backgroundColor = "yellow";
}
const compChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randInd = Math.floor(Math.random() * 3);
    return options[randInd];
};

const showWinner = (userWin,userChoice,comp) => {
    if (userWin) {
        msg.innerText = `You Win ! ${userChoice} beats ${comp}`;
        msg.style.backgroundColor = "green";
        userScore++;
        userscore.innerText = userScore;
    } else {
        compScore++;
        compscore.innerText = compScore;
        msg.innerText = `You Lose ! ${comp} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playgame = (userChoice) => {
    const comp = compChoice();

    if (userChoice == comp) {
        drawgame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
           userWin = comp === "scissors";
        } else if (userChoice === "paper") {
           userWin = comp === "rock";
        } else {
            userWin = comp === "paper";
        }

        showWinner(userWin,userChoice,comp);
    }
}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playgame(userChoice);
    });
});