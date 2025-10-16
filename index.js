let canvas = document.getElementById("game");
let ctx = canvas.getContext("2d");
// draw on the screen to get the context, ask canvas  to get the 2d context

// Game state
let gameRunning = false;
let gamePaused = false;
let gameStarted = false;

// snake axis
class SnakePart {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}
// speed of the game
let speed = 7;
// size and count of a tile
let tileCount = 20;
let tileSize = canvas.width / tileCount - 2;
// head of the snake
let headX = 10;
let headY = 10;
let snakeParts = [];
let tailLength = 2;
// apple size
let appleX = 5;
let appleY = 5;
// movement
let inputsXVelocity = 0;
let inputsYVelocity = 0;

let xVelocity = 0;
let yVelocity = 0;

let score = 0;
let highScore = localStorage.getItem("snakeHighScore") ? parseInt(localStorage.getItem("snakeHighScore")) : 0;

let gulpSound = new Audio("gulp.mp3");

// DOM elements
let startScreen = document.getElementById("start-screen");
let gameOverScreen = document.getElementById("game-over-screen");
let startBtn = document.getElementById("start-btn");
let restartBtn = document.getElementById("restart-btn");
let scoreDisplay = document.getElementById("score-display");
let finalScoreDisplay = document.getElementById("final-score");
let clockEl = document.getElementById("clock");
let themeToggle = document.getElementById("theme-toggle");
let scoreLabel = document.getElementById("score-label");
let highScoreLabel = document.getElementById("highscore-label");

//game loop
function drawGame() {
  if (gamePaused) return;

  xVelocity = inputsXVelocity;
  yVelocity = inputsYVelocity;

  changeSnakePosition();
  let result = isGameOver();
  if (result) {
    return;
  }

  clearScreen();

  checkAppleCollision();
  drawApple();
  drawSnake();

  drawScore();

  if (score > 5) {
    speed = 9;
  }
  if (score > 10) {
    speed = 11;
  }

  if (gameRunning) {
    setTimeout(drawGame, 1000 / speed);
  }
}

function isGameOver() {
  let gameOver = false;

  if (yVelocity === 0 && xVelocity === 0) {
    return false;
  }

  //walls
  if (headX < 0) {
    gameOver = true;
  } else if (headX === tileCount) {
    gameOver = true;
  } else if (headY < 0) {
    gameOver = true;
  } else if (headY === tileCount) {
    gameOver = true;
  }

  for (let i = 0; i < snakeParts.length; i++) {
    let part = snakeParts[i];
    if (part.x === headX && part.y === headY) {
      gameOver = true;
      break;
    }
  }

  if (gameOver) {
    endGame();
    ctx.fillStyle = "white";
    ctx.font = "50px Verdana";

    var gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop("0", " magenta");
    gradient.addColorStop("0.5", "blue");
    gradient.addColorStop("1.0", "red");
    ctx.fillStyle = gradient;

    ctx.fillText("Game Over!", canvas.width / 6.5, canvas.height / 2);
  }

  return gameOver;

}

function drawScore() {
  scoreLabel.textContent = `Score: ${score}`;
}
function drawHighScore() {
  highScoreLabel.textContent = `High Score: ${highScore}`;
}

function clearScreen() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
  ctx.fillStyle = "green";
  for (let i = 0; i < snakeParts.length; i++) {
    let part = snakeParts[i];
    ctx.fillRect(part.x * tileCount, part.y * tileCount, tileSize, tileSize);
  }

  snakeParts.push(new SnakePart(headX, headY)); //put an item at the end of the list next to the head
  while (snakeParts.length > tailLength) {
    snakeParts.shift(); // remove the furthet item from the snake parts if have more than our tail size.
  }

  ctx.fillStyle = "orange";
  ctx.fillRect(headX * tileCount, headY * tileCount, tileSize, tileSize);
}

function changeSnakePosition() {
  headX = headX + xVelocity;
  headY = headY + yVelocity;
}

function drawApple() {
  ctx.fillStyle = "red";
  ctx.fillRect(appleX * tileCount, appleY * tileCount, tileSize, tileSize);
}

function checkAppleCollision() {
  if (appleX === headX && appleY == headY) {
    appleX = Math.floor(Math.random() * tileCount);
    appleY = Math.floor(Math.random() * tileCount);
    tailLength++;
    score++;
    gulpSound.play();
  }
}

document.body.addEventListener("keydown", keyDown);

function keyDown(event) {
  // Pause with space
  if (event.keyCode == 32) { // Spacebar
    togglePause();
    return;
  }

  if (!gameRunning || gamePaused) return;

  //up
  if (event.keyCode == 38 || event.keyCode == 87) {
    //87 is w
    if (inputsYVelocity == 1) return;
    inputsYVelocity = -1;
    inputsXVelocity = 0;
  }

  //down
  if (event.keyCode == 40 || event.keyCode == 83) {
    // 83 is s
    if (inputsYVelocity == -1) return;
    inputsYVelocity = 1;
    inputsXVelocity = 0;
  }

  //left
  if (event.keyCode == 37 || event.keyCode == 65) {
    // 65 is a
    if (inputsXVelocity == 1) return;
    inputsYVelocity = 0;
    inputsXVelocity = -1;
  }

  //right
  if (event.keyCode == 39 || event.keyCode == 68) {
    //68 is d
    if (inputsXVelocity == -1) return;
    inputsYVelocity = 0;
    inputsXVelocity = 1;
  }
}

// Initialize game
function initGame() {
  gameRunning = false;
  gamePaused = false;
  gameStarted = false;
  score = 0;
  speed = 7;
  headX = 10;
  headY = 10;
  snakeParts = [];
  tailLength = 2;
  appleX = 5;
  appleY = 5;
  inputsXVelocity = 0;
  inputsYVelocity = 0;
  xVelocity = 0;
  yVelocity = 0;
  scoreLabel.textContent = "Score: 0";
  highScoreLabel.textContent = `High Score: ${highScore}`;
  // startScreen.style.display = "flex"; // HAPUS BARIS INI!
  gameOverScreen.style.display = "none";
}

// Start game
function startGame() {
  gameStarted = true;
  gameRunning = true;
  gamePaused = false;
  startScreen.style.display = "none";
  drawGame();
}

// Toggle pause
function togglePause() {
  if (!gameRunning) return;
  gamePaused = !gamePaused;
  if (gamePaused) {
    // Display pause message
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.font = "30px 'Press Start 2P', cursive";
    ctx.fillText("PAUSED", canvas.width / 2 - 80, canvas.height / 2);
  } else {
    drawGame();
  }
}

// Game over
function endGame() {
  gameRunning = false;
  finalScoreDisplay.textContent = "Final Score: " + score;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("snakeHighScore", highScore);
    drawHighScore();
  }

  gameOverScreen.style.display = "flex";
}

// Clock function
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

// Theme management
let theme = localStorage.getItem('snakeTheme') || 'dark';
function applyTheme() {
  if (theme === 'light') {
    document.body.classList.add('light-theme');
    themeToggle.textContent = '🌞';
  } else {
    document.body.classList.remove('light-theme');
    themeToggle.textContent = '🌙';
  }
}
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('snakeTheme', theme);
  applyTheme();
});
themeToggle.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    themeToggle.click();
  }
});
applyTheme();

// Event listeners
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", () => {
  initGame();
  startGame();
});
