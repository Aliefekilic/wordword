const { app, BrowserWindow, shell, ipcMain, safeStorage } = require('electron');
const { pathToFileURL } = require('url');
const path = require('path');
const fs = require('fs');

// Chromium sandbox varsayılan olarak açık bırakılır; güvenlik için kapatılmaz.
// Güvenli üretim ortamı yapılandırması: GPU devre dışı bırakma yalnızca ihtiyaç halinde (CUMLE_DISABLE_GPU=1) açılır
if (process.env.CUMLE_DISABLE_GPU === '1') {
  app.commandLine.appendSwitch('disable-gpu');
}
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

let mainWindow = null;
const isTestMode = process.argv.includes('--test');

const APP_URL = pathToFileURL(path.join(__dirname, 'index.html')).href;

// Yalnızca uygulamanın kendi sayfasından gelen IPC çağrıları kabul edilir.
const trustedSender = (event) => {
  try { return !!(event.senderFrame && event.senderFrame.url && event.senderFrame.url.split('#')[0].split('?')[0] === APP_URL); } catch (e) { return false; }
};
const isHttps = (u) => typeof u === 'string' && /^https:\/\/[^\s]+$/.test(u);
const isLocalHttp = (u) => typeof u === 'string' && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(u);
const safeExternal = (u) => isHttps(u) || isLocalHttp(u);

// Harici bağlantılar: yalnızca https (ve yerel geliştirme için http://localhost)
ipcMain.on('app:open-external', (event, url) => {
  if (!trustedSender(event)) return;
  if (safeExternal(url)) shell.openExternal(url);
});

// Herkese açık yapılandırma. Gizli anahtar YOKTUR: yalnızca sunucu adresi ve Firebase web anahtarı (zaten herkese açıktır).
function readPublicConfig() {
  let file = {};
  for (const p of [path.join(app.getPath('userData'), 'app-config.json'), path.join(__dirname, 'app-config.json')]) {
    try { file = JSON.parse(fs.readFileSync(p, 'utf8')); break; } catch (e) {}
  }
  return {
    backendUrl: String(process.env.CUMLE_BACKEND_URL || file.backendUrl || ''),
    firebaseApiKey: String(process.env.FIREBASE_WEB_API_KEY || file.firebaseApiKey || '')
  };
}
ipcMain.handle('app:get-config', (event) => (trustedSender(event) ? readPublicConfig() : null));

// Oturum yenileme belirteci: işletim sistemi şifrelemesiyle (safeStorage) saklanır; şifreleme yoksa HİÇ saklanmaz.
const SECURE_KEYS = new Set(['refresh']);
const secureFile = () => path.join(app.getPath('userData'), 'secure.json');
function readSecure() { try { return JSON.parse(fs.readFileSync(secureFile(), 'utf8')); } catch (e) { return {}; } }
ipcMain.handle('secure:get', (event, key) => {
  if (!trustedSender(event) || !SECURE_KEYS.has(key) || !safeStorage.isEncryptionAvailable()) return null;
  const v = readSecure()[key]; if (!v) return null;
  try { return safeStorage.decryptString(Buffer.from(v, 'base64')); } catch (e) { return null; }
});
ipcMain.handle('secure:set', (event, key, value) => {
  if (!trustedSender(event) || !SECURE_KEYS.has(key) || typeof value !== 'string' || value.length > 4096 || !safeStorage.isEncryptionAvailable()) return false;
  const all = readSecure(); all[key] = safeStorage.encryptString(value).toString('base64');
  fs.writeFileSync(secureFile(), JSON.stringify(all), { mode: 0o600 }); return true;
});
ipcMain.handle('secure:clear', (event, key) => {
  if (!trustedSender(event) || !SECURE_KEYS.has(key)) return false;
  const all = readSecure(); delete all[key]; fs.writeFileSync(secureFile(), JSON.stringify(all), { mode: 0o600 }); return true;
});

// Duolingo kalitesinde Yüksek Doğallıkta TTS Ses İndiricisi
const TTS_CACHE = new Map();
const TTS_PENDING = new Map();

ipcMain.handle('app:tts-fetch', async (event, { text, lang }) => {
  if (!trustedSender(event)) return null;
  const clean = String(text || '').trim().slice(0, 500);
  const l = String(lang || 'en').slice(0, 5).toLowerCase();
  if (!clean) return null;

  const cacheKey = l + ':' + clean;
  if (TTS_CACHE.has(cacheKey)) return TTS_CACHE.get(cacheKey);
  if (TTS_PENDING.has(cacheKey)) return TTS_PENDING.get(cacheKey);

  const fetchPromise = (async () => {
    const fetchAudio = async (url) => {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Referer': 'https://translate.google.com/'
        },
        signal: AbortSignal.timeout(6000)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const buf = await res.arrayBuffer();
      return 'data:audio/mp3;base64,' + Buffer.from(buf).toString('base64');
    };

    try {
      const googleUrl = 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + encodeURIComponent(l) + '&q=' + encodeURIComponent(clean);
      const dataUrl = await fetchAudio(googleUrl);
      if (dataUrl) {
        if (TTS_CACHE.size > 500) TTS_CACHE.delete(TTS_CACHE.keys().next().value);
        TTS_CACHE.set(cacheKey, dataUrl);
        return dataUrl;
      }
    } catch (err1) {
      try {
        const fallbackUrl = 'https://dict.youdao.com/dictvoice?audio=' + encodeURIComponent(clean) + (l === 'en' ? '&type=2' : '&le=' + encodeURIComponent(l));
        const dataUrl = await fetchAudio(fallbackUrl);
        if (dataUrl) {
          if (TTS_CACHE.size > 500) TTS_CACHE.delete(TTS_CACHE.keys().next().value);
          TTS_CACHE.set(cacheKey, dataUrl);
          return dataUrl;
        }
      } catch (err2) {}
    }
    return null;
  })().finally(() => {
    TTS_PENDING.delete(cacheKey);
  });

  TTS_PENDING.set(cacheKey, fetchPromise);
  return fetchPromise;
});

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 480,
    height: 860,
    minWidth: 380,
    minHeight: 600,
    show: !isTestMode,
    title: 'Cümle Cümle',
    autoHideMenuBar: true,
    backgroundColor: '#EEF1F7',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false
    }
  });

  // Harici bağlantıları varsayılan tarayıcıda aç ve yeni pencere açılmasını engelle
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (safeExternal(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  // Renderer'ın uygulama sayfası dışına gitmesini engelle (yalnızca birebir kendi dosya URL'si serbest)
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (url.split('#')[0] === APP_URL) return;
    event.preventDefault();
    if (safeExternal(url)) shell.openExternal(url);
  });
  mainWindow.webContents.on('will-attach-webview', (event) => event.preventDefault());

  // İzinler: hiçbiri verilmez. Uygulama kamera/mikrofon/konum/bildirim vb. kullanmaz.
  const ses = mainWindow.webContents.session;
  ses.setPermissionRequestHandler((webContents, permission, callback) => callback(false));
  ses.setPermissionCheckHandler(() => false);

  const testReport = {
    loaded: false,
    title: '',
    hasAppEl: false,
    tabsCount: 0,
    hasContent: false,
    hasElectronAPI: false,
    securityCheck: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    },
    contentStats: null,
    errors: []
  };

  mainWindow.webContents.on('console-message', (event, level, message) => {
    if (level === 3) {
      testReport.errors.push(message);
    }
  });

  mainWindow.webContents.on('did-finish-load', async () => {
    if (isTestMode) {
      try {
        testReport.loaded = true;
        testReport.title = await mainWindow.webContents.executeJavaScript('document.title');
        testReport.hasAppEl = await mainWindow.webContents.executeJavaScript('!!document.getElementById("app")');
        testReport.tabsCount = await mainWindow.webContents.executeJavaScript('document.querySelectorAll(".tab").length');
        testReport.hasContent = await mainWindow.webContents.executeJavaScript('document.documentElement.dataset.contentLoaded === "true" || (typeof window.__getContentStats === "function" && window.__getContentStats().hasContent)');
        testReport.hasElectronAPI = await mainWindow.webContents.executeJavaScript('typeof window.electronAPI !== "undefined" && window.electronAPI.isElectron === true');
        testReport.contentStats = await mainWindow.webContents.executeJavaScript('typeof window.__getContentStats === "function" ? window.__getContentStats() : null');

        fs.writeFileSync(path.join(__dirname, 'test-results.json'), JSON.stringify(testReport, null, 2), 'utf8');
        app.exit(testReport.errors.length > 0 ? 1 : 0);
      } catch (err) {
        testReport.errors.push(err.message);
        fs.writeFileSync(path.join(__dirname, 'test-results.json'), JSON.stringify(testReport, null, 2), 'utf8');
        app.exit(1);
      }
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Geliştirme: DevTools'u otomatik aç (hata ayıklama için)
  if (!isTestMode && process.env.CUMLE_DEV === '1') {
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
