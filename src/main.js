/**
 * La última nevada de diciembre
 * Motor principal: timeline, render, controles, subtítulos y partículas.
 */

import { SnowSystem, SparkSystem } from "./particles.js";
import { TOTAL_DURATION, SCENES, getSceneAt, getSubtitlesAt } from "./timeline.js";

// ---------- Estado global ----------
const state = {
  playing: false,
  muted: false,
  time: 0,
  lastTs: 0,
  width: 0,
  height: 0,
  dpr: Math.min(window.devicePixelRatio || 1, 2),
  reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches
};

// ---------- DOM ----------
const $ = (sel) => document.querySelector(sel);
const cover = $("#cover");
const stage = $("#stage");
const canvas = $("#main-canvas");
const ctx = canvas.getContext("2d");
const subEl = $("#subtitles");
const controls = $("#controls");
const progress = $("#progress");
const timeCurrent = $("#time-current");
const btnPlay = $("#btn-play");
const btnSound = $("#btn-sound");
const btnRestart = $("#btn-restart");
const btnFs = $("#btn-fs");
const btnStart = $("#btn-start");

// ---------- Sistemas ----------
const snow = new SnowSystem(canvas, 47);
const sparks = new SparkSystem(91);
let coverSnow = null;

// ---------- Utilidades ----------
function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function resize() {
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  canvas.width = state.width * state.dpr;
  canvas.height = state.height * state.dpr;
  canvas.style.width = state.width + "px";
  canvas.style.height = state.height + "px";
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  snow.resize(state.width, state.height);

  if (coverSnow) {
    const c = $("#cover-snow");
    c.width = state.width * state.dpr;
    c.height = state.height * state.dpr;
    c.style.width = state.width + "px";
    c.style.height = state.height + "px";
  }
}

// ---------- Render de escenas (versión base cinematográfica) ----------
function drawBackground(scene, t) {
  const [r, g, b] = scene.color;
  // Gradiente vertical suave
  const grad = ctx.createLinearGradient(0, 0, 0, state.height);
  grad.addColorStop(0, `rgb(${r + 8},${g + 10},${b + 18})`);
  grad.addColorStop(0.55, `rgb(${r},${g},${b})`);
  grad.addColorStop(1, `rgb(${Math.max(0, r - 6)},${Math.max(0, g - 4)},${Math.max(0, b - 2)})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, state.width, state.height);
}

function drawStars(t, intensity = 0.4) {
  // Estrellas fijas con parpadeo suave (semilla determinista)
  ctx.save();
  for (let i = 0; i < 60; i++) {
    const x = ((i * 137.5) % 100) / 100 * state.width;
    const y = ((i * 89.3) % 55) / 100 * state.height * 0.55;
    const twinkle = 0.5 + 0.5 * Math.sin(t * 1.2 + i * 0.7);
    const a = intensity * twinkle * (0.3 + (i % 5) * 0.12);
    ctx.beginPath();
    ctx.arc(x, y, 0.7 + (i % 3) * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(220, 230, 255, ${a})`;
    ctx.fill();
  }
  ctx.restore();
}

function drawWindow(x, y, w, h, warm = true, flicker = 0) {
  // Ventana con luz
  const light = warm
    ? `rgba(255, 200, 120, ${0.55 + flicker * 0.15})`
    : `rgba(160, 190, 230, ${0.25 + flicker * 0.1})`;
  ctx.fillStyle = light;
  ctx.fillRect(x, y, w, h);
  // Marco
  ctx.strokeStyle = "rgba(40, 30, 25, 0.7)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  // Cruz del marco
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function drawPaperStar(x, y, size, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? size : size * 0.42;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = "rgba(240, 230, 210, 0.92)";
  ctx.fill();
  ctx.strokeStyle = "rgba(180, 160, 130, 0.6)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

function drawCrystalStar(x, y, size, crack = false) {
  ctx.save();
  ctx.translate(x, y);
  // Mitades complementarias
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? size : size * 0.4;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
  grad.addColorStop(0, "rgba(220, 235, 255, 0.75)");
  grad.addColorStop(0.6, "rgba(160, 190, 230, 0.45)");
  grad.addColorStop(1, "rgba(100, 140, 200, 0.15)");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = "rgba(200, 220, 255, 0.7)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (crack) {
    ctx.beginPath();
    ctx.moveTo(-size * 0.15, -size * 0.5);
    ctx.lineTo(size * 0.1, size * 0.35);
    ctx.strokeStyle = "rgba(180, 200, 230, 0.55)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}

function drawStationSilhouette(t) {
  // Silueta simple de estación + reloj
  const cx = state.width * 0.5;
  const baseY = state.height * 0.72;

  // Andén
  ctx.fillStyle = "rgba(30, 35, 48, 0.85)";
  ctx.fillRect(0, baseY, state.width, state.height - baseY);

  // Estructura
  ctx.fillStyle = "rgba(45, 50, 65, 0.7)";
  ctx.fillRect(cx - 180, baseY - 120, 360, 120);

  // Arcos / ventanas
  for (let i = -2; i <= 2; i++) {
    const wx = cx + i * 70;
    ctx.fillStyle = "rgba(255, 190, 110, 0.12)";
    ctx.beginPath();
    ctx.arc(wx, baseY - 50, 22, Math.PI, 0);
    ctx.fill();
  }

  // Reloj
  ctx.beginPath();
  ctx.arc(cx, baseY - 150, 28, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(240, 230, 200, 0.25)";
  ctx.fill();
  ctx.strokeStyle = "rgba(200, 180, 140, 0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Manecillas
  const angle = (t * 0.02) % (Math.PI * 2);
  ctx.beginPath();
  ctx.moveTo(cx, baseY - 150);
  ctx.lineTo(cx + Math.cos(angle) * 16, baseY - 150 + Math.sin(angle) * 16);
  ctx.strokeStyle = "rgba(220, 200, 160, 0.7)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawScene(scene, t) {
  drawBackground(scene, t);
  drawStars(t, scene.id === 1 || scene.id === 8 ? 0.55 : 0.3);

  const local = t - scene.start;
  const progress = local / (scene.end - scene.start);

  switch (scene.id) {
    case 1: {
      // Dos ciudades: ventanas a izquierda y derecha
      const flicker = Math.sin(t * 2.1) * 0.5 + 0.5;
      drawWindow(state.width * 0.18, state.height * 0.42, 38, 48, true, flicker);
      drawWindow(state.width * 0.28, state.height * 0.38, 28, 36, true, flicker * 0.8);
      drawWindow(state.width * 0.68, state.height * 0.35, 32, 42, false, 0.3);
      drawWindow(state.width * 0.78, state.height * 0.48, 26, 34, false, 0.2);
      // Estrella de papel al final
      if (progress > 0.75) {
        const alpha = Math.min(1, (progress - 0.75) / 0.2);
        ctx.globalAlpha = alpha;
        drawPaperStar(state.width * 0.72, state.height * 0.4, 18 + progress * 8, t * 0.1);
        ctx.globalAlpha = 1;
      }
      break;
    }
    case 2:
    case 5:
    case 7: {
      drawStationSilhouette(t);
      if (scene.id === 2 && progress > 0.3) {
        drawPaperStar(state.width * 0.42 + Math.sin(t) * 20, state.height * 0.62, 12, t * 0.3);
      }
      if (scene.id === 7 && progress > 0.7) {
        drawCrystalStar(state.width * 0.5, state.height * 0.55, 22, true);
      }
      break;
    }
    case 3: {
      // Ventanas paralelas
      drawWindow(state.width * 0.22, state.height * 0.38, 44, 56, true, Math.sin(t * 1.5) * 0.3 + 0.5);
      drawWindow(state.width * 0.68, state.height * 0.4, 40, 52, true, Math.sin(t * 1.7 + 1) * 0.3 + 0.5);
      break;
    }
    case 4: {
      // Estrellas de cristal
      const sep = Math.max(0, 1 - progress * 1.4) * 40;
      drawCrystalStar(state.width * 0.5 - sep, state.height * 0.48, 28, false);
      drawCrystalStar(state.width * 0.5 + sep, state.height * 0.48, 28, false);
      break;
    }
    case 6: {
      // Bosque / lago sugerido
      ctx.fillStyle = "rgba(20, 35, 40, 0.4)";
      for (let i = 0; i < 9; i++) {
        const tx = state.width * (0.1 + i * 0.1);
        const th = 80 + (i % 3) * 40;
        ctx.beginPath();
        ctx.moveTo(tx, state.height * 0.7);
        ctx.lineTo(tx - 18, state.height * 0.7 - th);
        ctx.lineTo(tx + 18, state.height * 0.7 - th);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }
    case 8: {
      drawStationSilhouette(t);
      drawCrystalStar(state.width * 0.5, state.height * 0.52, 26, true);
      // Título final
      if (progress > 0.7) {
        const a = Math.min(1, (progress - 0.7) / 0.2);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.font = `400 ${Math.min(42, state.width * 0.06)}px "Cormorant Garamond", serif`;
        ctx.fillStyle = "#e8f0f8";
        ctx.textAlign = "center";
        ctx.fillText("La última nevada de diciembre", state.width / 2, state.height * 0.28);
        ctx.font = `italic 400 ${Math.min(20, state.width * 0.03)}px "Cormorant Garamond", serif`;
        ctx.fillStyle = "#8ba3c7";
        ctx.fillText("Hay historias que todavía esperan su siguiente página", state.width / 2, state.height * 0.35);
        ctx.restore();
      }
      break;
    }
  }
}

// ---------- Subtítulos ----------
let lastSubText = "";
function updateSubtitles(t) {
  const active = getSubtitlesAt(t);
  if (active.length === 0) {
    if (lastSubText) {
      subEl.classList.remove("visible");
      lastSubText = "";
    }
    return;
  }
  const s = active[active.length - 1];
  const html = s.dialog
    ? `<span class="dialog">«${s.text}»</span>`
    : s.text;
  if (html !== lastSubText) {
    subEl.innerHTML = html;
    subEl.classList.add("visible");
    lastSubText = html;
  }
}

// ---------- Loop principal ----------
function frame(ts) {
  if (!state.lastTs) state.lastTs = ts;
  const dt = Math.min(0.05, (ts - state.lastTs) / 1000);
  state.lastTs = ts;

  if (state.playing) {
    state.time += dt;
    if (state.time >= TOTAL_DURATION) {
      state.time = TOTAL_DURATION;
      state.playing = false;
      updatePlayButton();
    }
  }

  const scene = getSceneAt(state.time);
  drawScene(scene, state.time);

  // Nieve
  const wind = Math.sin(state.time * 0.15) * 0.35;
  snow.update(dt, wind);
  snow.draw(ctx);

  sparks.update(dt);
  sparks.draw(ctx);

  updateSubtitles(state.time);

  // UI
  progress.value = state.time;
  timeCurrent.textContent = formatTime(state.time);

  requestAnimationFrame(frame);
}

// ---------- Controles ----------
function updatePlayButton() {
  const playIcon = btnPlay.querySelector(".icon-play");
  const pauseIcon = btnPlay.querySelector(".icon-pause");
  if (state.playing) {
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
  } else {
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
  }
}

function togglePlay() {
  state.playing = !state.playing;
  updatePlayButton();
  if (state.playing) controls.classList.add("visible");
}

function seek(t) {
  state.time = Math.max(0, Math.min(TOTAL_DURATION, t));
  state.lastTs = 0;
}

btnStart.addEventListener("click", () => {
  cover.classList.add("hidden");
  stage.classList.remove("hidden");
  state.playing = true;
  updatePlayButton();
  controls.classList.add("visible");
  // Ocultar controles tras unos segundos
  setTimeout(() => {
    if (state.playing) controls.classList.remove("visible");
  }, 3500);
});

btnPlay.addEventListener("click", togglePlay);
btnRestart.addEventListener("click", () => {
  seek(0);
  state.playing = true;
  updatePlayButton();
});

btnSound.addEventListener("click", () => {
  state.muted = !state.muted;
  btnSound.querySelector(".icon-sound").classList.toggle("hidden", state.muted);
  btnSound.querySelector(".icon-mute").classList.toggle("hidden", !state.muted);
});

btnFs.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
});

progress.addEventListener("input", (e) => {
  seek(parseFloat(e.target.value));
});

// Teclado
window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    if (!cover.classList.contains("hidden")) btnStart.click();
    else togglePlay();
  }
});

// Mostrar controles al mover
let hideTimer;
stage.addEventListener("mousemove", () => {
  controls.classList.add("visible");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    if (state.playing) controls.classList.remove("visible");
  }, 2500);
});
stage.addEventListener("touchstart", () => {
  controls.classList.add("visible");
});

// ---------- Portada nieve ----------
function initCoverSnow() {
  const c = $("#cover-snow");
  coverSnow = new SnowSystem(c, 23);
  coverSnow.resize(window.innerWidth, window.innerHeight);
  function loop() {
    if (cover.classList.contains("hidden")) return;
    const ctxc = c.getContext("2d");
    ctxc.clearRect(0, 0, window.innerWidth, window.innerHeight);
    coverSnow.update(1 / 60, 0.1);
    coverSnow.draw(ctxc);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

// ---------- Arranque ----------
window.addEventListener("resize", resize);
resize();
initCoverSnow();
requestAnimationFrame(frame);

console.log("%cLa última nevada de diciembre", "color:#e8b86d;font-size:14px;font-family:serif");
console.log("Motor iniciado. Duración total:", TOTAL_DURATION, "s");
