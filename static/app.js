const I18N = {
  km: {
    appTitle: "សំឡេង AI",
    appSub: "Paste អត្ថបទ ហើយស្តាប់សំឡេងពីរោះធម្មជាតិ",
    installApp: "ដំឡើង App",
    pasteAndRead: "Paste & អានភ្លាម",
    autoReadPaste: "អានស្វ័យប្រវត្តិពេល Paste",
    sample: "អត្ថបទគំរូ",
    clear: "សម្អាត",
    chars: "តួអក្សរ",
    estDuration: "រយៈពេលប៉ាន់ស្មាន",
    downloadMp3: "ទាញយក MP3",
    readAloud: "អានអត្ថបទ",
    generating: "កំពុងបង្កើតសំឡេង...",
    recentHistory: "ប្រវត្តិអានថ្មីៗ",
    clearAll: "លុបទាំងអស់",
    noHistory: "មិនទាន់មានប្រវត្តិអាននៅឡើយទេ — សាកល្បង Paste អត្ថបទខាងលើ!",
    chooseVoice: "ជ្រើសរើសសំឡេង",
    autoLang: "ស្វ័យប្រវត្តិ",
    allLangs: "ទាំងអស់",
    voiceTuning: "កែសម្រួលសំឡេង",
    reset: "កំណត់ឡើងវិញ",
    speed: "ល្បឿនអាន",
    pitch: "កម្រិតសំឡេង (Pitch)",
    pitchDeep: "ធ្ងន់",
    pitchNormal: "ធម្មតា",
    pitchBright: "ស្រួយ",
    volume: "កម្រិតឮ",
    placeholder:
      "Paste ឬវាយអត្ថបទនៅទីនេះ... វានឹងអានអោយអ្នកស្តាប់ដោយសំឡេងពីរោះធម្មជាតិ 🎧\n\nTip: ចុច Ctrl+V ដើម្បី Paste ហើយវានឹងអានដោយស្វ័យប្រវត្តិ!",
    toastEmpty: "សូម Paste ឬវាយអត្ថបទជាមុនសិន!",
    toastClipboardEmpty: "Clipboard មិនមានអត្ថបទទេ!",
    toastClipboardDenied: "មិនអាចអាន Clipboard បានទេ — សូមចុច Ctrl+V ផ្ទាល់!",
    toastDownloaded: "បានទាញយកឯកសារ MP3 រួចរាល់!",
    toastError: "មានបញ្ហាក្នុងការបង្កើតសំឡេង៖ ",
  },
  en: {
    appTitle: "Samleng AI",
    appSub: "Paste any text and listen with natural Neural voices",
    installApp: "Install App",
    pasteAndRead: "Paste & Read",
    autoReadPaste: "Auto-read on Paste",
    sample: "Sample",
    clear: "Clear",
    chars: "chars",
    estDuration: "est. time",
    downloadMp3: "Download MP3",
    readAloud: "Read Aloud",
    generating: "Generating voice...",
    recentHistory: "Recent History",
    clearAll: "Clear all",
    noHistory: "No reading history yet — paste some text above to begin!",
    chooseVoice: "Choose Voice",
    autoLang: "Auto-detect",
    allLangs: "All",
    voiceTuning: "Voice Tuning",
    reset: "Reset",
    speed: "Speed",
    pitch: "Pitch",
    pitchDeep: "Deep",
    pitchNormal: "Normal",
    pitchBright: "Bright",
    volume: "Volume",
    placeholder:
      "Paste or type your text here... It will read aloud in a smooth, natural voice 🎧\n\nTip: Press Ctrl+V to paste and start listening automatically!",
    toastEmpty: "Please paste or type some text first!",
    toastClipboardEmpty: "Your clipboard is empty!",
    toastClipboardDenied: "Clipboard access blocked — press Ctrl+V directly!",
    toastDownloaded: "MP3 file downloaded!",
    toastError: "Failed to generate audio: ",
  },
};

const SAMPLES = [
  "សួស្តី! ស្វាគមន៍មកកាន់កម្មវិធី សំឡេង AI។ អ្នកគ្រាន់តែ Paste អត្ថបទណាមួយចូលមកទីនេះ វានឹងអានអោយអ្នកស្តាប់ភ្លាមៗ ដោយសំឡេងទន់ភ្លន់ ពីរោះ និងធម្មជាតិបំផុត។ អ្នកក៏អាចកែល្បឿនអាន កម្រិតសំឡេង ឬទាញយកជាឯកសារ MP3 ទុកស្តាប់ពេលក្រោយបានផងដែរ!",
  "Welcome to Samleng AI! Simply paste any article, story, or note right here, and enjoy listening to it in a smooth, expressive neural voice. You can adjust speed, pitch, or download the audio as an MP3 with one click.",
  "ការអានសៀវភៅ និងការស្តាប់ចំណេះដឹងថ្មីៗជារៀងរាល់ថ្ងៃ ជួយពង្រីកការគិត បង្កើនគំនិតច្នៃប្រឌិត និងផ្តល់នូវភាពស្ងប់ស្ងាត់ក្នុងចិត្ត។ សូមរីករាយជាមួយការស្តាប់របស់អ្នក!",
];

// When running inside Capacitor native app, point API calls to your live Render URL
const API_BASE =
  window.SAMLENG_API_BASE ||
  (window.location.protocol === "capacitor:" || window.location.protocol === "file:"
    ? "https://samleng-ai-tts.onrender.com"
    : "");

const state = {
  uiLang: localStorage.getItem("tts_ui_lang") || "km",
  theme: localStorage.getItem("tts_theme") || "dark",
  voices: [],
  selectedVoice: localStorage.getItem("tts_voice") || "km-KH-SreymomNeural",
  langFilter: "all",
  rate: parseFloat(localStorage.getItem("tts_rate") || "1.0"),
  pitch: parseInt(localStorage.getItem("tts_pitch") || "0", 10),
  volume: parseFloat(localStorage.getItem("tts_volume") || "1.0"),
  currentAudioUrl: null,
  isGenerating: false,
  sampleIdx: 0,
  history: JSON.parse(localStorage.getItem("tts_history") || "[]"),
};

// DOM Elements
const $ = (id) => document.getElementById(id);
const textInput = $("textInput");
const speakBtn = $("speakBtn");
const speakBtnText = $("speakBtnText");
const speakSpinner = $("speakSpinner");
const speakIcon = $("speakIcon");
const pasteAndReadBtn = $("pasteAndReadBtn");
const autoReadOnPaste = $("autoReadOnPaste");
const autoDetectLang = $("autoDetectLang");
const sampleBtn = $("sampleBtn");
const clearBtn = $("clearBtn");
const downloadBtn = $("downloadBtn");
const dockDownloadBtn = $("dockDownloadBtn");
const charCount = $("charCount");
const estTime = $("estTime");
const detectedBadge = $("detectedBadge");
const voiceList = $("voiceList");
const langPills = $("langPills");
const rateSlider = $("rateSlider");
const rateValue = $("rateValue");
const pitchSlider = $("pitchSlider");
const pitchValue = $("pitchValue");
const volumeSlider = $("volumeSlider");
const volumeValue = $("volumeValue");
const resetTuningBtn = $("resetTuningBtn");
const historyList = $("historyList");
const clearHistoryBtn = $("clearHistoryBtn");
const playerDock = $("playerDock");
const audioPlayer = $("audioPlayer");
const playPauseBtn = $("playPauseBtn");
const dockPlayIcon = $("dockPlayIcon");
const dockPauseIcon = $("dockPauseIcon");
const stopBtn = $("stopBtn");
const rewindBtn = $("rewindBtn");
const forwardBtn = $("forwardBtn");
const seekSlider = $("seekSlider");
const currentTimeEl = $("currentTime");
const totalTimeEl = $("totalTime");
const nowPlayingVoice = $("nowPlayingVoice");
const toastEl = $("toast");
const themeToggle = $("themeToggle");
const langToggle = $("langToggle");
const visualizerCanvas = $("visualizer");

let toastTimer = null;
let audioCtx = null;
let analyser = null;
let sourceNode = null;
let animFrameId = null;

function t(key) {
  return (I18N[state.uiLang] && I18N[state.uiLang][key]) || key;
}

function showToast(message, isError = false) {
  toastEl.textContent = message;
  toastEl.classList.toggle("error", isError);
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3200);
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("tts_theme", theme);
  $("iconSun").classList.toggle("hidden", theme !== "dark");
  $("iconMoon").classList.toggle("hidden", theme === "dark");
}

function applyUiLanguage(lang) {
  state.uiLang = lang;
  localStorage.setItem("tts_ui_lang", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });
  textInput.placeholder = t("placeholder");
  $("langToggleText").textContent = lang === "km" ? "ខ្មែរ / EN" : "EN / ខ្មែរ";
  renderVoices();
  renderHistory();
}

function formatTime(seconds) {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function detectScriptLocal(text) {
  if (!text.trim()) return null;
  const km = (text.match(/[\u1780-\u17FF]/g) || []).length;
  const th = (text.match(/[\u0E00-\u0E7F]/g) || []).length;
  const ja = (text.match(/[\u3040-\u30FF]/g) || []).length;
  const ko = (text.match(/[\uAC00-\uD7AF]/g) || []).length;
  const zh = (text.match(/[\u4E00-\u9FFF]/g) || []).length;
  const en = (text.match(/[A-Za-z]/g) || []).length;

  const scores = [
    { lang: "km", label: "ខ្មែរ", count: km },
    { lang: "th", label: "ไทย", count: th },
    { lang: "ja", label: "日本語", count: ja * 2 },
    { lang: "ko", label: "한국어", count: ko },
    { lang: "zh", label: "中文", count: ja === 0 ? zh : 0 },
  ];
  scores.sort((a, b) => b.count - a.count);
  if (scores[0].count >= 2 && scores[0].count >= en * 0.25) {
    return scores[0];
  }
  if (en > 0) return { lang: "en", label: "English", count: en };
  return null;
}

function updateStats() {
  const text = textInput.value;
  const len = text.length;
  charCount.textContent = len.toLocaleString();

  // Approximate reading speed (~13 chars/sec at 1.0x)
  const estSec = Math.ceil(len / (13 * state.rate));
  estTime.textContent = len === 0 ? "0s" : estSec < 60 ? `${estSec}s` : formatTime(estSec);

  const detected = detectScriptLocal(text);
  if (detected) {
    detectedBadge.textContent = detected.label;
    detectedBadge.classList.remove("hidden");

    if (autoDetectLang.checked) {
      const currentObj = state.voices.find((v) => v.id === state.selectedVoice);
      if (!currentObj || currentObj.lang !== detected.lang) {
        const match = state.voices.find((v) => v.lang === detected.lang);
        if (match) {
          selectVoice(match.id, false);
        }
      }
    }
  } else {
    detectedBadge.classList.add("hidden");
  }
}

function selectVoice(voiceId, disableAuto = false) {
  state.selectedVoice = voiceId;
  localStorage.setItem("tts_voice", voiceId);
  if (disableAuto) {
    autoDetectLang.checked = false;
  }
  renderVoices();
}

function renderVoices() {
  voiceList.innerHTML = "";
  const filtered =
    state.langFilter === "all"
      ? state.voices
      : state.voices.filter((v) => v.lang === state.langFilter);

  filtered.forEach((v) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `voice-item ${v.id === state.selectedVoice ? "active" : ""}`;
    const styleText = state.uiLang === "km" ? v.style : v.styleEn;
    btn.innerHTML = `
      <div class="voice-left">
        <div class="voice-avatar ${v.gender.toLowerCase()}">${v.badge}</div>
        <div class="voice-info">
          <div class="voice-name">${v.name}</div>
          <div class="voice-style">${styleText}</div>
        </div>
      </div>
      <div class="voice-check">${
        v.id === state.selectedVoice
          ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>'
          : ""
      }</div>
    `;
    btn.addEventListener("click", () => selectVoice(v.id, true));
    voiceList.appendChild(btn);
  });
}

function syncTuningUI() {
  rateSlider.value = state.rate;
  rateValue.textContent = `${state.rate.toFixed(2).replace(/\.00$/, ".0")}x`;
  pitchSlider.value = state.pitch;
  pitchValue.textContent = `${state.pitch >= 0 ? "+" : ""}${state.pitch} Hz`;
  volumeSlider.value = state.volume;
  volumeValue.textContent = `${Math.round(state.volume * 100)}%`;
  audioPlayer.volume = state.volume;

  document.querySelectorAll(".preset-chip").forEach((chip) => {
    const val = parseFloat(chip.getAttribute("data-rate"));
    chip.classList.toggle("active", Math.abs(val - state.rate) < 0.01);
  });
}

function addHistory(text, voiceId) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const voiceObj = state.voices.find((v) => v.id === voiceId);
  const entry = {
    id: Date.now(),
    text: trimmed.slice(0, 2000),
    preview: trimmed.replace(/\s+/g, " ").slice(0, 80),
    voiceId,
    voiceName: voiceObj ? voiceObj.name : voiceId,
  };
  state.history = [entry, ...state.history.filter((h) => h.text !== entry.text)].slice(0, 12);
  localStorage.setItem("tts_history", JSON.stringify(state.history));
  renderHistory();
}

function renderHistory() {
  if (!state.history.length) {
    historyList.innerHTML = `<p class="empty-hint">${t("noHistory")}</p>`;
    return;
  }
  historyList.innerHTML = "";
  state.history.forEach((item) => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `
      <span class="history-text">${escapeHtml(item.preview)}</span>
      <span class="history-meta">${escapeHtml(item.voiceName)}</span>
    `;
    div.addEventListener("click", () => {
      textInput.value = item.text;
      if (item.voiceId) selectVoice(item.voiceId, false);
      updateStats();
      speakNow();
    });
    historyList.appendChild(div);
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);
}

function setGenerating(loading) {
  state.isGenerating = loading;
  speakBtn.disabled = loading;
  pasteAndReadBtn.disabled = loading;
  speakSpinner.classList.toggle("hidden", !loading);
  speakIcon.classList.toggle("hidden", loading);
  speakBtnText.textContent = loading ? t("generating") : t("readAloud");
}

function setupVisualizer() {
  if (audioCtx) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    sourceNode = audioCtx.createMediaElementSource(audioPlayer);
    sourceNode.connect(analyser);
    analyser.connect(audioCtx.destination);
  } catch {
    // Visualizer is optional
  }
}

function drawVisualizer() {
  if (!analyser || audioPlayer.paused) {
    cancelAnimationFrame(animFrameId);
    const ctx = visualizerCanvas.getContext("2d");
    ctx.clearRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);
    return;
  }

  const ctx = visualizerCanvas.getContext("2d");
  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  analyser.getByteFrequencyData(dataArray);

  const w = visualizerCanvas.width;
  const h = visualizerCanvas.height;
  ctx.clearRect(0, 0, w, h);

  const bars = 24;
  const barWidth = (w / bars) - 2;
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, "#7c5cff");
  grad.addColorStop(0.5, "#38bdf8");
  grad.addColorStop(1, "#14b8a6");
  ctx.fillStyle = grad;

  for (let i = 0; i < bars; i++) {
    const val = dataArray[i] / 255;
    const barHeight = Math.max(3, val * h);
    const x = i * (barWidth + 2);
    const y = (h - barHeight) / 2;
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, 3);
    ctx.fill();
  }

  animFrameId = requestAnimationFrame(drawVisualizer);
}

async function speakNow() {
  const text = textInput.value.trim();
  if (!text) {
    showToast(t("toastEmpty"), true);
    textInput.focus();
    return;
  }
  if (state.isGenerating) return;

  setGenerating(true);
  try {
    const res = await fetch(`${API_BASE}/api/tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        voice: state.selectedVoice,
        autoDetect: autoDetectLang.checked,
        rate: state.rate,
        pitch: state.pitch,
      }),
    });

    if (!res.ok) {
      let errMsg = res.statusText;
      try {
        const j = await res.json();
        if (j.error) errMsg = j.error;
      } catch {}
      throw new Error(errMsg);
    }

    const usedVoiceId = res.headers.get("X-Voice-Used") || state.selectedVoice;
    const blob = await res.blob();

    if (state.currentAudioUrl) {
      URL.revokeObjectURL(state.currentAudioUrl);
    }
    state.currentAudioUrl = URL.createObjectURL(blob);

    audioPlayer.src = state.currentAudioUrl;
    audioPlayer.volume = state.volume;

    const voiceObj = state.voices.find((v) => v.id === usedVoiceId);
    nowPlayingVoice.textContent = voiceObj ? voiceObj.name : usedVoiceId;

    if (usedVoiceId !== state.selectedVoice) {
      selectVoice(usedVoiceId, false);
    }

    playerDock.classList.remove("hidden");
    downloadBtn.disabled = false;

    setupVisualizer();
    if (audioCtx && audioCtx.state === "suspended") {
      await audioCtx.resume();
    }

    await audioPlayer.play();
    addHistory(text, usedVoiceId);
  } catch (err) {
    showToast(t("toastError") + err.message, true);
  } finally {
    setGenerating(false);
  }
}

function downloadAudio() {
  if (!state.currentAudioUrl) return;
  const a = document.createElement("a");
  a.href = state.currentAudioUrl;
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  a.download = `samleng-ai-${stamp}.mp3`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast(t("toastDownloaded"));
}

// Event Listeners
speakBtn.addEventListener("click", speakNow);

pasteAndReadBtn.addEventListener("click", async () => {
  try {
    const clip = await navigator.clipboard.readText();
    if (!clip || !clip.trim()) {
      showToast(t("toastClipboardEmpty"), true);
      return;
    }
    textInput.value = clip.trim();
    updateStats();
    speakNow();
  } catch {
    showToast(t("toastClipboardDenied"), true);
    textInput.focus();
  }
});

textInput.addEventListener("paste", () => {
  setTimeout(() => {
    updateStats();
    if (autoReadOnPaste.checked && textInput.value.trim()) {
      speakNow();
    }
  }, 60);
});

textInput.addEventListener("input", updateStats);

textInput.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    speakNow();
  }
});

sampleBtn.addEventListener("click", () => {
  textInput.value = SAMPLES[state.sampleIdx % SAMPLES.length];
  state.sampleIdx += 1;
  updateStats();
  textInput.focus();
});

clearBtn.addEventListener("click", () => {
  textInput.value = "";
  updateStats();
  textInput.focus();
});

downloadBtn.addEventListener("click", downloadAudio);
dockDownloadBtn.addEventListener("click", downloadAudio);

langPills.addEventListener("click", (e) => {
  const pill = e.target.closest(".lang-pill");
  if (!pill) return;
  langPills.querySelectorAll(".lang-pill").forEach((p) => p.classList.remove("active"));
  pill.classList.add("active");
  state.langFilter = pill.getAttribute("data-lang");
  renderVoices();
});

rateSlider.addEventListener("input", () => {
  state.rate = parseFloat(rateSlider.value);
  localStorage.setItem("tts_rate", state.rate);
  syncTuningUI();
  updateStats();
});

document.querySelectorAll(".preset-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.rate = parseFloat(chip.getAttribute("data-rate"));
    localStorage.setItem("tts_rate", state.rate);
    syncTuningUI();
    updateStats();
  });
});

pitchSlider.addEventListener("input", () => {
  state.pitch = parseInt(pitchSlider.value, 10);
  localStorage.setItem("tts_pitch", state.pitch);
  syncTuningUI();
});

volumeSlider.addEventListener("input", () => {
  state.volume = parseFloat(volumeSlider.value);
  localStorage.setItem("tts_volume", state.volume);
  syncTuningUI();
});

resetTuningBtn.addEventListener("click", () => {
  state.rate = 1.0;
  state.pitch = 0;
  state.volume = 1.0;
  localStorage.setItem("tts_rate", "1.0");
  localStorage.setItem("tts_pitch", "0");
  localStorage.setItem("tts_volume", "1.0");
  syncTuningUI();
  updateStats();
});

clearHistoryBtn.addEventListener("click", () => {
  state.history = [];
  localStorage.removeItem("tts_history");
  renderHistory();
});

// Audio Player Controls
playPauseBtn.addEventListener("click", () => {
  if (!audioPlayer.src) return;
  if (audioPlayer.paused) {
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    audioPlayer.play();
  } else {
    audioPlayer.pause();
  }
});

stopBtn.addEventListener("click", () => {
  audioPlayer.pause();
  audioPlayer.currentTime = 0;
  seekSlider.value = 0;
  currentTimeEl.textContent = "0:00";
});

rewindBtn.addEventListener("click", () => {
  audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 5);
});

forwardBtn.addEventListener("click", () => {
  if (isFinite(audioPlayer.duration)) {
    audioPlayer.currentTime = Math.min(audioPlayer.duration, audioPlayer.currentTime + 5);
  }
});

audioPlayer.addEventListener("play", () => {
  dockPlayIcon.classList.add("hidden");
  dockPauseIcon.classList.remove("hidden");
  drawVisualizer();
});

audioPlayer.addEventListener("pause", () => {
  dockPlayIcon.classList.remove("hidden");
  dockPauseIcon.classList.add("hidden");
});

audioPlayer.addEventListener("ended", () => {
  dockPlayIcon.classList.remove("hidden");
  dockPauseIcon.classList.add("hidden");
});

audioPlayer.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener("timeupdate", () => {
  currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  if (isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
    seekSlider.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  }
});

seekSlider.addEventListener("input", () => {
  if (isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
    audioPlayer.currentTime = (parseFloat(seekSlider.value) / 100) * audioPlayer.duration;
  }
});

themeToggle.addEventListener("click", () => {
  applyTheme(state.theme === "dark" ? "light" : "dark");
});

langToggle.addEventListener("click", () => {
  applyUiLanguage(state.uiLang === "km" ? "en" : "km");
});

// Initialize
async function init() {
  applyTheme(state.theme);
  syncTuningUI();
  try {
    const res = await fetch(`${API_BASE}/api/voices`);
    const data = await res.json();
    state.voices = data.voices || [];
  } catch {
    state.voices = [];
  }
  applyUiLanguage(state.uiLang);
  updateStats();
}

init();

// PWA Service Worker & Install Button
if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}

let deferredInstallPrompt = null;
const installAppBtn = $("installAppBtn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (installAppBtn) installAppBtn.classList.remove("hidden");
});

if (installAppBtn) {
  installAppBtn.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installAppBtn.classList.add("hidden");
  });
}
