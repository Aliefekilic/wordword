const { contextBridge, ipcRenderer } = require('electron');

// Windows robotik ses motorunu (SpeechSynthesis) tarayıcı seviyesinde tamamen sustur
try {
  window.speechSynthesis = {
    speak: () => {},
    cancel: () => {},
    pause: () => {},
    resume: () => {},
    getVoices: () => [],
    addEventListener: () => {},
    removeEventListener: () => {}
  };
  window.SpeechSynthesisUtterance = function() {};
} catch (e) {}

// Güvenli contextBridge API köprüsü
// Renderer tarafına asla doğrudan ipcRenderer veya Node.js nesneleri açılmaz; yalnızca aşağıdaki dar yüzey vardır.
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  version: '1.0.0',
  isElectron: true,
  ping: () => 'pong',
  openExternal: (url) => {
    if (typeof url === 'string' && url.length < 2048) ipcRenderer.send('app:open-external', url);
  },
  getConfig: () => ipcRenderer.invoke('app:get-config'),
  ttsFetch: (text, lang) => ipcRenderer.invoke('app:tts-fetch', { text, lang }),
  secureStore: {
    get: (key) => ipcRenderer.invoke('secure:get', String(key)),
    set: (key, value) => ipcRenderer.invoke('secure:set', String(key), String(value)),
    clear: (key) => ipcRenderer.invoke('secure:clear', String(key))
  }
});
