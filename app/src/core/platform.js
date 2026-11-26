"use strict";
/**
 * platform.js — Platform Soyutlama Katmanı (Mobile & Desktop Bridge)
 *
 * Hedef Ortamlar:
 *   1. Electron (Geliştirme & Masaüstü Test): window.electronAPI (preload.js) üzerinden IPC.
 *   2. Capacitor Mobil (Android & iOS): TODO: @capacitor/preferences & native eklentiler.
 *   3. Web / Tarayıcı: Standart Web API'leri + kontrollü localStorage.
 *
 * Güvenlik İlkesi:
 *   - Refresh token saklama: Electron'da OS safeStorage şifrelemesiyle saklanır.
 *   - Tarayıcı ve Capacitor-iskelet ortamında düz localStorage'a refresh token yazılmaz;
 *     "Beni Hatırla" bu ortamlarda güvenlik nedeniyle kapalı tutulur.
 *   - Harici bağlantılar yalnızca https ve mailto şemalarıyla açılır.
 *
 * Kullanım:
 *   Platform.isElectron()                  → boolean
 *   Platform.isMobile()                    → boolean
 *   Platform.isRememberAllowed()           → boolean
 *   Platform.secureGet(key)                → Promise<string|null>
 *   Platform.secureSet(key, value)         → Promise<void>
 *   Platform.secureClear(key)              → Promise<void>
 *   Platform.openExternal(url)             → void
 *   Platform.getConfig()                   → Promise<object>
 *   Platform.ttsFetch(text, lang)          → Promise<string|null>
 *   Platform.getSpeechRecognition()        → SpeechRecognition constructor | null
 */

const Platform = (() => {
  const isElectron = () =>
    typeof window !== "undefined" &&
    !!(window.electronAPI && window.electronAPI.isElectron);

  const isMobile = () =>
    typeof window !== "undefined" &&
    !!(window.Capacitor || (window.cordova && window.cordova.platformId));

  const isCapacitor = () =>
    typeof window !== "undefined" &&
    !!(window.Capacitor && (typeof window.Capacitor.isNativePlatform === "function" ? window.Capacitor.isNativePlatform() : true));

  /* Tarayıcıda güvenli anahtarlık olmadığı için "Beni Hatırla" kapalı tutulur.
     Electron'da safeStorage (OS DPAPI/Keychain), Capacitor'da ise native Preferences kullanılır. */
  const isRememberAllowed = () => {
    if (isElectron()) return true;
    if (isCapacitor()) return true;
    return false;
  };

  /* ---- Güvenli Depolama (secureStore / Preferences) ---- */

  /**
   * 1. Electron: preload -> safeStorage (OS DPAPI / Keychain / Secret Service)
   * 2. Capacitor Mobil: @capacitor/preferences (Native SharedPreferences / iOS Keychain)
   * 3. Web / Tarayıcı: Kontrollü session/bellek
   */
  async function secureGet(key) {
    const k = String(key || "");
    if (isElectron()) {
      try {
        if (window.electronAPI && window.electronAPI.secureStore && typeof window.electronAPI.secureStore.get === "function") {
          const val = await window.electronAPI.secureStore.get(k);
          return val || null;
        }
      } catch (e) {
        return null;
      }
    }
    // Capacitor Preferences eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) {
      try {
        const res = await window.Capacitor.Plugins.Preferences.get({ key: "_sec_" + k });
        return (res && res.value) || null;
      } catch (e) {
        return null;
      }
    }
    if (isRememberAllowed()) {
      try { return localStorage.getItem("_sec_" + k) || null; } catch (_) { return null; }
    }
    return null;
  }

  async function secureSet(key, value) {
    const k = String(key || "");
    const v = String(value || "");
    if (isElectron()) {
      try {
        if (window.electronAPI && window.electronAPI.secureStore && typeof window.electronAPI.secureStore.set === "function") {
          await window.electronAPI.secureStore.set(k, v);
          return;
        }
      } catch (e) {}
    }
    // Capacitor Preferences eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) {
      try {
        await window.Capacitor.Plugins.Preferences.set({ key: "_sec_" + k, value: v });
        return;
      } catch (e) {}
    }
    if (isRememberAllowed()) {
      try { localStorage.setItem("_sec_" + k, v); } catch (_) {}
    }
  }

  async function secureClear(key) {
    const k = String(key || "");
    if (isElectron()) {
      try {
        if (window.electronAPI && window.electronAPI.secureStore && typeof window.electronAPI.secureStore.clear === "function") {
          await window.electronAPI.secureStore.clear(k);
          return;
        }
      } catch (e) {}
    }
    // Capacitor Preferences eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) {
      try {
        await window.Capacitor.Plugins.Preferences.remove({ key: "_sec_" + k });
        return;
      } catch (e) {}
    }
    try { localStorage.removeItem("_sec_" + k); } catch (_) {}
  }

  /* ---- Harici URL Açma ---- */
  function openExternal(url) {
    if (!url || typeof url !== "string") return;
    const cleanUrl = url.trim();
    if (!/^https:\/\/|^mailto:/i.test(cleanUrl)) {
      console.warn("[Platform] Güvenli olmayan URL engellendi:", cleanUrl);
      return;
    }
    if (isElectron()) {
      try {
        if (window.electronAPI && typeof window.electronAPI.openExternal === "function") {
          window.electronAPI.openExternal(cleanUrl);
          return;
        }
      } catch (e) {}
    }
    // Capacitor Browser eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser) {
      try {
        window.Capacitor.Plugins.Browser.open({ url: cleanUrl });
        return;
      } catch (e) {}
    }
    try {
      window.open(cleanUrl, "_blank", "noopener,noreferrer");
    } catch (_) {}
  }

  /* ---- Uygulama Yapılandırması (Config) ---- */
  async function getConfig() {
    if (isElectron()) {
      try {
        if (window.electronAPI && typeof window.electronAPI.getConfig === "function") {
          const cfg = await window.electronAPI.getConfig();
          if (cfg && typeof cfg === "object") return cfg;
        }
      } catch (e) {}
    }
    // Paket içi derleme yapılandırması (window.CUMLE_CONFIG / window.__CUMLE_CONFIG__)
    if (typeof window !== "undefined") {
      const cfg = Object.assign({}, window.CUMLE_CONFIG || {}, window.__CUMLE_CONFIG__ || {});
      if (Object.keys(cfg).length > 0) return cfg;
    }
    return {};
  }

  /* ---- Doğal Ses Köprüsü (TTS) ---- */
  async function ttsFetch(text, lang) {
    if (isElectron()) {
      try {
        if (window.electronAPI && typeof window.electronAPI.ttsFetch === "function") {
          return await window.electronAPI.ttsFetch(text, lang);
        }
      } catch (e) {}
    }
    // Capacitor TextToSpeech eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech) {
      try {
        await window.Capacitor.Plugins.TextToSpeech.speak({
          text,
          lang: lang || "en-US",
          rate: 1.0
        });
        return "native:tts";
      } catch (e) {}
    }
    return null;
  }

  /* ---- Konuşma Tanıma (Speech Recognition) ---- */
  function getSpeechRecognition() {
    if (isElectron()) {
      // Electron Chromium'da yerleşik Google Speech API anahtarı olmadan SR çalışmaz
      return null;
    }
    if (typeof window !== "undefined") {
      // Capacitor SpeechRecognition eklentisi veya WebView yerel SpeechRecognition
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SpeechRecognition) {
        return window.Capacitor.Plugins.SpeechRecognition;
      }
      return window.SpeechRecognition || window.webkitSpeechRecognition || null;
    }
    return null;
  }

  return {
    isElectron,
    isMobile,
    isCapacitor,
    isRememberAllowed,
    secureGet,
    secureSet,
    secureClear,
    openExternal,
    getConfig,
    ttsFetch,
    getSpeechRecognition
  };
})();

if (typeof globalThis !== "undefined") {
  globalThis.Platform = Platform;
}
