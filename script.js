// ============================================
// LITTLE CLOUD — a tiny sky adventure
// ============================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const WIDTH = 960;
const HEIGHT = 540;

const overlay = document.getElementById("overlay");
const startButton = document.getElementById("startButton");
const overlayTitle = document.getElementById("overlayTitle");
const overlayText = document.getElementById("overlayText");
const starCountElement = document.getElementById("starCount");

// -------------------------
// GAME SETTINGS
// -------------------------

const gravity = 0.55;
const moveSpeed = 4.2;
const jumpPower = 12.5;

const worldWidth = 2300;

// -------------------------
// GAME STATE
// -------------------------

let gameState = "menu";
let cameraX = 0;
let starsCollected = 0;
let currentLevel = 1;
let buttonAction = "start";

let maxLives = 3;
let lives = maxLives;

let frame = 0;

let playerEmotion = "normal";
let emotionTimer = 0;
let particles = [];

const keys = {
  left: false,
  right: false,
  jump: false
};

let jumpPressed = false;

// -------------------------
// PLAYER
// -------------------------

const player = {
  x: 60,
  y: 390,
  width: 34,
  height: 38,
  vx: 0,
  vy: 0,
  grounded: false,
  facing: 1,
  blink: 0
};

// -------------------------
// LEVEL
// -------------------------

let platforms = [
  { x: 0, y: 470, w: 330, h: 80 },
  { x: 390, y: 415, w: 150, h: 30 },
  { x: 600, y: 350, w: 150, h: 30 },
  { x: 800, y: 410, w: 170, h: 30 },
  { x: 1030, y: 335, w: 150, h: 30 },
  { x: 1250, y: 280, w: 180, h: 30 },
  { x: 1500, y: 365, w: 160, h: 30 },
  { x: 1730, y: 300, w: 170, h: 30 },
  { x: 2000, y: 410, w: 300, h: 80 }
];

let stars = [
  { x: 220, y: 420 },
  { x: 450, y: 365 },
  { x: 660, y: 300 },
  { x: 870, y: 360 },
  { x: 1090, y: 285 },
  { x: 1320, y: 230 },
  { x: 1570, y: 315 },
  { x: 1800, y: 245 }
];

let enemies = [
  {
    x: 850,
    y: 382,
    w: 32,
    h: 28,
    minX: 810,
    maxX: 930,
    speed: 1.2,
    direction: 1
  },
  {
    x: 1540,
    y: 337,
    w: 32,
    h: 28,
    minX: 1510,
    maxX: 1620,
    speed: 1.1,
    direction: -1
  }
];

// -------------------------
// LEVEL DATA
// -------------------------

const levelData = {
  1: {
    platforms: platforms,
    stars: stars,
    enemies: enemies
  },

    2: {
    platforms: [
      { x: 0, y: 470, w: 280, h: 80 },
      { x: 340, y: 420, w: 120, h: 30 },
      { x: 520, y: 350, w: 130, h: 30 },
      { x: 720, y: 400, w: 180, h: 30 },
      { x: 920, y: 320, w: 130, h: 30 },
      { x: 1120, y: 270, w: 160, h: 30 },
      { x: 1370, y: 350, w: 180, h: 30 },
      { x: 1580, y: 290, w: 140, h: 30 },
      { x: 1810, y: 360, w: 180, h: 30 },
      { x: 2000, y: 410, w: 300, h: 80 }
    ],

    stars: [
      { x: 190, y: 420 },
      { x: 390, y: 370 },
      { x: 570, y: 300 },
      { x: 770, y: 350 },
      { x: 970, y: 270 },
      { x: 1170, y: 220 },
      { x: 1420, y: 300 },
      { x: 1640, y: 240 }
    ],

    enemies: [
      {
        x: 760,
        y: 372,
        w: 32,
        h: 28,
        minX: 730,
        maxX: 820,
        speed: 1.5,
        direction: 1
      },
      {
  x: 1430,
  y: 322,
  w: 32,
  h: 28,
  minX: 1385,
  maxX: 1525,
  speed: 1.5,
  direction: -1
},
      {
        x: 1840,
        y: 332,
        w: 32,
        h: 28,
        minX: 1820,
        maxX: 1910,
        speed: 1.7,
        direction: 1
      }
    ]
  },

  3: {
  platforms: [
    { x: 0, y: 470, w: 280, h: 80 },
    { x: 360, y: 420, w: 160, h: 30 },
    { x: 600, y: 350, w: 170, h: 30 },
    { x: 870, y: 400, w: 180, h: 30 },
    { x: 1150, y: 310, w: 180, h: 30 },
    { x: 1450, y: 380, w: 190, h: 30 },
    { x: 1800, y: 410, w: 500, h: 80 }
  ],

  stars: [
    { x: 190, y: 420 },
    { x: 420, y: 370 },
    { x: 660, y: 300 },
    { x: 930, y: 350 },
    { x: 1210, y: 260 },
    { x: 1510, y: 330 },
    { x: 2050, y: 350 }
  ],

  enemies: [
    {
      x: 920,
      y: 372,
      w: 32,
      h: 28,
      minX: 885,
      maxX: 1020,
      speed: 1.6,
      direction: 1
    }
  ]
}
};

const checkpoint = {
  x: 60,
  y: 390
};

// -------------------------
// DECORATIVE CLOUDS
// -------------------------

const clouds = [];

for (let i = 0; i < 18; i++) {
  clouds.push({
    x: i * 170 + Math.random() * 100,
    y: 50 + Math.random() * 230,
    size: 0.6 + Math.random() * 1.1,
    speed: 0.15 + Math.random() * 0.25
  });
}

// -------------------------
// INPUT
// -------------------------

window.addEventListener("keydown", (e) => {
  if (
    ["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(e.code)
  ) {
    e.preventDefault();
  }

  if (e.code === "ArrowLeft" || e.code === "KeyA") {
    keys.left = true;
  }

  if (e.code === "ArrowRight" || e.code === "KeyD") {
    keys.right = true;
  }

  if (
    e.code === "Space" ||
    e.code === "ArrowUp" ||
    e.code === "KeyW"
  ) {
    if (!keys.jump) jumpPressed = true;
    keys.jump = true;
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "ArrowLeft" || e.code === "KeyA") {
    keys.left = false;
  }

  if (e.code === "ArrowRight" || e.code === "KeyD") {
    keys.right = false;
  }

  if (
    e.code === "Space" ||
    e.code === "ArrowUp" ||
    e.code === "KeyW"
  ) {
    keys.jump = false;
  }
});

window.addEventListener("blur", () => {
  keys.left = false;
  keys.right = false;
  keys.jump = false;
});

// -------------------------
// TOUCH CONTROLS
// -------------------------

function bindButton(buttonId, keyName) {
  const button = document.getElementById(buttonId);

  button.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    keys[keyName] = true;

    if (keyName === "jump") {
      jumpPressed = true;
    }

    button.setPointerCapture(e.pointerId);
  });

  button.addEventListener("pointerup", (e) => {
    e.preventDefault();
    keys[keyName] = false;
  });

  button.addEventListener("pointercancel", () => {
    keys[keyName] = false;
  });

  button.addEventListener("lostpointercapture", () => {
    keys[keyName] = false;
  });
}

bindButton("leftButton", "left");
bindButton("rightButton", "right");
bindButton("jumpButton", "jump");

// -------------------------
// START / RESTART
// -------------------------

function loadLevel(levelNumber) {
  currentLevel = levelNumber;
  console.log("Загружаем остров:", currentLevel);

  platforms = levelData[currentLevel].platforms;
  stars = levelData[currentLevel].stars;
  enemies = levelData[currentLevel].enemies;

  stars.forEach(star => {
    star.collected = false;
  });

  enemies.forEach(enemy => {
    enemy.direction = enemy.direction || 1;
  });

  starsCollected = 0;
  updateHUD();
}

startButton.addEventListener("click", () => {
  if (buttonAction === "next") {
    currentLevel++;
    buttonAction = "start";
    startGame();
  } else if (buttonAction === "restart") {
    currentLevel = 1;
    buttonAction = "start";
    startGame();
  } else {
    startGame();
  }
});

function startGame() {
  gameState = "playing";
  buttonAction = "start";

 loadLevel(currentLevel);
cameraX = 0;
  
    lives = maxLives;
  checkpoint.x = 60;
  checkpoint.y = 390;
  playerEmotion = "normal";
  emotionTimer = 0;

  player.x = checkpoint.x;
  player.y = checkpoint.y;
  player.vx = 0;
  player.vy = 0;
  player.grounded = false;

  stars.forEach(star => {
    star.collected = false;
  });

  enemies.forEach(enemy => {
    enemy.direction = enemy.direction || 1;
  });

  updateHUD();

  overlay.classList.add("hidden");
}

function showScreen(title, message, buttonText) {
  gameState = "screen";

  overlayTitle.textContent = title;
  overlayText.innerHTML = message;
  startButton.textContent = buttonText;

  overlay.classList.remove("hidden");
}

function winGame() {
  setEmotion("victory");

  if (currentLevel < 3) {
    buttonAction = "next";

    showScreen(
      "ОСТРОВ ПРОЙДЕН!",
      "Звёздочки собраны!<br>Облачко отправляется дальше.",
      "СЛЕДУЮЩИЙ ОСТРОВ"
    );

  } else {
    buttonAction = "restart";

    showScreen(
      "УРА, ПОБЕДА!",
      "Все звёздочки вернулись домой.<br>И наше облачко тоже.",
      "ИГРАТЬ ЕЩЁ"
    );
  }
}

// -------------------------
// HUD
// -------------------------

function updateHUD() {
  starCountElement.textContent = starsCollected + " / " + stars.length;
}

function setEmotion(emotion, duration = 45) {
  playerEmotion = emotion;
  emotionTimer = duration;
}

function createStarBurst(x, y) {
  for (let i = 0; i < 12; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 3;

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 2 + Math.random() * 4,
      life: 30,
      maxLife: 30
    });
  }
}

// -------------------------
// UPDATE
// -------------------------

function update() {
  if (gameState !== "playing") return;

  frame++;

    if (emotionTimer > 0) {
    emotionTimer--;

    if (emotionTimer === 0) {
      playerEmotion = "normal";
    }
  }

  // Update particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const particle = particles[i];

    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.15;
    particle.life--;

    if (particle.life <= 0) {
      particles.splice(i, 1);
    }
  }

  // Horizontal movement
  player.vx = 0;

  if (keys.left) {
    player.vx = -moveSpeed;
    player.facing = -1;
  }

  if (keys.right) {
    player.vx = moveSpeed;
    player.facing = 1;
  }

  player.x += player.vx;

  // Keep player inside world
  player.x = Math.max(0, Math.min(worldWidth - player.width, player.x));

  // Jump
if (jumpPressed && player.grounded) {
  player.vy = -jumpPower;
  player.grounded = false;
  playJumpSound();
}

jumpPressed = false;

  // Gravity
  player.vy += gravity;
  player.y += player.vy;

  player.grounded = false;

  // Platform collision
  for (const platform of platforms) {
    const horizontalOverlap =
      player.x + player.width > platform.x &&
      player.x < platform.x + platform.w;

    const previousBottom = player.y + player.height - player.vy;
    const currentBottom = player.y + player.height;

    if (
      horizontalOverlap &&
      player.vy >= 0 &&
      previousBottom <= platform.y &&
      currentBottom >= platform.y
    ) {
      player.y = platform.y - player.height;
      player.vy = 0;
      player.grounded = true;
    }
  }

  // Update enemies
  for (const enemy of enemies) {
    enemy.x += enemy.speed * enemy.direction;

    if (enemy.x <= enemy.minX) {
      enemy.direction = 1;
    }

    if (enemy.x + enemy.w >= enemy.maxX) {
      enemy.direction = -1;
    }
  }

  // Collect stars
  for (const star of stars) {
    if (star.collected) continue;

    const dx = player.x + player.width / 2 - star.x;
    const dy = player.y + player.height / 2 - star.y;

 if (Math.sqrt(dx * dx + dy * dy) < 28) {
  star.collected = true;
  starsCollected++;
  setEmotion("happy", 60);
  createStarBurst(star.x, star.y);
  playStarSound();
  updateHUD();
}
  }

 // Enemy collision
if (player.blink <= 0) {
  for (const enemy of enemies) {
    const hit =
      player.x < enemy.x + enemy.w &&
      player.x + player.width > enemy.x &&
      player.y < enemy.y + enemy.h &&
      player.y + player.height > enemy.y;

    if (hit) {
      respawnPlayer();
      break;
    }
  }
}

  // Fall
if (player.y > HEIGHT + 100 && player.blink <= 0) {
  respawnPlayer();
}

  // Checkpoint
  if (player.x > 1000) {
    checkpoint.x = 1040;
    checkpoint.y = 285;
  }

  // Finish
  if (player.x > 2200) {
    winGame();
  }

  // Camera
  cameraX = player.x - WIDTH * 0.35;
  cameraX = Math.max(0, Math.min(worldWidth - WIDTH, cameraX));

  // Cloud drift
  clouds.forEach(cloud => {
    cloud.x -= cloud.speed;

    if (cloud.x < cameraX - 200) {
      cloud.x = cameraX + WIDTH + Math.random() * 300;
    }
  });
}

// -------------------------
// RESPAWN
// -------------------------

function respawnPlayer() {
  lives--;

  setEmotion("hurt", 60);

  if (lives <= 0) {
    checkpoint.x = 60;
    checkpoint.y = 390;

    showScreen(
      "ОЙ,НЕТ!",
  "У Облачка закончились жизни.<br>Давай попробуем ещё!",
  "ЕЩЁ РАЗ"
);

    return;
  }

  player.x = checkpoint.x;
  player.y = checkpoint.y;
  player.vx = 0;
  player.vy = 0;
  player.blink = 40;
}

// -------------------------
// DRAW BACKGROUND
// -------------------------

function drawBackground() {
    const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT);

  if (currentLevel === 1) {
    gradient.addColorStop(0, "#87CEEB");
    gradient.addColorStop(0.55, "#B5E5F5");
    gradient.addColorStop(1, "#E0F5FF");
  } else if (currentLevel === 2) {
    gradient.addColorStop(0, "#f5a6a0");
    gradient.addColorStop(0.55, "#ffc0a6");
    gradient.addColorStop(1, "#ffe0a8");
  } else {
    gradient.addColorStop(0, "#292c64");
    gradient.addColorStop(0.55, "#484080");
    gradient.addColorStop(1, "#8274a8");
  }

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

     // Sun and Moon
  if (currentLevel === 3) {
    // Moon glow
    ctx.fillStyle = "rgba(190,190,255,0.18)";
    ctx.beginPath();
    ctx.arc(820, 100, 58, 0, Math.PI * 2);
    ctx.fill();

    // Crescent moon
    ctx.fillStyle = "#F5E9B8";
    ctx.beginPath();
    ctx.moveTo(840, 65);
    ctx.quadraticCurveTo(790, 75, 795, 120);
    ctx.quadraticCurveTo(810, 145, 840, 135);
    ctx.quadraticCurveTo(815, 115, 815, 90);
    ctx.quadraticCurveTo(820, 75, 840, 65);
    ctx.fill();

  } else {
    // Sun glow
    ctx.fillStyle = currentLevel === 2
      ? "rgba(255,180,150,0.25)"
      : "rgba(255,255,255,0.25)";

    ctx.beginPath();
    ctx.arc(820, 100, 60, 0, Math.PI * 2);
    ctx.fill();

    // Sun
    ctx.fillStyle = currentLevel === 1 ? "#FFE89A" : "#fff4d7";
    ctx.beginPath();
    ctx.arc(820, 100, 42, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tiny stars in the sky
  for (let i = 0; i < 45; i++) {
    const x = (i * 193 + 50) % WIDTH;
    const y = (i * 79 + 30) % 290;

       ctx.fillStyle = currentLevel === 1
      ? "rgba(255,255,255,0.65)"
      : currentLevel === 2
        ? "rgba(255,235,210,0.55)"
        : "rgba(210,210,255,0.75)";
    ctx.beginPath();
    ctx.arc(x, y, (i % 3) + 1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Clouds
  for (const cloud of clouds) {
    drawCloud(
      cloud.x - cameraX * 0.3,
      cloud.y,
      cloud.size
    );
  }

  // Distant hills
  ctx.fillStyle = currentLevel === 1 ? "#D8C9A5" : "#c5b7e9";

  for (let i = 0; i < 8; i++) {
    const x = i * 340 - cameraX * 0.15;

    ctx.beginPath();
    ctx.ellipse(x, 490, 220, 120, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

// -------------------------
// CLOUD DRAWING
// -------------------------

function drawCloud(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = currentLevel === 1
  ? "rgba(255,255,255,0.7)"
  : currentLevel === 2
    ? "rgba(255,190,180,0.8)"
    : "rgba(190,190,255,0.65)";

  ctx.beginPath();
  ctx.arc(0, 0, 25, 0, Math.PI * 2);
  ctx.arc(25, -12, 30, 0, Math.PI * 2);
  ctx.arc(55, 0, 23, 0, Math.PI * 2);
  ctx.arc(25, 10, 25, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// -------------------------
// DRAW PLATFORMS
// -------------------------

function drawPlatforms() {
  for (const platform of platforms) {
    const x = platform.x - cameraX;
    const y = platform.y;

    if (x + platform.w < -100 || x > WIDTH + 100) continue;

    // Main body
    ctx.fillStyle = currentLevel === 1 ? "#B89576" : "#74639f";

    roundedRect(
      x,
      y,
      platform.w,
      platform.h + 45,
      15
    );

    ctx.fill();

    // Top surface
ctx.fillStyle = currentLevel === 1 ? "#91C99A" : "#8d79bc";

roundedRect(
  x,
  y,
  platform.w,
  20,
  12
);

ctx.fill();

    // Grass
    ctx.fillStyle = currentLevel === 1 ? "#B5DDA8" : "#a9c99d";

    for (let i = 0; i < platform.w; i += 24) {
      const grassHeight = 5 + Math.sin(i * 0.4) * 3;

      ctx.beginPath();
      ctx.ellipse(
        x + i + 10,
        y + 2,
        8,
        grassHeight,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

        // Flowers on Island 1
    if (currentLevel === 1) {
      for (let i = 45; i < platform.w - 15; i += 110) {
        const flowerX = x + i;
        const flowerY = y - 7;

        // Stem
        ctx.strokeStyle = "#6DAB78";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(flowerX, flowerY + 5);
        ctx.lineTo(flowerX, flowerY + 12);
        ctx.stroke();

        // Petals
        ctx.fillStyle = "#F4A6C8";

        for (let p = 0; p < 5; p++) {
          const angle = p * Math.PI * 2 / 5;

          ctx.beginPath();
          ctx.arc(
            flowerX + Math.cos(angle) * 5,
            flowerY + Math.sin(angle) * 5,
            3,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        // Center
        ctx.fillStyle = "#FFD66B";
        ctx.beginPath();
        ctx.arc(flowerX, flowerY, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

        // Sunset flowers on Island 2
    if (currentLevel === 2) {
      for (let i = 70; i < platform.w - 20; i += 130) {
        const flowerX = x + i;
        const flowerY = y - 7;

        // Stem
        ctx.strokeStyle = "#C58A83";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(flowerX, flowerY + 5);
        ctx.lineTo(flowerX, flowerY + 12);
        ctx.stroke();

        // Petals
        ctx.fillStyle = "#FFB18A";

        for (let p = 0; p < 5; p++) {
          const angle = p * Math.PI * 2 / 5;

          ctx.beginPath();
          ctx.arc(
            flowerX + Math.cos(angle) * 5,
            flowerY + Math.sin(angle) * 5,
            3,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        // Center
        ctx.fillStyle = "#FFE8A6";
        ctx.beginPath();
        ctx.arc(flowerX, flowerY, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

        // Sunset glow details on Island 2
    if (currentLevel === 2) {
      ctx.fillStyle = "rgba(255,220,170,0.45)";

      for (let i = 50; i < platform.w - 20; i += 100) {
        ctx.beginPath();
        ctx.ellipse(
          x + i,
          y + 27,
          10,
          3,
          -0.3,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }

    // Decorative stones
   ctx.fillStyle = currentLevel === 1 ? "#C7A989" : "#a391c4";

    for (let i = 0; i < Math.floor(platform.w / 60); i++) {
      ctx.beginPath();
      ctx.ellipse(
        x + 30 + i * 60,
        y + 33,
        7,
        4,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }
}

// -------------------------
// DRAW STARS
// -------------------------

function drawStar(x, y, radius, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  ctx.beginPath();

  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.45;
    const angle = -Math.PI / 2 + i * Math.PI / 5;

    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;

    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.closePath();
  ctx.fillStyle = "#ffe48c";
  ctx.fill();

  ctx.strokeStyle = "#fff5c4";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();
}

function drawStars() {
  stars.forEach((star, index) => {
    if (star.collected) return;

    const bob = Math.sin(frame * 0.06 + index) * 5;

    drawStar(
      star.x - cameraX,
      star.y + bob,
      14,
      frame * 0.025
    );

    // Small sparkle
    ctx.fillStyle = "#fff9df";
    ctx.beginPath();
    ctx.arc(
      star.x - cameraX + 20,
      star.y + bob - 14,
      3,
      0,
      Math.PI * 2
    );
    ctx.fill();
  });
}

// -------------------------
// DRAW PARTICLES
// -------------------------

function drawParticles() {
  for (const particle of particles) {
    const alpha = particle.life / particle.maxLife;

    ctx.fillStyle = `rgba(255, 228, 140, ${alpha})`;

    ctx.beginPath();
    ctx.arc(
      particle.x - cameraX,
      particle.y,
      particle.size * alpha,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}

// -------------------------
// DRAW ENEMIES
// -------------------------

function drawEnemies() {
  for (const enemy of enemies) {
    const x = enemy.x - cameraX;
    const y = enemy.y;

    if (x < -100 || x > WIDTH + 100) continue;

    const wobble = Math.sin(frame * 0.1) * 2;

    ctx.save();
    ctx.translate(x + enemy.w / 2, y + enemy.h / 2 + wobble);

    // Body
    ctx.fillStyle = "#ee8caa";

    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Top bumps
    ctx.beginPath();
    ctx.arc(-8, -9, 8, 0, Math.PI * 2);
    ctx.arc(5, -11, 9, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = "#403653";
    ctx.beginPath();
    ctx.arc(-6, -2, 2.5, 0, Math.PI * 2);
    ctx.arc(6, -2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.strokeStyle = "#403653";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 5, 3, 0, Math.PI);
    ctx.stroke();

    // Blush
    ctx.fillStyle = "#f7b1c1";
    ctx.beginPath();
    ctx.arc(-12, 3, 4, 0, Math.PI * 2);
    ctx.arc(12, 3, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

// -------------------------
// DRAW PLAYER
// -------------------------


function drawPlayer() {
  if (player.blink > 0) {
    player.blink--;
    if (player.blink % 5 < 2) return;
  }

  const x = player.x - cameraX;
  const y = player.y;

  // Tiny breathing animation
  const breathe = player.grounded
    ? Math.sin(frame * 0.08) * 0.025
    : 0;

  const bounce = player.grounded
    ? Math.sin(frame * 0.12) * 1.5
    : 0;

  // Squash and stretch
  let scaleX = 1 + breathe;
  let scaleY = 1 - breathe;

  if (!player.grounded) {
    scaleX = 0.92;
    scaleY = 1.12;
  }

  ctx.save();

  ctx.translate(
    x + player.width / 2,
    y + player.height / 2 + bounce
  );

  ctx.scale(scaleX, scaleY);

  // Body gradient
  const bodyGradient = ctx.createLinearGradient(
    -15, -18, 15, 20
  );

  bodyGradient.addColorStop(0, "#b8e4f4");
  bodyGradient.addColorStop(1, "#78b8d8");

  ctx.fillStyle = bodyGradient;

  // Main body
  ctx.beginPath();
  ctx.ellipse(0, 2, 18, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cloud fluff
  ctx.beginPath();
  ctx.arc(-11, -5, 9, 0, Math.PI * 2);
  ctx.arc(-7, -13, 10, 0, Math.PI * 2);
  ctx.arc(4, -16, 10, 0, Math.PI * 2);
  ctx.arc(13, -10, 8, 0, Math.PI * 2);
  ctx.arc(15, 1, 7, 0, Math.PI * 2);
  ctx.fill();

  // Soft highlight
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.beginPath();
  ctx.ellipse(-7, -10, 7, 4, -0.4, 0, Math.PI * 2);
  ctx.fill();

// Eyes
ctx.fillStyle = "#36435c";

if (playerEmotion === "happy" || playerEmotion === "victory") {
  // Happy closed eyes
  ctx.strokeStyle = "#36435c";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.arc(-6, -2, 3, Math.PI, 0);
  ctx.arc(6, -2, 3, Math.PI, 0);
  ctx.stroke();

} else if (playerEmotion === "hurt") {
  // Surprised eyes
  ctx.beginPath();
  ctx.arc(-6, -2, 3.5, 0, Math.PI * 2);
  ctx.arc(6, -2, 3.5, 0, Math.PI * 2);
  ctx.fill();

} else {
  // Normal eyes
  ctx.beginPath();
  ctx.arc(-6, -2, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -2, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// Mouth
ctx.strokeStyle = "#36435c";
ctx.lineWidth = 1.5;

ctx.beginPath();

if (playerEmotion === "happy" || playerEmotion === "victory") {
  ctx.arc(0, 4, 4, 0, Math.PI);

} else if (playerEmotion === "hurt") {
  // Tiny shocked mouth
  ctx.ellipse(0, 5, 2.5, 3.5, 0, 0, Math.PI * 2);

} else {
  ctx.arc(0, 5, 3, 0, Math.PI);
}

ctx.stroke();

  // Blush
  ctx.fillStyle = "#f3a6bd";

  ctx.beginPath();
  ctx.ellipse(-12, 4, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(12, 4, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tiny feet
  ctx.fillStyle = "#557fa6";

  ctx.beginPath();
  ctx.ellipse(-8, 17, 5, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(8, 17, 5, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}


// -------------------------
// HELPER
// -------------------------

function roundedRect(x, y, w, h, radius) {
  ctx.beginPath();

  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(
    x + w,
    y + h,
    x + w - radius,
    y + h
  );
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(
    x,
    y + h,
    x,
    y + h - radius
  );
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);

  ctx.closePath();
}

// -------------------------
// DRAW LIVES
// -------------------------

function drawLives() {
  ctx.font = "28px Arial";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  for (let i = 0; i < maxLives; i++) {
    ctx.fillStyle = i < lives ? "#f28ba8" : "#b8a9c8";
    ctx.fillText("♥", 25 + i * 36, 20);
  }
}

// -------------------------
// DRAW
// -------------------------

function draw() {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  drawBackground();
  drawPlatforms();
  drawStars();
  drawParticles();
  drawEnemies();
  drawPlayer();
  drawLives();

  // Goal marker
  const goalX = 2240 - cameraX;

  if (goalX > -100 && goalX < WIDTH + 100) {
    ctx.fillStyle = "#fff0be";

    ctx.beginPath();
    ctx.arc(goalX, 370, 24, 0, Math.PI * 2);
    ctx.fill();

    drawStar(goalX, 370, 18, frame * 0.03);
  }
}

// -------------------------
// GAME LOOP
// -------------------------

function gameLoop() {
  update();
  draw();

  requestAnimationFrame(gameLoop);
}

gameLoop();
// -------------------------
// MUSIC
// -------------------------

let musicOn = false;
let audioContext = null;
let musicTimer = null;
let nextNoteTime = 0;
let musicStep = 0;

const BPM = 100;
const beat = 60 / BPM;

// Мелодия
const melody = [
  659, 0, 784, 0, 880, 784, 659, 0,
  523, 659, 784, 0, 659, 523, 587, 0
];

// Бас
const bass = [
  130.81, 0, 130.81, 0,
  146.83, 0, 146.83, 0,
  110, 0, 110, 0,
  123.47, 0, 123.47, 0
];

// Аккорды
const chords = [
  [261.63, 329.63, 392],
  [293.66, 349.23, 440],
  [220, 261.63, 329.63],
  [246.94, 293.66, 369.99]
];

function playTone(freq, time, duration, type, volume) {
  if (!audioContext || freq === 0) return;

  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, time);

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(volume, time + 0.03);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    time + duration
  );

  osc.connect(gain);
  gain.connect(audioContext.destination);

  osc.start(time);
  osc.stop(time + duration + 0.05);
}

// -------------------------
// STAR SOUND
// -------------------------

function playStarSound() {
  if (!audioContext) {
    audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  const now = audioContext.currentTime;

  playTone(880, now, 0.18, "triangle", 0.09);
  playTone(1174.66, now + 0.08, 0.22, "triangle", 0.07);
  playTone(1568, now + 0.16, 0.35, "sine", 0.045);
}

// -------------------------
// JUMP SOUND
// -------------------------

function playJumpSound() {
  if (!audioContext) {
    audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  const now = audioContext.currentTime;

  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();

  osc.type = "sine";

  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(620, now + 0.12);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.22);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.07, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

  osc.connect(gain);
  gain.connect(audioContext.destination);

  osc.start(now);
  osc.stop(now + 0.28);
}

function scheduleMusic() {
  while (nextNoteTime < audioContext.currentTime + 0.15) {
    const step = musicStep % 16;
    const chordIndex = Math.floor(step / 4);

    // Мелодия
    playTone(
      melody[step],
      nextNoteTime,
      beat * 0.85,
      "triangle",
      0.055
    );

    // Бас
    playTone(
      bass[step],
      nextNoteTime,
      beat * 1.5,
      "sine",
      0.045
    );

    // Аккорд на начало каждого блока из 4 шагов
    if (step % 4 === 0) {
      for (const note of chords[chordIndex]) {
        playTone(
          note,
          nextNoteTime,
          beat * 3.5,
          "sine",
          0.018
        );
      }
    }

    nextNoteTime += beat * 0.5;
    musicStep++;
  }
}

function startMusic() {
  if (!audioContext) {
    audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  musicOn = true;
  musicStep = 0;
  nextNoteTime = audioContext.currentTime + 0.1;

  scheduleMusic();

  musicTimer = setInterval(scheduleMusic, 25);

  musicButton.textContent = "♫ МУЗЫКА ВКЛ.";
}

function stopMusic() {
  clearInterval(musicTimer);
  musicOn = false;
  musicButton.textContent = "♫ МУЗЫКА ВЫКЛ.";
}

const musicButton = document.createElement("button");

musicButton.textContent = "♫ МУЗЫКА ВЫКЛ.";
musicButton.style.position = "absolute";
musicButton.style.top = "15px";
musicButton.style.right = "15px";
musicButton.style.zIndex = "1000";
musicButton.style.padding = "10px 16px";
musicButton.style.borderRadius = "20px";
musicButton.style.border = "2px solid white";
musicButton.style.background = "#c8b6e8";
musicButton.style.color = "#ffffff";
musicButton.style.font = "bold 14px Arial";
musicButton.style.cursor = "pointer";

document.body.appendChild(musicButton);

musicButton.addEventListener("click", () => {
  if (musicOn) {
    stopMusic();
  } else {
    startMusic();
  }
});
