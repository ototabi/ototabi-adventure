// === 1. キャンバス＆HUD設定 ===
const canvas = document.getElementById("climb-canvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const hudHeight = document.getElementById("hud-height");
const hudTime = document.getElementById("hud-time");
const hudBest = document.getElementById("hud-best");
const overlay = document.getElementById("climb-overlay");
const ovTitle = document.getElementById("ov-title");
const ovDesc = document.getElementById("ov-desc");
const ovBtn = document.getElementById("ov-btn");

const BEST_KEY = "pixel_mountain_climb_best_v1";
let bestTime = localStorage.getItem(BEST_KEY) ? parseFloat(localStorage.getItem(BEST_KEY)) : null;
if (bestTime !== null) hudBest.textContent = `${bestTime.toFixed(1)}s`;

// === 2. 和風8bitサウンド（Web Audio API） ===
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(f1, f2, dur, type = "square", vol = 0.14) {
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f1, audioCtx.currentTime);
  if (f2) osc.frequency.exponentialRampToValueAtTime(f2, audioCtx.currentTime + dur);
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur);
}

function sfxGrab() { playTone(330, 587.33, 0.11, "square", 0.14); }
function sfxGoldenGrab() {
  playTone(587.33, 880, 0.08, "triangle", 0.18);
  setTimeout(() => playTone(880, 1174.66, 0.16, "triangle", 0.18), 70);
}
function sfxCrumble() { playTone(160, 75, 0.16, "sawtooth", 0.16); }
function sfxHitBird() { playTone(200, 65, 0.25, "sawtooth", 0.2); }
function sfxGoal() {
  // 和風ペンタトニック（ヨナ抜き音階）ファンファーレ
  const notes = new Array(523.25, 587.33, 659.25, 783.99, 1046.50);
  notes.forEach((f, i) => setTimeout(() => playTone(f, null, 0.18, "triangle", 0.18), i * 100));
}

// === 3. ドット絵キャラクター描画 ===
function drawPixels(grid, palette, x, y, pxSize = 2, flipX = false) {
  const rows = grid.length;
  const cols = grid.at(0).length;
  for (let r = 0; r < rows; r++) {
    const line = grid.at(r);
    for (let c = 0; c < cols; c++) {
      const ch = line.at(c);
      if (ch === "." || !palette[ch]) continue;
      ctx.fillStyle = palette[ch];
      const col = flipX ? (cols - 1 - c) : c;
      ctx.fillRect(Math.round(x + col * pxSize), Math.round(y + r * pxSize), pxSize, pxSize);
    }
  }
}

// 猫クライマー（赤いハチマキ＋白猫忍者のドット絵 14x16）
const CLIMBER_PALETTE = {
  W: "#ffffff", // 白い毛
  R: "#ef4444", // 赤いハチマキ・帯
  B: "#1e293b", // 紺色の袴・目
  P: "#fda4af"  // 耳の中
};

const CLIMBER_GRAB = new Array(
  ".WW........WW.",
  "WPWW......WWPW",
  "RRRRRRRRRRRRRR",
  "WWWWWWWWWWWWWW",
  "WWBWWWWWWWWBWW",
  "WWWWWWBWWWWWWW",
  ".WWWWWWWWWWWW.",
  "WW.BBBBBBBB.WW",
  "WW.BBBBBBBB.WW",
  "...RRRRRRRR...",
  "...BBBBBBBB...",
  "..BBBB..BBBB..",
  "..BBB....BBB..",
  "..WW......WW..",
  "..............",
  ".............."
);

const CLIMBER_JUMP = new Array(
  "WW..........WW",
  "WPWW......WWPW",
  "RRRRRRRRRRRRRR",
  "WWWWWWWWWWWWWW",
  "WWBWWWWWWWWBWW",
  "WWWWWWBWWWWWWW",
  ".WWWWWWWWWWWW.",
  "..BBBBBBBBBB..",
  "..BBBBBBBBBB..",
  "...RRRRRRRR...",
  "...BBBBBBBB...",
  "...BBBBBBBB...",
  "....BB..BB....",
  "....WW..WW....",
  "..............",
  ".............."
);

// お邪魔鳥のドット絵（12x8）
const BIRD_PALETTE = {
  K: "#334155",
  Y: "#facc15",
  W: "#f8fafc"
};

const BIRD_A = new Array(
  "..KK........",
  ".KKKK.......",
  "YYKKWKKKKK..",
  ".KKKKKKKKKKK",
  "..KKKKKKKK..",
  "....KKKK....",
  ".....KK.....",
  "............"
);

const BIRD_B = new Array(
  "............",
  "....KK......",
  "YYKKWKKKKK..",
  ".KKKKKKKKKKK",
  "..KKKKKKKK..",
  ".KKKK.......",
  "..KK........",
  "............"
);

// === 4. クライミングコース生成（標高 0m 〜 500m） ===
const GOAL_METERS = 500;
const PIXELS_PER_METER = 10; // 500m = 5000px
const GOAL_Y = -GOAL_METERS * PIXELS_PER_METER;

let holds = new Array();
let birds = new Array();
let particles = new Array();

function generateCourse() {
  holds = new Array();
  birds = new Array();
  particles = new Array();

  // スタート地点の最初のホールド（中央）
  let curX = 180;
  let curY = 440;
  holds.push({ x: curX, y: curY, type: "normal", broken: false, crumbleTimer: 0 });

  // 頂上（GOAL_Y）まで左右にホールドを自動生成
  while (curY > GOAL_Y + 60) {
    const stepY = 54 + Math.random() * 16;
    curY -= stepY;

    // 前のホールドから左または右に飛び移れる距離に配置
    const dir = curX < 110 ? 1 : (curX > 250 ? -1 : (Math.random() < 0.5 ? -1 : 1));
    const jumpDist = 65 + Math.random() * 55;
    curX = Math.max(46, Math.min(314, curX + dir * jumpDist));

    // 標高が上がるほどギミックホールド（崩れる岩・黄金の加速ホールド）が増える
    const progress = Math.abs(curY - 440) / (GOAL_METERS * PIXELS_PER_METER);
    let type = "normal";
    const rnd = Math.random();
    if (rnd < 0.14) {
      type = "gold"; // 大きく飛び上がる黄金ホールド
    } else if (progress > 0.15 && rnd < 0.14 + progress * 0.35) {
      type = "crumble"; // 掴むと1.2秒で崩れる岩
    }

    holds.push({ x: curX, y: curY, type: type, broken: false, crumbleTimer: 0 });

    // 一定間隔でお邪魔の鳥を配置
    if (progress > 0.12 && Math.random() < 0.22) {
      birds.push({
        x: Math.random() * 320,
        y: curY - 26,
        vx: (Math.random() < 0.5 ? 1 : -1) * (1.2 + progress * 1.4),
        stunCooldown: 0
      });
    }
  }
}
// === 5. ゲーム状態＆操作制御 ===
let gameState = "title"; // "title" | "playing" | "clear" | "gameover"
let elapsedTime = 0;
let lastTime = performance.now();
let frameTick = 0;

const climber = {
  x: 180,
  y: 440,
  vx: 0,
  vy: 0,
  grabbedHold: null,
  facingLeft: false,
  stunTimer: 0
};

let cameraY = 0; // 画面上端のワールドY座標

function spawnSpark(x, y, color, count = 8) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count;
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(ang) * (1.8 + Math.random() * 2.2),
      vy: Math.sin(ang) * (1.8 + Math.random() * 2.2) - 1,
      life: 24,
      color: color
    });
  }
}

// 左または右へ斜め上に飛び出すアクション
function jumpDirection(dir) {
  if (gameState !== "playing") return;
  if (climber.stunTimer > 0) return;
  // ホールドを掴んでいるとき、または上昇が緩やかになった空中でも1回だけ方向転換可能
  if (!climber.grabbedHold && climber.vy < -2.5) return;

  const isGold = climber.grabbedHold && climber.grabbedHold.type === "gold";
  climber.grabbedHold = null;
  climber.facingLeft = dir < 0;

  // 黄金ホールドから飛ぶときは大ジャンプ！
  climber.vx = dir * (isGold ? 4.4 : 3.5);
  climber.vy = isGold ? -11.2 : -8.4;

  if (isGold) {
    sfxGoldenGrab();
    spawnSpark(climber.x, climber.y, "#fde047", 12);
  } else {
    sfxGrab();
    spawnSpark(climber.x, climber.y, "#ffffff", 5);
  }
}

// キーボード操作（←/A で左、→/D で右）
window.addEventListener("keydown", (e) => {
  if (gameState !== "playing") {
    if (e.key === "Enter" || e.code === "Space") {
      e.preventDefault();
      ovBtn.click();
    }
    return;
  }
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
    jumpDirection(-1);
  } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
    jumpDirection(1);
  }
});

// 下部ボタンのタッチ＆クリック
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");

function bindPad(btn, dir) {
  const trigger = (e) => {
    e.preventDefault();
    btn.classList.add("active");
    jumpDirection(dir);
  };
  const release = (e) => {
    e.preventDefault();
    btn.classList.remove("active");
  };
  btn.addEventListener("touchstart", trigger, { passive: false });
  btn.addEventListener("touchend", release, { passive: false });
  btn.addEventListener("mousedown", trigger);
  btn.addEventListener("mouseup", release);
  btn.addEventListener("mouseleave", release);
}
bindPad(btnLeft, -1);
bindPad(btnRight, 1);

// キャンバス自体の左右半分タップでも直感的に操作可能
canvas.addEventListener("touchstart", (e) => {
  if (gameState !== "playing") return;
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const touchX = e.touches[0].clientX - rect.left;
  jumpDirection(touchX < rect.width / 2 ? -1 : 1);
}, { passive: false });

canvas.addEventListener("mousedown", (e) => {
  if (gameState !== "playing") return;
  const rect = canvas.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  jumpDirection(clickX < rect.width / 2 ? -1 : 1);
});

// スタート・リトライボタン
ovBtn.addEventListener("click", () => {
  if (audioCtx.state === "suspended") audioCtx.resume();
  generateCourse();

  const firstHold = holds.at(0);
  climber.x = firstHold.x;
  climber.y = firstHold.y;
  climber.vx = 0;
  climber.vy = 0;
  climber.grabbedHold = firstHold;
  climber.stunTimer = 0;

  cameraY = climber.y - 380;
  elapsedTime = 0;
  lastTime = performance.now();
  gameState = "playing";
  overlay.classList.add("hidden");
});

// === 6. メイン更新ロジック ===
function update(dt) {
  frameTick++;
  if (gameState !== "playing") return;

  elapsedTime += dt / 60;
  hudTime.textContent = elapsedTime.toFixed(1);

  if (climber.stunTimer > 0) climber.stunTimer -= dt;

  // 崩れる岩のタイマー更新
  for (const h of holds) {
    if (h.broken) continue;
    if (h.crumbleTimer > 0) {
      h.crumbleTimer -= dt;
      if (h.crumbleTimer <= 0) {
        h.broken = true;
        sfxCrumble();
        spawnSpark(h.x, h.y, "#94a3b8", 8);
        if (climber.grabbedHold === h) {
          climber.grabbedHold = null;
        }
      }
    }
  }

  // クライマー移動＆ホールド掴み判定
  if (climber.grabbedHold) {
    climber.x = climber.grabbedHold.x;
    climber.y = climber.grabbedHold.y;
    climber.vx = 0;
    climber.vy = 0;
  } else {
    climber.vy += 0.36 * dt; // 重力
    climber.x += climber.vx * dt;
    climber.y += climber.vy * dt;

    // 左右の岩壁での跳ね返り
    if (climber.x < 24) {
      climber.x = 24;
      climber.vx = Math.abs(climber.vx) * 0.6;
    } else if (climber.x > canvas.width - 24) {
      climber.x = canvas.width - 24;
      climber.vx = -Math.abs(climber.vx) * 0.6;
    }

    // 落下中（vy >= 0）または頂点付近で近くのホールドを自動で掴む
    if (climber.vy >= -1.2 && climber.stunTimer <= 0) {
      for (const h of holds) {
        if (h.broken) continue;
        const dx = Math.abs(climber.x - h.x);
        const dy = Math.abs(climber.y - h.y);
        if (dx < 26 && dy < 22) {
          climber.grabbedHold = h;
          climber.x = h.x;
          climber.y = h.y;
          climber.vx = 0;
          climber.vy = 0;

          if (h.type === "crumble" && h.crumbleTimer === 0) {
            h.crumbleTimer = 65; // 約1.1秒で崩れる
          }
          break;
        }
      }
    }
  }

  // お邪魔鳥の移動＆接触判定
  for (const b of birds) {
    b.x += b.vx * dt;
    if (b.x < 16 || b.x > canvas.width - 36) b.vx *= -1;
    if (b.stunCooldown > 0) b.stunCooldown -= dt;

    if (b.stunCooldown <= 0 && climber.stunTimer <= 0) {
      const dx = Math.abs(climber.x - (b.x + 12));
      const dy = Math.abs(climber.y - (b.y + 8));
      if (dx < 20 && dy < 18) {
        b.stunCooldown = 60;
        climber.grabbedHold = null;
        climber.stunTimer = 28;
        climber.vy = 2.5; // 少し下に滑落
        sfxHitBird();
        spawnSpark(climber.x, climber.y, "#ef4444", 10);
      }
    }
  }

  // 現在の標高（0〜500m）を計算
  const meters = Math.max(0, Math.min(GOAL_METERS, Math.floor((440 - climber.y) / PIXELS_PER_METER)));
  hudHeight.textContent = meters;

  // カメラの上昇（クライマーを追従＋最低限の自動スクロール）
  const targetCamY = climber.y - 310;
  if (targetCamY < cameraY) {
    cameraY += (targetCamY - cameraY) * 0.14;
  }
  // 一定標高を超えると下から吹雪がゆっくり迫ってくる
  if (meters > 30) {
    cameraY -= (0.45 + (meters / GOAL_METERS) * 0.75) * dt;
  }

  // 画面下に落ちたらゲームオーバー
  if (climber.y > cameraY + canvas.height + 24) {
    sfxHitBird();
    gameState = "gameover";
    ovTitle.innerHTML = "滑落！";
    ovDesc.textContent = `到達標高: ${meters}m / 500m`;
    ovBtn.textContent = "もう一度登る";
    overlay.classList.remove("hidden");
    return;
  }

  // 山頂ゴール（500m到達）
  if (climber.y <= GOAL_Y) {
    sfxGoal();
    gameState = "clear";
    let recordMsg = `クリアタイム: ${elapsedTime.toFixed(1)} 秒`;
    if (bestTime === null || elapsedTime < bestTime) {
      bestTime = elapsedTime;
      localStorage.setItem(BEST_KEY, bestTime.toFixed(1));
      hudBest.textContent = `${bestTime.toFixed(1)}s`;
      recordMsg += "\n🎉 最速記録更新！";
    }
    ovTitle.innerHTML = "登頂成功！";
    ovDesc.innerText = recordMsg;
    ovBtn.textContent = "もう一度挑戦";
    overlay.classList.remove("hidden");
  }

  // パーティクル更新
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles.at(i);
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.life -= dt;
    if (pt.life <= 0) particles.splice(i, 1);
  }
}

// === 7. 和風ピクセル描画 ===
function draw() {
  // 標高に応じて空の色が夕方〜星空・朝焼けへ変化
  const progress = Math.max(0, Math.min(1, -cameraY / (GOAL_METERS * PIXELS_PER_METER)));
  if (progress < 0.4) {
    ctx.fillStyle = "#38bdf8"; // 爽やかな青空
  } else if (progress < 0.75) {
    ctx.fillStyle = "#f97316"; // 夕焼け空
  } else {
    ctx.fillStyle = "#1e1b4b"; // 山頂の夜空
  }
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 遠くの富士山シルエット
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  ctx.beginPath();
  ctx.moveTo(40, 540);
  ctx.lineTo(180, 320);
  ctx.lineTo(320, 540);
  ctx.fill();

  ctx.save();
  ctx.translate(0, -Math.round(cameraY));

  // 中央の切り立った岩壁（ピクセル縦縞テクスチャ）
  const wallTop = Math.floor(cameraY) - 40;
  const wallHeight = canvas.height + 80;
  ctx.fillStyle = "#475569";
  ctx.fillRect(28, wallTop, canvas.width - 56, wallHeight);

  ctx.fillStyle = "#334155";
  for (let wx = 44; wx < canvas.width - 44; wx += 36) {
    ctx.fillRect(wx, wallTop, 10, wallHeight);
  }

  // 山頂の鳥居（ゴール地点 GOAL_Y）
  const toriiY = GOAL_Y - 56;
  ctx.fillStyle = "#dc2626"; // 朱色の柱
  ctx.fillRect(130, toriiY + 12, 12, 52);
  ctx.fillRect(218, toriiY + 12, 12, 52);
  ctx.fillRect(112, toriiY, 136, 10); // 笠木
  ctx.fillRect(122, toriiY + 18, 116, 7); // 貫
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(108, toriiY - 4, 144, 5); // 黒い屋根

  // ホールド（岩）の描画
  for (const h of holds) {
    if (h.broken) continue;
    if (h.y < cameraY - 30 || h.y > cameraY + canvas.height + 30) continue;

    let shakeX = 0;
    if (h.crumbleTimer > 0) {
      shakeX = (Math.random() - 0.5) * 4;
    }

    if (h.type === "gold") {
      ctx.fillStyle = "#facc15";
      ctx.fillRect(Math.round(h.x - 16), Math.round(h.y - 8), 32, 14);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(Math.round(h.x - 12), Math.round(h.y - 6), 24, 4);
    } else if (h.type === "crumble") {
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(Math.round(h.x - 15 + shakeX), Math.round(h.y - 7), 30, 12);
      ctx.fillStyle = "#64748b";
      ctx.fillRect(Math.round(h.x - 4 + shakeX), Math.round(h.y - 5), 3, 8);
    } else {
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(Math.round(h.x - 15), Math.round(h.y - 7), 30, 12);
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(Math.round(h.x - 12), Math.round(h.y - 6), 24, 4);
    }
  }

  // お邪魔鳥の描画
  const birdSprite = Math.floor(frameTick / 10) % 2 === 0 ? BIRD_A : BIRD_B;
  for (const b of birds) {
    if (b.y < cameraY - 30 || b.y > cameraY + canvas.height + 30) continue;
    drawPixels(birdSprite, BIRD_PALETTE, b.x, b.y, 2, b.vx < 0);
  }

  // 猫クライマーの描画
  const sprite = climber.grabbedHold ? CLIMBER_GRAB : CLIMBER_JUMP;
  drawPixels(sprite, CLIMBER_PALETTE, climber.x - 14, climber.y - 16, 2, climber.facingLeft);
// パーティクル描画
for (const pt of particles) {
ctx.fillStyle = pt.color;
ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 3, 3);
}
ctx.restore();
// 画面下部の吹雪エフェクト
const grad = ctx.createLinearGradient(0, canvas.height - 45, 0, canvas.height);
grad.addColorStop(0, "rgba(255, 255, 255, 0)");
grad.addColorStop(1, "rgba(224, 242, 254, 0.55)");
ctx.fillStyle = grad;
ctx.fillRect(0, canvas.height - 45, canvas.width, 45);
}
function loop(now) {
const dt = Math.min(2.5, (now - lastTime) / 16.67);
lastTime = now;
update(dt);
draw();
requestAnimationFrame(loop);
}
generateCourse();
requestAnimationFrame(loop);
