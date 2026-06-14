const cells = document.querySelectorAll(".cell");
// const winPayer = document.querySelector("#winner");
const resetBtn = document.querySelector("#reset");
const box = document.querySelector("#box");

resetBtn.addEventListener("click", function () {
  window.location.reload();
});

const player1 = "❌";
const player2 = "⭕";
let currentPlayer = player1;
let count = 0;

let gameover = false;

//The most challenging part is thinking winning patterns .... I am having very hard time understanding that like how am i going to check
//the patterns and declare winner ....
let board = [];

const winningPatterns = [
  //horizontal
  ["0", "1", "2"],
  ["3", "4", "5"],
  ["6", "7", "8"],

  //vertical
  ["0", "3", "6"],
  ["1", "4", "7"],
  ["2", "5", "8"],

  //diagonal
  ["0", "4", "8"],
  ["2", "4", "6"],
];

//declaring WInner
const winner = function () {
  for (let pattern of winningPatterns) {
    let [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      console.log("Current player wins", currentPlayer);
      gameover = true;
      displayWinner();
      return;
    }
  }
  count = 0;
  for (let cell of cells) {
    if (cell.innerHTML != "") {
        count++;
    }
  }
  if (count == 9) {
    displayWinner();
  }
};

//Displaying Winner (.... I forgot html stuff...+_+...)
const displayWinner = function () {
  const win = document.createElement("div");
  win.id = "winner";
  if (count == 9) {
    win.innerHTML = `<div id="winner" class="hidden">DRAW LOL</div>`
  }
  else if (currentPlayer == player1) {
    win.innerHTML = `
    <div id="winner" class="hidden">${currentPlayer}Player1 wins</div>`;
  } else {
    win.innerHTML = `
    <div id="winner" class="hidden">${currentPlayer}Player2 wins</div>`;
  }
  box.prepend(win);
};

//event listerner stuffs X O
cells.forEach((cell) => {
  cell.addEventListener("click", function () {
    if (gameover) {
      return;
    } else if (this.innerHTML == "") {
      this.innerHTML = currentPlayer;
      board[cell.id] = currentPlayer;
      winner();
      currentPlayer = currentPlayer === player1 ? player2 : player1;
      // console.log(board)
    }
  });
});
