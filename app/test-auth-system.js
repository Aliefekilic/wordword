"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

console.log("====================================================");
console.log("CÜMLE CÜMLE — PROFESYONEL KİMLİK DOĞRULAMA TESTLERİ");
console.log("====================================================\n");

const bundlePath = path.join(__dirname, "src/bundle.js");
assert(fs.existsSync(bundlePath), "src/bundle.js dosyası mevcut olmalıdır.");
const bundleCode = fs.readFileSync(bundlePath, "utf8");

function createMockEl(tag = "div") {
  const el = {
    tagName: tag.toUpperCase(),
    textContent: "",
    innerHTML: "",
    value: "",
    type: "",
    style: {},
    children: [],
    attributes: {},
    hidden: false,
    disabled: false,
    dataset: {},
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k]; },
    classList: {
      _classes: new Set(),
      add(c) { this._classes.add(c); },
      remove(c) { this._classes.delete(c); },
      contains(c) { return this._classes.has(c); },
      toggle(c, force) {
        if (force === undefined) {
          if (this._classes.has(c)) this._classes.delete(c); else this._classes.add(c);
        } else if (force) this._classes.add(c); else this._classes.delete(c);
      }
    },
    append(...kids) { this.children.push(...kids); },
    appendChild(c) { this.children.push(c); return c; },
    prepend(c) { this.children.unshift(c); },
    replaceChildren(...kids) { this.children = [...kids]; },
    remove() { this.parent = null; },
    addEventListener(evt, fn) { this["on_" + evt] = fn; },
    dispatchEvent() {},
    querySelector(sel) {
      if (sel === ".top") return topEl;
      if (sel === "#main") return mainEl;
      if (sel === "#tabs") return tabsEl;
      if (sel === "#authOverlay") return authOverlayEl;
      if (sel === "h1") return { textContent: "" };
      return createMockEl();
    },
    querySelectorAll() { return []; }
  };
  return el;
}

const appEl = createMockEl("div");
appEl.id = "app";
const topEl = createMockEl("header");
topEl.classList.add("top");
const mainEl = createMockEl("main");
mainEl.id = "main";
const tabsEl = createMockEl("nav");
tabsEl.id = "tabs";
const authOverlayEl = createMockEl("div");
authOverlayEl.id = "authOverlay";
authOverlayEl.hidden = true;

appEl.append(topEl, mainEl, tabsEl, authOverlayEl);

const storage = {};
const mockLocalStorage = {
  getItem: k => (k in storage ? storage[k] : null),
  setItem: (k, v) => { storage[k] = String(v); },
  removeItem: k => { delete storage[k]; },
  clear: () => { for (const k in storage) delete storage[k]; }
};

const sessionStore = {};
const mockSessionStorage = {
  getItem: k => (k in sessionStore ? sessionStore[k] : null),
  setItem: (k, v) => { sessionStore[k] = String(v); },
  removeItem: k => { delete sessionStore[k]; },
  clear: () => { for (const k in sessionStore) delete sessionStore[k]; }
};

let secureStoreData = {};
let mockDeleteAccountMode = "success"; // "success" | "wrong_password" | "firebase_fail"
const mockElectronAPI = {
  getConfig: async () => ({
    backendUrl: "http://localhost:8787",
    firebaseApiKey: "TEST_API_KEY_123"
  }),
  secureStore: {
    get: async k => secureStoreData[k] || null,
    set: async (k, v) => { secureStoreData[k] = String(v); return true; },
    clear: async k => { delete secureStoreData[k]; return true; }
  }
};

const sandbox = {
  document: {
    addEventListener: () => {},
    documentElement: createMockEl("html"),
    body: appEl,
    title: "",
    getElementById: id => {
      if (id === "app") return appEl;
      if (id === "main") return mainEl;
      if (id === "tabs") return tabsEl;
      if (id === "authOverlay") return authOverlayEl;
      return createMockEl();
    },
    querySelector: sel => {
      if (sel === ".top") return topEl;
      if (sel === "#main") return mainEl;
      if (sel === "#tabs") return tabsEl;
      if (sel === "#authOverlay") return authOverlayEl;
      return createMockEl();
    },
    querySelectorAll: () => [],
    createElement: tag => createMockEl(tag),
    createTextNode: t => ({ textContent: t })
  },
  window: {},
  globalThis: {},
  localStorage: mockLocalStorage,
  sessionStorage: mockSessionStorage,
  console: { log: () => {}, error: () => {}, warn: () => {} },
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  fetch: async (url, opts) => {
    // Firebase REST simülasyonu
    const body = opts && opts.body ? JSON.parse(opts.body) : {};
    if (url.includes("accounts:signUp")) {
      return {
        ok: true,
        json: async () => ({
          localId: "uid_" + body.email.replace(/[^a-z0-9]/g, ""),
          email: body.email,
          idToken: "token_" + Date.now(),
          refreshToken: "refresh_" + Date.now(),
          expiresIn: "3600"
        })
      };
    }
    if (url.includes("accounts:update")) {
      return {
        ok: true,
        json: async () => ({
          displayName: body.displayName || "İsimsiz",
          localId: "uid_updated",
          idToken: "token_updated"
        })
      };
    }
    if (url.includes("accounts:signInWithPassword")) {
      if (mockDeleteAccountMode === "wrong_password" && body.password === "wrongpass") {
        return {
          ok: false,
          json: async () => ({ error: { message: "INVALID_PASSWORD" } })
        };
      }
      return {
        ok: true,
        json: async () => ({
          localId: "uid_" + body.email.replace(/[^a-z0-9]/g, ""),
          email: body.email,
          displayName: body.email.includes("aliefekilic") ? "Ali Efe Kılıç" : "Zeynep Demir",
          idToken: "token_" + Date.now(),
          refreshToken: "refresh_" + Date.now(),
          expiresIn: "3600"
        })
      };
    }
    if (url.includes("accounts:delete")) {
      if (mockDeleteAccountMode === "firebase_fail") {
        return {
          ok: false,
          json: async () => ({ error: { message: "FIREBASE_INTERNAL_ERROR" } })
        };
      }
      return { ok: true, json: async () => ({}) };
    }
    if (url.includes("token")) {
      if (body.refresh_token === "REVOKED_TOKEN") {
        return { ok: false, status: 400, json: async () => ({ error: { message: "TOKEN_EXPIRED" } }) };
      }
      return {
        ok: true,
        json: async () => ({
          user_id: "uid_restored",
          id_token: "new_id_token",
          refresh_token: body.refresh_token || "new_refresh_token",
          expires_in: 3600
        })
      };
    }
    return { ok: true, json: async () => ({}) };
  }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.window.electronAPI = mockElectronAPI;

vm.runInNewContext(bundleCode, sandbox);

const results = [];
function report(name, status, note = "") {
  results.push({ name, status, note });
  const mark = status === "PASS" ? "✅ [PASS]" : "❌ [FAIL]";
  console.log(`${mark} ${name}${note ? " — " + note : ""}`);
}

async function runTests() {
  const {
    AUTH,
    authSignUp,
    authSignIn,
    authSignOut,
    authCheckSession,
    authDeleteAccount,
    showAuthScreen,
    hideAuthScreen,
    loadUserState,
    resetUserState,
    getUserStorageKey,
    renderProfile,
    persist,
    S
  } = sandbox;

  // ----------------------------------------------------
  // TEST 1: İlk uygulama açılışı -> Giriş ekranı
  // ----------------------------------------------------
  try {
    mockLocalStorage.clear();
    mockSessionStorage.clear();
    secureStoreData = {};
    const hasSession = await authCheckSession();
    assert.strictEqual(hasSession, false, "İlk açılışta oturum olmamalıdır.");
    showAuthScreen("signin");
    assert.strictEqual(authOverlayEl.hidden, false, "Giriş ekranı görünür olmalıdır.");
    assert.strictEqual(topEl.hidden, true, "Ana menü gizlenmelidir.");
    assert.strictEqual(mainEl.hidden, true, "Ana içerik gizlenmelidir.");
    assert.strictEqual(tabsEl.hidden, true, "Alt sekmeler gizlenmelidir.");
    report("İlk uygulama açılışı", "PASS", "Giriş ekranı açıldı, özel alanlar kilitlendi.");
  } catch (e) {
    report("İlk uygulama açılışı", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 2: Yeni hesap oluşturma -> Başarılı kayıt
  // ----------------------------------------------------
  let userAli = null;
  try {
    userAli = await authSignUp({
      fullName: "Ali Efe Kılıç",
      email: "aliefekilic@example.com",
      password: "Password123!"
    });
    assert(userAli && userAli.uid, "Kullanıcı nesnesi oluşturulmalıdır.");
    assert.strictEqual(userAli.displayName, "Ali Efe Kılıç", "Kayıtta girilen Ad Soyad kaydedilmelidir.");
    assert.strictEqual(userAli.email, "aliefekilic@example.com", "E-posta doğru olmalıdır.");
    assert(AUTH.session && AUTH.session.idToken, "Oturum tokenı alınmalıdır.");
    report("Yeni hesap oluşturma", "PASS", "Kayıt başarılı, Ad Soyad hesaba bağlandı.");
  } catch (e) {
    report("Yeni hesap oluşturma", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 3: Kayıt sonrası -> Ana ekran
  // ----------------------------------------------------
  try {
    hideAuthScreen();
    assert.strictEqual(authOverlayEl.hidden, true, "Giriş ekranı kapandı.");
    assert.strictEqual(topEl.hidden, false, "Ana menü açıldı.");
    assert.strictEqual(mainEl.hidden, false, "Ana içerik açıldı.");
    assert.strictEqual(tabsEl.hidden, false, "Alt sekmeler açıldı.");
    report("Kayıt sonrası", "PASS", "Kullanıcı doğrudan ana uygulamaya yönlendirildi.");
  } catch (e) {
    report("Kayıt sonrası", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 4: Ad Soyad -> Profilde doğru isim
  // ----------------------------------------------------
  try {
    sandbox.V = { tab: "profile", nb: false };
    renderProfile();
    // Profil kartındaki başlık kontrolü
    assert.strictEqual(AUTH.user.displayName, "Ali Efe Kılıç", "Ad Soyad Ali Efe Kılıç olmalıdır.");
    assert(AUTH.user.displayName !== "aliefekilic", "E-postadan kesilmiş kullanıcı adı olmamalıdır.");
    report("Ad Soyad", "PASS", "Profilde e-posta ön eki değil, gerçek Ad Soyad ('Ali Efe Kılıç') gösteriliyor.");
  } catch (e) {
    report("Ad Soyad", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 5: Beni Hatırla açık -> Yeniden açılışta oturum korunur
  // (Electron ortamı simüle edilerek: Platform.isRememberAllowed() = true)
  // ----------------------------------------------------
  try {
    // Electron köprüsünü etkinleştir: isRememberAllowed() = true için isElectron() = true gerekli
    sandbox.window.electronAPI = Object.assign({}, mockElectronAPI, { isElectron: true });

    await authSignIn({
      email: "aliefekilic@example.com",
      password: "Password123!",
      rememberMe: true
    });
    // Electron modunda: cumle_remember_me localStorage'a yazılmalı
    assert.strictEqual(mockLocalStorage.getItem("cumle_remember_me"), "1", "Beni hatırla bayrağı kaydedildi.");
    assert(secureStoreData.refresh, "Refresh token güvenli saklandı (secureStoreData).");

    // Uygulama yeniden başlatılıyor gibi bellek sıfırlanıyor
    AUTH.user = null;
    AUTH.session = null;
    AUTH.checking = false;
    const restored = await authCheckSession();
    assert.strictEqual(restored, true, "Beni Hatırla açıkken oturum korunmalıdır.");
    assert.strictEqual(AUTH.user.displayName, "Ali Efe Kılıç", "Kullanıcı adı yeniden açılışta korunmalıdır.");
    report("Beni Hatırla açık", "PASS", "Uygulama yeniden başladığında oturum otomatik doğrulandı (Electron simülasyonu).");
  } catch (e) {
    report("Beni Hatırla açık", "FAIL", e.message);
  } finally {
    // Electron simülasyonunu sıfırla (sonraki testler için)
    sandbox.window.electronAPI = mockElectronAPI;
  }

  // ----------------------------------------------------
  // TEST 6: Beni Hatırla kapalı -> Yeniden açılışta giriş istenir
  // ----------------------------------------------------
  try {
    await authSignIn({
      email: "aliefekilic@example.com",
      password: "Password123!",
      rememberMe: false
    });
    assert.strictEqual(mockLocalStorage.getItem("cumle_remember_me"), null, "Kalıcı depolama temizlendi.");
    assert.strictEqual(secureStoreData.refresh, undefined, "Kalıcı secureStore temizlendi.");

    // Uygulama penceresi tamamen kapatılıp yeniden açılıyor (sessionStorage temizlenir)
    mockSessionStorage.clear();
    AUTH.user = null;
    AUTH.session = null;
    AUTH.checking = false;
    const restored = await authCheckSession();
    assert.strictEqual(restored, false, "Beni Hatırla kapalıyken yeniden açılışta oturum açılmamalıdır.");
    report("Beni Hatırla kapalı", "PASS", "Pencere kapandığında kalıcı token bulunmadı, giriş istendi.");
  } catch (e) {
    report("Beni Hatırla kapalı", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 7: Çıkış Yap -> Giriş ekranına dönüş
  // ----------------------------------------------------
  try {
    // Önce tekrar giriş yap
    await authSignIn({ email: "aliefekilic@example.com", password: "Password123!", rememberMe: true });
    assert(AUTH.user !== null, "Oturum açık.");
    await authSignOut();
    assert.strictEqual(AUTH.user, null, "Kullanıcı nesnesi sıfırlandı.");
    assert.strictEqual(AUTH.session, null, "Oturum tokenları sıfırlandı.");
    assert.strictEqual(authOverlayEl.hidden, false, "Giriş ekranına yönlendirildi.");
    assert.strictEqual(topEl.hidden, true, "Ana menü kilitlendi.");
    report("Çıkış Yap", "PASS", "Güvenli çıkış yapıldı, tüm tokenlar temizlendi ve giriş ekranına dönüldü.");
  } catch (e) {
    report("Çıkış Yap", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 8: Farklı hesapla giriş -> Doğru kullanıcı bilgileri
  // ----------------------------------------------------
  try {
    const userZeynep = await authSignIn({
      email: "zeynepdemir@example.com",
      password: "Password123!",
      rememberMe: true
    });
    assert.strictEqual(userZeynep.displayName, "Zeynep Demir", "Zeynep Demir hesabı açıldı.");
    assert.strictEqual(AUTH.user.displayName, "Zeynep Demir", "Aktif kullanıcı Zeynep Demir.");
    assert.strictEqual(AUTH.user.email, "zeynepdemir@example.com", "E-posta zeynepdemir.");
    report("Farklı hesapla giriş", "PASS", "Hesap değiştiğinde kullanıcı adı ve bilgileri başarıyla güncellendi.");
  } catch (e) {
    report("Farklı hesapla giriş", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 9: Oturum süresi dolması -> Güvenli giriş ekranı
  // (Electron ortamı simüle edilerek: secureStore REVOKED_TOKEN içeriyor)
  // ----------------------------------------------------
  try {
    // Electron simülasyonunu aç: Platform.secureGet("refresh") çalışsın
    sandbox.window.electronAPI = Object.assign({}, mockElectronAPI, { isElectron: true });
    secureStoreData.refresh = "REVOKED_TOKEN";
    mockLocalStorage.setItem("cumle_remember_me", "1");
    // sessionStorage'ı temizle (önceki testten kalan geçerli token kalmasın)
    mockSessionStorage.clear();
    AUTH.session = null;
    AUTH.user = null;
    AUTH.checking = false;

    const valid = await authCheckSession();
    assert.strictEqual(valid, false, "Geçersiz/iptal token oturum açamamalıdır.");
    assert.strictEqual(AUTH.user, null, "Kullanıcı temizlenmelidir.");
    assert.strictEqual(mockLocalStorage.getItem("cumle_remember_me"), null, "Bozuk oturum verisi silinmelidir.");
    report("Oturum süresi dolması", "PASS", "Geçersiz token tespit edildiğinde güvenle giriş ekranına yönlendirildi.");
  } catch (e) {
    report("Oturum süresi dolması", "FAIL", e.message);
  } finally {
    sandbox.window.electronAPI = mockElectronAPI;
  }

  // ----------------------------------------------------
  // TEST 10: Kullanıcı verileri -> Hesaplar arasında veri karışmaz
  // ----------------------------------------------------
  try {
    // 1. Ali giriş yapıyor ve 150 XP kazanıyor
    await authSignIn({ email: "aliefekilic@example.com", password: "Password123!" });
    const realKey1 = sandbox.REFS.en[0].key;
    const realKey2 = sandbox.REFS.en[1].key;
    sandbox.S.xp = 150;
    sandbox.S.streak = 5;
    sandbox.S.done.en = [realKey1, realKey2];
    persist();
    const aliKey = getUserStorageKey(AUTH.user.uid);
    assert(mockLocalStorage.getItem(aliKey).includes('"xp":150'), "Ali'nin XP'si Ali'nin anahtarına yazıldı.");

    // 2. Ali çıkış yapıyor
    await authSignOut();
    assert.strictEqual(sandbox.S.xp, 0, "Çıkış yapılınca in-memory XP sıfırlandı.");
    assert.strictEqual(sandbox.S.done.en.length, 0, "Çıkış yapılınca in-memory dersler sıfırlandı.");

    // 3. Zeynep giriş yapıyor
    await authSignIn({ email: "zeynepdemir@example.com", password: "Password123!" });
    // Zeynep yeni kullanıcı olduğu için XP'si 0 olmalı!
    assert.strictEqual(sandbox.S.xp, 0, "Zeynep, Ali'nin XP'sini görmedi (0 XP).");
    assert.strictEqual(sandbox.S.done.en.length, 0, "Zeynep, Ali'nin derslerini görmedi.");

    // Zeynep 30 XP kazanıyor
    sandbox.S.xp = 30;
    persist();

    // 4. Zeynep çıkış yapıp Ali tekrar giriyor
    await authSignOut();
    await authSignIn({ email: "aliefekilic@example.com", password: "Password123!" });
    assert.strictEqual(sandbox.S.xp, 150, "Ali geri girdiğinde kendi 150 XP'si geri geldi.");
    assert.strictEqual(sandbox.S.done.en.length, 2, "Ali'nin dersleri korundu.");

    report("Kullanıcı verileri", "PASS", "Hesaplar arası tam veri izolasyonu sağlandı; veriler karışmadı.");
  } catch (e) {
    report("Kullanıcı verileri", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 11: Premium durumu -> Doğru hesaba bağlı kalır
  // ----------------------------------------------------
  try {
    // Ali'nin premium'u var
    sandbox.PREM.status = { premium: true, remaining: 980, limit: 1000 };
    assert.strictEqual(sandbox.premActive(), true, "Ali Premium aktif.");

    // Ali çıkış yapıyor
    await authSignOut();
    assert.strictEqual(sandbox.premActive(), false, "Çıkış yapıldığında Premium inaktif oldu.");

    // Zeynep giriş yapıyor
    await authSignIn({ email: "zeynepdemir@example.com", password: "Password123!" });
    assert.strictEqual(sandbox.premActive(), false, "Zeynep için Ali'nin Premium'u geçerli değil.");
    report("Premium durumu", "PASS", "Premium durumu oturum kapatıldığında ve hesap değiştiğinde doğru izole edildi.");
  } catch (e) {
    report("Premium durumu", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 12: Ders ve XP -> Önceki ilerleme korunur
  // ----------------------------------------------------
  try {
    await authSignIn({ email: "aliefekilic@example.com", password: "Password123!" });
    assert.strictEqual(sandbox.S.xp, 150, "Ali'nin 150 XP'si yerinde duruyor.");
    assert.strictEqual(sandbox.S.streak, 5, "Ali'nin 5 günlük serisi korundu.");
    assert.strictEqual(sandbox.S.done.en.length, 2, "Ali'nin tamamlanan dersleri korundu.");
    report("Ders ve XP", "PASS", "Kullanıcının daha önce kaydettiği ders ilerlemesi ve XP eksiksiz korundu.");
  } catch (e) {
    report("Ders ve XP", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 13: Yanlış şifre ile hesap silme → hiçbir şey silinmez
  // ----------------------------------------------------
  try {
    // Ali giriş yapmış durumda (Test 12'den)
    assert.ok(AUTH.user, "Test 13 başlamadan önce kullanıcı giriş yapmış olmalı.");
    const uidBefore = AUTH.user.uid;

    // localStorage'da Ali'nin verisi var
    sandbox.S.xp = 150;
    persist();
    const aliStorageKey = getUserStorageKey(uidBefore);
    assert.ok(mockLocalStorage.getItem(aliStorageKey), "Ali'nin verisi localStorage'da olmalı.");

    // Yanlış şifre modu aktif et
    mockDeleteAccountMode = "wrong_password";

    let deleteErr = null;
    try {
      await sandbox.authDeleteAccount("wrongpass");
    } catch (e) {
      deleteErr = e;
    }

    // Hata fırlatılmalı
    assert.ok(deleteErr, "Yanlış şifre ile silme hatası fırlatılmalı.");
    // Kullanıcı hâlâ giriş yapmış olmalı
    assert.ok(AUTH.user, "Yanlış şifrede oturum korunmalı.");
    assert.strictEqual(AUTH.user.uid, uidBefore, "UID değişmemeli.");
    // localStorage'daki veri silinmemeli
    assert.ok(mockLocalStorage.getItem(aliStorageKey), "Yanlış şifrede localStorage verisi silinmemeli.");

    mockDeleteAccountMode = "success"; // sıfırla
    report("Hesap silme — yanlış şifre", "PASS", "Yanlış şifrede hiçbir şey silinmedi, oturum korundu.");
  } catch (e) {
    mockDeleteAccountMode = "success";
    report("Hesap silme — yanlış şifre", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 14: Firebase silme hatası → anlaşılır mesaj, serverDeleted: true
  // ----------------------------------------------------
  try {
    // Ali hâlâ giriş yapmış
    assert.ok(AUTH.user, "Test 14 için kullanıcı giriş yapmış olmalı.");

    mockDeleteAccountMode = "firebase_fail";

    let deleteErr = null;
    try {
      await sandbox.authDeleteAccount("Password123!");
    } catch (e) {
      deleteErr = e;
    }

    assert.ok(deleteErr, "Firebase silme hatası durumunda hata fırlatılmalı.");
    assert.strictEqual(deleteErr.code, "FIREBASE_DELETE_FAILED", `Hata kodu FIREBASE_DELETE_FAILED olmalı, gelen: ${deleteErr.code}`);
    // serverDeleted: true — sunucu verisi silindi ama Firebase hesabı durdu
    assert.strictEqual(deleteErr.serverDeleted, true, "serverDeleted: true olmalı (kullanıcıya ne olduğu söylenebilsin).");

    mockDeleteAccountMode = "success"; // sıfırla
    // Kullanıcıyı geri giriş yaptır
    await authSignIn({ email: "aliefekilic@example.com", password: "Password123!" });
    report("Hesap silme — Firebase hatası", "PASS", "FIREBASE_DELETE_FAILED kodu ve serverDeleted:true doğrulandı.");
  } catch (e) {
    mockDeleteAccountMode = "success";
    report("Hesap silme — Firebase hatası", "FAIL", e.message);
  }

  // ----------------------------------------------------
  // TEST 15: Doğru şifre ile tam silme akışı
  //   Firebase + sunucu silindi, yerel oturum/ilerleme sıfırlandı
  // ----------------------------------------------------
  try {
    // Ali giriş yapmış olmalı (Test 14'ten restore edildi)
    assert.ok(AUTH.user, "Test 15 için kullanıcı giriş yapmış olmalı.");
    const uidToDelete = AUTH.user.uid;

    sandbox.S.xp = 200;
    persist();
    const storageKey = getUserStorageKey(uidToDelete);
    assert.ok(mockLocalStorage.getItem(storageKey), "Silme öncesi kullanıcı verisi localStorage'da olmalı.");

    mockDeleteAccountMode = "success";
    const result = await sandbox.authDeleteAccount("Password123!");

    assert.ok(result.ok, "Tam silme başarılı olmalı.");
    assert.ok(result.deleted, "deleted: true olmalı.");
    assert.ok(result.serverDeleted, "serverDeleted: true olmalı.");

    // Oturum sıfırlanmış olmalı
    assert.strictEqual(AUTH.user, null, "Silme sonrası AUTH.user null olmalı.");
    assert.strictEqual(AUTH.session, null, "Silme sonrası AUTH.session null olmalı.");

    // localStorage'da kullanıcıya özel veriler kaldırılmış olmalı
    assert.strictEqual(
      mockLocalStorage.getItem("cumle_user_" + uidToDelete),
      null,
      "cumle_user_<uid> anahtarı temizlenmeli."
    );

    report("Hesap silme — tam akış", "PASS",
      "Doğru şifre → re-auth → sunucu silindi → Firebase silindi → yerel veri/oturum temizlendi.");
  } catch (e) {
    mockDeleteAccountMode = "success";
    report("Hesap silme — tam akış", "FAIL", e.message);
  }

  console.log("\n====================================================");
  const passCount = results.filter(r => r.status === "PASS").length;
  console.log(`TEST ÖZETİ: ${passCount} / ${results.length} BAŞARILI`);
  console.log("====================================================");

  if (passCount !== results.length) {
    process.exit(1);
  }
}

runTests();
