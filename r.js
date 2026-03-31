const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// 🎵 Optional click sound
const clickSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");

// Initial status
updateStatus();

// Add event listeners
cells.forEach(cell => {
  cell.addEventListener("click", handleClick);
});

restartBtn.addEventListener("click", restartGame);

// Handle cell click
function handleClick(e) {
  const cell = e.target;
  const index = cell.getAttribute("data-index");

  // Prevent overwrite or playing after game ends
  if (gameState[index] !== "" || !gameActive) return;

  // Play sound
  clickSound.currentTime = 0;
  clickSound.play();

  // Update game state
  gameState[index] = currentPlayer;
  cell.innerText = currentPlayer;
  cell.classList.add(currentPlayer);

  // Check winner
  if (checkWinner()) return;

  // Switch player
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus();
}

// Update status text
function updateStatus() {
  statusText.innerText = `Player ${currentPlayer}'s Turn`;
}

// Check winner
function checkWinner() {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;

    if (
      gameState[a] &&
      gameState[a] === gameState[b] &&
      gameState[a] === gameState[c]
    ) {
      statusText.innerText = `🎉 Player ${currentPlayer} Wins!`;
      gameActive = false;

      highlightWin(a, b, c);
      return true;
    }
  }

  // Draw condition
  if (!gameState.includes("")) {
    statusText.innerText = "🤝 It's a Draw!";
    gameActive = false;
    return true;
  }

  return false;
}

// Highlight winning cells
function highlightWin(a, b, c) {
  document.querySelector(`[data-index='${a}']`).classList.add("win");
  document.querySelector(`[data-index='${b}']`).classList.add("win");
  document.querySelector(`[data-index='${c}']`).classList.add("win");
}

// Restart game
function restartGame() {
  gameState = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  updateStatus();

  cells.forEach(cell => {
    cell.innerText = "";
    cell.classList.remove("X", "O", "win");
  });
}