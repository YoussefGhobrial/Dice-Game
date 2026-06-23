"use strict";
// Selecting Elements
const overallScore0 = document.querySelector("#score--0");
const overallScore1 = document.querySelector("#score--1");
const diceEL = document.querySelector(".dice");
const rollBtn = document.querySelector(".btn--roll");
const holdBtn = document.querySelector(".btn--hold");
const newGameBtn = document.querySelector(".btn--new");
const currentNum0 = document.querySelector("#current--0");
const currentNum1 = document.querySelector("#current--1");
const playerSection0 = document.querySelector(".player--0");
const playerSection1 = document.querySelector(".player--1");
// starting conditions
overallScore0.textContent = 0;
overallScore1.textContent = 0;
diceEL.classList.add("hidden");
let currentscore = 0;
let activePlayer = 0;
let scores = [0, 0];
let playing = true;
//switch player function
let switchPlayer = function () {
  document.querySelector(`#current--${activePlayer}`).textContent = 0;
  currentscore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  playerSection0.classList.toggle("player--active");
  playerSection1.classList.toggle("player--active");
};
// Rolling dice functionality
rollBtn.addEventListener("click", function () {
  if (playing) {
    diceEL.classList.remove("hidden");
    const randomDice = Math.trunc(Math.random() * 6) + 1;
    diceEL.src = `dice-${randomDice}.png`;
    //check if the dice roll are 1
    if (randomDice !== 1) {
      currentscore = currentscore + randomDice;
      document.querySelector(`#current--${activePlayer}`).textContent =
        currentscore;
    } else {
      switchPlayer();
    }
  }
});

holdBtn.addEventListener("click", function () {
  if (playing) {
    scores[activePlayer] = scores[activePlayer] + currentscore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    if (scores[activePlayer] >= 100) {
      playing = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add("player--winner");
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove("player--active");
    } else {
      switchPlayer();
    }
  }
});

newGameBtn.addEventListener("click", function () {
  // reset overall score player 1 and player 2 in functionality and UI
  scores = [0, 0];
  overallScore0.textContent = scores[0];
  overallScore1.textContent = scores[1];
  // reset current score player 1 and player 2 functionality and UI
  currentscore = 0;
  currentNum0.textContent = currentscore;
  currentNum1.textContent = currentscore;
  // Set active player back to Player 1 and update active player styling
  activePlayer = 0;
  playerSection0.classList.add("player--active");
  playerSection1.classList.remove("player--active");

  // reset playing to true
  playing = true;
  // remove the player winner sryling from both classes of player 1 and 2
  playerSection0.classList.remove("player--winner");
  playerSection1.classList.remove("player--winner");
  // remove the dice pictures
  diceEL.classList.add("hidden");
});
