let randomNumber = Math.floor(Math.random() * 100);

console.log(randomNumber);
let input = document.querySelector("#int");
let button = document.querySelector(".btn");
let output = document.querySelector(".result");
let restart = document.querySelector(".bat");
let prevGame = document.querySelector(".pgame");
let remGame = document.querySelector(".rgame");

let guessCount = 0;
let remGuess = 10;

let restartGame = () => {
  randomNumber = Math.floor(Math.random() * 100);
  guessCount = 0;
  remGuess = 10;
  prevGame.innerText = "Previous Guesses:0";
  remGame.innerText = "Guesses Remaining:10";
};

button.addEventListener("click", () => {
  let userGuess = Number(input.value);
  if (!input.value) {
    alert("Please enter your Guess");
  }
  if (userGuess === randomNumber) {
    restartGame();
    output.innerText = `Your Guess is right ${userGuess}`;
  }
  if (userGuess != randomNumber) {
    guessCount++;
    remGuess--;
    prevGame.innerText = `Previous Guesses:${guessCount}`;
    remGame.innerText = `Guesses Remaining:${remGuess}`;
    if (userGuess < randomNumber) {
      output.innerText = "Go higher";
    } else {
      output.innerText = "Go lower";
    }
  }
});
restart.addEventListener("click", restartGame);
