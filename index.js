const cards = document.querySelectorAll(".card");
const restartBtn = document.getElementById("restart");
const turnText = document.getElementById("turn");

let turn = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    if (card.textContent === "" && gameActive) {
      card.textContent = turn;
      board[index] = turn;

      if (checkWinner()) {
        setTimeout(() => alert(`${turn} wins! 🎉`), 100);
        gameActive = false;
        return;
      }

      if (!board.includes("")) {
        setTimeout(() => alert("It's a Draw 🤝"), 100);
        gameActive = false;
        return;
      }

      turn = turn === "X" ? "O" : "X";
      turnText.textContent = turn;
    }
  });
});

function checkWinner() {
  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

restartBtn.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  cards.forEach(card => (card.textContent = ""));
  turn = "X";
  turnText.textContent = turn;
  gameActive = true;
});
