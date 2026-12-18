
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const viewportBox = document.getElementById("viewportBox");

// Chapter 35: Functions
function resizeCanvas() {
  canvas.width = viewportBox.clientWidth;
  canvas.height = viewportBox.clientHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Chapter 31: new Date() | Chapter 22: .slice() | Chapter 21: .toUpperCase() | Chapter 34: .setHours()
setInterval(() => {
  const d = new Date();
  document.getElementById("clockLabel").textContent =
    `${d.toDateString().slice(0, 10).toUpperCase()} // ${d.toTimeString().slice(0, 8)}`;

  const next = new Date();
  next.setHours(d.getHours() + 1);
  document.getElementById("nextCheck").textContent = next.toTimeString().slice(0, 5);
}, 1000);

let score = 0;
let bestScore = 0;
let wave = 1;
let lives = 3;
let targetsLeft = 12;
let bombs = 1;
let isRunning = false;
let isPaused = false;
let startTime = 0;
let entities = [];
let keys = {};

// Chapter 28: parseInt() / parseFloat()
const baseSpeed = parseInt("5px", 10);
const speedMultiplier = parseFloat("1.0");
const player = { x: 200, y: 200, r: 14, speed: baseSpeed * speedMultiplier };

window.addEventListener("keydown", (e) => {
  keys[e.key.toLowerCase()] = true;
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
    e.preventDefault();
  }
  if (e.code === "Space" && isRunning && !isPaused) {
    triggerPulseBomb();
  }
});

window.addEventListener("keyup", (e) => {
  keys[e.key.toLowerCase()] = false;
});

// Chapter 21, 23, 24, 25 & 35: String methods inside a function
function logEvent(text) {
  const hasWarning = text.toLowerCase().indexOf("warning") !== -1;
  const modeCode = (hasWarning ? "alert" : "active").toUpperCase().charAt(0);
  document.getElementById("modeChar").textContent = modeCode;
  document.getElementById("eventFeed").textContent = "> " + text.replace("_", " ").toUpperCase();
}

// Chapter 29 & 35: Number() and String()
function padScore(num) {
  return String(Number(num)).padStart(4, "0");
}

// Chapter 32 & 35: .getTime() & startGame function
function startGame() {
  resizeCanvas();
  score = 0;
  wave = 1;
  lives = 3;
  targetsLeft = 12;
  bombs = 1;
  entities = [];
  player.x = canvas.width / 2;
  player.y = canvas.height / 2;
  startTime = new Date().getTime();
  isRunning = true;
  isPaused = false;
  document.getElementById("arenaBanner").textContent = "WAVE_01 // ACTIVE".replace("_", " ");
  logEvent("mission_started! collect green orbs");
  updateHUD();
}

// Chapter 35: Functions
function togglePause() {
  if (!isRunning) return;
  isPaused = !isPaused;
  document.getElementById("arenaBanner").textContent =
    isPaused ? "PAUSED" : `WAVE_${String(wave).padStart(2, "0")} // ACTIVE`.replace("_", " ");
  logEvent(isPaused ? "system paused" : "system resumed");
}

// Chapter 35: Functions
function resetGame() {
  isRunning = false;
  isPaused = false;
  entities = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  document.getElementById("arenaBanner").textContent = "READY // CLICK START";
  logEvent("arena reset");
}

// Chapter 35: Functions
function triggerPulseBomb() {
  if (bombs <= 0) {
    logEvent("no pulse bombs left!");
    return;
  }
  bombs--;
  entities = entities.filter(ent => ent.type === "orb");
  logEvent("pulse bomb! all hazards cleared");
  updateHUD();
}

// Chapter 26 & 27: Math.floor() & Math.random()
function spawnEntity() {
  const isOrb = Math.random() < 0.45;
  const side = Math.floor(Math.random() * 4);
  let x, y, vx, vy;
  const spd = (1.5 + wave * 0.35) * (0.8 + Math.random() * 0.5);

  if (side === 0) { x = Math.random() * canvas.width; y = -15; vx = (Math.random() - 0.5) * 2; vy = spd; }
  else if (side === 1) { x = canvas.width + 15; y = Math.random() * canvas.height; vx = -spd; vy = (Math.random() - 0.5) * 2; }
  else if (side === 2) { x = Math.random() * canvas.width; y = canvas.height + 15; vx = (Math.random() - 0.5) * 2; vy = -spd; }
  else { x = -15; y = Math.random() * canvas.height; vx = spd; vy = (Math.random() - 0.5) * 2; }

  entities.push({
    type: isOrb ? "orb" : "hazard",
    x, y, vx, vy,
    r: isOrb ? 10 : 12
  });
}

// Chapter 30: .toFixed()
function updateHUD() {
  document.getElementById("scoreVal").textContent = padScore(score);
  document.getElementById("bestVal").textContent = padScore(bestScore);
  document.getElementById("waveVal").textContent = String(wave).padStart(2, "0");
  document.getElementById("targetsVal").textContent = targetsLeft;
  document.getElementById("speedVal").textContent = (1 + (wave - 1) * 0.2).toFixed(1) + "x";
  document.getElementById("livesVal").textContent = lives > 0 ? "❤️".repeat(lives) : "💀";
  document.getElementById("bombCount").textContent = "x" + bombs;
}

// Chapter 33: Elapsed Time Calculation & Main Game Loop
function loop() {
  requestAnimationFrame(loop);
  if (!isRunning || isPaused) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const elapsed = ((new Date().getTime() - startTime) / 1000).toFixed(1);
  document.getElementById("timeVal").textContent = elapsed + "s";

  if (keys["arrowleft"] || keys["a"]) player.x -= player.speed;
  if (keys["arrowright"] || keys["d"]) player.x += player.speed;
  if (keys["arrowup"] || keys["w"]) player.y -= player.speed;
  if (keys["arrowdown"] || keys["s"]) player.y += player.speed;

  player.x = Math.max(player.r, Math.min(canvas.width - player.r, player.x));
  player.y = Math.max(player.r, Math.min(canvas.height - player.r, player.y));

  ctx.beginPath();
  ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
  ctx.fillStyle = "#38bdf8";
  ctx.shadowBlur = 15;
  ctx.shadowColor = "#38bdf8";
  ctx.fill();
  ctx.shadowBlur = 0;

  if (Math.random() < 0.045 + wave * 0.008) {
    spawnEntity();
  }

  for (let i = entities.length - 1; i >= 0; i--) {
    const e = entities[i];
    e.x += e.vx;
    e.y += e.vy;

    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fillStyle = e.type === "orb" ? "#00ff88" : "#f43f5e";
    ctx.fill();

    const dist = Math.hypot(player.x - e.x, player.y - e.y);
    if (dist < player.r + e.r) {
      entities.splice(i, 1);
      if (e.type === "orb") {
        score += 10 * wave;
        if (score > bestScore) bestScore = score;
        targetsLeft--;
        logEvent("energy orb collected! +" + (10 * wave));

        if (targetsLeft <= 0) {
          wave++;
          targetsLeft = 12;
          bombs++;
          document.getElementById("arenaBanner").textContent =
            `WAVE_${String(wave).padStart(2, "0")} // ACTIVE`.replace("_", " ");
          logEvent(`wave ${wave} unlocked! +1 pulse bomb`);
        }
      } else {
        lives--;
        logEvent("warning! hit red hazard");
        if (lives <= 0) {
          isRunning = false;
          document.getElementById("arenaBanner").textContent = "GAME OVER // PRESS START";
          logEvent("shield destroyed! final score: " + score);
        }
      }
      updateHUD();
      continue;
    }

    if (e.x < -40 || e.x > canvas.width + 40 || e.y < -40 || e.y > canvas.height + 40) {
      entities.splice(i, 1);
    }
  }
}

loop();