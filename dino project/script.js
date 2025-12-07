let score = 0;
let scoreTimer = null;
let collisionTimer = null;
let isGameOver = false;

const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const scoreEl = document.getElementById("score");
const gameOverOverlay = document.getElementById("game-over");
const restartBtn = document.getElementById("restart-btn");

function startGame() {
  isGameOver = false;
  score = 0;
  scoreEl.textContent = score;

  // Reset overlay and obstacle
  gameOverOverlay.style.display = "none";
  obstacle.classList.remove("obstacle-move");
  void obstacle.offsetWidth; // force reflow
  obstacle.classList.add("obstacle-move");

  // Start score counter
  clearInterval(scoreTimer);
  scoreTimer = setInterval(() => {
    if (!isGameOver) {
      score++;
      scoreEl.textContent = score;
    }
  }, 100);

  // Start collision detection
  clearInterval(collisionTimer);
  collisionTimer = setInterval(checkCollision, 20);
}

function jump() {
  if (isGameOver) return;
  if (!dino.classList.contains("jump")) {
    dino.classList.add("jump");
    setTimeout(() => {
      dino.classList.remove("jump");
    }, 550);
  }
}

function checkCollision() {
  const dinoRect = dino.getBoundingClientRect();
  const obsRect = obstacle.getBoundingClientRect();

  const horizontalOverlap =
    dinoRect.left < obsRect.right && dinoRect.right > obsRect.left;
  const verticalOverlap =
    dinoRect.bottom > obsRect.top && dinoRect.top < obsRect.bottom;

  if (horizontalOverlap && verticalOverlap) {
    gameOver();
  }
}

function gameOver() {
  if (isGameOver) return;
  isGameOver = true;

  obstacle.classList.remove("obstacle-move");
  clearInterval(scoreTimer);
  clearInterval(collisionTimer);
  gameOverOverlay.style.display = "flex";
}

function restartGame() {
  startGame();
}

// Input
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    jump();
  }
});

restartBtn.addEventListener("click", restartGame);

// Auto-start game
startGame();
