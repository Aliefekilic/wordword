/* ---------- durum ---------- */
const KEY = "cumle-cumle.v3";
const LANG_CODES = Object.keys(META);
const perLang = f => { const o = {}; LANG_CODES.forEach(c => { o[c] = f(); }); return o; };

function makeDefaultState() {
  return {
    interfaceLanguage: "tr",
    learningLanguages: [LANG_CODES[0]],
    activeLearningLanguage: LANG_CODES[0],
    onboardingCompleted: false,
    lang: LANG_CODES[0], xp: 0, streak: 0, best: 0, freeze: 0, lastDay: "", days: {},
    done: perLang(() => []), tasks: perLang(() => []), start: perLang(() => 0), placed: perLang(() => false), view: perLang(() => null),
    track: "cefr", goal: 30, bio: "", rom: true, updatedAt: 0, correctionEnabled: true,
    prac: { d: "", n: 0 }, mistakes: perLang(() => []), srs: perLang(() => ({})), onboarded: false, migratedP: false, rd: perLang(() => []),
    rate: 0.95, voice: perLang(() => ""), aiAuto: false, aiFast: false,
    achievements: {},
    notifications: { enabled: false, dailyReminder: true, streakWarning: true, reminderHour: 20 }
  };
}

let S = makeDefaultState();
const rdOk = k => /^[0-5]:[0-2]:[rl]$/.test(k);
const cleanKeys = (lang, a) => (Array.isArray(a) ? a : []).filter(k => validKey(lang, k));
const cleanTasks = a => (Array.isArray(a) ? a : []).filter(k => /^([ABC][12]|G):\d+$/.test(k));
function adopt(j) {
  if (!j || typeof j !== "object") return;
  if (typeof j.interfaceLanguage === "string") S.interfaceLanguage = j.interfaceLanguage;
  if (typeof j.activeLearningLanguage === "string") S.activeLearningLanguage = j.activeLearningLanguage;
  if (Array.isArray(j.learningLanguages)) {
    const active = j.activeLearningLanguage || j.lang || LANG_CODES[0];
    const filtered = j.learningLanguages.filter(c => {
      if (!META[c]) return false;
      if (c === active) return true;
      const dn = (j.done && j.done[c]) ? j.done[c].length : 0;
      return dn > 0;
    });
    S.learningLanguages = filtered.length ? filtered : [active];
  } else {
    S.learningLanguages = [S.activeLearningLanguage || S.lang || LANG_CODES[0]];
  }
  if (typeof j.onboardingCompleted === "boolean") S.onboardingCompleted = j.onboardingCompleted;
  for (const f of ["xp", "streak", "best", "freeze", "goal", "updatedAt", "rate"]) if (typeof j[f] === "number") S[f] = j[f];
  for (const f of ["lastDay", "bio", "lang", "track"]) if (typeof j[f] === "string") S[f] = j[f];
  if (S.activeLearningLanguage && META[S.activeLearningLanguage]) S.lang = S.activeLearningLanguage;
  else if (S.lang && META[S.lang]) S.activeLearningLanguage = S.lang;
  if (!META[S.lang]) { S.lang = LANG_CODES[0]; S.activeLearningLanguage = LANG_CODES[0]; }
  if (S.track !== "daily") S.track = "cefr";
  for (const f of ["rom", "aiAuto", "aiFast", "onboarded", "migratedP", "correctionEnabled"]) if (typeof j[f] === "boolean") S[f] = j[f];
  if (typeof j.onboardingCompleted === "boolean") S.onboarded = j.onboardingCompleted;
  else if (typeof j.onboarded === "boolean") S.onboardingCompleted = j.onboarded;
  try {
    if (typeof localStorage !== "undefined" && localStorage.getItem("cumle_onboarded") === "1") {
      S.onboarded = true;
      S.onboardingCompleted = true;
    }
  } catch (e) {}
  if (j.days && typeof j.days === "object") S.days = j.days;
  if (j.achievements && typeof j.achievements === "object") S.achievements = j.achievements;
  if (j.notifications && typeof j.notifications === "object") S.notifications = Object.assign({ enabled: false, dailyReminder: true, streakWarning: true, reminderHour: 20 }, j.notifications);
  if (j.view && typeof j.view === "object") for (const l in META) if (Number.isInteger(j.view[l]) && j.view[l] >= 0 && j.view[l] <= 5) S.view[l] = j.view[l];
  for (const lang in META) {
    if (j.done) S.done[lang] = cleanKeys(lang, j.done[lang]);
    if (j.tasks) S.tasks[lang] = cleanTasks(j.tasks[lang]);
    if (j.start && typeof j.start[lang] === "number") S.start[lang] = Math.max(0, Math.min(5, j.start[lang]));
    if (j.placed && typeof j.placed[lang] === "boolean") S.placed[lang] = j.placed[lang];
    if (j.view && typeof j.view[lang] === "number" && j.view[lang] >= 0 && j.view[lang] < 6) S.view[lang] = j.view[lang];
    if (j.prac && typeof j.prac.d === "string" && typeof j.prac.n === "number") S.prac = { d: j.prac.d, n: j.prac.n };
    if (j.mistakes && Array.isArray(j.mistakes[lang])) S.mistakes[lang] = j.mistakes[lang].filter(id => SIDX[lang][id]).slice(-40);
    if (j.srs && j.srs[lang] && typeof j.srs[lang] === "object") { const o = {}; for (const id in j.srs[lang]) { const e = j.srs[lang][id]; if (SIDX[lang][id] && Array.isArray(e) && e.length === 2) o[id] = [Math.max(0, Math.min(5, e[0] | 0)), e[1] | 0]; } S.srs[lang] = o; }
    if (j.rd && Array.isArray(j.rd[lang])) S.rd[lang] = j.rd[lang].filter(rdOk);
    if (j.voice && typeof j.voice[lang] === "string") S.voice[lang] = j.voice[lang];
  }
}

function getUserStorageKey(uid) {
  if (uid && typeof uid === "string") return KEY + "." + uid;
  return KEY;
}

function loadUserState(uid) {
  const targetKey = getUserStorageKey(uid);
  let raw = null;
  try {
    raw = localStorage.getItem(targetKey);
    // Geriye dönük uyumluluk: UID anahtarında yoksa genel anahtardan kopyala
    if (!raw && uid) {
      raw = localStorage.getItem(KEY);
      if (!raw) raw = localStorage.getItem("cumle-cumle.v2");
      if (raw) {
        try { localStorage.setItem(targetKey, raw); } catch (e) {}
      }
    }
  } catch (e) {}

  S = makeDefaultState();
  if (raw) {
    try { adopt(JSON.parse(raw)); } catch (e) {}
  }
  if (!S.onboarded && (S.xp > 0 || LANG_CODES.some(c => (S.done[c] || []).length))) {
    S.onboarded = true;
    S.onboardingCompleted = true;
  }
  if (typeof I18N !== "undefined") {
    I18N.currentLang = S.interfaceLanguage || "tr";
    I18N.updateDirection(S.interfaceLanguage || "tr");
  }
  if (typeof globalThis !== "undefined") {
    globalThis.S = S;
  }
  if (typeof updateChips === "function") updateChips();
  return S;
}

function resetUserState() {
  S = makeDefaultState();
  if (typeof globalThis !== "undefined") {
    globalThis.S = S;
  }
  if (typeof updateChips === "function") updateChips();
  return S;
}

try {
  let raw = localStorage.getItem(KEY);
  if (!raw) raw = localStorage.getItem("cumle-cumle.v2");
  adopt(JSON.parse(raw || "null"));
} catch (e) {}
try {
  if (typeof localStorage !== "undefined" && localStorage.getItem("cumle_onboarded") === "1") {
    S.onboarded = true;
    S.onboardingCompleted = true;
  }
} catch (e) {}
if (!S.onboarded && (S.xp > 0 || LANG_CODES.some(c => (S.done[c] || []).length))) {
  S.onboarded = true;
  S.onboardingCompleted = true;
  try { localStorage.setItem("cumle_onboarded", "1"); } catch (e) {}
}
if (typeof I18N !== "undefined") {
  I18N.currentLang = S.interfaceLanguage || "tr";
  I18N.updateDirection(S.interfaceLanguage || "tr");
}
if (typeof globalThis !== "undefined") {
  globalThis.S = S;
  globalThis.KEY = KEY;
  globalThis.makeDefaultState = makeDefaultState;
  globalThis.getUserStorageKey = getUserStorageKey;
  globalThis.loadUserState = loadUserState;
  globalThis.resetUserState = resetUserState;
}
const ENV = { user: null, db: null, sample: null, uid: null, me: null, can: null, hydrated: false, blocked: false };
let PROFILES = {}, FR = [];
const V = { tab: "path", chat: null, nb: false };

