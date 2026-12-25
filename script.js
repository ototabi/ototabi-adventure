// === 1. 設定・定数 ===
const CORRECT_PASS = "5zn9x4";
const AUTH_KEY = "pop_typing_unlocked_v2";
const DATA_KEY = "pop_typing_save_v3";
const GAME_TIME = 60;
const RING_CIRCUMFERENCE = 289;

const WORD_RANKS = {
  rank1: new Array(
    { jp: "国", kana: "くに" }, { jp: "空", kana: "そら" }, { jp: "海", kana: "うみ" },
    { jp: "星", kana: "ほし" }, { jp: "風", kana: "かぜ" }, { jp: "雲", kana: "くも" },
    { jp: "森", kana: "もり" }, { jp: "川", kana: "かわ" }, { jp: "山", kana: "やま" },
    { jp: "雪", kana: "ゆき" }, { jp: "花", kana: "はな" }, { jp: "鳥", kana: "とり" },
    { jp: "猫", kana: "ねこ" }, { jp: "犬", kana: "いぬ" }, { jp: "寿司", kana: "すし" },
    { jp: "お茶", kana: "おちゃ" }, { jp: "パン", kana: "ぱん" }, { jp: "時計", kana: "とけい" },
    { jp: "未来", kana: "みらい" }, { jp: "虹", kana: "にじ" }
  ),
  rank2: new Array(
    { jp: "新幹線", kana: "しんかんせん" }, { jp: "図書館", kana: "としょかん" },
    { jp: "アナゴ", kana: "あなご" }, { jp: "眠り姫", kana: "ねむりひめ" },
    { jp: "遊園地", kana: "ゆうえんち" }, { jp: "水族館", kana: "すいぞくかん" },
    { jp: "天の川", kana: "あまのがわ" }, { jp: "流れ星", kana: "ながれぼし" },
    { jp: "放課後", kana: "ほうかご" }, { jp: "夏休み", kana: "なつやすみ" },
    { jp: "修学旅行", kana: "しゅうがくりょこう" }, { jp: "文化祭", kana: "ぶんかさい" },
    { jp: "運動会", kana: "うんどうかい" }, { jp: "お弁当", kana: "おべんとう" },
    { jp: "おにぎり", kana: "おにぎり" }, { jp: "焼きそば", kana: "やきそば" },
    { jp: "たこ焼き", kana: "たこやき" }, { jp: "カレーライス", kana: "かれーらいす" },
    { jp: "オムライス", kana: "おむらいす" }, { jp: "ハンバーグ", kana: "はんばーぐ" }
  ),
  rank3: new Array(
    { jp: "ポップコーン", kana: "ぽっぷこーん" }, { jp: "キャラメル味", kana: "きゃらめるあじ" },
    { jp: "チョコレート", kana: "ちょこれーと" }, { jp: "スマートフォン", kana: "すまーとふぉん" },
    { jp: "宇宙飛行士", kana: "うちゅうひこうし" }, { jp: "天体観測", kana: "てんたいかんそく" },
    { jp: "日本列島", kana: "にほんれっとう" }, { jp: "集中力", kana: "しゅうちゅうりょく" },
    { jp: "電光石火", kana: "でんこうせっか" }, { jp: "一石二鳥", kana: "いっせきにちょう" },
    { jp: "一期一会", kana: "いちごいちえ" }, { jp: "全力疾走", kana: "ぜんりょくしっそう" },
    { jp: "完全燃焼", kana: "かんぜんねんしょう" }, { jp: "百発百中", kana: "ひゃっぱつひゃくちゅう" },
    { jp: "明鏡止水", kana: "めいきょうしすい" }, { jp: "自由自在", kana: "じゆうじざい" },
    { jp: "冒険の旅", kana: "ぼうけんのたび" }, { jp: "秘密基地", kana: "ひみつきち" },
    { jp: "タイムマシン", kana: "たいむましん" }, { jp: "ジェットコースター", kana: "じぇっとこーすたー" }
  ),
  rank4: new Array(
    { jp: "晴天の霹靂", kana: "せいてんのへきれき" }, { jp: "プログラミング", kana: "ぷろぐらみんぐ" },
    { jp: "冒険の始まり！", kana: "ぼうけんのはじまり！" }, { jp: "100点満点！", kana: "100てんまんてん！" },
    { jp: "本当ですか？", kana: "ほんとうですか？" }, { jp: "弱肉強食の世界", kana: "じゃくにくきょうしょくのせかい" },
    { jp: "起死回生の一撃", kana: "きしかいせいのいちげき" }, { jp: "森羅万象の謎", kana: "しんらばんしょうのなぞ" },
    { jp: "四面楚歌の状態", kana: "しめんそかのじょうたい" }, { jp: "温故知新の精神", kana: "おんこちしんのせいしん" },
    { jp: "前人未到の記録", kana: "ぜんじんみとうのきろく" }, { jp: "天真爛漫な笑顔", kana: "てんしんらんまんなえがお" },
    { jp: "完全無欠のヒーロー", kana: "かんぜんむけつのひーろー" }, { jp: "高速タイピング練習", kana: "こうそくたいぴんぐれんしゅう" },
    { jp: "ポップコーン召喚術", kana: "ぽっぷこーんしょうかんじゅつ" }, { jp: "夏の大三角形", kana: "なつのだいさんかくけい" },
    { jp: "世界一周旅行！", kana: "せかいいっしゅうりょこう！" }, { jp: "3、2、1、スタート！", kana: "3、2、1、すたーと！" },
    { jp: "知識は力なり", kana: "ちしきはちからなり" }, { jp: "継続は力なり！", kana: "けいぞくはちからなり！" }
  ),
  rank5: new Array(
    { jp: "東京特許許可局局長", kana: "とうきょうとっきょきょかきょくきょくちょう" },
    { jp: "生麦生米生卵！", kana: "なまむぎなまごめなまたまご！" },
    { jp: "すもももももももものうち", kana: "すもももももももものうち" },
    { jp: "隣の客はよく柿食う客だ", kana: "となりのきゃくはよくかきくうきゃくだ" },
    { jp: "伝説のポップコーンマスター！", kana: "でんせつのぽっぷこーんますたー！" },
    { jp: "光陰矢の如し、一瞬を大切に", kana: "こういんやのごとし、いっしゅんをたいせつに" },
    { jp: "千里の道も一歩から始まる", kana: "せんりのみちもいっぽからはじまる" },
    { jp: "雨降って地固まるというけれど？", kana: "あめふってじかたまるというけれど？" },
    { jp: "虎穴に入らずんば虎子を得ず", kana: "こけつにいらずんばこじをえず" },
    { jp: "七転び八起きでハイスコア更新！", kana: "ななころびやおきではいすこあこうしん！" },
    { jp: "最高記録を目指して突き進め！", kana: "さいこうきろくをめざしてつきすすめ！" },
    { jp: "不可能を可能にする指さばき", kana: "ふかのうをかのうにするゆびさばき" },
    { jp: "銀河の果てまでポップコーン！", kana: "ぎんがのはてまでぽっぷこーん！" },
    { jp: "百聞は一見に如かずと言うよね", kana: "ひゃくぶんはいっけんにしかずというよね" },
    { jp: "電光石火のスピードで駆け抜けろ！", kana: "でんこうせっかのすぴーどでかけぬけろ！" },
    { jp: "塵も積もれば山となる100万粒！", kana: "ちりもつもればやまとなる100まんつぶ！" },
    { jp: "油断大敵！最後まで気を抜くな", kana: "ゆだんたいてき！さいごまできをぬくな" },
    { jp: "勝利の女神は君に微笑んでいる？", kana: "しょうりのめがみはきみにほほえんでいる？" },
    { jp: "圧倒的な集中力で限界突破！", kana: "あっとうてきなしゅうちゅうりょくでげんかいとっぱ！" },
    { jp: "君こそが真のタイピング王だ！", kana: "きみこそがしんのたいぴんぐおうだ！" }
  )
};

const SKINS = new Array(
  { id: "salt", name: "塩", req: 0, textColor: "#ffffff", c1: "#ffffff", c2: "#f3e5ab", core: "#d4a359" },
  { id: "caramel", name: "キャラメル", req: 10000, textColor: "#f4a460", c1: "#e69d5c", c2: "#b86523", core: "#69320a" },
  { id: "strawberry", name: "ストロベリー", req: 50000, textColor: "#f48fb1", c1: "#ffd6e0", c2: "#f48fb1", core: "#c2185b" },
  { id: "matcha", name: "抹茶", req: 200000, textColor: "#9ccc65", c1: "#dcedc8", c2: "#8bc34a", core: "#4b830d" },
  { id: "kouhaku", name: "紅白", req: 500000, textColor: "#ff6b6b", c1: "#ffffff", c2: "#ff6b6b", core: "#c62828" },
  { id: "rainbow", name: "レインボー", req: 1000000, textColor: "#80deea", c1: "#fff59d", c2: "#80deea", core: "#ab47bc" },
  { id: "random", name: "ランダム", req: 1000000, allUnlock: true, textColor: "#ffffff", c1: "#ffffff", c2: "#f3e5ab", core: "#d4a359" }
);

// 本家23種類の称号ランク（画像と同じ配置・カラー・ゾロ目特別枠）
const RANKS = new Array(
  { id: "r1", min: 1, title: "はじめの一粒", tier: "tier-white", col: "right" },
  { id: "r2", min: 2, title: "新人ポップコーン使い", tier: "tier-green", col: "left" },
  { id: "r500", min: 500, title: "見習いポップコーン使い", tier: "tier-yellow", col: "right" },
  { id: "r777", exact: 777, title: "ラッキー☆ルーキー", tier: "tier-white", col: "left" },
  { id: "r1000", min: 1000, title: "初級ポップコーン使い", tier: "tier-orange", col: "right" },
  { id: "r1500", min: 1500, title: "中級ポップコーン使い", tier: "tier-green", col: "left" },
  { id: "r2000", min: 2000, title: "上級ポップコーン使い", tier: "tier-red", col: "right" },
  { id: "r3000", min: 3000, title: "特級ポップコーン使い", tier: "tier-blue", col: "left" },
  { id: "r4000", min: 4000, title: "ポップコーンマスター", tier: "tier-master", col: "right" },
  { id: "r5000", min: 5000, title: "純白のポップコーンマスター", tier: "tier-whiteflare", col: "left" },
  { id: "r6000", min: 6000, title: "烈火のポップコーンマスター", tier: "tier-fire", col: "right" },
  { id: "r7000", min: 7000, title: "疾風のポップコーンマスター", tier: "tier-wind", col: "left" },
  { id: "r7777", exact: 7777, title: "奇跡のポップコーンマスター", tier: "tier-miracle", col: "right" },
  { id: "r8000", min: 8000, title: "灼熱のポップコーンマスター", tier: "tier-blaze", col: "left" },
  { id: "r9000", min: 9000, title: "閃光のポップコーンマスター", tier: "tier-flash", col: "right" },
  { id: "r11000", min: 11000, title: "爆轟のポップコーンマスター", tier: "tier-explosion", col: "left" },
  { id: "r13000", min: 13000, title: "紫電のポップコーンマスター", tier: "tier-thunder", col: "right" },
  { id: "r16000", min: 16000, title: "獄炎のポップコーンマスター", tier: "tier-hellfire", col: "left" },
  { id: "r20000", min: 20000, title: "伝説のポップコーンマスター", tier: "tier-legend", col: "right" },
  { id: "r25000", min: 25000, title: "スーパーポップコーンマスター", tier: "tier-super", col: "left" },
  { id: "r32000", min: 32000, title: "真・スーパーポップコーンマスター", tier: "tier-shin", col: "right" },
  { id: "r40000", min: 40000, title: "極・スーパーポップコーンマスター", tier: "tier-kiwami", col: "left" },
  { id: "r50000", min: 50000, title: "† トウモロコシを滅する者 †", tier: "tier-destroyer", col: "top" }
);


let saveData = JSON.parse(localStorage.getItem(DATA_KEY)) || {
  highScore: 0, playCount: 0, totalPopped: 0, skin: "salt", sound: true, showRomaji: true
};
function persistData() { localStorage.setItem(DATA_KEY, JSON.stringify(saveData)); }
// === 2. 効果音 ===
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playPopSound(level) {
  if (!saveData.sound) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  const baseFreq = 440 + level * 40;
  osc.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.75, audioCtx.currentTime + 0.07);
  gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.07);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.07);
}

function playLevelUpSound() {
  if (!saveData.sound) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  new Array(587.33, 880).forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    const t = audioCtx.currentTime + i * 0.06;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.18);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.18);
  });
}

function playMissSound() {
  if (!saveData.sound) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(145, audioCtx.currentTime);
  osc.frequency.linearRampToValueAtTime(95, audioCtx.currentTime + 0.11);
  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.11);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.11);
}

const customHighScoreAudio = new Audio("sounds/highscore.wav");

function playHighScoreSound() {
  if (!saveData.sound) return;
  customHighScoreAudio.currentTime = 0;
  customHighScoreAudio.play().catch(() => {
    // 音声ファイルが未アップロードの場合は内蔵の祝福音を鳴らす
    playFinishSound();
    function playStartScaleSound() {
  if (!saveData.sound) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  // ド・レ・ミ・ファ・ソ・ラ・シ・ド（C5〜C6）
  const scaleFreqs = new Array(523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50);
  scaleFreqs.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    const t = audioCtx.currentTime + idx * 0.045;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.14);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.14);
  });
}

  });
}

function triggerHighScoreStars() {
  const stage = document.getElementById("highscore-star-stage");
  if (!stage) return;
  stage.innerHTML = "";
  const colors = new Array("#ff5252", "#ffeb3b", "#40c4ff", "#69f0ae", "#ea80fc", "#ffab40");

  for (let i = 0; i < 12; i++) {
    const star = document.createElement("span");
    star.className = "hs-star";
    star.textContent = "★";
    star.style.color = colors.at(i % colors.length);
    const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
    const dist = 32 + Math.random() * 48;
    star.style.setProperty("--sx", `${Math.cos(angle) * dist}px`);
    star.style.setProperty("--sy", `${Math.sin(angle) * dist * 0.65}px`);
    star.style.animationDelay = `${Math.random() * 0.15}s`;
    stage.appendChild(star);
    setTimeout(() => star.remove(), 1300);
  }
}


// === 3. 完全版ローマ字変換テーブル ===
const KANA_MAP = {
  "あ": new Array("a"), "い": new Array("i"), "う": new Array("u"), "え": new Array("e"), "お": new Array("o"),
  "か": new Array("ka"), "き": new Array("ki"), "く": new Array("ku"), "け": new Array("ke"), "こ": new Array("ko"),
  "さ": new Array("sa"), "し": new Array("si", "shi"), "す": new Array("su"), "せ": new Array("se"), "そ": new Array("so"),
  "た": new Array("ta"), "ち": new Array("ti", "chi"), "つ": new Array("tu", "tsu"), "て": new Array("te"), "と": new Array("to"),
  "な": new Array("na"), "に": new Array("ni"), "ぬ": new Array("nu"), "ね": new Array("ne"), "の": new Array("no"),
  "は": new Array("ha"), "ひ": new Array("hi"), "ふ": new Array("hu", "fu"), "へ": new Array("he"), "ほ": new Array("ho"),
  "ま": new Array("ma"), "み": new Array("mi"), "む": new Array("mu"), "め": new Array("me"), "も": new Array("mo"),
  "や": new Array("ya"), "ゆ": new Array("yu"), "よ": new Array("yo"),
  "ら": new Array("ra"), "り": new Array("ri"), "る": new Array("ru"), "れ": new Array("re"), "ろ": new Array("ro"),
  "わ": new Array("wa"), "を": new Array("wo"), "ん": new Array("nn", "n"),
  "が": new Array("ga"), "ぎ": new Array("gi"), "ぐ": new Array("gu"), "げ": new Array("ge"), "ご": new Array("go"),
  "ざ": new Array("za"), "じ": new Array("zi", "ji"), "ず": new Array("zu"), "ぜ": new Array("ze"), "ぞ": new Array("zo"),
  "だ": new Array("da"), "ぢ": new Array("di"), "づ": new Array("du"), "で": new Array("de"), "ど": new Array("do"),
  "ば": new Array("ba"), "び": new Array("bi"), "ぶ": new Array("bu"), "べ": new Array("be"), "ぼ": new Array("bo"),
  "ぱ": new Array("pa"), "ぴ": new Array("pi"), "ぷ": new Array("pu"), "ぺ": new Array("pe"), "ぽ": new Array("po"),
  "きゃ": new Array("kya"), "きゅ": new Array("kyu"), "きょ": new Array("kyo"),
  "しゃ": new Array("sya", "sha"), "しゅ": new Array("syu", "shu"), "しょ": new Array("syo", "sho"),
  "ちゃ": new Array("tya", "cha"), "ちゅ": new Array("tyu", "chu"), "ちょ": new Array("tyo", "cho"),
  "にゃ": new Array("nya"), "にゅ": new Array("nyu"), "にょ": new Array("nyo"),
  "ひゃ": new Array("hya"), "ひゅ": new Array("hyu"), "ひょ": new Array("hyo"),
  "みゃ": new Array("mya"), "みゅ": new Array("myu"), "みょ": new Array("myo"),
  "りゃ": new Array("rya"), "りゅ": new Array("ryu"), "りょ": new Array("ryo"),
  "ぎゃ": new Array("gya"), "ぎゅ": new Array("gyu"), "ぎょ": new Array("gyo"),
  "じゃ": new Array("zya", "ja", "jya"), "じゅ": new Array("zyu", "ju", "jyu"), "じょ": new Array("zyo", "jo", "jyo"),
  "びゃ": new Array("bya"), "びゅ": new Array("byu"), "びょ": new Array("byo"),
  "ぴゃ": new Array("pya"), "ぴゅ": new Array("pyu"), "ぴょ": new Array("pyo"),
  "しぇ": new Array("she", "sye", "sixe", "shixe"), "ちぇ": new Array("che", "tye", "tixe", "chixe"), "じぇ": new Array("je", "jye", "zye", "jixe", "zixe"),
  "ふぁ": new Array("fa", "huxa", "fula"), "ふぃ": new Array("fi", "huxi", "fuli"), "ふぇ": new Array("fe", "huxe", "fule"), "ふぉ": new Array("fo", "huxo", "fulo"),
  "てぃ": new Array("thi", "texi", "teli"), "でぃ": new Array("dhi", "dexi", "deli"),
  "うぃ": new Array("wi", "uxi", "uli"), "うぇ": new Array("we", "uxe", "ule"), "うぉ": new Array("wo", "uxo", "ulo"),
  "ぁ": new Array("xa", "la"), "ぃ": new Array("xi", "li"), "ぅ": new Array("xu", "lu"), "ぇ": new Array("xe", "le"), "ぉ": new Array("xo", "lo"),
  "ゃ": new Array("xya", "lya"), "ゅ": new Array("xyu", "lyu"), "ょ": new Array("xyo", "lyo"),
  "0": new Array("0"), "1": new Array("1"), "2": new Array("2"), "3": new Array("3"), "4": new Array("4"),
  "5": new Array("5"), "6": new Array("6"), "7": new Array("7"), "8": new Array("8"), "9": new Array("9"),
  "!": new Array("!"), "！": new Array("!"), "?": new Array("?"), "？": new Array("?"),
  "、": new Array(","), "。": new Array("."), "ー": new Array("-")
};

function parseKanaTokens(kanaStr) {
  const tokens = new Array();
  let i = 0;
  while (i < kanaStr.length) {
    const two = kanaStr.slice(i, i + 2);
    if (KANA_MAP[two]) {
      tokens.push({ kana: two, patterns: Array.from(KANA_MAP[two]), currentInput: "" });
      i += 2;
    } else {
      const one = kanaStr.at(i);
      if (one === "っ" && i + 1 < kanaStr.length) {
        const nextTwo = kanaStr.slice(i + 1, i + 3);
        const nextOne = kanaStr.at(i + 1);
        const nextPatterns = KANA_MAP[nextTwo] || KANA_MAP[nextOne] || new Array("x");
        const consonants = Array.from(new Set(nextPatterns.map(p => p.at(0))));
        tokens.push({ kana: "っ", patterns: consonants.concat(new Array("xtu", "ltu")), currentInput: "" });
      } else if (one === "ん") {
        const nextChar = kanaStr.at(i + 1) || "";
        const needDouble = nextChar === "" || "あいうえおなにぬねのやゆよん".includes(nextChar);
        tokens.push({ kana: "ん", patterns: needDouble ? new Array("nn") : new Array("n", "nn"), currentInput: "" });
      } else {
        const base = KANA_MAP[one] || new Array(one);
        tokens.push({ kana: one, patterns: Array.from(base), currentInput: "" });
      }
      i += 1;
    }
  }
  return tokens;
}
// === 4. 写真質感の超リアルポップコーン生成＆煙＆LEVEL UP演出 ===
const canvas = document.getElementById("popcorn-canvas");
const ctx = canvas.getContext("2d");
let particles = new Array();
let smokes = new Array();
let levelUpTexts = new Array();
let levelUpStars = new Array();

// 16進カラーをRGB配列に変換する補助関数
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return new Array((num >> 16) & 255, (num >> 8) & 255, num & 255);
}

function createPhotoPopcornSprite(mode, seedOffset) {
  const size = 80;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const octx = off.getContext("2d");
  const imgData = octx.createImageData(size, size);
  const data = imgData.data;

  const cx = size / 2;
  const cy = size / 2;
  const seed = seedOffset || Math.random() * 100;

  // 中心からのはみ出しを防ぐため、コンパクトに6個の大小の房を配置
  const bumps = new Array();
  const bumpCount = 6;
  for (let i = 0; i < bumpCount; i++) {
    const ang = (Math.PI * 2 * i) / bumpCount + Math.sin(seed + i * 2.3) * 0.45;
    const dist = 6 + Math.abs(Math.cos(seed + i * 1.9)) * 7;
    bumps.push({
      x: cx + Math.cos(ang) * dist,
      y: cy + Math.sin(ang) * dist,
      r: 8 + Math.abs(Math.sin(seed + i * 3.1)) * 4.5
    });
  }
  bumps.push({ x: cx, y: cy, r: 10 });

  const palettes = {
    salt: { hi: "#ffffff", mid: "#fbf5e8", sh: "#e8dac0", hull: "#d4bc94" },
    caramel: { hi: "#fad09e", mid: "#de8c45", sh: "#b56224", hull: "#8f4714" },
    strawberry: { hi: "#fff0f6", mid: "#fab6d2", sh: "#e388ae", hull: "#c4628b" },
    matcha: { hi: "#eef7dc", mid: "#b3d678", sh: "#88b04b", hull: "#638a2d" },
    red: { hi: "#ffd9de", mid: "#f26b72", sh: "#cf4249", hull: "#a62b31" }
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // 四角いフチに絶対触れないよう中心からの距離で制限
      const distCenter = Math.hypot(x - cx, y - cy);
      if (distCenter > 33) continue;

      const warpX = Math.sin(y * 0.32 + seed) * 2.0 + Math.cos(x * 0.42 - seed) * 1.3;
      const warpY = Math.cos(x * 0.32 + seed) * 2.0 + Math.sin(y * 0.42 + seed) * 1.3;
      const wx = x + warpX;
      const wy = y + warpY;

      let field = 0;
      let minCrack = 999;
      let secondMin = 999;

      for (let b = 0; b < bumps.length; b++) {
        const bp = bumps.at(b);
        const dx = wx - bp.x;
        const dy = wy - bp.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < minCrack) {
          secondMin = minCrack;
          minCrack = d;
        } else if (d < secondMin) {
          secondMin = d;
        }
        field += (bp.r * bp.r) / (d * d + 1);
      }

      // 閾値を2.1に上げて、もこもこした輪郭だけをくっきり抽出
      if (field < 2.1) continue;

      let pal = palettes[mode] || palettes.salt;
      if (mode === "kouhaku") {
        pal = (x + warpX * 0.5 < cx) ? palettes.red : palettes.salt;
      }

      const lightDir = ((cx - wx) + (cy - wy)) / 36;
      const crease = Math.min(1, (secondMin - minCrack) / 5.0);
      const grain = (Math.sin(x * 1.7 + y * 2.3 + seed) * 0.5 + 0.5) * 0.18;
      const edgeRim = Math.min(1, (field - 2.1) / 1.5);

      let brightness = 0.54 + lightDir * 0.3 + (crease - 0.5) * 0.4 + grain - 0.08;
      brightness = Math.max(0, Math.min(1, brightness));

      let r, g, b;
      if (mode === "rainbow") {
        const hue = ((x * 3.5 + y * 2.8 + seed * 20) % 360 + 360) % 360;
        const rad = (hue * Math.PI) / 180;
        const baseR = 205 + Math.sin(rad) * 50;
        const baseG = 205 + Math.sin(rad + 2.09) * 50;
        const baseB = 205 + Math.sin(rad + 4.18) * 50;
        const shade = 0.58 + brightness * 0.5;
        r = baseR * shade;
        g = baseG * shade;
        b = baseB * shade;
      } else {
        const cHi = hexToRgb(pal.hi);
        const cMid = hexToRgb(pal.mid);
        const cSh = hexToRgb(pal.sh);
        const cHull = hexToRgb(pal.hull);

        if (edgeRim < 0.1 || (crease < 0.09 && brightness < 0.26)) {
          r = cHull.at(0); g = cHull.at(1); b = cHull.at(2);
        } else if (brightness > 0.56) {
          const t = (brightness - 0.56) / 0.44;
          r = cMid.at(0) + (cHi.at(0) - cMid.at(0)) * t;
          g = cMid.at(1) + (cHi.at(1) - cMid.at(1)) * t;
          b = cMid.at(2) + (cHi.at(2) - cMid.at(2)) * t;
        } else {
          const t = brightness / 0.56;
          r = cSh.at(0) + (cMid.at(0) - cSh.at(0)) * t;
          g = cSh.at(1) + (cMid.at(1) - cSh.at(1)) * t;
          b = cSh.at(2) + (cMid.at(2) - cSh.at(2)) * t;
        }
      }

      const idx = (y * size + x) * 4;
      data[idx] = Math.min(255, Math.max(0, r));
      data[idx + 1] = Math.min(255, Math.max(0, g));
      data[idx + 2] = Math.min(255, Math.max(0, b));
      data[idx + 3] = edgeRim < 0.08 ? Math.floor((edgeRim / 0.08) * 255) : 255;
    }
  }

  octx.putImageData(imgData, 0, 0);

  if (mode === "random_icon") {
    octx.font = "900 28px 'Hiragino Maru Gothic ProN', sans-serif";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = "#222222";
    octx.fillText("?", cx, cy + 2);
  }

  return off;
}

const SPRITE_CACHE = {};
const SKIN_ICON_URLS = {};

function buildSpriteCache() {
  const modes = new Array("salt", "caramel", "strawberry", "matcha", "kouhaku", "rainbow");
  modes.forEach((m, mIdx) => {
    SPRITE_CACHE[m] = new Array();
    for (let v = 0; v < 6; v++) {
      const sprite = createPhotoPopcornSprite(m, mIdx * 10 + v * 3.7 + 1.2);
      SPRITE_CACHE[m].push(sprite);
      if (v === 0) {
        SKIN_ICON_URLS[m] = sprite.toDataURL();
      }
    }
  });
  const randSprite = createPhotoPopcornSprite("random_icon", 5.5);
  SKIN_ICON_URLS["random"] = randSprite.toDataURL();
}
buildSpriteCache();

function getRealisticSprite() {
  let key = saveData.skin;
  if (key === "random") {
    const candidates = new Array("salt", "caramel", "strawberry", "matcha", "kouhaku", "rainbow");
    key = candidates.at(Math.floor(Math.random() * candidates.length));
  }
  const list = SPRITE_CACHE[key] || SPRITE_CACHE.salt;
  return list.at(Math.floor(Math.random() * list.length));
}


function spawnPopcornAndSmoke(level) {
  const count = level;
  const smokeCount = Math.min(2 + Math.floor(level / 8), 6);
  const originX = 70 + Math.random() * 480;
  const originY = 120 + Math.random() * 360;

  for (let s = 0; s < smokeCount; s++) {
    const puffs = new Array();
    for (let p = 0; p < 5; p++) {
      puffs.push({
        ox: (Math.random() - 0.5) * 20,
        oy: (Math.random() - 0.5) * 16,
        r: 7 + Math.random() * 9
      });
    }
    smokes.push({
      x: originX + (Math.random() - 0.5) * 35,
      y: originY + (Math.random() - 0.5) * 25,
      vx: (Math.random() - 0.5) * 2.8,
      vy: -(1.5 + Math.random() * 2.2),
      scale: 0.65,
      alpha: 0.38,
      puffs: puffs
    });
  }

  for (let i = 0; i < count; i++) {
    if (particles.length > 300) particles.shift();
    const px = 60 + Math.random() * 500;
    const py = 100 + Math.random() * 380;
    const depthScale = 0.48 + Math.pow(Math.random(), 1.2) * 0.62;
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
    const speed = (7 + Math.random() * 8) * (0.7 + depthScale * 0.5);
    particles.push({
      x: px,
      y: py,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      scale: depthScale,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.55,
      sprite: getRealisticSprite()
    });
  }
}


function triggerLevelUpEffect() {
  const starX = 662;
  const starY = 138;
  const colors = new Array("#ff5252", "#ffeb3b", "#40c4ff", "#69f0ae", "#ea80fc", "#ffab40");
  const textColor = colors.at(Math.floor(Math.random() * colors.length));

  levelUpTexts.push({
    x: starX - 18,
    y: starY - 12,
    vx: -1.8 + (Math.random() - 0.5) * 1.5,
    vy: -13.5,
    color: textColor
  });

  for (let i = 0; i < 8; i++) {
    const ang = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const spd = 1.6 + Math.random() * 2.2;
    levelUpStars.push({
      x: starX,
      y: starY,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      size: 6 + Math.random() * 4,
      rot: Math.random() * Math.PI,
      alpha: 1.0,
      color: colors.at(i % colors.length)
    });
  }
}

function drawSmallStar(x, y, r, rot, color, alpha) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outerAng = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    const innerAng = outerAng + Math.PI / 5;
    if (i === 0) ctx.moveTo(Math.cos(outerAng) * r, Math.sin(outerAng) * r);
    else ctx.lineTo(Math.cos(outerAng) * r, Math.sin(outerAng) * r);
    ctx.lineTo(Math.cos(innerAng) * (r * 0.45), Math.sin(innerAng) * (r * 0.45));
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}
let lastFrameTime = performance.now();

function updatePhysicsLoop(now) {
  if (!now) now = performance.now();
  // 60fps（約16.67ms）を1.0基準として、120HzのiPadでも同じ速度になるよう補正
  const dt = Math.min(2.5, (now - lastFrameTime) / 16.67);
  lastFrameTime = now;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 1. 煙のアニメーション
  for (let i = smokes.length - 1; i >= 0; i--) {
    const sm = smokes.at(i);
    sm.x += sm.vx * dt;
    sm.y += sm.vy * dt;
    sm.scale += 0.03 * dt;
    sm.alpha -= 0.02 * dt;
    if (sm.alpha <= 0) {
      smokes.splice(i, 1);
      continue;
    }
    sm.puffs.forEach(pf => {
      const rx = sm.x + pf.ox * sm.scale;
      const ry = sm.y + pf.oy * sm.scale;
      const rr = pf.r * sm.scale;
      const grad = ctx.createRadialGradient(rx, ry, rr * 0.1, rx, ry, rr);
      grad.addColorStop(0, `rgba(245, 245, 245, ${sm.alpha})`);
      grad.addColorStop(0.6, `rgba(210, 210, 210, ${sm.alpha * 0.6})`);
      grad.addColorStop(1, "rgba(180, 180, 180, 0)");
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });
  }

  // 2. ポップコーンの落下（重力を 2.15 → 1.35 に緩めて見やすく調整）
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles.at(i);
    p.vy += 0.60 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vRot * dt;

    if (p.y > canvas.height + 60) {
      particles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    const drawSize = 80 * p.scale;
    ctx.drawImage(p.sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    ctx.restore();
  }

  // 3. LEVEL UP! 時の星フェード
  for (let i = levelUpStars.length - 1; i >= 0; i--) {
    const st = levelUpStars.at(i);
    st.x += st.vx * dt;
    st.y += st.vy * dt;
    st.vx *= Math.pow(0.94, dt);
    st.vy *= Math.pow(0.94, dt);
    st.alpha -= 0.025 * dt;
    if (st.alpha <= 0) {
      levelUpStars.splice(i, 1);
      continue;
    }
    drawSmallStar(st.x, st.y, st.size, st.rot, st.color, st.alpha);
  }

  // 4. LEVEL UP! 文字の落下（ポップコーンと同じ重力 1.35）
  for (let i = levelUpTexts.length - 1; i >= 0; i--) {
    const lt = levelUpTexts.at(i);
    lt.vy += 0.60 * dt;
    lt.x += lt.vx * dt;
    lt.y += lt.vy * dt;

    if (lt.y > canvas.height + 60) {
      levelUpTexts.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.font = "bold 17px 'Hiragino Kaku Gothic ProN', 'Yu Gothic', 'Meiryo', sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = lt.color;
    ctx.fillText("LEVEL UP!", lt.x, lt.y);
    ctx.restore();
  }

  requestAnimationFrame(updatePhysicsLoop);
}
requestAnimationFrame(updatePhysicsLoop);

// === 5. 画面要素と認証・モーダル ===
const screens = {
  auth: document.getElementById("auth-screen"),
  title: document.getElementById("title-screen"),
  game: document.getElementById("game-screen"),
  result: document.getElementById("result-screen")
};

let currentScreen = "auth";

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.add("hidden"));
  screens[name].classList.remove("hidden");
  currentScreen = name;
  if (name === "title") updateTitleUI();
}

const passInput = document.getElementById("password-input");
const authError = document.getElementById("auth-error");
const nextBtn = document.getElementById("next-btn");

function initAuth() {
  if (localStorage.getItem(AUTH_KEY) === "true") {
    showScreen("title");
  } else {
    showScreen("auth");
    passInput.focus();
  }
}

function checkPassword() {
  if (passInput.value === CORRECT_PASS) {
    localStorage.setItem(AUTH_KEY, "true");
    authError.textContent = "";
    playLevelUpSound();
    showScreen("title");
  } else {
    playMissSound();
    authError.textContent = "パスワードが違います";
    passInput.value = "";
    passInput.focus();
  }
}

nextBtn.addEventListener("click", checkPassword);
passInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkPassword();
});

const highScoreVal = document.getElementById("high-score-val");
const btnSound = document.getElementById("btn-sound");
const modalOverlay = document.getElementById("modal-overlay");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

function updateTitleUI() {
  highScoreVal.textContent = saveData.highScore.toLocaleString();
  btnSound.textContent = saveData.sound ? "🔊 効果音: ON" : "🔇 効果音: OFF";
}

function openModal(title, htmlContent) {
  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;
  modalOverlay.classList.remove("hidden");
}

document.getElementById("modal-close").addEventListener("click", () => {
  modalOverlay.classList.add("hidden");
});

document.getElementById("reset-score-btn").addEventListener("click", () => {
  if (confirm("ハイスコアを0にリセットしますか？")) {
    saveData.highScore = 0;
    persistData();
    updateTitleUI();
  }
});

document.getElementById("btn-sound").addEventListener("click", () => {
  saveData.sound = !saveData.sound;
  persistData();
  updateTitleUI();
});

document.getElementById("btn-record").addEventListener("click", () => {
  openModal("📄 これまでの記録", `
    <p>ハイスコア: <strong>${saveData.highScore.toLocaleString()} 粒</strong></p>
    <p>プレイ回数: <strong>${saveData.playCount} 回</strong></p>
    <p>累計召喚数: <strong>${saveData.totalPopped.toLocaleString()} 粒</strong></p>
  `);
});

function isRankUnlocked(r) {
  if (r.exact) {
    const specials = saveData.specialRanks || new Array();
    return specials.includes(r.id);
  }
  return saveData.highScore >= r.min;
}

const modalDefaultFooter = document.getElementById("modal-default-footer");

function openModal(title, htmlContent, hideDefaultHeaderFooter = false) {
  if (hideDefaultHeaderFooter) {
    modalTitle.classList.add("hidden");
    modalDefaultFooter.classList.add("hidden");
  } else {
    modalTitle.classList.remove("hidden");
    modalDefaultFooter.classList.remove("hidden");
    modalTitle.textContent = title;
  }
  modalBody.innerHTML = htmlContent;
  modalOverlay.classList.remove("hidden");
}

function showRankListModal() {
  const ordered = new Array(
    { id: "r1", range: "1粒" },
    { id: "r2", range: "2〜499粒" },
    { id: "r500", range: "500〜999粒" },
    { id: "r777", range: "777粒" },
    { id: "r1000", range: "1,000〜1,499粒" },
    { id: "r1500", range: "1,500〜1,999粒" },
    { id: "r2000", range: "2,000〜2,999粒" },
    { id: "r3000", range: "3,000〜3,999粒" },
    { id: "r4000", range: "4,000〜4,999粒" },
    { id: "r5000", range: "5,000〜5,999粒" },
    { id: "r6000", range: "6,000〜6,999粒" },
    { id: "r7000", range: "7,000〜7,999粒" },
    { id: "r7777", range: "7,777粒" },
    { id: "r8000", range: "8,000〜8,999粒" },
    { id: "r9000", range: "9,000〜10,999粒" },
    { id: "r11000", range: "11,000〜12,999粒" },
    { id: "r13000", range: "13,000〜15,999粒" },
    { id: "r16000", range: "16,000〜19,999粒" },
    { id: "r20000", range: "20,000〜24,999粒" },
    { id: "r25000", range: "25,000〜31,999粒" },
    { id: "r32000", range: "32,000〜39,999粒" },
    { id: "r40000", range: "40,000〜49,999粒" },
    { id: "r50000", range: "50,000粒以上" }
  );

  const rangeMap = {};
  ordered.forEach(item => { rangeMap[item.id] = item.range; });

  const topRank = RANKS.find(r => r.col === "top");
  const leftRanks = RANKS.filter(r => r.col === "left").reverse();
  const rightRanks = RANKS.filter(r => r.col === "right").reverse();

  const lockSvg = `<svg viewBox="0 0 24 24" class="lock-silhouette"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>`;

  const renderCapsule = (r) => {
    const unlocked = isRankUnlocked(r);
    const rangeLabel = rangeMap[r.id] || "";
    if (unlocked) {
      return `
        <div class="rank-capsule ${r.tier}" data-range="${rangeLabel}">
          <img src="images/${r.id}.png" class="rank-cap-img" alt="${r.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';">
          <span class="rank-cap-text" style="display:none;">${r.title}</span>
        </div>
      `;
    } else {
      return `<div class="rank-capsule locked" data-range="${rangeLabel}">${lockSvg}</div>`;
    }
  };


  const html = `
    <div class="rank-top-center">${renderCapsule(topRank)}</div>
    <div class="rank-staggered-grid">
      <div class="rank-col-left">${leftRanks.map(renderCapsule).join("")}</div>
      <div class="rank-col-right">${rightRanks.map(renderCapsule).join("")}</div>
    </div>
    <div class="modal-footer-bar">
      <span class="modal-hint-text">★クリックで称号の達成条件が表示されます。</span>
      <button id="rank-modal-close" class="modal-sq-close">閉じる</button>
    </div>
  `;

  openModal("", html, true);

  // カプセルクリックで白い吹き出しを表示
  modalBody.querySelectorAll(".rank-capsule").forEach(cap => {
    cap.addEventListener("click", (e) => {
      e.stopPropagation();
      modalBody.querySelectorAll(".rank-tooltip").forEach(t => t.remove());
      const tip = document.createElement("div");
      tip.className = "rank-tooltip";
      tip.textContent = cap.dataset.range;
      cap.appendChild(tip);
    });
  });

  // 背景クリックで吹き出しを消す
  modalBody.addEventListener("click", () => {
    modalBody.querySelectorAll(".rank-tooltip").forEach(t => t.remove());
  });

  document.getElementById("rank-modal-close").addEventListener("click", () => {
    modalOverlay.classList.add("hidden");
  });
}



document.getElementById("btn-title").addEventListener("click", showRankListModal);
document.getElementById("result-rank-list-btn").addEventListener("click", showRankListModal);

document.getElementById("btn-skin").addEventListener("click", () => {
  const allBaseUnlocked = saveData.totalPopped >= 1000000;
  const listHtml = SKINS.map(s => {
    const unlocked = s.allUnlock ? allBaseUnlocked : saveData.totalPopped >= s.req;
    if (unlocked) {
      const activeCls = saveData.skin === s.id ? "active" : "";
      return `
        <div class="skin-capsule unlocked ${activeCls}" data-skin="${s.id}" style="color: ${s.textColor};">
          <img class="capsule-icon-img" src="${SKIN_ICON_URLS[s.id]}" alt="${s.name}">
          <span>${s.name}</span>
        </div>
      `;
    } else {
      const condText = s.allUnlock
        ? "解放条件：上記のロックを全て解除"
        : `解放条件：召喚した総ポップコーン数<br><strong>${s.req.toLocaleString()}粒以上</strong>`;
      return `
        <div class="skin-capsule locked">
          <span class="capsule-icon">🔒</span>
          <div>${condText}</div>
        </div>
      `;
    }
  }).join("");

  openModal(`ポップコーン変更（現在累計: ${saveData.totalPopped.toLocaleString()}粒）`, `<div class="skin-list">${listHtml}</div>`);

  modalBody.querySelectorAll(".skin-capsule.unlocked").forEach(el => {
    el.addEventListener("click", () => {
      saveData.skin = el.dataset.skin;
      persistData();
      modalBody.querySelectorAll(".skin-capsule.unlocked").forEach(b => b.classList.remove("active"));
      el.classList.add("active");
      playPopSound(3);
    });
  });
});

document.getElementById("btn-setting").addEventListener("click", () => {
  openModal("⚙ タイピング設定", `
    <label style="cursor:pointer;">
      <input type="checkbox" id="chk-romaji" ${saveData.showRomaji ? "checked" : ""}>
      ローマ字ガイドを表示する
    </label>
  `);
  document.getElementById("chk-romaji").addEventListener("change", (e) => {
    saveData.showRomaji = e.target.checked;
    persistData();
  });
});

document.getElementById("start-prompt").addEventListener("click", startGame);
// === 6. ゲームプレイロジック ===
let timeLeft = GAME_TIME;
let timerStarted = false;
let score = 0;
let streak = 0;
let maxCombo = 0;
let missCount = 0;
let level = 1;
let gaugePoints = 0;
let currentTokens = new Array();
let tokenIndex = 0;
let timerId = null;
let solvedWordCount = 0;
let wordDecks = {};

const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const ringProgress = document.getElementById("time-ring-progress");
const levelEl = document.getElementById("combo-level");
const gaugeFill = document.getElementById("gauge-fill");
const wordBar = document.querySelector(".word-bar");
const wordJpEl = document.getElementById("word-jp");
const typedEl = document.getElementById("romaji-typed");
const untypedEl = document.getElementById("romaji-untyped");

// 召喚レベルが高いほど、次のレベルまでの必要打数が減って早くレベルアップする計算式
function getRequiredGaugeForLevel(lv) {
  let total = 0;
  for (let i = 1; i < lv; i++) {
    // レベル1→2は15打、レベルが上がるごとに必要打数が減り、レベル25以降は最短4打でレベルアップ！
    const stepCost = Math.max(4, Math.round(15 - (i - 1) * 0.45));
    total += stepCost;
  }
  return total;
}


function updateLevelAndGauge() {
  let newLevel = 1;
  while (gaugePoints >= getRequiredGaugeForLevel(newLevel + 1)) {
    newLevel++;
  }

  if (newLevel > level) {
    playLevelUpSound();
    triggerLevelUpEffect();
  }
  level = newLevel;
  levelEl.textContent = level;

  const prevReq = getRequiredGaugeForLevel(level);
  const nextReq = getRequiredGaugeForLevel(level + 1);
  const pct = ((gaugePoints - prevReq) / (nextReq - prevReq)) * 100;
  gaugeFill.style.height = `${Math.min(100, Math.max(0, pct))}%`;
}

function resetWordDecks() {
  solvedWordCount = 0;
  wordDecks = {
    rank1: Array.from(WORD_RANKS.rank1),
    rank2: Array.from(WORD_RANKS.rank2),
    rank3: Array.from(WORD_RANKS.rank3),
    rank4: Array.from(WORD_RANKS.rank4),
    rank5: Array.from(WORD_RANKS.rank5)
  };
}

function getCurrentRankKey() {
  if (solvedWordCount < 5) return "rank1";
  if (solvedWordCount < 11) return "rank2";
  if (solvedWordCount < 18) return "rank3";
  if (solvedWordCount < 26) return "rank4";
  return "rank5";
}

function nextWord() {
  const rankKey = getCurrentRankKey();
  if (!wordDecks[rankKey] || wordDecks[rankKey].length === 0) {
    wordDecks[rankKey] = Array.from(WORD_RANKS[rankKey]);
  }
  const deck = wordDecks[rankKey];
  const idx = Math.floor(Math.random() * deck.length);
  const wordObj = deck.splice(idx, 1).at(0);

  solvedWordCount++;
  wordJpEl.textContent = wordObj.jp;
  currentTokens = parseKanaTokens(wordObj.kana);
  tokenIndex = 0;
  updateWordDisplay();
}

function updateWordDisplay() {
  if (!saveData.showRomaji) {
    typedEl.textContent = "";
    untypedEl.textContent = "";
    return;
  }

  let typedStr = "";
  let untypedStr = "";

  currentTokens.forEach((tk, idx) => {
    const bestPattern = tk.patterns.at(0);
    if (idx < tokenIndex) {
      typedStr += tk.currentInput;
    } else if (idx === tokenIndex) {
      typedStr += tk.currentInput;
      untypedStr += bestPattern.slice(tk.currentInput.length);
    } else {
      untypedStr += bestPattern;
    }
  });

  typedEl.textContent = typedStr;
  untypedEl.textContent = untypedStr;
}

function updateTimeRing() {
  if (timerEl) timerEl.textContent = Math.ceil(timeLeft);
  const elapsedRatio = (GAME_TIME - timeLeft) / GAME_TIME;
  const offset = RING_CIRCUMFERENCE * elapsedRatio;
  ringProgress.style.strokeDashoffset = offset;
}

let isEnding = false;
const fadeCurtain = document.getElementById("fade-curtain");
const finishBadge = document.getElementById("finish-badge");

function fadeTransition(callback) {
  if (!fadeCurtain) {
    callback();
    return;
  }
  fadeCurtain.classList.add("active");
  setTimeout(() => {
    callback();
    requestAnimationFrame(() => {
      fadeCurtain.classList.remove("active");
    });
  }, 350);
}
function playStartScaleSound() {
  if (!saveData.sound) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const scaleFreqs = new Array(523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50);
  scaleFreqs.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    const t = audioCtx.currentTime + idx * 0.045;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.14);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.14);
  });
}
function beginCountdownIfNeeded() {
  if (timerStarted) return;
  timerStarted = true;
  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft = Math.max(0, timeLeft - 0.1);
    updateTimeRing();
    if (timeLeft <= 0) {
      endGame();
    }
  }, 100);
}

function startGame() {
  if (isEnding) return;
  playStartScaleSound();

  fadeTransition(() => {
    modalOverlay.classList.add("hidden");
    clearInterval(timerId);
    timeLeft = GAME_TIME;
    timerStarted = false;
    isEnding = false;
    score = 0;
    streak = 0;
    maxCombo = 0;
    missCount = 0;
    level = 1;
    gaugePoints = 0;
    particles = new Array();
    smokes = new Array();
    levelUpTexts = new Array();
    levelUpStars = new Array();

    if (finishBadge) {
      finishBadge.classList.remove("show");
      finishBadge.classList.add("hidden");
    }
    if (wordBar) wordBar.style.visibility = "visible";

    scoreEl.textContent = "0";
    updateLevelAndGauge();
    updateTimeRing();
    showScreen("game");
    resetWordDecks();
    nextWord();
  });
}

function stopGameToTitle() {
  clearInterval(timerId);
  timerStarted = false;
  isEnding = false;
  fadeTransition(() => {
    showScreen("title");
  });
}

function getRankObj(sc) {
  const exactMatch = RANKS.find(r => r.exact === sc);
  if (exactMatch) return exactMatch;

  let matched = RANKS.at(0);
  for (const r of RANKS) {
    if (!r.exact && sc >= r.min) matched = r;
  }
  return matched;
}

function endGame() {
  if (isEnding) return;
  isEnding = true;
  clearInterval(timerId);
  timerStarted = false;

  // 1. 終了音（ド・ミ・ソ・ド）を鳴らす
  try {
    playFinishSound();
  } catch (e) {}

  // 2. お題バーを隠して「終了です」ギザギザバッジをふわっと表示
  const bar = document.querySelector(".word-bar");
  const badgeEl = document.getElementById("finish-badge");
  if (bar) bar.style.visibility = "hidden";
  if (badgeEl) {
    badgeEl.classList.remove("hidden");
    requestAnimationFrame(() => {
      badgeEl.classList.add("show");
    });
  }

  // 3. スコア・称号・ハイスコアの計算
  const rankObj = getRankObj(score);
  if (rankObj && rankObj.exact) {
    if (!saveData.specialRanks) saveData.specialRanks = new Array();
    if (!saveData.specialRanks.includes(rankObj.id)) {
      saveData.specialRanks.push(rankObj.id);
    }
  }

  const isNewRecord = score > saveData.highScore;
  if (isNewRecord) saveData.highScore = score;
  saveData.playCount += 1;
  saveData.totalPopped += score;
  persistData();

  // 4. 1.4秒後にフェードアウトして結果画面へ切り替え
  setTimeout(() => {
    fadeTransition(() => {
      if (badgeEl) {
        badgeEl.classList.remove("show");
        badgeEl.classList.add("hidden");
      }
      if (bar) bar.style.visibility = "visible";

      document.getElementById("result-high-score").textContent = saveData.highScore.toLocaleString();
      document.getElementById("final-score").textContent = score.toLocaleString();
      const resLv = document.getElementById("result-combo-level");
      if (resLv) resLv.textContent = level;
      const resGauge = document.getElementById("result-gauge-fill");
      if (resGauge && gaugeFill) resGauge.style.height = gaugeFill.style.height;

      const resultRankEl = document.getElementById("result-rank");
      if (resultRankEl && rankObj) {
        resultRankEl.innerHTML = `
          <img src="images/${rankObj.id}.png" class="result-rank-img" alt="${rankObj.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';">
          <span style="display:none;">${rankObj.title}</span>
        `;
      }

      const recBadge = document.getElementById("new-record-badge");
      if (recBadge) {
        if (isNewRecord && score > 0) {
          recBadge.classList.remove("hidden");
          if (typeof playHighScoreSound === "function") playHighScoreSound();
          if (typeof triggerHighScoreStars === "function") triggerHighScoreStars();
        } else {
          recBadge.classList.add("hidden");
        }
      }

      isEnding = false;
      showScreen("result");
    });
  }, 1400);
}


// === 7. 高速タイピング＆ロールオーバー完全対応のキーボード入力判定 ===
function getTypedChar(e) {
  // 物理キーが英字（KeyA〜KeyZ）ならロールオーバー時でも確実に小文字のa〜zを返す
  if (e.code && e.code.startsWith("Key") && e.code.length === 4) {
    return e.code.slice(3).toLowerCase();
  }
  if (e.key && e.key.length === 1) {
    return e.key.toLowerCase();
  }
  return "";
}

function processTypingChar(ch) {
  const token = currentTokens.at(tokenIndex);
  if (!token) return false;

  const candidate = token.currentInput + ch;
  const matchedPatterns = token.patterns.filter(p => p.startsWith(candidate));

  if (matchedPatterns.length > 0) {
    beginCountdownIfNeeded();

    token.currentInput = candidate;
    token.patterns = matchedPatterns;

    streak++;
    if (streak > maxCombo) maxCombo = streak;

    gaugePoints++;
    updateLevelAndGauge();

    score += level;
    scoreEl.textContent = score.toLocaleString();

    playPopSound(level);
    spawnPopcornAndSmoke(level);

    // 確定条件：残っているパターンが1つだけで、かつ完全一致したとき
    if (token.patterns.length === 1 && token.patterns.at(0) === token.currentInput) {
      tokenIndex++;
      if (tokenIndex >= currentTokens.length) {
        nextWord();
      } else {
        updateWordDisplay();
      }
    } else {
      updateWordDisplay();
    }
    return true;
  }

  // 特殊救済：「ん」を "n" 1回だけ打った状態で、次のトークンの先頭文字が押された場合
  if (token.kana === "ん" && token.currentInput === "n" && token.patterns.includes("n")) {
    const nextToken = currentTokens.at(tokenIndex + 1);
    if (nextToken && nextToken.patterns.some(p => p.startsWith(ch))) {
      tokenIndex++; // 「ん」を確定させて次の文字へ進める
      return processTypingChar(ch);
    }
  }

  return false;
}

window.addEventListener("keydown", (e) => {
  // キーの長押し連打（離すのが遅れた時の誤判定）を無視
  if (e.repeat) return;

  if (!modalOverlay.classList.contains("hidden")) {
    if (e.key === "Escape") modalOverlay.classList.add("hidden");
    return;
  }

  if (currentScreen === "title") {
    if (e.key === "Enter" || e.code === "Space") {
      e.preventDefault();
      startGame();
    }
    return;
  }

  if (currentScreen === "result") {
    if (e.key === "Enter" || e.code === "Space") {
      e.preventDefault();
      startGame();
    } else if (e.key === "Escape") {
      showScreen("title");
    }
    return;
  }
  if (currentScreen === "game") {
    if (isEnding) return;
    if (e.key === "Escape") {
      stopGameToTitle();
      return;
    }


    const ch = getTypedChar(e);
    if (!ch) return;

    const success = processTypingChar(ch);
    if (!success) {
      streak = 0;
      missCount++;
      playMissSound();
      wordBar.classList.remove("shake");
      void wordBar.offsetWidth;
      wordBar.classList.add("shake");
    }
  }
});

document.getElementById("retry-btn").addEventListener("click", startGame);
document.getElementById("back-title-btn").addEventListener("click", () => showScreen("title"));
// === ホーム画面・タブ用の高解像度アイコン設定 ===
function setupAppIcons() {
  const testImg = new Image();
  testImg.onload = () => {
    // images/icon.png が存在する場合はそのまま使う
  };
  testImg.onerror = () => {
    // 画像がない場合は512x512の高画質アイコンを自動生成してセット
    const size = 512;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");

    // ダークグレーの斜めストライプ背景
    g.fillStyle = "#2f2f2f";
    g.fillRect(0, 0, size, size);
    g.fillStyle = "#363636";
    for (let i = -size; i < size * 2; i += 48) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + 24, 0);
      g.lineTo(i + 24 - size, size);
      g.lineTo(i - size, size);
      g.closePath();
      g.fill();
    }

    // 中央に「Pop」のカラフルロゴ（白縁取り付き）
    g.font = "900 185px 'Hiragino Maru Gothic ProN', 'Yu Gothic', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineWidth = 22;
    g.lineJoin = "round";
    g.strokeStyle = "#ffffff";

    const letters = new Array(
      { ch: "P", x: 138, color: "#ff8a3d" },
      { ch: "o", x: 256, color: "#3dc2c8" },
      { ch: "p", x: 374, color: "#9ccc3d" }
    );
    letters.forEach(item => {
      g.strokeText(item.ch, item.x, 225);
      g.fillStyle = item.color;
      g.fillText(item.ch, item.x, 225);
    });

    // 下に「タイピング」の文字
    g.font = "900 76px 'Hiragino Maru Gothic ProN', 'Yu Gothic', sans-serif";
    g.lineWidth = 14;
    g.strokeText("タイピング", 256, 365);
    g.fillStyle = "#3dc2c8";
    g.fillText("タイピング", 256, 365);

    const dataUrl = c.toDataURL("image/png");
    const fav = document.getElementById("favicon-link");
    const apple = document.getElementById("apple-icon-link");
    if (fav) fav.href = dataUrl;
    if (apple) apple.href = dataUrl;
  };
  testImg.src = "images/icon.png";
}
setupAppIcons();
const secretBtn = document.getElementById("secret-btn");
if (secretBtn) {
  secretBtn.addEventListener("click", () => {
    playLevelUpSound();
    window.location.href = "games.html";
  });
}


initAuth();
