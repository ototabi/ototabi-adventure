// === 1. キャンバス＆HUD設定 ===
const canvas = document.getElementById("climb-canvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const hudTimer = document.getElementById("hud-timer");
const hudHeight = document.getElementById("hud-height");
const ruleModal = document.getElementById("rule-modal");
const modalMainTitle = document.getElementById("modal-main-title");
const okBtn = document.getElementById("ok-btn");
const pauseBtn = document.getElementById("pause-btn");

// === 2. レトロ効果音（Web Audio API） ===
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(f1, f2, dur, type = "square", vol = 0.13) {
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

function sfxJump() { playTone(260, 560, 0.12, "square", 0.13); }
function sfxGrab() { playTone(440, 620, 0.08, "triangle", 0.16); }
function sfxSnowHit() { playTone(160, 60, 0.24, "sawtooth", 0.18); }
function sfxClear() {
  const notes = new Array(523.25, 659.25, 783.99, 1046.50);
  notes.forEach((f, i) => setTimeout(() => playTone(f, null, 0.18, "triangle", 0.16), i * 100));
}

// === 3. 三毛猫クライマーのドット絵データ ===
function drawGridToCtx(targetCtx, grid, palette, x, y, px = 2, flipX = false) {
  const rows = grid.length;
  const cols = grid.at(0).length;
  for (let r = 0; r < rows; r++) {
    const rowStr = grid.at(r);
    for (let c = 0; c < cols; c++) {
      const ch = rowStr.at(c);
      if (ch === "." || !palette[ch]) continue;
      targetCtx.fillStyle = palette[ch];
      const drawC = flipX ? (cols - 1 - c) : c;
      targetCtx.fillRect(Math.round(x + drawC * px), Math.round(y + r * px), px, px);
    }
  }
}

// 三毛猫パレット（茶色ブチ・黒ブチ・白毛・赤いスカーフ・青いズボン・黄色い瞳）
const CALICO_PAL = {
  O: "#d97724", // 茶色の三毛模様
  K: "#261c16", // 黒い三毛模様・輪郭
  W: "#fff8eb", // 白い毛並み
  R: "#dc2626", // 赤いスカーフ
  B: "#2563eb", // 青いオーバーオール
  Y: "#facc15"  // 黄色い目
};

// 正面立ちポーズ（16x18）
const CAT_STAND = new Array(
  "..OO........KK..",
  ".OOOO......KKKK.",
  ".OOWOO....KKWKK.",
  "OOOWWWWWWWWWKKKK",
  "OOWWWWWWWWWWWKKK",
  "OOWYWWWWWWWWYWKK",
  ".WWWWWWKKWWWWWW.",
  "..WWWWWWWWWWWW..",
  "...RRRRRRRRRR...",
  "..WWRRRRRRRRWW..",
  "WW..BBBBBBBB..WW",
  "WW..BBBBBBBB..WW",
  "....BBBBBBBB....",
  "....BBB..BBB....",
  "....BBB..BBB....",
  "....WW....WW....",
  "................",
  "................"
);

// 壁をぎゅっと掴んでよじ登る背面ポーズ（16x18・しっぽ付き）
const CAT_CLIMB = new Array(
  "WW............WW",
  "WWOO........KKWW",
  ".OOOO......KKKK.",
  "OOOWOOOOOOOOOKKK",
  "OOOOOOOOOOOOOKKK",
  "OOOOOOWWWOOOOKKK",
  ".OOOOOWWWOOOOKK.",
  "..RRRRRRRRRRRR..",
  "...RRRRRRRRRR...",
  "...BBBBBBBBBB...",
  "...BBBBBBBBBB...",
  "..BBBBBBBBBBBB..",
  "..BBB..OO..BBB..",
  "..WW..OOOO..WW..",
  "......OOWW......",
  ".......WW.......",
  "................",
  "................"
);

// ジャンプポーズ（16x18）
const CAT_JUMP = new Array(
  "WW............WW",
  "WWOO........KKWW",
  ".OOOO......KKKK.",
  "OOOWWWWWWWWWKKKK",
  "OOWYWWWWWWWWYWKK",
  ".WWWWWWKKWWWWWW.",
  "..RRRRRRRRRRRR..",
  ".WWRRRRRRRRRRWW.",
  "...BBBBBBBBBB...",
  "...BBBBBBBBBB...",
  "..BBBB....BBBB..",
  "..WW........WW..",
  "....OO..........",
  "....OOWW........",
  "................",
  "................",
  "................",
  "................"
);

// ルール説明カード内のミニ三毛猫アイコンを描画
function renderRuleIcons() {
  const cMove = document.getElementById("icon-move-canvas")?.getContext("2d");
  const cJump = document.getElementById("icon-jump-canvas")?.getContext("2d");
  const cFace = document.getElementById("icon-face-canvas")?.getContext("2d");

  if (cMove) {
    cMove.imageSmoothingEnabled = false;
    drawGridToCtx(cMove, CAT_STAND, CALICO_PAL, 8, 6, 3);
  }
  if (cJump) {
    cJump.imageSmoothingEnabled = false;
    drawGridToCtx(cJump, CAT_JUMP, CALICO_PAL, 8, 6, 3);
  }
  if (cFace) {
    cFace.imageSmoothingEnabled = false;
    drawGridToCtx(cFace, CAT_STAND.slice(0, 8), CALICO_PAL, 0, 4, 2);
  }
}
renderRuleIcons();

// === 4. 86m岩壁コース生成（ピンクホールド・青ホールド・草足場・雪玉） ===
const GOAL_METERS = 86;
const PX_PER_METER = 26; // 86m = 2236px
const START_Y = 230;
const GOAL_Y = START_Y - GOAL_METERS * PX_PER_METER;

let holds = new Array();
let grassLedges = new Array();
let snowballs = new Array();
let snowTrails = new Array();

function buildMountainCourse() {
  holds = new Array();
  grassLedges = new Array();
  snowballs = new Array();
  snowTrails = new Array();

  // 1. スタート地点の大きな草足場（2枚目画像再現）
  grassLedges.push({ x: 185, y: 205, w: 110, h: 72 });

  // 2. 途中の休憩用草足場（3枚目画像再現：20m・45m・68m付近）
  grassLedges.push({ x: 190, y: START_Y - 20 * PX_PER_METER, w: 100, h: 68 });
  grassLedges.push({ x: 135, y: START_Y - 45 * PX_PER_METER, w: 100, h: 68 });
  grassLedges.push({ x: 245, y: START_Y - 68 * PX_PER_METER, w: 100, h: 68 });

  // 3. 頂上のゴール草広場（86m地点）
  grassLedges.push({ x: 140, y: GOAL_Y - 10, w: 200, h: 80 });

  // 4. 壁の宝石ホールド（ピンク＝通常、青＝左右に動くホールド）を頂上まで配置
  let curY = 165;
  let curX = 240;

  while (curY > GOAL_Y + 35) {
    // 休憩足場のすぐ上にも掴みやすいホールドを配置
    const stepY = 38 + Math.random() * 16;
    curY -= stepY;

    const shift = (Math.random() - 0.5) * 140;
    curX = Math.max(70, Math.min(410, curX + shift));

    const isBlue = Math.random() < 0.25;
    holds.push({
      x: curX,
      y: curY,
      baseX: curX,
      type: isBlue ? "blue" : "pink",
      phase: Math.random() * Math.PI * 2,
      moveRange: isBlue ? 36 : 0
    });
  }
}

// === 5. ゲーム状態＆操作（方向キー＋スペース／iPad十字キー＋JUMP） ===
let state = "rule"; // "rule" | "playing" | "paused" | "clear" | "gameover"
let remainTime = 90.0; // 1:30（90秒）カウントダウン
let lastTimestamp = performance.now();
let tick = 0;

const cat = {
  x: 240,
  y: 230,
  vx: 0,
  vy: 0,
  grabbedHold: null,
  onGrass: true,
  facingLeft: false,
  stunTimer: 0
};

let cameraY = 0;
let snowSpawnTimer = 0;

const input = { up: false, down: false, left: false, right: false };

function doJumpOrGrab() {
  if (state !== "playing") return;
  if (cat.stunTimer > 0) return;

  // 1. すでにホールドを掴んでいる or 草足場に立っている → ジャンプ！
  if (cat.grabbedHold || cat.onGrass) {
    cat.grabbedHold = null;
    cat.onGrass = false;
    cat.vy = -7.6;
    if (input.left) cat.vx = -3.4;
    else if (input.right) cat.vx = 3.4;
    else cat.vx = 0;
    sfxJump();
    return;
  }

  // 2. 空中にいるときにスペース/JUMPを押した → 近くのホールドを「ぎゅっと掴む」！
  tryGrabNearestHold();
}

function tryGrabNearestHold() {
  for (const h of holds) {
    const dx = Math.abs(cat.x - h.x);
    const dy = Math.abs((cat.y - 14) - h.y);
    if (dx < 24 && dy < 24) {
      cat.grabbedHold = h;
      cat.x = h.x;
      cat.y = h.y + 14;
      cat.vx = 0;
      cat.vy = 0;
      sfxGrab();
      return true;
    }
  }
  return false;
}

// キーボード入力
window.addEventListener("keydown", (e) => {
  if (state === "rule" || state === "clear" || state === "gameover") {
    if (e.key === "Enter" || e.code === "Space") {
      e.preventDefault();
      okBtn.click();
    }
    return;
  }
  if (e.key === "ArrowUp" || e.key === "KeyW") input.up = true;
  if (e.key === "ArrowDown" || e.key === "KeyS") input.down = true;
  if (e.key === "ArrowLeft" || e.key === "KeyA") { input.left = true; cat.facingLeft = true; }
  if (e.key === "ArrowRight" || e.key === "KeyD") { input.right = true; cat.facingLeft = false; }
  if (e.code === "Space") {
    e.preventDefault();
    doJumpOrGrab();
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp" || e.key === "KeyW") input.up = false;
  if (e.key === "ArrowDown" || e.key === "KeyS") input.down = false;
  if (e.key === "ArrowLeft" || e.key === "KeyA") input.left = false;
  if (e.key === "ArrowRight" || e.key === "KeyD") input.right = false;
});

// iPad用タッチボタン紐付け
function bindTouch(id, key) {
  const el = document.getElementById(id);
  if (!el) return;
  const down = (e) => {
    e.preventDefault();
    input[key] = true;
    if (key === "left") cat.facingLeft = true;
    if (key === "right") cat.facingLeft = false;
    el.classList.add("pressed");
  };
  const up = (e) => {
    e.preventDefault();
    input[key] = false;
    el.classList.remove("pressed");
  };
  el.addEventListener("touchstart", down, { passive: false });
  el.addEventListener("touchend", up, { passive: false });
  el.addEventListener("mousedown", down);
  el.addEventListener("mouseup", up);
  el.addEventListener("mouseleave", up);
}
bindTouch("pad-up", "up");
bindTouch("pad-down", "down");
bindTouch("pad-left", "left");
bindTouch("pad-right", "right");

const padJump = document.getElementById("pad-jump");
if (padJump) {
  padJump.addEventListener("touchstart", (e) => { e.preventDefault(); padJump.classList.add("pressed"); doJumpOrGrab(); }, { passive: false });
  padJump.addEventListener("touchend", (e) => { e.preventDefault(); padJump.classList.remove("pressed"); }, { passive: false });
  padJump.addEventListener("mousedown", () => { padJump.classList.add("pressed"); doJumpOrGrab(); });
  padJump.addEventListener("mouseup", () => { padJump.classList.remove("pressed"); });
}

// 一時停止ボタン
pauseBtn.addEventListener("click", () => {
  if (state === "playing") {
    state = "paused";
    pauseBtn.textContent = "▶";
  } else if (state === "paused") {
    state = "playing";
    lastTimestamp = performance.now();
    pauseBtn.textContent = "❚❚";
  }
});

// OKボタン（ゲーム開始・リトライ）
okBtn.addEventListener("click", () => {
  if (audioCtx.state === "suspended") audioCtx.resume();
  buildMountainCourse();
  cat.x = 240;
  cat.y = 230;
  cat.vx = 0;
  cat.vy = 0;
  cat.grabbedHold = null;
  cat.onGrass = true;
  cat.stunTimer = 0;
  remainTime = 90.0;
  cameraY = 0;
  state = "playing";
  pauseBtn.textContent = "❚❚";
  ruleModal.classList.add("hidden");
});

function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const min = Math.floor(s / 60);
  const rem = s % 60;
  return `${min}:${rem < 10 ? "0" : ""}${rem}`;
}

// === 6. メイン物理＆更新ループ ===
function update(dt) {
  tick++;
  if (state !== "playing") return;

  remainTime -= dt / 60;
  hudTimer.textContent = formatClock(remainTime);
  if (remainTime <= 0) {
    state = "gameover";
    modalMainTitle.textContent = "タイムアップ！";
    ruleModal.classList.remove("hidden");
    return;
  }

  if (cat.stunTimer > 0) cat.stunTimer -= dt;

  // 青いホールドの左右移動
  for (const h of holds) {
    if (h.type === "blue") {
      h.x = h.baseX + Math.sin(tick * 0.035 + h.phase) * h.moveRange;
    }
  }

  // 状態ごとの移動処理
  if (cat.grabbedHold) {
    // ぎゅっと掴んでいる状態：ホールドと一緒に動き、上下左右で体を少し傾ける
    cat.x = cat.grabbedHold.x + (input.right ? 4 : input.left ? -4 : 0);
    cat.y = cat.grabbedHold.y + 14 + (input.down ? 4 : input.up ? -4 : 0);
    cat.vx = 0;
    cat.vy = 0;
  } else if (cat.onGrass) {
    // 草足場の上を歩いている状態
    const walkSpd = 2.6;
    if (input.left) cat.x -= walkSpd * dt;
    if (input.right) cat.x += walkSpd * dt;
    if (input.up) cat.y -= walkSpd * 0.8 * dt;
    if (input.down) cat.y += walkSpd * 0.8 * dt;

    // 今の草足場から踏み外したかチェック
    const standing = grassLedges.find(g =>
      cat.x >= g.x + 6 && cat.x <= g.x + g.w - 6 &&
      cat.y >= g.y + 4 && cat.y <= g.y + g.h - 4
    );
    if (!standing) {
      cat.onGrass = false;
      cat.vy = 0;
    }
  } else {
    // ジャンプ・落下中の空中移動
    if (input.left) cat.vx = Math.max(-3.6, cat.vx - 0.25 * dt);
    if (input.right) cat.vx = Math.min(3.6, cat.vx + 0.25 * dt);

    cat.vy += 0.34 * dt; // 重力
    if (cat.vy > 7.5) cat.vy = 7.5;

    cat.x += cat.vx * dt;
    cat.y += cat.vy * dt;

    cat.x = Math.max(28, Math.min(canvas.width - 28, cat.x));

    // 下降中（vy >= 0）にホールドや草足場に重なったら自動で「ぎゅっと掴む / 着地する」
    if (cat.vy >= 0 && cat.stunTimer <= 0) {
      if (tryGrabNearestHold()) {
        // ホールドを掴んだ
      } else {
        for (const g of grassLedges) {
          if (
            cat.x >= g.x + 6 && cat.x <= g.x + g.w - 6 &&
            cat.y >= g.y + 6 && cat.y <= g.y + g.h - 6
          ) {
            cat.onGrass = true;
            cat.vx = 0;
            cat.vy = 0;
            sfxGrab();
            break;
          }
        }
      }
    }
  }

  // 海面（スタート下）まで落ちたらスタート地点に復帰
  if (cat.y > 265) {
    cat.x = 240;
    cat.y = 230;
    cat.vx = 0;
    cat.vy = 0;
    cat.grabbedHold = null;
    cat.onGrass = true;
  }

  // 上から転がってくる雪玉の生成と移動（2枚目・3枚目再現）
  snowSpawnTimer -= dt;
  if (snowSpawnTimer <= 0) {
    snowSpawnTimer = 55 + Math.random() * 45;
    snowballs.push({
      x: 50 + Math.random() * 380,
      y: cameraY - 25,
      vy: 2.6 + Math.random() * 1.4,
      r: 13
    });
  }

  for (let i = snowballs.length - 1; i >= 0; i--) {
    const sb = snowballs.at(i);
    sb.y += sb.vy * dt;

    // 白い雪煙の軌跡を残す
    if (tick % 3 === 0) {
      snowTrails.push({
        x: sb.x + (Math.random() - 0.5) * 14,
        y: sb.y - 6,
        alpha: 0.85
      });
    }

    // 三毛猫との当たり判定
    if (cat.stunTimer <= 0) {
      const dist = Math.hypot(cat.x - sb.x, (cat.y - 12) - sb.y);
      if (dist < sb.r + 10) {
        cat.grabbedHold = null;
        cat.onGrass = false;
        cat.stunTimer = 32;
        cat.vy = 2.8;
        sfxSnowHit();
      }
    }

    if (sb.y > cameraY + canvas.height + 40) {
      snowballs.splice(i, 1);
    }
  }

  for (let i = snowTrails.length - 1; i >= 0; i--) {
    const tr = snowTrails.at(i);
    tr.alpha -= 0.025 * dt;
    if (tr.alpha <= 0) snowTrails.splice(i, 1);
  }

  // カメラ追従（三毛猫を画面中央やや下に保つ）
  const targetCamY = Math.min(0, cat.y - 190);
  cameraY += (targetCamY - cameraY) * 0.12;

  // 標高更新（0m 〜 86m）
  const currentMeters = Math.max(0, Math.min(GOAL_METERS, Math.floor((START_Y - cat.y) / PX_PER_METER)));
  hudHeight.textContent = `${currentMeters} m / ${GOAL_METERS} m`;

  // 86m頂上ゴール到達！
  if (currentMeters >= GOAL_METERS && cat.onGrass) {
    sfxClear();
    state = "clear";
    const clearSec = (90 - remainTime).toFixed(1);
    modalMainTitle.textContent = `登頂成功！（タイム: ${clearSec}秒）`;
    okBtn.textContent = "もう一度登る";
    ruleModal.classList.remove("hidden");
  }
}

// === 7. レトロピクセル岩壁・草足場・宝石ホールド描画 ===
function draw() {
  ctx.save();
  ctx.translate(0, -Math.round(cameraY));

  // 1. 茶色い切り立った岩壁背景（縦の岩肌テクスチャ再現）
  const topY = Math.floor(cameraY) - 40;
  const viewH = canvas.height + 80;
  ctx.fillStyle = "#8c6d53";
  ctx.fillRect(0, topY, canvas.width, viewH);

  // 岩肌の縦筋と陰影
  for (let rx = 0; rx < canvas.width; rx += 16) {
    ctx.fillStyle = (rx / 16) % 2 === 0 ? "#7a5c43" : "#9c7c61";
    ctx.fillRect(rx, topY, 8, viewH);
    ctx.fillStyle = "#5c432e";
    ctx.fillRect(rx + 6, topY, 2, viewH);
  }

  // 2. 下部の青い海（2枚目再現）
  ctx.fillStyle = "#467599";
  ctx.fillRect(0, 235, canvas.width, 120);
  ctx.fillStyle = "#7ea8be";
  for (let wy = 242; wy < 340; wy += 12) {
    for (let wx = (wy % 24 === 0 ? 8 : 20); wx < canvas.width; wx += 32) {
      ctx.fillRect(wx, wy, 10, 3);
    }
  }

  // 3. 草の生えた休憩足場（2枚目・3枚目再現）
  for (const g of grassLedges) {
    // 崖の側面（茶色い岩の厚み）
    ctx.fillStyle = "#5c432e";
    ctx.fillRect(g.x, g.y + g.h - 10, g.w, 14);
    ctx.fillStyle = "#a38264";
    for (let sx = g.x + 4; sx < g.x + g.w - 4; sx += 8) {
      ctx.fillRect(sx, g.y + g.h - 8, 4, 10);
    }
    // 緑の芝生上面
    ctx.fillStyle = "#6a994e";
    ctx.fillRect(g.x, g.y, g.w, g.h - 10);
    ctx.fillStyle = "#a7c957";
    for (let gx = g.x + 4; gx < g.x + g.w - 6; gx += 10) {
      for (let gy = g.y + 4; gy < g.y + g.h - 14; gy += 10) {
        ctx.fillRect(gx, gy, 3, 4);
      }
    }
  }

  // 頂上のゴールフラッグ（86m地点）
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(238, GOAL_Y - 38, 3, 36);
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(241, GOAL_Y - 36, 22, 14);

  // 4. 壁の宝石ホールド（ピンク＆青）
  for (const h of holds) {
    if (h.y < cameraY - 30 || h.y > cameraY + canvas.height + 30) continue;
    const hx = Math.round(h.x);
    const hy = Math.round(h.y);

    // 影
    ctx.fillStyle = "#3b2818";
    ctx.fillRect(hx - 6, hy - 5, 12, 11);

    if (h.type === "blue") {
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(hx - 6, hy - 6, 12, 9);
      ctx.fillStyle = "#60a5fa";
      ctx.fillRect(hx - 4, hy - 5, 8, 5);
    } else {
      ctx.fillStyle = "#be185d";
      ctx.fillRect(hx - 6, hy - 6, 12, 9);
      ctx.fillStyle = "#f472b6";
      ctx.fillRect(hx - 4, hy - 5, 8, 5);
    }
    // 中央のキラッとしたハイライト
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(hx - 2, hy - 3, 3, 3);
  }

  // 5. 雪玉の白い軌跡＆転がる雪玉
  for (const tr of snowTrails) {
    ctx.fillStyle = `rgba(255, 255, 255, ${tr.alpha})`;
    ctx.fillRect(Math.round(tr.x), Math.round(tr.y), 3, 3);
  }

  for (const sb of snowballs) {
    const sx = Math.round(sb.x);
    const sy = Math.round(sb.y);
    ctx.fillStyle = "#bae6fd";
    ctx.beginPath();
    ctx.arc(sx, sy, sb.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(sx - 2, sy - 2, sb.r - 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // 6. 三毛猫クライマー（点滅無敵対応）
  if (cat.stunTimer <= 0 || Math.floor(tick / 3) % 2 === 0) {
    let sprite = CAT_STAND;
    if (cat.grabbedHold) sprite = CAT_CLIMB;
    else if (!cat.onGrass) sprite = CAT_JUMP;

    drawGridToCtx(ctx, sprite, CALICO_PALETTE, cat.x - 16, cat.y - 32, 2, cat.facingLeft);
  }

  ctx.restore();
}

function loop(now) {
  const dt = Math.min(2.5, (now - lastTimestamp) / 16.67);
  lastTimestamp = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

buildMountainCourse();
requestAnimationFrame(loop);
