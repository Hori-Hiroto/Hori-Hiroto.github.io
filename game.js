// canvas はゲームを描くための画面です。
const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const message = document.querySelector("#message");
const restartButton = document.querySelector("#restart");

const player = { x: 220, y: 530, width: 40, height: 40, speed: 6 };
const keys = { left: false, right: false };
let obstacles = [];
let frames = 0;
let score = 0;
let gameOver = false;

function setKey(event, isDown) {
  if (event.key === "ArrowLeft") keys.left = isDown;
  if (event.key === "ArrowRight") keys.right = isDown;
}

window.addEventListener("keydown", (event) => setKey(event, true));
window.addEventListener("keyup", (event) => setKey(event, false));
restartButton.addEventListener("click", startGame);

function startGame() {
  player.x = (canvas.width - player.width) / 2;
  obstacles = [];
  frames = 0;
  score = 0;
  gameOver = false;
  message.textContent = "ゲーム開始！";
  requestAnimationFrame(update);
}

function addObstacle() {
  const size = 30 + Math.random() * 30;
  obstacles.push({ x: Math.random() * (canvas.width - size), y: -size, size, speed: 3 + Math.random() * 2 });
}

function overlaps(a, b) {
  return a.x < b.x + b.size && a.x + a.width > b.x &&
    a.y < b.y + b.size && a.y + a.height > b.y;
}

function update() {
  if (gameOver) return;
  frames += 1;
  score = Math.floor(frames / 6);

  if (keys.left) player.x -= player.speed;
  if (keys.right) player.x += player.speed;
  player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));

  if (frames % 45 === 0) addObstacle();
  for (const obstacle of obstacles) obstacle.y += obstacle.speed;
  obstacles = obstacles.filter((obstacle) => obstacle.y < canvas.height);

  if (obstacles.some((obstacle) => overlaps(player, obstacle))) {
    gameOver = true;
    message.textContent = `ゲームオーバー！ スコア: ${score}`;
  } else {
    message.textContent = `スコア: ${score}`;
  }

  draw();
  if (!gameOver) requestAnimationFrame(update);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#2468d2";
  ctx.fillRect(player.x, player.y, player.width, player.height);
  ctx.fillStyle = "#e64b4b";
  for (const obstacle of obstacles) {
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.size, obstacle.size);
  }
}

startGame();
