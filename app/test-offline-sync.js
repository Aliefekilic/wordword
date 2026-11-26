"use strict";

/**
 * test-offline-sync.js
 *
 * Çevrimdışı Ders Kullanımı ve Çevrimdışı/Çevrimiçi Senkronizasyon Bağımsız Test Paketi:
 * 1. Ağ bağlantısı yokken ders tamamlama: XP yerelde birikir, pending kuyruğuna alınır, hata fırlatmaz.
 * 2. Uygulama yeniden başlatma: localStorage üzerinden durum ve çevrimdışı kuyruk korunur.
 * 3. Çevrimiçi dönüş (Online sync): socialFlushPendingXP() kuyruktaki dersleri sunucuya iletir.
 * 4. Sunucu hile koruması ve tavan kontrolü: curriculum doğrulaması ve günlük tavan (300 XP) kuyruk senkronizasyonunda da işletilir.
 * 5. Kısmi bağlantı kopması (Partial failure): Başarılı olanlar kuyruktan çıkarılır, başarısız olanlar korunur.
 * 6. Profil senkronizasyonu entegrasyonu: socialSyncProfile() otomatik olarak kuyruğu boşaltır.
 */

const { createApp } = require("./server/app");
const { Store } = require("./server/lib/store");
const { buildPlans } = require("./server/lib/plans");
const { createPayments } = require("./server/lib/payments");
const { loadLanguages } = require("./server/lib/languages");
const fs = require("fs");
const path = require("path");

let pass = 0, total = 0;
const ok = (cond, msg) => {
  total++;
  if (cond) {
    pass++;
    console.log(`✅ [PASS] ${msg}`);
  } else {
    console.error(`❌ [FAIL] ${msg}`);
  }
};

(async () => {
  console.log("=== Çevrimdışı Ders Senkronizasyonu Test Paketi Başlatılıyor ===\n");

  const plans = buildPlans({});
  const store = new Store(":memory:", { plans });
  const verifier = async tok => {
    const m = /^tok-(.+)$/.exec(tok);
    if (!m) throw new Error("bad token");
    return { uid: m[1], email: m[1] + "@t.t" };
  };

  const { server } = createApp({
    store,
    verifier,
    ai: { configured: false },
    payments: createPayments(),
    plans,
    langs: loadLanguages(),
    clock: () => Date.now()
  });

  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const backendUrl = "http://127.0.0.1:" + server.address().port;

  // Mock tarayıcı ortamı (localStorage + fetch)
  const mockStorage = {};
  const mockLocalStorage = {
    getItem: k => (mockStorage.hasOwnProperty(k) ? mockStorage[k] : null),
    setItem: (k, v) => { mockStorage[k] = String(v); },
    removeItem: k => { delete mockStorage[k]; },
    clear: () => { for (const k in mockStorage) delete mockStorage[k]; }
  };

  let networkOnline = false;

  // Mock fetch: networkOnline false ise network hatası fırlatır
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts = {}) => {
    if (!networkOnline) {
      const err = new TypeError("Failed to fetch");
      err.code = "NETWORK_ERROR";
      throw err;
    }
    return originalFetch(url, opts);
  };

  // Global browser mock'ları
  globalThis.localStorage = mockLocalStorage;
  globalThis.window = {
    addEventListener: () => {},
    CUMLE_CONFIG: { backendUrl, firebaseApiKey: "test-key" }
  };
  globalThis.AUTH = {
    user: { uid: "mehmet", email: "mehmet@t.t", displayName: "Mehmet Demir" }
  };
  globalThis.sessionStorage = {
    getItem: k => (k === "cumle_session_token" ? "tok-mehmet" : null),
    setItem: () => {},
    removeItem: () => {}
  };

  // bundle.js veya social.js'i yükle
  try {
    require("./src/bundle.js");
  } catch (e) {
    try {
      require("./app/src/bundle.js");
    } catch (e2) {}
  }

  // Kullanıcı oturumunu aktif et
  globalThis.AUTH.user = { uid: "mehmet", email: "mehmet@t.t", displayName: "Mehmet Demir" };
  globalThis.AUTH.session = { idToken: "tok-mehmet", refreshToken: "r-mehmet", exp: Date.now() + 3600000 };

  // Fonksiyonların tanımlı olduğunu doğrula
  const socialAwardXP = globalThis.socialAwardXP;
  const socialFlushPendingXP = globalThis.socialFlushPendingXP;
  const getPendingXPQueue = globalThis.getPendingXPQueue;
  const enqueuePendingXP = globalThis.enqueuePendingXP;
  const socialSyncProfile = globalThis.socialSyncProfile;

  ok(typeof socialAwardXP === "function", "socialAwardXP fonksiyonu mevcut");
  ok(typeof socialFlushPendingXP === "function", "socialFlushPendingXP fonksiyonu mevcut");
  ok(typeof getPendingXPQueue === "function", "getPendingXPQueue fonksiyonu mevcut");

  // --- TEST 1: Çevrimdışı Ders Tamamlama ---
  networkOnline = false;
  mockLocalStorage.clear();

  // 1. dersi çevrimdışı bitir
  const res1 = await socialAwardXP("A1:0:0");
  ok(res1 === null, "Çevrimdışı iken socialAwardXP çökmeden null döndü");
  let queue = getPendingXPQueue();
  ok(queue.length === 1 && queue[0] === "A1:0:0", "Çevrimdışı bitirilen ders kuyruğa eklendi (A1:0:0)");

  // 2. dersi çevrimdışı bitir
  await socialAwardXP("A1:0:1");
  queue = getPendingXPQueue();
  ok(queue.length === 2 && queue[1] === "A1:0:1", "İkinci çevrimdışı ders kuyruğa eklendi (A1:0:1)");

  // Kuyruk tekilleştirme kontrolü (aynı ders tekrar kuyruğa eklenmemeli)
  enqueuePendingXP("A1:0:0");
  queue = getPendingXPQueue();
  ok(queue.length === 2, "Aynı anahtar kuyruğa tekrar eklenmedi (tekilleştirme)");

  // --- TEST 2: Uygulama Yeniden Başlatma Dayanıklılığı ---
  // Bellek değişkenlerini sıfırla, localStorage'dan yeniden oku
  const queueReloaded = JSON.parse(mockLocalStorage.getItem("cumle_pending_xp_mehmet") || "[]");
  ok(queueReloaded.length === 2 && queueReloaded[0] === "A1:0:0" && queueReloaded[1] === "A1:0:1", "Uygulama yeniden başlasa da çevrimdışı kuyruk localStorage'da korunuyor");

  // --- TEST 3: Ağ Geldiğinde Kuyruğu Senkronize Etme (socialFlushPendingXP) ---
  networkOnline = true; // İnternet geldi
  const syncResult = await socialFlushPendingXP();
  ok(syncResult.synced === 2 && syncResult.remaining === 0, "Ağ açılınca 2 çevrimdışı ders başarıyla sunucuya iletildi");
  queue = getPendingXPQueue();
  ok(queue.length === 0, "Senkronizasyon sonrası çevrimdışı kuyruk tamamen temizlendi");

  // Sunucudaki haftalık XP durumunu doğrula
  const weekly = store.db.prepare("SELECT xp FROM weekly_xp WHERE uid=?").get("mehmet");
  ok(weekly && weekly.xp >= 40, `Sunucuda çevrimdışı tamamlanan derslerin XP'si yazıldı (XP: ${weekly ? weekly.xp : 0})`);

  // --- TEST 4: Çift Senkronizasyona Karşı Sunucu Koruması ---
  // Aynı anahtarlar tekrar kuyruğa girse bile sunucu ALREADY_COMPLETED_TODAY ile karşılar ve kuyruk eritilir
  enqueuePendingXP("A1:0:0");
  const resDupe = await socialFlushPendingXP();
  ok(resDupe.synced === 1 && getPendingXPQueue().length === 0, "Aynı gün tamamlanan mükerrer ders sunucuda çift XP vermeden kuyruktan temizlendi");

  // --- TEST 5: Kısmi Bağlantı Kopması Dayanıklılığı (Partial Failure) ---
  enqueuePendingXP("A1:1:0");
  enqueuePendingXP("A1:1:1");

  // İlk istekten sonra ağ kopsun
  let callCount = 0;
  globalThis.fetch = async (url, opts = {}) => {
    callCount++;
    if (callCount > 1) {
      const err = new TypeError("Failed to fetch");
      err.code = "NETWORK_ERROR";
      throw err;
    }
    return originalFetch(url, opts);
  };

  const partialSync = await socialFlushPendingXP();
  ok(partialSync.synced === 1, "Kısmi kopmada başarılı olan 1 ders işlendi");
  queue = getPendingXPQueue();
  ok(queue.length === 1 && queue[0] === "A1:1:1", "Kopma anında gönderilemeyen ders kuyrukta kaldı (A1:1:1)");

  // Ağı tamamen geri getir ve kalanını temizle
  globalThis.fetch = originalFetch;
  networkOnline = true;
  await socialFlushPendingXP();
  ok(getPendingXPQueue().length === 0, "Bağlantı düzelince kalan ders başarıyla senkronize edildi");

  // --- TEST 6: socialSyncProfile() Otomatik Kuyruk Eritme Entegrasyonu ---
  enqueuePendingXP("A1:2:0");
  ok(getPendingXPQueue().length === 1, "socialSyncProfile öncesi kuyrukta 1 bekleyen ders var");
  await socialSyncProfile();
  ok(getPendingXPQueue().length === 0, "socialSyncProfile() çalıştığında bekleyen dersler otomatik sunucuya iletildi");

  // Kapatma
  server.closeAllConnections();
  server.close();
  store.close();

  console.log(`\n--- TEST SONUCU: ${pass} / ${total} Çevrimdışı Senkronizasyon Testi Başarılı ---`);
  if (pass < total) {
    process.exit(1);
  }
})();
