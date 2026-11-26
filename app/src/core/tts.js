/* ---------- Cümle Cümle — Yüksek Kaliteli Doğal Ses Motoru (Duolingo Stüdyo Sesi) ---------- */
/* Robotik Windows SAPI sesleri tamamen devre dışı bırakılmıştır. */

// Yalnızca Electron (Windows) için robotik SAPI seslerini kapat. Android WebView'da gerçek TTS kullanılır.
const __synth = (typeof window !== "undefined" && window.speechSynthesis) ? window.speechSynthesis : null;
try {
  if (typeof window !== "undefined" && typeof Platform !== "undefined" && Platform.isElectron()) {
    window.speechSynthesis = { speak: () => {}, cancel: () => {}, pause: () => {}, resume: () => {}, getVoices: () => [] };
    window.SpeechSynthesisUtterance = function() {};
  }
} catch (e) {}

const TTS = true;
let currentAudio = null;

function nativeCall(method, args) {
  try {
    const C = (typeof window !== "undefined") ? window.Capacitor : null;
    if (!C) return null;
    if (C.Plugins && C.Plugins.NativeTTS && typeof C.Plugins.NativeTTS[method] === "function") return C.Plugins.NativeTTS[method](args || {});
    if (typeof C.nativePromise === "function") return C.nativePromise("NativeTTS", method, args || {});
  } catch (e) {}
  return null;
}

/* Çalmakta olan sesi anında durdur */
function stopSpeech() {
  if (currentAudio) {
    try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
    currentAudio = null;
  }
  try { const pr = nativeCall("stop"); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
  try { if (__synth) __synth.cancel(); } catch (e) {}
}

function playAudioSrc(src, speed) {
  return new Promise(resolve => {
    const audio = new Audio();
    currentAudio = audio;
    audio.preload = "auto";
    audio.src = src;
    audio.playbackRate = speed;
    audio.onended = () => { if (currentAudio === audio) currentAudio = null; resolve(true); };
    audio.onerror = () => { if (currentAudio === audio) currentAudio = null; resolve(false); };
    const p = audio.play();
    if (p && p.catch) p.catch(() => { if (currentAudio === audio) currentAudio = null; resolve(false); });
  });
}

function speakWithSynth(text, tag, speed) {
  if (!__synth || typeof SpeechSynthesisUtterance === "undefined" || (typeof Platform !== "undefined" && Platform.isElectron())) return false;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = tag; u.rate = speed;
    try {
      const v = (__synth.getVoices() || []).find(x => x.lang && x.lang.toLowerCase().replace("_", "-").startsWith(tag.slice(0, 2).toLowerCase()));
      if (v) u.voice = v;
    } catch (e) {}
    __synth.cancel(); __synth.speak(u);
    return true;
  } catch (e) { return false; }
}

async function speak(text, lang, mult) {
  if (!text) return;
  stopSpeech();
  const cleanText = String(text).trim();
  if (!cleanText) return;

  const manifestTag = (DATA && DATA[lang] && DATA[lang].tts) ? String(DATA[lang].tts) : "";
  const tag = (manifestTag || lang || "en-US").replace("_", "-");
  const targetLang = tag.slice(0, 2).toLowerCase();
  const speed = Math.max(0.7, Math.min(1.25, ((typeof S !== "undefined" && S.rate) ? S.rate : 0.95) * (mult || 1)));

  // 1. Android yerel TTS köprüsü (MainActivity) — çevrimdışı çalışır, en güvenilir yol
  const nat = nativeCall("speak", { text: cleanText, lang: tag, rate: speed });
  if (nat) {
    try { await nat; return; } catch (e) {}
  }

  // 2. Platform köprüsü (Electron IPC / Capacitor eklentisi)
  if (typeof Platform !== "undefined" && typeof Platform.ttsFetch === "function") {
    try {
      const res = await Platform.ttsFetch(cleanText, tag);
      if (res === "native:tts") return;
      if (res) { stopSpeech(); if (await playAudioSrc(res, speed)) return; }
    } catch (e) {}
  }

  // 3. Tarayıcı / WebView speechSynthesis
  if (speakWithSynth(cleanText, tag, speed)) return;

  // 4. Çevrimiçi yedek (src artık gerçekten atanıyor)
  try {
    const url = "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=" + encodeURIComponent(targetLang) + "&q=" + encodeURIComponent(cleanText.slice(0, 190));
    if (!(await playAudioSrc(url, speed)) && typeof toast === "function") toast("Ses çalınamadı: telefonda metin okuma (TTS) motoru ve internet kontrol edin");
  } catch (e) {}
}

function speakLong(text, lang, mult) {
  speak(text, lang, mult);
}

function canListen(lang) {
  return true;
}
