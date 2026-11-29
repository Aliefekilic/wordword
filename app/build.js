const fs = require('fs');
const path = require('path');

const base = path.join(__dirname, 'content');
const langDir = process.env.CUMLE_LANG_DIR || path.join(__dirname, 'languages');
const content = {};

// 0. Dil kaydı: languages/<kod>.json dosyaları TEK merkezdir. Yeni dil = yeni manifest + içerik dosyaları (kaynak kod değişmez).
const LANGUAGES = {};
for (const f of fs.readdirSync(langDir).filter(f => f.endsWith('.json')).sort()) {
  const m = JSON.parse(fs.readFileSync(path.join(langDir, f), 'utf8'));
  if (!/^[a-z]{2,3}(-[A-Za-z0-9]+)?$/.test(m.code) || f !== m.code + '.json') throw new Error(`Geçersiz dil manifesti: ${f}`);
  for (const k of ['name', 'nativeName', 'flag', 'short', 'tts', 'persona']) if (!m[k]) throw new Error(`Manifestte '${k}' eksik: ${f}`);
  for (const k of ['name', 'role', 'hello']) if (!m.persona[k]) throw new Error(`Manifestte persona.${k} eksik: ${f}`);
  LANGUAGES[m.code] = m;
}
if (!Object.keys(LANGUAGES).length) throw new Error('Hiç dil manifesti yok');
const CORE = ['A1A2', 'B1B2', 'C1C2', 'G'];

// 1. Temel CEFR ve Günlük kalıp dosyalarını yükle (zorunlu)
for (const lang of Object.keys(LANGUAGES)) {
  content[lang] = {};
  for (const f of CORE) {
    const fp = path.join(base, `${lang}-${f}.json`);
    if (!fs.existsSync(fp)) throw new Error(`Zorunlu içerik dosyası yok: ${lang}-${f}.json`);
    const d = JSON.parse(fs.readFileSync(fp, 'utf8'));
    for (const key of Object.keys(d)) {
      if (content[lang][key]) throw new Error(`Çakışan anahtar: ${lang} - ${f} - ${key}`);
    }
    Object.assign(content[lang], d);
  }
}

// 2. Yapı taşları (P) ve Okuma (R) dosyaları (isteğe bağlı)
for (const lang of Object.keys(content)) {
  for (const sfx of ['P', 'R']) {
    const pf = path.join(base, `${lang}-${sfx}.json`);
    if (fs.existsSync(pf)) Object.assign(content[lang], JSON.parse(fs.readFileSync(pf, 'utf8')));
  }
}

// 3. Ek üniteleri (-E.json) tek bir kez ekle
for (const lang of Object.keys(content)) {
  const ef = path.join(base, `${lang}-E.json`);
  if (fs.existsSync(ef)) {
    const d = JSON.parse(fs.readFileSync(ef, 'utf8'));
    for (const [lv, us] of Object.entries(d)) {
      if (!content[lang][lv] || !Array.isArray(content[lang][lv])) throw new Error(`Geçersiz seviye: ${lang} - ${lv}`);
      content[lang][lv].push(...us);
    }
  }
}

// 3.2. Veri tabanlı sohbet senaryoları (isteğe bağlı): content/<kod>-chat.json
const CHATDATA = {};
for (const lang of Object.keys(LANGUAGES)) {
  const cf = path.join(base, `${lang}-chat.json`);
  if (fs.existsSync(cf)) CHATDATA[lang] = JSON.parse(fs.readFileSync(cf, 'utf8'));
}

// 3.5. Yerelleştirme dosyalarını (locales/) yükle
const localesBase = path.join(__dirname, 'locales');
const locales = {};
if (fs.existsSync(localesBase)) {
  for (const f of fs.readdirSync(localesBase)) {
    if (f.endsWith('.json')) {
      const langCode = f.replace('.json', '');
      locales[langCode] = JSON.parse(fs.readFileSync(path.join(localesBase, f), 'utf8'));
    }
  }
}

// 4. Modüler JS dosyalarını sırayla oku ve birleştir
const MODULE_ORDER = [
  'src/core/i18n.js',
  'src/core/platform.js',
  'src/core/curriculum.js',
  'src/core/helpers.js',
  'src/core/state.js',
  'src/core/auth.js',
  'src/core/tts.js',
  'src/core/progress.js',
  'src/core/achievements.js',
  'src/core/notifications.js',
  'src/core/premium.js',
  'src/core/social.js',
  'src/chat/chat-scenarios.js',
  'src/chat/chat-engine.js',
  'src/views/tabs.js',
  'src/views/auth.js',
  'src/views/premium.js',
  'src/views/path.js',
  'src/views/exercises.js',
  'src/views/lesson-player.js',
  'src/views/test.js',
  'src/views/reading.js',
  'src/views/ai-chat.js',
  'src/views/tasks.js',
  'src/views/friends.js',
  'src/views/leaderboard.js',
  'src/views/profile.js',
  'src/views/onboarding.js',
  'src/views/init.js',
];

const appParts = MODULE_ORDER.map(f => {
  const fullPath = path.join(__dirname, f);
  if (!fs.existsSync(fullPath)) throw new Error(`Modül dosyası bulunamadı: ${f}`);
  return fs.readFileSync(fullPath, 'utf8').replace(/\n$/, '');
});
const app = appParts.join('\n');

let head = fs.readFileSync(path.join(__dirname, 'src/head.html'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, 'src/extra.css'), 'utf8');

if ((head.match(/<\/style>/g) || []).length !== 1) {
  throw new Error('head.html içinde tam olarak 1 adet </style> olmalı.');
}

head = head.replace('</style>', css + '\n</style>');

const testBridge = `
if (typeof document !== "undefined" && document.documentElement) {
  const valid = !!(CONTENT && CONTENT.en && CONTENT.ru && Object.keys(CONTENT.en).length > 0 && Object.keys(CONTENT.ru).length > 0);
  document.documentElement.dataset.contentLoaded = valid ? "true" : "false";
}
if (typeof location !== "undefined" && /[?&]cctest=1/.test(location.search || "")) {
  // YALNIZCA otomatik testler için (adrese ?cctest=1 eklenince): gerçek finish() akışını sürer. Uygulamada (Electron loadFile) etkin değildir.
  Object.defineProperty(globalThis, "__ccTest", { value: { completeLesson: n => { const r = REFS[S.lang].filter(x => !x.parts)[n || 0]; openPlayer(r.sents, { lang: S.lang, key: r.key, lv: r.lv }, false); finish(); }, done: () => totalLessonsDone() } });
}
if (typeof globalThis !== "undefined") {
  // IIFE kapsamını bozmadan kontrollü test erişimi sağlayan güvenli yardımcı
  Object.defineProperty(globalThis, "__getContentStats", {
    value: () => ({
      hasContent: !!(CONTENT && CONTENT.en && CONTENT.ru && Object.keys(CONTENT.en).length > 0 && Object.keys(CONTENT.ru).length > 0),
      languages: Object.keys(CONTENT || {}),
      en: {
        levels: Object.keys(CONTENT.en || {}),
        unitCounts: Object.fromEntries(Object.entries(CONTENT.en || {}).map(([k, v]) => [k, Array.isArray(v) ? v.length : typeof v])),
        totalUnits: Object.values(CONTENT.en || {}).reduce((sum, v) => sum + (Array.isArray(v) ? v.length : 0), 0)
      },
      ru: {
        levels: Object.keys(CONTENT.ru || {}),
        unitCounts: Object.fromEntries(Object.entries(CONTENT.ru || {}).map(([k, v]) => [k, Array.isArray(v) ? v.length : typeof v])),
        totalUnits: Object.values(CONTENT.ru || {}).reduce((sum, v) => sum + (Array.isArray(v) ? v.length : 0), 0)
      }
    }),
    configurable: false,
    enumerable: false,
    writable: false
  });
}
`;

let appConfig = {};
try {
  appConfig = JSON.parse(fs.readFileSync(path.join(__dirname, 'app-config.json'), 'utf8'));
} catch (e) {}

const isProd = process.env.NODE_ENV === 'production' || process.env.CUMLE_ENV === 'production' || process.argv.includes('--prod');
const envBackendUrl = String(process.env.APP_BACKEND_URL || process.env.CUMLE_BACKEND_URL || '').trim();
const resolvedBackendUrl = (envBackendUrl || (!isProd ? String(appConfig.backendUrl || '').trim() : '')).replace(/\/+$/, '');

if (isProd) {
  if (
    !resolvedBackendUrl ||
    !/^https:\/\/[^\s]+$/i.test(resolvedBackendUrl) ||
    /127\.0\.0\.1|localhost|YOUR-RAILWAY-DOMAIN|ornek-alan-adiniz/i.test(resolvedBackendUrl)
  ) {
    throw new Error(
      '[build] Production build hatası: APP_BACKEND_URL geçerli bir HTTPS adresi olmalıdır ' +
      '(127.0.0.1, localhost, http:// ve YOUR-RAILWAY-DOMAIN yasaktır). Alınan: ' +
      (resolvedBackendUrl || '(boş)')
    );
  }
}

const finalConfig = Object.assign({}, appConfig, { backendUrl: resolvedBackendUrl });

let js = '(() => {\nconst CONTENT = ' + JSON.stringify(content) + ';\nconst LANGUAGES = ' + JSON.stringify(LANGUAGES) + ';\nconst CHATDATA = ' + JSON.stringify(CHATDATA) + ';\nconst LOCALES = ' + JSON.stringify(locales) + ';\nwindow.CUMLE_CONFIG = Object.assign(' + JSON.stringify(finalConfig) + ', window.CUMLE_CONFIG || {}, window.__CUMLE_CONFIG__ || {});\n' + testBridge + '\n' + app + '\n})();';
js = js.replace(/<\/script>/g, '<\\/script>').replace(/\r\n/g, '\n').replace(/\r/g, '\n');

fs.writeFileSync(path.join(__dirname, 'src/bundle.js'), js, 'utf8');

// Claude Artifact uyumlu çıktı (orijinal)
const outArtifact = head + '\n<script>\n' + js + '\n</script>\n';
if (js.includes('</script>')) {
  throw new Error('JS içinde </script> bulundu');
}
fs.writeFileSync(path.join(__dirname, 'cumle-cumle.html'), outArtifact, 'utf8');

// Electron / Capacitor için içerik güvenlik politikası: uzaktan betik yok; yalnızca bu sayfadaki satır içi betik (hash ile) çalışır.
const crypto = require('crypto');
const scriptHash = crypto.createHash('sha256').update('\n' + js + '\n', 'utf8').digest('base64');
let backendOrigin = '';
try { const u = new URL(finalConfig.backendUrl || ''); if (/^https?:$/.test(u.protocol)) backendOrigin = u.origin; } catch (e) {}
const localConnect = isProd ? '' : ' http://localhost:* http://127.0.0.1:* http://localhost:8787 http://127.0.0.1:8787';
const CSP = [
  "default-src 'none'",
  `script-src 'sha256-${scriptHash}'`,
  "style-src 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data: https:",
  "media-src 'self' data: blob: https:",
  `connect-src ${backendOrigin} https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://firebaseinstallations.googleapis.com${localConnect}`.replace(/\s+/g, ' ').trim(),
  "base-uri 'none'", "form-action 'none'", "object-src 'none'"
].join('; ');

const styleEnd = head.indexOf('</style>');
const headPart = styleEnd !== -1 ? head.slice(0, styleEnd + '</style>'.length) : head;
const bodyShell = styleEnd !== -1 ? head.slice(styleEnd + '</style>'.length) : '';

// Electron ve modern tarayıcılar için tam standart HTML çıktısı
const outElectron = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  ${headPart}
</head>
<body>
${bodyShell}
${['<script>', js, '</script>'].join('\n')}
</body>
</html>`;
fs.writeFileSync(path.join(__dirname, 'index.html'), outElectron, 'utf8');
const wwwDir = path.join(__dirname, 'www');
if (fs.existsSync(wwwDir)) {
  fs.writeFileSync(path.join(wwwDir, 'index.html'), outElectron, 'utf8');
}

console.log(`Derleme başarılı!`);
console.log(`Modül sayısı: ${MODULE_ORDER.length}`);
console.log(`cumle-cumle.html: ${outArtifact.length} bayt`);
console.log(`index.html: ${outElectron.length} bayt`);
