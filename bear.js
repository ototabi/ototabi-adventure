// === 1. キャンバス＆HUD設定 ===
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const hudHearts = document.getElementById("hud-hearts");
const hudCoins = document.getElementById("hud-coins");
const hudStage = document.getElementById("hud-stage");
const overlay = document.getElementById("overlay-screen");
const overlayTitle = document.getElementById("overlay-title");
const overlayDesc = document.getElementById("overlay-desc");
const overlayBtn = document.getElementById("overlay-btn");

let isMuted = false;
document.getElementById("btn-mute").addEventListener("click", (e) => {
  isMuted = !isMuted;
  e.target.textContent = isMuted ? "🔇" : "🔊";
});

document.getElementById("btn-back-typing").addEventListener("click", () => {
  window.location.href = "index.html";
});

// === 2. 8bitレトロ効果音（Web Audio API） ===
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freqStart, freqEnd, duration, type = "square", vol = 0.15) {
  if (isMuted) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, audioCtx.currentTime);
  if (freqEnd) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, audioCtx.currentTime + duration);
  }
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function sfxJump() { playTone(220, 520, 0.14, "square", 0.14); }
function sfxCoin() {
  playTone(987.77, null, 0.06, "square", 0.12);
  setTimeout(() => playTone(1318.51, null, 0.14, "square", 0.12), 60);
}
function sfxStomp() { playTone(320, 90, 0.14, "sawtooth", 0.18); }
function sfxHurt() { playTone(180, 60, 0.25, "sawtooth", 0.2); }
function sfxClear() {
  const notes = new Array(523.25, 659.25, 783.99, 1046.50);
  notes.forEach((f, i) => setTimeout(() => playTone(f, null, 0.16, "square", 0.15), i * 110));
}

// === 3. ピクセルアート描画関数（ドット配列から直接描画） ===
function drawPixelGrid(grid, palette, x, y, pixelSize = 2, flipX = false) {
  const rows = grid.length;
  const cols = grid.at(0).length;
  for (let r = 0; r < rows; r++) {
    const rowStr = grid.at(r);
    for (let c = 0; c < cols; c++) {
      const ch = rowStr.at(c);
      if (ch === "." || !palette[ch]) continue;
      ctx.fillStyle = palette[ch];
      const drawCol = flipX ? (cols - 1 - c) : c;
      ctx.fillRect(
        Math.round(x + drawCol * pixelSize),
        Math.round(y + r * pixelSize),
        pixelSize,
        pixelSize
      );
    }
  }
}

// クマのドット絵（12x14ドット・2パターン歩行アニメ）
const BEAR_PALETTE = {
  B: "#8a4b24", // 茶色い毛並み
  L: "#e6b88a", // 耳の中・口周り
  K: "#1a1c2c", // 目・鼻
  R: "#d95763"  // 赤いスカーフ
};

const BEAR_IDLE = new Array(
  ".BB......BB.",
  "BLBB....BBLB",
  "BBBBBBBBBBBB",
  "BBKBBBBBBKBB",
  "BBBBLLLLBBBB",
  ".BBBLLLLBBB.",
  "..BBBBBBBB..",
  ".RRRRRRRRRR.",
  "BBBBBBBBBBBB",
  "BB.BBBBBB.BB",
  "BB.BBBBBB.BB",
  "...BBBBBB...",
  "...BB..BB...",
  "..BBB..BBB.."
);

const BEAR_RUN = new Array(
  ".BB......BB.",
  "BLBB....BBLB",
  "BBBBBBBBBBBB",
  "BBKBBBBBBKBB",
  "BBBBLLLLBBBB",
  ".BBBLLLLBBB.",
  "..BBBBBBBB..",
  ".RRRRRRRRRR.",
  "BBBBBBBBBBBB",
  ".BBBBBBBBBB.",
  "..BBBBBBBB..",
  "...BBBBBB...",
  ".BBB....BBB.",
  "BBB......BBB"
);

// スライムのドット絵（12x9ドット・ぷるぷる2パターン）
const SLIME_PALETTE = {
  G: "#38b764", // 緑ボディ
  H: "#a7f070", // ハイライト
  D: "#257179", // 影
  K: "#1a1c2c"  // 目
};

const SLIME_A = new Array(
  "....GGGG....",
  "..GGHHHHGG..",
  ".GHHGGGGGGG.",
  "GGGGGGGGGGGG",
  "GGGKKGGKKGGG",
  "GGGGGGGGGGGG",
  "GDDDDDDDDDDG",
  "DDDDDDDDDDDD",
  ".DDDDDDDDDD."
);

const SLIME_B = new Array(
  "............",
  "...GGGGGG...",
  ".GGHHHHHHGG.",
  "GGGGGGGGGGGG",
  "GGGKKGGKKGGG",
  "GGGGGGGGGGGG",
  "GDDDDDDDDDDG",
  "DDDDDDDDDDDD",
  "DDDDDDDDDDDD"
);

// === 4. ステージ設計（全3ステージ） ===
const STAGES = new Array(
  {
    width: 1600,
    goalX: 1500,
    platforms: new Array(
      { x: 0, y: 230, w: 420, h: 40 },
      { x: 470, y: 210, w: 220, h: 60 },
      { x: 740, y: 180, w: 160, h: 20 },
      { x: 950, y: 220, w: 300, h: 50 },
      { x: 1300, y: 200, w: 300, h: 70 }
    ),
    slimes: new Array(
      { x: 260, y: 212, minX: 180, maxX: 390, vx: 0.9 },
      { x: 540, y: 192, minX: 480, maxX: 660, vx: 1.1 },
      { x: 1080, y: 202, minX: 970, maxX: 1220, vx: 1.2 }
    ),
    coins: new Array(
      { x: 150, y: 190 }, { x: 180, y: 190 }, { x: 210, y: 190 },
      { x: 520, y: 170 }, { x: 550, y: 170 },
      { x: 790, y: 140 }, { x: 820, y: 140 },
      { x: 1050, y: 180 }, { x: 1120, y: 180 },
      { x: 1380, y: 160 }, { x: 1410, y: 160 }
    )
  },
  {
    width: 1900,
    goalX: 1800,
    platforms: new Array(
      { x: 0, y: 230, w: 300, h: 40 },
      { x: 350, y: 195, w: 130, h: 20 },
      { x: 530, y: 160, w: 130, h: 20 },
      { x: 720, y: 210, w: 280, h: 60 },
      { x: 1060, y: 180, w: 140, h: 20 },
      { x: 1260, y: 150, w: 140, h: 20 },
      { x: 1460, y: 215, w: 440, h: 55 }
    ),
    slimes: new Array(
      { x: 200, y: 212, minX: 120, maxX: 270, vx: 1.1 },
      { x: 800, y: 192, minX: 730, maxX: 970, vx: 1.4 },
      { x: 910, y: 192, minX: 730, maxX: 970, vx: -1.3 },
      { x: 1560, y: 197, minX: 1480, maxX: 1740, vx: 1.5 }
    ),
    coins: new Array(
      { x: 390, y: 155 }, { x: 420, y: 155 },
      { x: 570, y: 120 }, { x: 600, y: 120 },
      { x: 820, y: 170 }, { x: 850, y: 170 }, { x: 880, y: 170 },
      { x: 1110, y: 140 }, { x: 1310, y: 110 },
      { x: 1600, y: 175 }, { x: 1640, y: 175 }
    )
  },
  {
    width: 2100,
    goalX: 2000,
    platforms: new Array(
      { x: 0, y: 230, w: 260, h: 40 },
      { x: 310, y: 195, w: 110, h: 18 },
      { x: 470, y: 160, w: 110, h: 18 },
      { x: 630, y: 125, w: 110, h: 18 },
      { x: 800, y: 215, w: 340, h: 55 },
      { x: 1200, y: 180, w: 120, h: 18 },
      { x: 1380, y: 145, w: 120, h: 18 },
      { x: 1560, y: 180, w: 120, h: 18 },
      { x: 1740, y: 220, w: 360, h: 50 }
    ),
    slimes: new Array(
      { x: 860, y: 197, minX: 810, maxX: 1110, vx: 1.6 },
      { x: 1020, y: 197, minX: 810, maxX: 1110, vx: -1.6 },
      { x: 1800, y: 202, minX: 1750, maxX: 1960, vx: 1.7 }
    ),
    coins: new Array(
      { x: 350, y: 155 }, { x: 510, y: 120 }, { x: 670, y: 85 },
      { x: 920, y: 175 }, { x: 960, y: 175 }, { x: 1000, y: 175 },
      { x: 1245, y: 140 }, { x: 1425, y: 105 }, { x: 1605, y: 140 },
      { x: 1850, y: 180 }, { x: 1890, y: 180 }
    )
  }
);
// === 5. ゲーム状態＆入力管理（iPadマルチタッチ＆キーボード両対応） ===
let stageIdx = 0;
let hearts = 3;
let coins = 0;
let gameState = "title"; // "title" | "playing" | "clear" | "gameover"
let cameraX = 0;
let frameTick = 0;

const player = {
  x: 40,
  y: 180,
  w: 24,
  h: 28,
  vx: 0,
  vy: 0,
  grounded: false,
  facingLeft: false,
  invincibleTimer: 0
};

let activePlatforms = new Array();
let activeSlimes = new Array();
let activeCoins = new Array();
let particles = new Array();
let goalX = 1500;

const keys = { left: false, right: false, jump: false };

// キーボード入力
window.addEventListener("keydown", (e) => {
  if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = true;
  if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = true;
  if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
    if (gameState !== "playing") {
      overlayBtn.click();
    } else {
      keys.jump = true;
    }
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = false;
  if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = false;
  if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") keys.jump = false;
});

// iPad用タッチボタン（走りながらジャンプの同時押しに対応）
function bindTouchButton(btnId, keyName) {
  const btn = document.getElementById(btnId);
  if (!btn) return;

  const onPress = (e) => {
    e.preventDefault();
    keys[keyName] = true;
    btn.classList.add("pressed");
  };
  const onRelease = (e) => {
    e.preventDefault();
    keys[keyName] = false;
    btn.classList.remove("pressed");
  };

  btn.addEventListener("touchstart", onPress, { passive: false });
  btn.addEventListener("touchend", onRelease, { passive: false });
  btn.addEventListener("touchcancel", onRelease, { passive: false });
  btn.addEventListener("mousedown", onPress);
  btn.addEventListener("mouseup", onRelease);
  btn.addEventListener("mouseleave", onRelease);
}

bindTouchButton("touch-left", "left");
bindTouchButton("touch-right", "right");
bindTouchButton("touch-jump", "jump");

// === 6. ステージ初期化＆UI更新 ===
function updateHUD() {
  hudHearts.textContent = "❤️".repeat(Math.max(0, hearts)) + "🖤".repeat(Math.max(0, 3 - hearts));
  hudCoins.textContent = coins;
  hudStage.textContent = stageIdx + 1;
}

function loadStage(idx) {
  const data = STAGES.at(idx);
  goalX = data.goalX;
  activePlatforms = data.platforms.map(p => ({ ...p }));
  activeSlimes = data.slimes.map(s => ({ ...s, w: 24, h: 18, alive: true }));
  activeCoins = data.coins.map(c => ({ ...c, taken: false }));
  particles = new Array();

  player.x = 40;
  player.y = 180;
  player.vx = 0;
  player.vy = 0;
  player.grounded = false;
  player.facingLeft = false;
  player.invincibleTimer = 0;
  cameraX = 0;
  updateHUD();
}

function spawnBurst(x, y, color) {
  for (let i = 0; i < 8; i++) {
    const ang = (Math.PI * 2 * i) / 8;
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(ang) * (1.5 + Math.random() * 1.5),
      vy: Math.sin(ang) * (1.5 + Math.random() * 1.5) - 1,
      life: 22,
      color: color
    });
  }
}

function hurtPlayer() {
  if (player.invincibleTimer > 0) return;
  hearts--;
  sfxHurt();
  updateHUD();
  spawnBurst(player.x + 12, player.y + 14, "#ff004d");

  if (hearts <= 0) {
    gameState = "gameover";
    overlayTitle.innerHTML = "GAME OVER";
    overlayDesc.textContent = `獲得コイン: ${coins} 枚`;
    overlayBtn.textContent = "RETRY";
    overlay.classList.remove("hidden");
  } else {
    player.invincibleTimer = 75;
    player.vy = -5.5;
  }
}

overlayBtn.addEventListener("click", () => {
  if (audioCtx.state === "suspended") audioCtx.resume();

  if (gameState === "title" || gameState === "gameover") {
    stageIdx = 0;
    hearts = 3;
    coins = 0;
    loadStage(stageIdx);
    gameState = "playing";
    overlay.classList.add("hidden");
  } else if (gameState === "clear") {
    stageIdx++;
    if (stageIdx >= STAGES.length) {
      stageIdx = 0;
      hearts = 3;
      coins = 0;
    }
    loadStage(stageIdx);
    gameState = "playing";
    overlay.classList.add("hidden");
  }
});

// === 7. 物理演算＆当たり判定ループ ===
function updateGame() {
  frameTick++;
  if (gameState !== "playing") return;

  // 左右移動
  const moveSpeed = 2.7;
  if (keys.left) {
    player.vx = -moveSpeed;
    player.facingLeft = true;
  } else if (keys.right) {
    player.vx = moveSpeed;
    player.facingLeft = false;
  } else {
    player.vx *= 0.72;
    if (Math.abs(player.vx) < 0.1) player.vx = 0;
  }

  // ジャンプ
  if (keys.jump && player.grounded) {
    player.vy = -7.8;
    player.grounded = false;
    sfxJump();
  }

  // 重力
  player.vy += 0.42;
  if (player.vy > 9) player.vy = 9;

  // X方向移動と足場衝突
  player.x += player.vx;
  if (player.x < 0) player.x = 0;

  for (const p of activePlatforms) {
    if (
      player.x + player.w > p.x &&
      player.x < p.x + p.w &&
      player.y + player.h > p.y &&
      player.y < p.y + p.h
    ) {
      if (player.vx > 0) player.x = p.x - player.w;
      else if (player.vx < 0) player.x = p.x + p.w;
    }
  }

  // Y方向移動と着地判定
  player.y += player.vy;
  player.grounded = false;

  for (const p of activePlatforms) {
    if (
      player.x + player.w > p.x &&
      player.x < p.x + p.w &&
      player.y + player.h > p.y &&
      player.y < p.y + p.h
    ) {
      if (player.vy > 0) {
        player.y = p.y - player.h;
        player.vy = 0;
        player.grounded = true;
      } else if (player.vy < 0) {
        player.y = p.y + p.h;
        player.vy = 0;
      }
    }
  }

  // 穴に落ちた場合
  if (player.y > canvas.height + 20) {
    hearts = 0;
    hurtPlayer();
    return;
  }

  if (player.invincibleTimer > 0) player.invincibleTimer--;

  // カメラ追従
  const stageWidth = STAGES.at(stageIdx).width;
  cameraX = Math.max(0, Math.min(stageWidth - canvas.width, player.x - 150));

  // スライムの移動＆踏みつけ判定
  for (const s of activeSlimes) {
    if (!s.alive) continue;
    s.x += s.vx;
    if (s.x <= s.minX || s.x + s.w >= s.maxX) s.vx *= -1;

    if (
      player.x + player.w - 3 > s.x &&
      player.x + 3 < s.x + s.w &&
      player.y + player.h > s.y &&
      player.y < s.y + s.h
    ) {
      // 上から踏みつけた場合はスライム撃破＆小ジャンプ
      if (player.vy > 0 && player.y + player.h - player.vy <= s.y + 10) {
        s.alive = false;
        player.vy = -6.2;
        coins += 2;
        sfxStomp();
        updateHUD();
        spawnBurst(s.x + 12, s.y + 9, "#a7f070");
      } else {
        hurtPlayer();
      }
    }
  }

  // コイン取得判定
  for (const c of activeCoins) {
    if (c.taken) continue;
    if (
      player.x + player.w > c.x - 6 &&
      player.x < c.x + 6 &&
      player.y + player.h > c.y - 6 &&
      player.y < c.y + 6
    ) {
      c.taken = true;
      coins++;
      sfxCoin();
      updateHUD();
      spawnBurst(c.x, c.y, "#ffcd75");
    }
  }

  // パーティクル更新
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles.at(i);
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life--;
    if (pt.life <= 0) particles.splice(i, 1);
  }

  // ゴールフラッグ到達判定
  if (player.x + player.w >= goalX) {
    sfxClear();
    gameState = "clear";
    if (stageIdx + 1 < STAGES.length) {
      overlayTitle.innerHTML = `STAGE ${stageIdx + 1}<br>CLEAR!`;
      overlayDesc.textContent = "次のステージへ進もう！";
      overlayBtn.textContent = "NEXT STAGE";
    } else {
      overlayTitle.innerHTML = "ALL STAGES<br>CLEAR!";
      overlayDesc.textContent = `おめでとう！総獲得コイン: ${coins} 枚`;
      overlayBtn.textContent = "PLAY AGAIN";
    }
    overlay.classList.remove("hidden");
  }
}

// === 8. レトロピクセル描画ループ ===
function drawGame() {
  // 空背景
  ctx.fillStyle = "#5fcde4";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 遠くのピクセル山＆雲（パララックス背景）
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 220 - cameraX * 0.25) % 1320 + 1320) % 1320 - 80;
    const cy = 35 + (i % 2) * 24;
    ctx.fillRect(cx, cy, 44, 12);
    ctx.fillRect(cx + 8, cy - 8, 28, 8);
  }

  ctx.fillStyle = "#8fd3ff";
  for (let i = 0; i < 8; i++) {
    const mx = ((i * 180 - cameraX * 0.4) % 1440 + 1440) % 1440 - 100;
    ctx.beginPath();
    ctx.moveTo(mx, 270);
    ctx.lineTo(mx + 60, 150);
    ctx.lineTo(mx + 120, 270);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(-Math.round(cameraX), 0);

  // 地面・足場（草ブロック＋土ブロック）
  for (const p of activePlatforms) {
    ctx.fillStyle = "#8a4b24";
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = "#38b764";
    ctx.fillRect(p.x, p.y, p.w, 6);
    ctx.fillStyle = "#a7f070";
    ctx.fillRect(p.x, p.y, p.w, 2);
  }

  // ゴールフラッグ
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(goalX + 6, 110, 4, 110);
  ctx.fillStyle = "#ff004d";
  ctx.fillRect(goalX + 10, 114, 24, 16);
  ctx.fillStyle = "#ffcd75";
  ctx.fillRect(goalX + 4, 104, 8, 8);

  // コイン（回転アニメーション風）
  for (const c of activeCoins) {
    if (c.taken) continue;
    const w = Math.floor(frameTick / 8) % 2 === 0 ? 10 : 6;
    ctx.fillStyle = "#ffcd75";
    ctx.fillRect(Math.round(c.x - w / 2), Math.round(c.y - 6), w, 12);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(Math.round(c.x - w / 2) + 1, Math.round(c.y - 4), 2, 4);
  }

  // ドット絵スライム
  const slimeFrame = Math.floor(frameTick / 14) % 2 === 0 ? SLIME_A : SLIME_B;
  for (const s of activeSlimes) {
    if (!s.alive) continue;
    drawPixelGrid(slimeFrame, SLIME_PALETTE, s.x, s.y, 2, s.vx < 0);
  }

  // ドット絵クマ（無敵点滅あり）
  if (player.invincibleTimer === 0 || Math.floor(frameTick / 4) % 2 === 0) {
    const isMoving = Math.abs(player.vx) > 0.3 && player.grounded;
    const bearSprite = isMoving && Math.floor(frameTick / 6) % 2 === 0 ? BEAR_RUN : BEAR_IDLE;
    drawPixelGrid(bearSprite, BEAR_PALETTE, player.x, player.y, 2, player.facingLeft);
  }

  // ドットパーティクル
  for (const pt of particles) {
    ctx.fillStyle = pt.color;
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 3, 3);
  }

  ctx.restore();
}

function gameLoop() {
  updateGame();
  drawGame();
  requestAnimationFrame(gameLoop);
}

loadStage(0);
gameLoop();
