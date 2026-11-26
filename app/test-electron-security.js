"use strict";
/* Gerçek Electron penceresinde güvenlik yüzeyi (Playwright _electron ile). xvfb altında çalıştırın: xvfb-run -a node test-electron-security.js */
const path = require("path"), fs = require("fs"), os = require("os");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { console.log("ATLANDI: playwright yok"); process.exit(2); }
const { spawn } = require("child_process");
let pass = 0, total = 0; const ok = (c, m) => { total++; if (c) { pass++; console.log("✅ [PASS] " + m); } else console.log("❌ [FAIL] " + m); };
(async () => {
  const env = Object.assign({}, process.env, { CUMLE_BACKEND_URL: "http://127.0.0.1:9", FIREBASE_WEB_API_KEY: "pub-key" }); delete env.ELECTRON_RUN_AS_NODE;
  const child = spawn(require("electron"), [".", "--no-sandbox", "--disable-gpu", "--remote-debugging-port=9333"], { cwd: __dirname, env, stdio: "ignore" });
  let browser; for (let i = 0; i < 40 && !browser; i++) { try { browser = await chromium.connectOverCDP("http://127.0.0.1:9333"); } catch (e) { await new Promise(r => setTimeout(r, 500)); } }
  if (!browser) throw new Error("Electron'a bağlanılamadı");
  let win; for (let i = 0; i < 40 && !win; i++) { win = browser.contexts().flatMap(c => c.pages())[0]; if (!win) await new Promise(r => setTimeout(r, 300)); }
  await win.waitForLoadState("domcontentloaded"); await win.waitForTimeout(1500);
  const cfg = await win.evaluate(() => window.electronAPI.getConfig());
  ok(cfg && cfg.backendUrl === "http://127.0.0.1:9" && cfg.firebaseApiKey === "pub-key" && Object.keys(cfg).length === 2, "Yapılandırma yalnızca herkese açık iki alanı döndürüyor (gizli anahtar yok)");
  ok(await win.evaluate(() => typeof require === "undefined" && typeof process === "undefined"), "Renderer'da Node (require/process) yok");
  ok(await win.evaluate(() => Object.keys(window.electronAPI).sort().join()) === "getConfig,isElectron,openExternal,ping,platform,secureStore,ttsFetch,version", "Köprü yüzeyi dar ve beklenen");
  ok(await win.evaluate(() => window.electronAPI.secureStore.get("baska-anahtar")) === null, "Beyaz liste dışı güvenli depo anahtarı reddediliyor");
  const perm = await win.evaluate(async () => { try { await navigator.mediaDevices.getUserMedia({ audio: true }); return "granted"; } catch (e) { return e.name; } });
  ok(perm !== "granted", "Mikrofon izni verilmiyor (" + perm + ")");
  const geo = await win.evaluate(() => new Promise(r => navigator.geolocation.getCurrentPosition(() => r("granted"), e => r("denied:" + e.code), { timeout: 3000 })));
  ok(String(geo).startsWith("denied"), "Konum izni verilmiyor");
  const csp = await win.evaluate(() => document.querySelector('meta[http-equiv="Content-Security-Policy"]')?.content || "");
  ok(/default-src 'none'/.test(csp) && /script-src 'sha256-/.test(csp) && !/unsafe-eval/.test(csp), "CSP: uzaktan betik yok, yalnızca hash'li satır içi betik");
  const inj = await win.evaluate(() => { try { const s = document.createElement("script"); s.textContent = "window.__pwn=1"; document.head.append(s); return window.__pwn === 1; } catch (e) { return false; } });
  ok(inj === false, "CSP, enjekte edilen satır içi betiği engelliyor");
  const before = win.url();
  await win.evaluate(() => { location.href = "https://example.com/index.html"; }).catch(() => {}); await win.waitForTimeout(800);
  ok(win.url() === before, "Uygulama sayfası dışına gezinme engelleniyor (içinde 'index.html' geçen harici URL dahil)");
  await browser.close(); child.kill();
  console.log(`\n--- TEST SONUCU: ${pass} / ${total} Electron güvenlik testi başarılı ---`); process.exit(pass === total ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
