const startScreen = document.getElementById("start-screen");
const shopScreen = document.getElementById("shop-screen");
const gameScreen = document.getElementById("game-screen");
const playBtn = document.getElementById("play-btn");
const restartBtn = document.getElementById("restart-btn");
const openShopBtn = document.getElementById("open-shop-btn");
const gameoverShopBtn = document.getElementById("gameover-shop-btn");
const closeShopBtn = document.getElementById("close-shop-btn");
const modeMouseBtn = document.getElementById("mode-mouse-btn");
const modeCameraBtn = document.getElementById("mode-camera-btn");
const cameraStatusEl = document.getElementById("camera-status");
const webcamVideo = document.getElementById("webcam-video");
const hudGestureEl = document.getElementById("hud-gesture-status");
const gameoverCameraHintEl = document.getElementById("gameover-camera-hint");

const scoreEl = document.getElementById("score");
const highscoreEl = document.getElementById("highscore");
const hudCoinsEl = document.getElementById("hud-coins");
const startHighscoreEl = document.getElementById("start-highscore");
const startCoinsEl = document.getElementById("start-coins");
const shopCoinsEl = document.getElementById("shop-coins");
const shopSectionsEl = document.getElementById("shop-sections");
const powerupsEl = document.getElementById("powerups-display");
const powerupBorderEl = document.getElementById("powerup-border");
const scoreBoxEl = document.querySelector(".score-box");
const livesEl = document.getElementById("lives-display");
const gameOverPanel = document.getElementById("game-over-panel");
const gameOverReasonEl = document.getElementById("game-over-reason");
const finalScoreEl = document.getElementById("final-score");
const finalHighscoreEl = document.getElementById("final-highscore");
const matchCoinsEl = document.getElementById("match-coins");
const totalCoinsEl = document.getElementById("total-coins");
const newRecordBadgeEl = document.getElementById("new-record-badge");

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const BASE_GRAVITY = 0.16;
const MAX_GRAVITY = 0.34;
const BASE_SPAWN_INTERVAL = 110; // frames (~1.8s no início)
const MIN_SPAWN_INTERVAL = 42;
const MAX_LIVES = 3;
const BLADE_LIFETIME = 140; // ms
const COMBO_WINDOW = 320; // ms entre cortes para contar combo
const DOUBLE_POINTS_DURATION = 8000; // ms
const SLOW_MOTION_DURATION = 6000; // ms
const SLOW_MOTION_SCALE = 0.45;

const SHOP_CATALOG = {
  backgrounds: [
    {
      id: "wood",
      name: "Madeira Clássica",
      price: 0,
      css: "radial-gradient(circle at center, #5c3a21 0%, #2b180c 100%)",
    },
    {
      id: "night",
      name: "Noite Ninja",
      price: 25,
      css: "radial-gradient(circle at center, #1e2749 0%, #0b0f1e 100%)",
    },
    {
      id: "sakura",
      name: "Dojo Sakura",
      price: 50,
      css: "radial-gradient(circle at center, #6b2d46 0%, #2c101d 100%)",
    },
    {
      id: "forest",
      name: "Floresta Zen",
      price: 75,
      css: "radial-gradient(circle at center, #1e4d3b 0%, #0b2219 100%)",
    },
  ],
  fruitSets: [
    {
      id: "classic",
      name: "Clássico",
      price: 0,
      fruits: [
        { name: "Melancia", color: "#2ecc71", inner: "#ff4757", radius: 34 },
        { name: "Laranja", color: "#ff9f1a", inner: "#ffd32a", radius: 28 },
        { name: "Maçã", color: "#ff3838", inner: "#fff2cc", radius: 28 },
        { name: "Limão", color: "#fff200", inner: "#fff9b0", radius: 25 },
        { name: "Uva", color: "#8e44ad", inner: "#d2b4de", radius: 26 },
      ],
    },
    {
      id: "tropical",
      name: "Tropical",
      price: 40,
      fruits: [
        { name: "Abacaxi", color: "#f1c40f", inner: "#fff59d", radius: 34 },
        { name: "Manga", color: "#ff793f", inner: "#ffbe76", radius: 29 },
        { name: "Coco", color: "#6d4c41", inner: "#f5f5f5", radius: 30 },
        { name: "Kiwi", color: "#7bed9f", inner: "#2ed573", radius: 26 },
        { name: "Pitaya", color: "#ff4757", inner: "#f8a5c2", radius: 28 },
      ],
    },
    {
      id: "berries",
      name: "Frutas Vermelhas",
      price: 60,
      fruits: [
        { name: "Morango", color: "#e84118", inner: "#ff7979", radius: 28 },
        { name: "Cereja", color: "#c23616", inner: "#ff6b81", radius: 25 },
        { name: "Amora", color: "#2f3640", inner: "#7158e2", radius: 27 },
        { name: "Framboesa", color: "#eb2f06", inner: "#f8a5c2", radius: 26 },
        { name: "Mirtilo", color: "#3742fa", inner: "#70a1ff", radius: 25 },
      ],
    },
    {
      id: "neon",
      name: "Neon",
      price: 90,
      fruits: [
        { name: "Neon Verde", color: "#00ff87", inner: "#b8ffdc", radius: 30 },
        { name: "Neon Rosa", color: "#ff007f", inner: "#ffb3d9", radius: 28 },
        { name: "Neon Ciano", color: "#00f0ff", inner: "#b8fbff", radius: 28 },
        { name: "Neon Amarelo", color: "#ffe600", inner: "#fff7a8", radius: 26 },
        { name: "Neon Roxo", color: "#bf00ff", inner: "#eab8ff", radius: 29 },
      ],
    },
  ],
  blades: [
    {
      id: "ice",
      name: "Gelo",
      price: 0,
      stroke: "220, 245, 255",
      glow: "#74b9ff",
      preview: "linear-gradient(90deg, #dcf5ff, #74b9ff)",
    },
    {
      id: "fire",
      name: "Fogo",
      price: 30,
      stroke: "255, 234, 167",
      glow: "#ff5e57",
      preview: "linear-gradient(90deg, #ffeaa7, #ff5e57)",
    },
    {
      id: "emerald",
      name: "Esmeralda",
      price: 50,
      stroke: "184, 255, 220",
      glow: "#00d878",
      preview: "linear-gradient(90deg, #b8ffdc, #00d878)",
    },
    {
      id: "rainbow",
      name: "Arco-Íris",
      price: 80,
      rainbow: true,
      glow: "#ffffff",
      preview: "linear-gradient(90deg, #ff4757, #ffa502, #2ed573, #1e90ff, #a55eea)",
    },
  ],
};

const HIGHSCORE_KEY = "fruit_ninja_highscore";
const COINS_KEY = "fruit_ninja_coins";
const SHOP_KEY = "fruit_ninja_shop";
const CONTROL_MODE_KEY = "fruit_ninja_control_mode";

function loadShopState() {
  try {
    const saved = JSON.parse(localStorage.getItem(SHOP_KEY));
    if (saved && saved.unlocked && saved.equipped) {
      return saved;
    }
  } catch {
    // ignora JSON inválido
  }
  return {
    unlocked: {
      backgrounds: ["wood"],
      fruitSets: ["classic"],
      blades: ["ice"],
    },
    equipped: {
      background: "wood",
      fruitSet: "classic",
      blade: "ice",
    },
  };
}

let score = 0;
let matchCoins = 0;
let highscore = Number(localStorage.getItem(HIGHSCORE_KEY)) || 0;
let coins = Number(localStorage.getItem(COINS_KEY)) || 0;
let shopState = loadShopState();
let shopReturnScreen = startScreen;
let isNewRecord = false;
let lives = MAX_LIVES;
let isGameOver = false;
let animationId = null;

// Áudio sintetizado via Web Audio API (sem necessidade de arquivos externos)
let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playSliceSound() {
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;

  // Som agudo rápido da lâmina
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(750, now);
  osc.frequency.exponentialRampToValueAtTime(220, now + 0.09);

  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.1);

  // Estalo suculento da fruta
  const pop = audioCtx.createOscillator();
  const popGain = audioCtx.createGain();
  pop.type = "sine";
  pop.frequency.setValueAtTime(320, now);
  pop.frequency.exponentialRampToValueAtTime(580, now + 0.06);

  popGain.gain.setValueAtTime(0.14, now);
  popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

  pop.connect(popGain);
  popGain.connect(audioCtx.destination);
  pop.start(now);
  pop.stop(now + 0.07);
}

function playMissSound() {
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.22);

  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.24);
}

function playBombSound() {
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;

  // Ruído branco de explosão
  const bufferSize = Math.floor(audioCtx.sampleRate * 0.45);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.exponentialRampToValueAtTime(90, now + 0.45);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.35, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  noise.start(now);

  // Grave da explosão
  const boom = audioCtx.createOscillator();
  const boomGain = audioCtx.createGain();
  boom.type = "sine";
  boom.frequency.setValueAtTime(140, now);
  boom.frequency.exponentialRampToValueAtTime(35, now + 0.4);

  boomGain.gain.setValueAtTime(0.3, now);
  boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

  boom.connect(boomGain);
  boomGain.connect(audioCtx.destination);
  boom.start(now);
  boom.stop(now + 0.4);
}

function playGameOverSound() {
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const notes = [330, 277, 220];

  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const start = now + idx * 0.14;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.14, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + 0.18);
  });
}

function playPowerupSound() {
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const notes = [440, 554, 659, 880];
  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const start = now + idx * 0.055;

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.14, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + 0.14);
  });
}

function playComboSound() {
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const notes = [523, 659, 784];
  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const start = now + idx * 0.045;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.16, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.15);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + 0.15);
  });
}

function playBuySound() {
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const notes = [587, 880];
  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const start = now + idx * 0.06;

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.14, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + 0.14);
  });
}

function saveShopState() {
  localStorage.setItem(SHOP_KEY, JSON.stringify(shopState));
}

function applyEquippedBackground() {
  if (controlMode === "camera") {
    document.body.classList.add("camera-mode");
    return;
  }
  document.body.classList.remove("camera-mode");
  const bg = SHOP_CATALOG.backgrounds.find((b) => b.id === shopState.equipped.background)
    || SHOP_CATALOG.backgrounds[0];
  document.body.style.background = bg.css;
}

function landmarkDist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function setGestureStatus(text, paused) {
  if (lastGestureLabel === text) return;
  lastGestureLabel = text;
  hudGestureEl.textContent = text;
  hudGestureEl.classList.toggle("paused", paused);
}

function onHandResults(results) {
  if (controlMode !== "camera") return;

  const landmarks = results.multiHandLandmarks && results.multiHandLandmarks[0];
  if (!landmarks) {
    handCursor = null;
    lastHandPos = null;
    isSlicing = false;
    thumbsUpSince = 0;
    setGestureStatus("✋ Mostre sua mão", true);
    return;
  }

  const wrist = landmarks[0];
  const indexUp = landmarkDist(wrist, landmarks[8]) > landmarkDist(wrist, landmarks[6]) * 1.1;
  const middleUp = landmarkDist(wrist, landmarks[12]) > landmarkDist(wrist, landmarks[10]) * 1.1;
  const ringUp = landmarkDist(wrist, landmarks[16]) > landmarkDist(wrist, landmarks[14]) * 1.1;
  const pinkyUp = landmarkDist(wrist, landmarks[20]) > landmarkDist(wrist, landmarks[18]) * 1.1;

  // Joinha: polegar apontado para cima e os outros 4 dedos fechados
  const thumbUp =
    landmarks[4].y < landmarks[3].y &&
    landmarks[3].y < landmarks[2].y &&
    landmarks[4].y < landmarks[5].y - 0.04;
  const isThumbsUp = thumbUp && !indexUp && !middleUp && !ringUp && !pinkyUp;

  const now = performance.now();
  const inStartScreen = startScreen.classList.contains("active");
  const inGameOver = gameScreen.classList.contains("active") && isGameOver;

  // Joinha para começar ou recomeçar
  if ((inStartScreen || inGameOver) && !shopScreen.classList.contains("active")) {
    handCursor = null;
    lastHandPos = null;
    isSlicing = false;

    if (isThumbsUp && now - lastGameOverAt > 1200) {
      if (!thumbsUpSince) thumbsUpSince = now;
      if (now - thumbsUpSince >= 350) {
        thumbsUpSince = 0;
        if (inStartScreen) {
          startScreen.classList.remove("active");
          gameScreen.classList.add("active");
          resizeCanvas();
        }
        startGame();
      }
    } else {
      thumbsUpSince = 0;
    }
    return;
  }

  thumbsUpSince = 0;

  // Durante o jogo: lâmina sempre segue a ponta do dedo indicador (landmark 8),
  // compensando o recorte de object-fit: cover e o espelhamento horizontal
  if (gameScreen.classList.contains("active") && !isGameOver) {
    const videoW = webcamVideo.videoWidth || canvas.width;
    const videoH = webcamVideo.videoHeight || canvas.height;
    const scale = Math.max(canvas.width / videoW, canvas.height / videoH);
    const drawnW = videoW * scale;
    const drawnH = videoH * scale;
    const offsetX = (canvas.width - drawnW) / 2;
    const offsetY = (canvas.height - drawnH) / 2;

    const rawX = (1 - landmarks[8].x) * drawnW + offsetX;
    const rawY = landmarks[8].y * drawnH + offsetY;
    const pos = handCursor
      ? {
          x: handCursor.x + (rawX - handCursor.x) * 0.78,
          y: handCursor.y + (rawY - handCursor.y) * 0.78,
        }
      : { x: rawX, y: rawY };

    handCursor = pos;

    if (indexUp) {
      isSlicing = true;
      addBladePoint(pos.x, pos.y);
      if (lastHandPos) {
        checkSlice(lastHandPos, pos);
      }
      lastHandPos = pos;
      setGestureStatus("☝️ Cortando", false);
    } else {
      // Mão fechada: lâmina para de cortar
      isSlicing = false;
      lastHandPos = null;
      setGestureStatus("✊ Mão fechada", true);
    }
  }
}

async function processCameraFrame(now) {
  if (!cameraLoopActive || controlMode !== "camera") return;
  if (
    webcamVideo.readyState >= 2 &&
    handsDetector &&
    !cameraProcessing &&
    now - lastCameraDetectTime >= 33
  ) {
    lastCameraDetectTime = now;
    cameraProcessing = true;
    try {
      await handsDetector.send({ image: webcamVideo });
    } catch {
      // ignora erro pontual de frame
    }
    cameraProcessing = false;
  }
  requestAnimationFrame(processCameraFrame);
}

async function startCameraMode() {
  cameraStatusEl.classList.remove("hidden", "error");
  cameraStatusEl.textContent = "📷 Ativando câmera e visão computacional...";

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    cameraStatusEl.classList.add("error");
    cameraStatusEl.textContent = "❌ Navegador não suporta acesso à câmera.";
    return;
  }

  if (typeof Hands === "undefined") {
    cameraStatusEl.classList.add("error");
    cameraStatusEl.textContent = "❌ Biblioteca MediaPipe Hands não carregou.";
    return;
  }

  try {
    if (!webcamStream) {
      webcamStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 30 },
        },
        audio: false,
      });
    }

    webcamVideo.srcObject = webcamStream;
    webcamVideo.classList.remove("hidden");
    await webcamVideo.play();

    if (!handsDetector) {
      handsDetector = new Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
      });
      handsDetector.setOptions({
        maxNumHands: 1,
        modelComplexity: 0,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6,
      });
      handsDetector.onResults(onHandResults);
    }

    cameraLoopActive = true;
    cameraStatusEl.textContent = "📷 Câmera ativa — Faça 👍 para começar!";
    hudGestureEl.classList.remove("hidden");
    gameoverCameraHintEl.classList.remove("hidden");
    requestAnimationFrame(processCameraFrame);
  } catch {
    cameraStatusEl.classList.add("error");
    cameraStatusEl.textContent = "❌ Permissão da câmera negada ou indisponível.";
  }
}

function stopCameraMode() {
  cameraLoopActive = false;
  handCursor = null;
  lastHandPos = null;
  isSlicing = false;
  if (webcamStream) {
    webcamStream.getTracks().forEach((track) => track.stop());
    webcamStream = null;
  }
  webcamVideo.srcObject = null;
  webcamVideo.classList.add("hidden");
  cameraStatusEl.classList.add("hidden");
  hudGestureEl.classList.add("hidden");
  gameoverCameraHintEl.classList.add("hidden");
}

function setControlMode(mode) {
  controlMode = mode;
  localStorage.setItem(CONTROL_MODE_KEY, mode);

  modeMouseBtn.classList.toggle("active", mode === "mouse");
  modeCameraBtn.classList.toggle("active", mode === "camera");

  applyEquippedBackground();

  if (mode === "camera") {
    startCameraMode();
  } else {
    stopCameraMode();
  }
}

modeMouseBtn.addEventListener("click", () => setControlMode("mouse"));
modeCameraBtn.addEventListener("click", () => setControlMode("camera"));

function getActiveFruitSet() {
  const set = SHOP_CATALOG.fruitSets.find((s) => s.id === shopState.equipped.fruitSet)
    || SHOP_CATALOG.fruitSets[0];
  return set.fruits;
}

function getActiveBlade() {
  return SHOP_CATALOG.blades.find((b) => b.id === shopState.equipped.blade)
    || SHOP_CATALOG.blades[0];
}

function updateCoinsDisplay() {
  startHighscoreEl.textContent = highscore;
  startCoinsEl.textContent = coins;
  hudCoinsEl.textContent = coins;
  shopCoinsEl.textContent = coins;
}

function openShop(fromScreen) {
  shopReturnScreen = fromScreen;
  startScreen.classList.remove("active");
  gameScreen.classList.remove("active");
  shopScreen.classList.add("active");
  renderShop();
}

function renderShop() {
  updateCoinsDisplay();

  const categories = [
    { key: "backgrounds", equipKey: "background", title: "🎨 Fundos" },
    { key: "fruitSets", equipKey: "fruitSet", title: "🍉 Sets de Frutas" },
    { key: "blades", equipKey: "blade", title: "⚔️ Lâminas" },
  ];

  shopSectionsEl.innerHTML = "";

  for (const cat of categories) {
    const section = document.createElement("div");
    const heading = document.createElement("h3");
    heading.className = "shop-category-title";
    heading.textContent = cat.title;
    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "shop-grid";

    for (const item of SHOP_CATALOG[cat.key]) {
      const isUnlocked = shopState.unlocked[cat.key].includes(item.id);
      const isEquipped = shopState.equipped[cat.equipKey] === item.id;

      const card = document.createElement("div");
      card.className = `shop-card${isEquipped ? " equipped" : ""}`;

      const preview = document.createElement("div");
      preview.className = "shop-preview";
      if (cat.key === "backgrounds") {
        preview.style.background = item.css;
      } else if (cat.key === "blades") {
        preview.style.background = item.preview;
      } else {
        for (const f of item.fruits) {
          const dot = document.createElement("span");
          dot.className = "fruit-dot";
          dot.style.background = f.color;
          preview.appendChild(dot);
        }
      }

      const name = document.createElement("div");
      name.className = "shop-item-name";
      name.textContent = item.name;

      const btn = document.createElement("button");
      btn.className = "shop-btn";

      if (isEquipped) {
        btn.textContent = "Equipado";
        btn.classList.add("equipped");
        btn.disabled = true;
      } else if (isUnlocked) {
        btn.textContent = "Equipar";
        btn.classList.add("equip");
        btn.addEventListener("click", () => {
          shopState.equipped[cat.equipKey] = item.id;
          saveShopState();
          applyEquippedBackground();
          playBuySound();
          renderShop();
        });
      } else {
        btn.textContent = `Comprar (🪙 ${item.price})`;
        btn.disabled = coins < item.price;
        btn.addEventListener("click", () => {
          if (coins < item.price) return;
          coins -= item.price;
          localStorage.setItem(COINS_KEY, String(coins));
          shopState.unlocked[cat.key].push(item.id);
          shopState.equipped[cat.equipKey] = item.id;
          saveShopState();
          applyEquippedBackground();
          playBuySound();
          renderShop();
        });
      }

      card.appendChild(preview);
      card.appendChild(name);
      card.appendChild(btn);
      grid.appendChild(card);
    }

    section.appendChild(grid);
    shopSectionsEl.appendChild(section);
  }
}

let entities = [];
let slicedHalves = [];
let particles = [];
let floatingTexts = [];
let bladePoints = [];

let isSlicing = false;
let lastMouse = null;

// Controle por Visão Computacional (Webcam + MediaPipe Hands)
let controlMode = localStorage.getItem(CONTROL_MODE_KEY) || "mouse";
let handsDetector = null;
let webcamStream = null;
let cameraLoopActive = false;
let cameraProcessing = false;
let lastCameraDetectTime = 0;
let lastGestureLabel = "";
let handCursor = null;
let lastHandPos = null;
let thumbsUpSince = 0;
let lastGameOverAt = 0;

let spawnTimer = 0;
let spawnInterval = BASE_SPAWN_INTERVAL; // frames
let gameFrames = 0;
let currentGravity = BASE_GRAVITY;

// Combo e Power-ups
let comboCount = 0;
let lastSliceTime = 0;
let lastComboPos = { x: 0, y: 0 };
let doublePointsUntil = 0;
let slowMotionUntil = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Controles da lâmina com o mouse
canvas.addEventListener("mousedown", (e) => {
  if (controlMode !== "mouse" || isGameOver) return;
  isSlicing = true;
  const pos = getMousePos(e);
  lastMouse = pos;
  addBladePoint(pos.x, pos.y);
});

window.addEventListener("mouseup", () => {
  if (controlMode !== "mouse") return;
  isSlicing = false;
  lastMouse = null;
});

canvas.addEventListener("mouseleave", () => {
  if (controlMode !== "mouse") return;
  isSlicing = false;
  lastMouse = null;
});

canvas.addEventListener("mousemove", (e) => {
  if (controlMode !== "mouse" || !isSlicing || isGameOver) return;

  const pos = getMousePos(e);
  addBladePoint(pos.x, pos.y);

  if (lastMouse) {
    checkSlice(lastMouse, pos);
  }
  lastMouse = pos;
});

function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  };
}

function addBladePoint(x, y) {
  bladePoints.push({ x, y, time: performance.now() });
}

// Iniciar e recomeçar
playBtn.addEventListener("click", () => {
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  resizeCanvas();
  startGame();
});

restartBtn.addEventListener("click", () => {
  startGame();
});

openShopBtn.addEventListener("click", () => {
  openShop(startScreen);
});

gameoverShopBtn.addEventListener("click", () => {
  openShop(gameScreen);
});

closeShopBtn.addEventListener("click", () => {
  shopScreen.classList.remove("active");
  shopReturnScreen.classList.add("active");
  updateHUD();
});

function startGame() {
  ensureAudio();
  score = 0;
  matchCoins = 0;
  isNewRecord = false;
  lives = MAX_LIVES;
  isGameOver = false;
  isSlicing = false;
  lastMouse = null;

  entities = [];
  slicedHalves = [];
  particles = [];
  floatingTexts = [];
  bladePoints = [];

  spawnTimer = 0;
  spawnInterval = BASE_SPAWN_INTERVAL;
  gameFrames = 0;
  currentGravity = BASE_GRAVITY;

  comboCount = 0;
  lastSliceTime = 0;
  doublePointsUntil = 0;
  slowMotionUntil = 0;

  updateHUD();
  gameOverPanel.classList.add("hidden");

  if (animationId) {
    cancelAnimationFrame(animationId);
  }
  gameLoop();
}

function updateHUD() {
  scoreEl.textContent = score;
  highscoreEl.textContent = highscore;
  hudCoinsEl.textContent = coins;
  startHighscoreEl.textContent = highscore;
  startCoinsEl.textContent = coins;
  const hearts = "❤️".repeat(Math.max(0, lives));
  const lost = "🖤".repeat(Math.max(0, MAX_LIVES - lives));
  livesEl.textContent = hearts + lost;
  updatePowerupsHUD();
}

function updatePowerupsHUD() {
  const now = performance.now();
  const hasDouble = !isGameOver && doublePointsUntil > now;
  const hasSlow = !isGameOver && slowMotionUntil > now;

  const badges = [];
  if (hasDouble) {
    const secs = Math.ceil((doublePointsUntil - now) / 1000);
    badges.push(`<span class="powerup-badge double">⚡ 2x Pontos (${secs}s)</span>`);
  }
  if (hasSlow) {
    const secs = Math.ceil((slowMotionUntil - now) / 1000);
    badges.push(`<span class="powerup-badge slow">❄️ Câmera Lenta (${secs}s)</span>`);
  }
  powerupsEl.innerHTML = badges.join("");

  powerupBorderEl.classList.toggle("active-double", hasDouble);
  powerupBorderEl.classList.toggle("active-slow", hasSlow);
  scoreBoxEl.classList.toggle("double-active", hasDouble);
}

function addScore(points) {
  score += points;
  coins += points;
  matchCoins += points;
  localStorage.setItem(COINS_KEY, String(coins));
  if (score > highscore) {
    highscore = score;
    isNewRecord = true;
    localStorage.setItem(HIGHSCORE_KEY, String(highscore));
  }
}

function spawnFloatingText(x, y, text, color) {
  floatingTexts.push({
    x,
    y,
    text,
    color,
    alpha: 1,
    vy: -1.6,
  });
}

function resolveCombo() {
  if (comboCount >= 3) {
    const multiplier = performance.now() < doublePointsUntil ? 2 : 1;
    const bonus = comboCount * multiplier;
    addScore(bonus);
    playComboSound();
    spawnFloatingText(
      lastComboPos.x,
      lastComboPos.y - 20,
      `COMBO x${comboCount}! +${bonus}`,
      "#ffd32a"
    );
    updateHUD();
  }
  comboCount = 0;
}

function triggerGameOver(reason, fromBomb = false) {
  resolveCombo();
  isGameOver = true;
  isSlicing = false;
  lastGameOverAt = performance.now();
  updatePowerupsHUD();
  if (!fromBomb) {
    playGameOverSound();
  }
  gameOverReasonEl.textContent = reason;
  finalScoreEl.textContent = score;
  finalHighscoreEl.textContent = highscore;
  matchCoinsEl.textContent = matchCoins;
  totalCoinsEl.textContent = coins;
  newRecordBadgeEl.classList.toggle("hidden", !isNewRecord);
  gameOverPanel.classList.remove("hidden");
}

function getDifficultyProgress() {
  return Math.min(1, gameFrames / (60 * 90)); // Aumenta gradativamente ao longo de ~90s
}

// Lançamento de frutas e bombas pela parte de baixo da tela
function spawnWave() {
  const progress = getDifficultyProgress();
  const hasGiant = entities.some((e) => e.type === "giant");

  // Chance de lançar uma Fruta Gigante (que exige vários cortes)
  if (!hasGiant && Math.random() < 0.1) {
    const fruitSet = getActiveFruitSet();
    const fruit = fruitSet[Math.floor(Math.random() * fruitSet.length)];
    const radius = 64;
    const spawnWidth = canvas.width * 0.75;
    const startX = (canvas.width - spawnWidth) / 2;
    const x = startX + Math.random() * spawnWidth;
    const y = canvas.height + radius;
    const angleDeg = -90 + (Math.random() * 18 - 9);
    const angleRad = (angleDeg * Math.PI) / 180;
    const force = Math.sqrt(2 * currentGravity * (canvas.height * 0.84));

    entities.push({
      type: "giant",
      fruit,
      x,
      y,
      vx: Math.cos(angleRad) * force,
      vy: Math.sin(angleRad) * force,
      radius,
      hp: 5,
      maxHp: 5,
      lastHitTime: 0,
      hitFlash: 0,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03,
    });
    return;
  }

  let count = 1;
  const waveRoll = Math.random();
  const threeChance = 0.14 + progress * 0.32; // de 14% no início até 46%
  const twoChance = 0.25 + progress * 0.20;   // de 25% no início até 45%

  if (waveRoll < threeChance) {
    count = 3;
  } else if (waveRoll < threeChance + twoChance) {
    count = 2;
  }

  for (let i = 0; i < count; i++) {
    const roll = Math.random();
    const isBomb = roll < 0.16;
    const isPowerup = !isBomb && roll < 0.25;
    const radius = isBomb ? 28 : isPowerup ? 28 : 26 + Math.random() * 10;

    // Posição X aleatória dentro de 75% da largura centralizada na parte inferior
    const spawnWidth = canvas.width * 0.75;
    const startX = (canvas.width - spawnWidth) / 2;
    const x = startX + Math.random() * spawnWidth;
    const y = canvas.height + radius;

    // Ângulo mais fechado para manter as frutas menos espaçadas e facilitar combos
    const angleDeg = -90 + (Math.random() * 28 - 14); // entre -104° e -76°
    const angleRad = (angleDeg * Math.PI) / 180;

    // Puxa levemente para o centro quando nasce mais perto das bordas da área de spawn
    let biasX = 0;
    if (x < canvas.width * 0.3) biasX = 1.6;
    if (x > canvas.width * 0.7) biasX = -1.6;

    const minForce = Math.sqrt(2 * currentGravity * (canvas.height * 0.62));
    const maxForce = Math.sqrt(2 * currentGravity * (canvas.height * 0.88));
    const force = minForce + Math.random() * (maxForce - minForce);

    const vx = Math.cos(angleRad) * force + biasX;
    const vy = Math.sin(angleRad) * force;

    if (isBomb) {
      entities.push({
        type: "bomb",
        x,
        y,
        vx,
        vy,
        radius,
        rotation: 0,
        vr: (Math.random() - 0.5) * 0.08,
      });
    } else if (isPowerup) {
      const powerType = Math.random() < 0.5 ? "double" : "slow";
      entities.push({
        type: "powerup",
        powerType,
        x,
        y,
        vx,
        vy,
        radius,
        rotation: 0,
        vr: (Math.random() - 0.5) * 0.05,
      });
    } else {
      const fruitSet = getActiveFruitSet();
      const fruit = fruitSet[Math.floor(Math.random() * fruitSet.length)];
      entities.push({
        type: "fruit",
        fruit,
        x,
        y,
        vx,
        vy,
        radius: fruit.radius,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.08,
      });
    }
  }
}

// Distância entre ponto e segmento de reta (para não perder cortes rápidos)
function distPointToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);

  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  return Math.hypot(px - projX, py - projY);
}

function checkSlice(p1, p2) {
  // Exige um mínimo de movimento do mouse para contar como corte
  if (Math.hypot(p2.x - p1.x, p2.y - p1.y) < 2) return;

  for (let i = entities.length - 1; i >= 0; i--) {
    const entity = entities[i];
    const dist = distPointToSegment(entity.x, entity.y, p1.x, p1.y, p2.x, p2.y);

    if (dist <= entity.radius) {
      if (entity.type === "bomb") {
        playBombSound();
        spawnExplosion(entity.x, entity.y);
        entities.splice(i, 1);
        triggerGameOver("Você cortou uma bomba!", true);
        return;
      }

      if (entity.type === "powerup") {
        const now = performance.now();
        playPowerupSound();
        if (entity.powerType === "double") {
          doublePointsUntil = now + DOUBLE_POINTS_DURATION;
          spawnJuiceParticles(entity.x, entity.y, "#ffd32a");
          spawnFloatingText(entity.x, entity.y, "⚡ 2x PONTOS!", "#ffd32a");
        } else {
          slowMotionUntil = now + SLOW_MOTION_DURATION;
          spawnJuiceParticles(entity.x, entity.y, "#70e1f5");
          spawnFloatingText(entity.x, entity.y, "❄️ CÂMERA LENTA!", "#70e1f5");
        }
        entities.splice(i, 1);
        updateHUD();
        continue;
      }

      if (entity.type === "giant") {
        const now = performance.now();
        if (now - entity.lastHitTime < 110) continue;

        entity.lastHitTime = now;
        entity.hp -= 1;
        entity.hitFlash = 6;
        entity.vy = Math.min(entity.vy, -3.2); // Mantém no ar um pouco mais a cada corte

        playSliceSound();
        spawnJuiceParticles(entity.x, entity.y, entity.fruit.inner);

        if (entity.hp <= 0) {
          const multiplier = now < doublePointsUntil ? 2 : 1;
          const bonus = 5 * multiplier;
          addScore(bonus);
          playComboSound();
          updateHUD();
          spawnFloatingText(
            entity.x,
            entity.y - 20,
            `GIGANTE! +${bonus}`,
            "#ffd32a"
          );
          spawnSlicedFruit(entity);
          spawnJuiceParticles(entity.x, entity.y, entity.fruit.inner);
          entities.splice(i, 1);
        } else {
          spawnFloatingText(entity.x, entity.y - 25, `${entity.hp}`, "#ffffff");
        }
        continue;
      }

      // Fruta cortada
      const now = performance.now();
      const multiplier = now < doublePointsUntil ? 2 : 1;
      addScore(1 * multiplier);

      if (now - lastSliceTime <= COMBO_WINDOW) {
        comboCount += 1;
      } else {
        resolveCombo();
        comboCount = 1;
      }
      lastSliceTime = now;
      lastComboPos = { x: entity.x, y: entity.y };

      playSliceSound();
      updateHUD();
      spawnFloatingText(
        entity.x,
        entity.y - 10,
        `+${1 * multiplier}`,
        multiplier > 1 ? "#ffd32a" : "#ffffff"
      );
      spawnSlicedFruit(entity);
      spawnJuiceParticles(entity.x, entity.y, entity.fruit.inner);
      entities.splice(i, 1);
    }
  }
}

function spawnSlicedFruit(entity) {
  const { x, y, vx, vy, radius, fruit } = entity;
  slicedHalves.push(
    {
      x,
      y,
      vx: vx - 2.2,
      vy: vy - 1,
      radius,
      fruit,
      side: -1,
      rotation: entity.rotation,
      vr: -0.08,
    },
    {
      x,
      y,
      vx: vx + 2.2,
      vy: vy - 1,
      radius,
      fruit,
      side: 1,
      rotation: entity.rotation,
      vr: 0.08,
    }
  );
}

function spawnJuiceParticles(x, y, color) {
  for (let i = 0; i < 14; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 3 + Math.random() * 4,
      color,
      alpha: 1,
    });
  }
}

function spawnExplosion(x, y) {
  for (let i = 0; i < 30; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 4 + Math.random() * 6,
      color: i % 2 === 0 ? "#ff4757" : "#ffa502",
      alpha: 1,
    });
  }
}

function update() {
  const now = performance.now();
  const timeScale = now < slowMotionUntil ? SLOW_MOTION_SCALE : 1;

  if (!isGameOver) {
    if (comboCount > 0 && now - lastSliceTime > COMBO_WINDOW) {
      resolveCombo();
    }

    updatePowerupsHUD();

    gameFrames += timeScale;
    const progress = getDifficultyProgress();
    currentGravity = BASE_GRAVITY + (MAX_GRAVITY - BASE_GRAVITY) * progress;

    spawnTimer += timeScale;
    if (spawnTimer >= spawnInterval) {
      spawnWave();
      spawnTimer = 0;
      spawnInterval = Math.round(
        BASE_SPAWN_INTERVAL - (BASE_SPAWN_INTERVAL - MIN_SPAWN_INTERVAL) * progress
      );
    }
  }

  // Atualiza frutas, bombas e power-ups inteiros
  for (let i = entities.length - 1; i >= 0; i--) {
    const e = entities[i];
    e.x += e.vx * timeScale;
    e.y += e.vy * timeScale;
    e.vy += currentGravity * timeScale;
    e.rotation += e.vr * timeScale;
    if (e.hitFlash > 0) e.hitFlash--;

    // Verifica se caiu abaixo da tela após subir (vy > 0)
    if (e.vy > 0 && e.y - e.radius > canvas.height) {
      if ((e.type === "fruit" || e.type === "giant") && !isGameOver) {
        lives -= 1;
        playMissSound();
        updateHUD();
        if (lives <= 0) {
          triggerGameOver("Você perdeu todas as suas vidas!");
        }
      }
      entities.splice(i, 1);
    }
  }

  // Atualiza metades cortadas
  for (let i = slicedHalves.length - 1; i >= 0; i--) {
    const h = slicedHalves[i];
    h.x += h.vx * timeScale;
    h.y += h.vy * timeScale;
    h.vy += currentGravity * timeScale;
    h.rotation += h.vr * timeScale;

    if (h.y - h.radius > canvas.height + 50) {
      slicedHalves.splice(i, 1);
    }
  }

  // Atualiza partículas
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * timeScale;
    p.y += p.vy * timeScale;
    p.vy += currentGravity * 0.4 * timeScale;
    p.alpha -= 0.025;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
    }
  }

  // Atualiza textos flutuantes (combos, pontos e power-ups)
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y += ft.vy;
    ft.alpha -= 0.02;
    if (ft.alpha <= 0) {
      floatingTexts.splice(i, 1);
    }
  }

  // Limpa pontos antigos da lâmina
  bladePoints = bladePoints.filter((pt) => now - pt.time < BLADE_LIFETIME);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Efeitos visuais na tela quando power-ups estão ativos
  const nowTime = performance.now();
  if (!isGameOver) {
    if (nowTime < slowMotionUntil) {
      ctx.save();
      ctx.fillStyle = "rgba(0, 210, 211, 0.14)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }
    if (nowTime < doublePointsUntil) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 211, 42, 0.09)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }
  }

  // Desenha partículas
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Desenha metades cortadas com casca, borda clara e sementes
  for (const h of slicedHalves) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.rotate(h.rotation);
    ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;

    const startA = h.side === -1 ? Math.PI * 0.5 : -Math.PI * 0.5;
    const endA = h.side === -1 ? Math.PI * 1.5 : Math.PI * 0.5;

    ctx.beginPath();
    ctx.arc(0, 0, h.radius, startA, endA);
    ctx.closePath();
    ctx.fillStyle = h.fruit.color;
    ctx.fill();

    ctx.shadowColor = "transparent";
    ctx.beginPath();
    ctx.arc(0, 0, h.radius * 0.86, startA, endA);
    ctx.closePath();
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, h.radius * 0.78, startA, endA);
    ctx.closePath();
    ctx.fillStyle = h.fruit.inner;
    ctx.fill();

    // Sementes sutis na polpa
    ctx.fillStyle = "rgba(35, 25, 20, 0.45)";
    const seedX = h.side === -1 ? -h.radius * 0.36 : h.radius * 0.36;
    for (const sy of [-h.radius * 0.25, 0, h.radius * 0.25]) {
      ctx.beginPath();
      ctx.ellipse(seedX, sy, 2.5, 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // Desenha frutas e bombas
  for (const e of entities) {
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.rotation);

    if (e.type === "bomb") {
      // Corpo metálico da bomba com gradiente
      ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;

      const bombGrad = ctx.createRadialGradient(
        -e.radius * 0.3, -e.radius * 0.3, e.radius * 0.15,
        0, 0, e.radius
      );
      bombGrad.addColorStop(0, "#485460");
      bombGrad.addColorStop(0.6, "#1e272e");
      bombGrad.addColorStop(1, "#0f1418");

      ctx.beginPath();
      ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
      ctx.fillStyle = bombGrad;
      ctx.fill();

      ctx.shadowColor = "transparent";
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#576574";
      ctx.stroke();

      // Pavio e faísca animada
      ctx.beginPath();
      ctx.moveTo(0, -e.radius);
      ctx.quadraticCurveTo(10, -e.radius - 13, 16, -e.radius - 6);
      ctx.strokeStyle = "#d2dae2";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.stroke();

      const sparkSize = 4 + Math.sin(nowTime * 0.03) * 2;
      ctx.shadowColor = "#ff9f43";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(16, -e.radius - 6, sparkSize, 0, Math.PI * 2);
      ctx.fillStyle = "#ffd32a";
      ctx.fill();

      // Símbolo de perigo
      ctx.shadowColor = "#ff4757";
      ctx.shadowBlur = 8;
      ctx.fillStyle = "#ff5e57";
      ctx.font = "bold 20px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✕", 0, 1);
    } else if (e.type === "powerup") {
      const isDouble = e.powerType === "double";
      ctx.shadowColor = isDouble ? "#ffd32a" : "#00d2d3";
      ctx.shadowBlur = 18;

      ctx.beginPath();
      ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
      ctx.fillStyle = isDouble ? "#ffa801" : "#00a8ff";
      ctx.fill();

      ctx.lineWidth = 3;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 20px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(isDouble ? "2x" : "❄️", 0, 1);
    } else if (e.type === "giant") {
      // Fruta Gigante com brilho, rachaduras e contador de cortes
      ctx.shadowColor = "#ffd32a";
      ctx.shadowBlur = 16;

      ctx.beginPath();
      ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
      ctx.fillStyle = e.hitFlash > 0 ? "#ffffff" : e.fruit.color;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffd32a";
      ctx.stroke();

      // Brilho
      ctx.beginPath();
      ctx.arc(-e.radius * 0.3, -e.radius * 0.3, e.radius * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      ctx.fill();

      // Rachaduras conforme recebe cortes
      const hitsTaken = e.maxHp - e.hp;
      if (hitsTaken > 0) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        ctx.lineWidth = 3;
        for (let c = 0; c < hitsTaken; c++) {
          const angle = (c * Math.PI * 2) / e.maxHp;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(angle) * (e.radius * 0.8), Math.sin(angle) * (e.radius * 0.8));
          ctx.stroke();
        }
      }

      // Número de cortes restantes sem rotação
      ctx.rotate(-e.rotation);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "rgba(0, 0, 0, 0.75)";
      ctx.lineWidth = 4;
      ctx.font = "bold 28px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeText(`${e.hp}`, 0, 2);
      ctx.fillText(`${e.hp}`, 0, 2);
    } else {
      // Fruta com sombra, gradiente e folhinha
      ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;

      const grad = ctx.createRadialGradient(
        -e.radius * 0.3, -e.radius * 0.3, e.radius * 0.15,
        0, 0, e.radius
      );
      grad.addColorStop(0, e.fruit.inner);
      grad.addColorStop(0.38, e.fruit.color);
      grad.addColorStop(1, e.fruit.color);

      ctx.beginPath();
      ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.shadowColor = "transparent";
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(0, 0, 0, 0.22)";
      ctx.stroke();

      // Folhinha no topo
      ctx.beginPath();
      ctx.ellipse(4, -e.radius + 2, 7, 3.5, -0.5, 0, Math.PI * 2);
      ctx.fillStyle = "#2ecc71";
      ctx.fill();

      // Brilho especular
      ctx.beginPath();
      ctx.arc(-e.radius * 0.32, -e.radius * 0.32, e.radius * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.fill();
    }

    ctx.restore();
  }

  // Desenha textos flutuantes
  for (const ft of floatingTexts) {
    ctx.save();
    ctx.globalAlpha = ft.alpha;
    ctx.font = "bold 24px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = ft.color;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.7)";
    ctx.lineWidth = 4;
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }

  // Desenha o rastro da lâmina
  if (bladePoints.length > 1) {
    const now = performance.now();
    const blade = getActiveBlade();

    for (let i = 1; i < bladePoints.length; i++) {
      const p1 = bladePoints[i - 1];
      const p2 = bladePoints[i];
      const age = (now - p2.time) / BLADE_LIFETIME;
      const alpha = Math.max(0, 1 - age);

      ctx.save();
      if (blade.rainbow) {
        const hue = (now * 0.35 + i * 24) % 360;
        ctx.strokeStyle = `hsla(${hue}, 95%, 65%, ${alpha})`;
        ctx.shadowColor = `hsl(${hue}, 95%, 65%)`;
      } else {
        ctx.strokeStyle = `rgba(${blade.stroke}, ${alpha})`;
        ctx.shadowColor = blade.glow;
      }
      ctx.lineWidth = Math.max(2, (1 - age) * 11);
      ctx.lineCap = "round";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      // Núcleo branco afiado da lâmina
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
      ctx.lineWidth = Math.max(1, (1 - age) * 4);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.restore();
    }
  }
  // Desenha indicador do dedo indicador no modo Câmera
  if (controlMode === "camera" && handCursor && !isGameOver) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(handCursor.x, handCursor.y, isSlicing ? 12 : 14, 0, Math.PI * 2);
    ctx.strokeStyle = isSlicing ? "#70e1f5" : "#ffd32a";
    ctx.lineWidth = 3;
    ctx.shadowColor = isSlicing ? "#00d2d3" : "#ffa801";
    ctx.shadowBlur = 12;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(handCursor.x, handCursor.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();
  }
}

function gameLoop() {
  update();
  draw();
  if (!isGameOver || particles.length > 0 || slicedHalves.length > 0 || floatingTexts.length > 0) {
    animationId = requestAnimationFrame(gameLoop);
  }
}

updateCoinsDisplay();
setControlMode(controlMode);
