"use strict";

/* ---------- Cümle Cümle — Profesyonel Kimlik Doğrulama ve Oturum Çekirdeği ---------- */

const AUTH = {
  user: null,          // { uid: string, email: string, displayName: string }
  session: null,       // { idToken: string, refreshToken: string, exp: number }
  rememberMe: true,
  busy: false,
  initialized: false,
  checking: false
};

const AUTH_ERR_MESSAGES = {
  EMAIL_EXISTS: "Bu e-posta adresiyle kayıtlı bir hesap zaten var. Lütfen giriş yapın.",
  EMAIL_NOT_FOUND: "Bu e-posta adresiyle kayıtlı bir hesap bulunamadı.",
  INVALID_PASSWORD: "Girdiğiniz şifre hatalı. Lütfen tekrar deneyin.",
  INVALID_LOGIN_CREDENTIALS: "E-posta veya şifre hatalı.",
  WEAK_PASSWORD: "Şifreniz en az 8 karakter uzunluğunda olmalıdır.",
  PASSWORD_TOO_SHORT: "Şifreniz en az 8 karakter olmalıdır.",
  PASSWORD_NEEDS_LETTER_AND_NUMBER: "Şifreniz en az bir harf ve bir rakam içermelidir.",
  PASSWORD_TOO_COMMON: "Bu şifre çok yaygın ve tahmin edilmesi kolay. Lütfen daha güvenli bir şifre seçin.",
  INVALID_EMAIL: "Lütfen geçerli bir e-posta adresi yazın.",
  USER_DISABLED: "Bu kullanıcı hesabı devre dışı bırakılmış.",
  TOO_MANY_ATTEMPTS_TRY_LATER: "Çok fazla başarısız deneme yapıldı. Lütfen biraz bekleyip tekrar deneyin.",
  NETWORK_ERROR: "Sunucuya bağlanılamadı. Lütfen internet bağlantınızı kontrol edin.",
  PASSWORDS_DONT_MATCH: "Şifreler birbiriyle eşleşmiyor. Lütfen kontrol edin.",
  NAME_REQUIRED: "Lütfen Ad ve Soyadınızı eksiksiz girin.",
  EMAIL_REQUIRED: "Lütfen bir e-posta adresi girin.",
  PASSWORD_REQUIRED: "Lütfen şifrenizi girin.",
  TERMS_REQUIRED: "Kayıt olmak için Gizlilik Politikası ve Kullanım Koşulları'nı onaylamalısınız.",
  EMAIL_NOT_VERIFIED: "Sosyal özellikleri (arkadaş ekleme, mesajlaşma) kullanabilmek için lütfen e-posta adresinizi doğrulayın.",
  SERVER_DELETE_FAILED: "Sunucu verileri silinemedi. Lütfen tekrar deneyin.",
  FIREBASE_DELETE_FAILED: "Sunucudaki verileriniz silindi ancak Firebase hesabı silinemedi. Lütfen tekrar deneyin."
};

function authGetApiKey() {
  if (typeof PREM !== "undefined" && PREM.cfg && PREM.cfg.firebaseApiKey) {
    return PREM.cfg.firebaseApiKey;
  }
  if (typeof window !== "undefined" && window.CUMLE_CONFIG && window.CUMLE_CONFIG.firebaseApiKey) {
    return window.CUMLE_CONFIG.firebaseApiKey;
  }
  return "AIzaSyA2sKmrYNqzuQ6ZIdnCo8eLUDult8L-BPo";
}

async function authFetch(url, body) {
  let r;
  try {
    r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined
    });
  } catch (e) {
    throw Object.assign(new Error("NETWORK_ERROR"), { code: "NETWORK_ERROR" });
  }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const rawCode = String((j.error && j.error.message) || "").split(" ")[0] || "AUTH_FAILED";
    throw Object.assign(new Error(rawCode), { code: rawCode, data: j });
  }
  return j;
}

/* 1. Yeni Hesap Oluşturma (Ad Soyad ile, Güçlü Şifre Kuralı) */
async function authSignUp({ fullName, email, password, termsAccepted }) {
  const cleanName = String(fullName || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");

  if (termsAccepted !== undefined && !termsAccepted) {
    throw Object.assign(new Error("TERMS_REQUIRED"), { code: "TERMS_REQUIRED" });
  }

  if (cleanName.length < 2) throw Object.assign(new Error("NAME_REQUIRED"), { code: "NAME_REQUIRED" });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw Object.assign(new Error("INVALID_EMAIL"), { code: "INVALID_EMAIL" });

  // Şifre Güvenlik Kontrolleri: en az 8 karakter + en az bir harf ve bir rakam + yaygın şifre engeli
  const COMMON_PASSWORDS = new Set(["123456", "password", "12345678", "123456789", "qwerty", "111111", "123123", "admin123"]);
  if (cleanPass.length < 8) {
    throw Object.assign(new Error("PASSWORD_TOO_SHORT"), { code: "PASSWORD_TOO_SHORT" });
  }
  if (!/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(cleanPass) || !/[0-9]/.test(cleanPass)) {
    throw Object.assign(new Error("PASSWORD_NEEDS_LETTER_AND_NUMBER"), { code: "PASSWORD_NEEDS_LETTER_AND_NUMBER" });
  }
  if (COMMON_PASSWORDS.has(cleanPass.toLowerCase())) {
    throw Object.assign(new Error("PASSWORD_TOO_COMMON"), { code: "PASSWORD_TOO_COMMON" });
  }

  const apiKey = authGetApiKey();
  // A) Firebase Auth kullanıcısını oluştur
  const upRes = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + encodeURIComponent(apiKey), {
    email: cleanEmail,
    password: cleanPass,
    returnSecureToken: true
  });

  // B) Ad Soyad bilgisini Firebase Auth profiline kalıcı olarak yaz
  try {
    await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:update?key=" + encodeURIComponent(apiKey), {
      idToken: upRes.idToken,
      displayName: cleanName,
      returnSecureToken: true
    });
  } catch (e) {
    // Profil güncellemesi hata verse bile yerel yedeklemeye devam eder
  }

  // C) Kayıt sonrası otomatik e-posta doğrulama bağlantısı (VERIFY_EMAIL) gönder
  try {
    await authSendEmailVerification(upRes.idToken);
  } catch (e) {}

  // D) Yerel kullanıcı profili haritasına kaydet
  const userObj = {
    uid: upRes.localId,
    email: cleanEmail,
    displayName: cleanName,
    emailVerified: false
  };
  try { localStorage.setItem("cumle_user_" + upRes.localId, JSON.stringify(userObj)); } catch (e) {}

  // E) Oturumu aç ve kaydet (Kayıtta Beni Hatırla varsayılan aktiftir)
  await authSetSession(upRes, { rememberMe: true, email: cleanEmail, displayName: cleanName });

  // F) Bu kullanıcı için ayrılmış durum verisini yükle
  if (typeof loadUserState === "function") loadUserState(upRes.localId);
  if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});

  return userObj;
}

/* 2. Giriş Yap (Beni Hatırla desteğiyle) */
async function authSignIn({ email, password, rememberMe = true }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");

  if (!cleanEmail) throw Object.assign(new Error("EMAIL_REQUIRED"), { code: "EMAIL_REQUIRED" });
  if (!cleanPass) throw Object.assign(new Error("PASSWORD_REQUIRED"), { code: "PASSWORD_REQUIRED" });

  const apiKey = authGetApiKey();
  const inRes = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + encodeURIComponent(apiKey), {
    email: cleanEmail,
    password: cleanPass,
    returnSecureToken: true
  });

  // DisplayName belirleme: Firebase Auth yanıtından veya kullanıcı aramasından al
  let displayName = inRes.displayName || "";
  if (!displayName) {
    try {
      const lk = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(apiKey), { idToken: inRes.idToken });
      if (lk && lk.users && lk.users[0] && lk.users[0].displayName) {
        displayName = lk.users[0].displayName;
      }
    } catch (e) {}
  }
  // Eğer sunucuda yoksa bu cihazdaki önceki kayıt verisinden al
  if (!displayName) {
    try {
      const saved = JSON.parse(localStorage.getItem("cumle_user_" + inRes.localId) || "null");
      if (saved && saved.displayName) displayName = saved.displayName;
    } catch (e) {}
  }

  const userObj = {
    uid: inRes.localId,
    email: inRes.email || cleanEmail,
    displayName: displayName || ""
  };
  try { localStorage.setItem("cumle_user_" + inRes.localId, JSON.stringify(userObj)); } catch (e) {}

  await authSetSession(inRes, { rememberMe: !!rememberMe, email: userObj.email, displayName: userObj.displayName });

  if (typeof loadUserState === "function") loadUserState(inRes.localId);
  if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});

  return userObj;
}

/* 3. Oturumu Tanımla ve Güvenli Depola */
async function authSetSession(tokenData, meta) {
  const uid = tokenData.localId || tokenData.user_id;
  const refreshToken = tokenData.refreshToken || tokenData.refresh_token;
  const idToken = tokenData.idToken || tokenData.id_token;
  const expSec = Number(tokenData.expiresIn || tokenData.expires_in) || 3600;

  AUTH.session = {
    idToken,
    refreshToken,
    exp: Date.now() + (expSec * 1000)
  };
  AUTH.user = {
    uid,
    email: meta.email || (AUTH.user && AUTH.user.email) || "",
    displayName: meta.displayName || (AUTH.user && AUTH.user.displayName) || ""
  };
  AUTH.rememberMe = !!meta.rememberMe;

  // Mevcut Premium altyapısıyla tam uyumlu köprü
  if (typeof PREM !== "undefined") {
    PREM.auth = {
      idToken,
      refreshToken,
      exp: AUTH.session.exp,
      uid,
      email: AUTH.user.email
    };
    if (typeof premRefreshStatus === "function") premRefreshStatus().catch(() => {});
  }
  if (typeof ENV !== "undefined") {
    ENV.uid = uid;
  }

  // Geçerli kullanıcı bilgilerini yerel belleğe yaz (Şifre ASLA yazılmaz)
  try { localStorage.setItem("cumle_current_user", JSON.stringify(AUTH.user)); } catch (e) {}

  // Beni Hatırla Sistemi
  if (AUTH.rememberMe && (typeof Platform === "undefined" || Platform.isRememberAllowed())) {
    try { localStorage.setItem("cumle_remember_me", "1"); } catch (e) {}
    try {
      if (typeof Platform !== "undefined" && typeof Platform.secureSet === "function") {
        await Platform.secureSet("refresh", refreshToken);
      } else {
        localStorage.setItem("cumle_remember_token", refreshToken);
      }
    } catch (e) {}
  } else {
    // Beni Hatırla seçilmedi veya bu platformda kapalı: Kalıcı depolamadan tamamen sil!
    try { localStorage.removeItem("cumle_remember_me"); } catch (e) {}
    try { localStorage.removeItem("cumle_remember_token"); } catch (e) {}
    try {
      if (typeof Platform !== "undefined" && typeof Platform.secureClear === "function") {
        await Platform.secureClear("refresh");
      }
    } catch (e) {}
    // Yalnızca mevcut oturum boyunca (sessionStorage) sakla
    try { sessionStorage.setItem("cumle_session_token", refreshToken); } catch (e) {}
  }
}

/* 4. Token Yenileme (Arka planda sessizce) */
async function authRefreshToken() {
  if (!AUTH.session || !AUTH.session.refreshToken) throw Object.assign(new Error("NO_SESSION"), { code: "NO_SESSION" });
  const apiKey = authGetApiKey();
  const j = await authFetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(apiKey), {
    grant_type: "refresh_token",
    refresh_token: AUTH.session.refreshToken
  });

  const idToken = j.id_token || j.idToken;
  const refreshToken = j.refresh_token || j.refreshToken;
  const expSec = Number(j.expires_in || j.expiresIn) || 3600;

  AUTH.session.idToken = idToken;
  AUTH.session.refreshToken = refreshToken;
  AUTH.session.exp = Date.now() + (expSec * 1000);

  if (typeof PREM !== "undefined" && PREM.auth) {
    PREM.auth.idToken = idToken;
    PREM.auth.refreshToken = refreshToken;
    PREM.auth.exp = AUTH.session.exp;
  }

  if (AUTH.rememberMe && (typeof Platform === "undefined" || Platform.isRememberAllowed())) {
    try {
      if (typeof Platform !== "undefined" && typeof Platform.secureSet === "function") {
        await Platform.secureSet("refresh", refreshToken);
      } else {
        localStorage.setItem("cumle_remember_token", refreshToken);
      }
    } catch (e) {}
  } else {
    try { sessionStorage.setItem("cumle_session_token", refreshToken); } catch (e) {}
  }

  return idToken;
}

/* 5. Oturum Kontrolü (Uygulama açılışında çağrılır) */
async function authCheckSession() {
  if (AUTH.checking) return !!AUTH.user;
  AUTH.checking = true;

  try {
    let token = null;
    let isRemembered = false;

    // A) Önce mevcut tarayıcı oturumunu kontrol et (Beni Hatırla seçilmemişse bile sayfa içi sekmelerde korunur)
    try { token = sessionStorage.getItem("cumle_session_token"); } catch (e) {}

    // B) Eğer orada yoksa, "Beni Hatırla" açık mı diye kontrol et
    const rememberFlag = (typeof localStorage !== "undefined" && localStorage.getItem("cumle_remember_me") === "1");
    if (!token && rememberFlag) {
      isRemembered = true;
      try {
        if (typeof Platform !== "undefined" && typeof Platform.secureGet === "function") {
          token = await Platform.secureGet("refresh");
        }
      } catch (e) {}
      if (!token) {
        try { token = localStorage.getItem("cumle_remember_token"); } catch (e) {}
      }
    }

    // C) Eğer geçerli bir token yoksa oturum YOKTUR
    if (!token) {
      AUTH.user = null;
      AUTH.session = null;
      AUTH.initialized = true;
      AUTH.checking = false;
      return false;
    }

    // D) Token'ı Firebase üzerinden doğrula ve yenile
    const apiKey = authGetApiKey();
    let j = null;
    try {
      j = await authFetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(apiKey), {
        grant_type: "refresh_token",
        refresh_token: token
      });
    } catch (e) {
      // Token geçersiz veya süresi dolmuş
      await authClearSessionTokens();
      AUTH.user = null;
      AUTH.session = null;
      AUTH.initialized = true;
      AUTH.checking = false;
      return false;
    }

    // E) Token geçerli: Kullanıcı profil bilgilerini yükle
    const uid = j.user_id;
    let savedUser = null;
    try { savedUser = JSON.parse(localStorage.getItem("cumle_user_" + uid) || "null"); } catch (e) {}
    if (!savedUser) {
      try { savedUser = JSON.parse(localStorage.getItem("cumle_current_user") || "null"); } catch (e) {}
    }

    let displayName = (savedUser && savedUser.displayName) || "";
    let email = (savedUser && savedUser.email) || "";

    // Gerekirse Firebase Auth üzerinden profil sorgula
    if (!displayName || !email) {
      try {
        const lk = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(apiKey), { idToken: j.id_token });
        if (lk && lk.users && lk.users[0]) {
          if (!displayName && lk.users[0].displayName) displayName = lk.users[0].displayName;
          if (!email && lk.users[0].email) email = lk.users[0].email;
        }
      } catch (e) {}
    }

    await authSetSession({
      localId: uid,
      refreshToken: j.refresh_token,
      idToken: j.id_token,
      expiresIn: j.expires_in
    }, {
      rememberMe: isRemembered,
      email,
      displayName
    });

    // Kullanıcıya özel durum verisini yükle
    if (typeof loadUserState === "function") loadUserState(uid);
    if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});

    AUTH.initialized = true;
    AUTH.checking = false;
    return true;
  } catch (err) {
    await authClearSessionTokens();
    AUTH.user = null;
    AUTH.session = null;
    AUTH.initialized = true;
    AUTH.checking = false;
    return false;
  }
}

/* 6. Oturum Tokenlarını Temizle (Güvenli Çıkış) */
async function authClearSessionTokens() {
  try {
    if (typeof Platform !== "undefined" && typeof Platform.secureClear === "function") {
      await Platform.secureClear("refresh");
    }
  } catch (e) {}
  try { localStorage.removeItem("cumle_remember_token"); } catch (e) {}
  try { localStorage.removeItem("cumle_remember_me"); } catch (e) {}
  try { localStorage.removeItem("cumle_current_user"); } catch (e) {}
  try { sessionStorage.removeItem("cumle_session_token"); } catch (e) {}
}

/* 7. Çıkış Yap (Onaylı ve tam izolasyonlu) */
async function authSignOut() {
  await authClearSessionTokens();

  AUTH.user = null;
  AUTH.session = null;

  if (typeof PREM !== "undefined") {
    PREM.auth = null;
    PREM.status = null;
    PREM.error = "";
    if (typeof premNotify === "function") premNotify();
  }
  if (typeof ENV !== "undefined") {
    ENV.uid = null;
  }

  // Önceki kullanıcının bellekteki ilerleme durumunu sıfırla
  if (typeof resetUserState === "function") {
    resetUserState();
  }

  // Arayüzü giriş ekranına çevir
  if (typeof showAuthScreen === "function") {
    showAuthScreen("signin");
  }
}

/* 8. Şifre Sıfırlama */
async function authResetPassword(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail) throw Object.assign(new Error("EMAIL_REQUIRED"), { code: "EMAIL_REQUIRED" });
  const apiKey = authGetApiKey();
  return authFetch("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + encodeURIComponent(apiKey), {
    requestType: "PASSWORD_RESET",
    email: cleanEmail
  });
}

/* 9. E-posta Doğrulama Bağlantısı Gönderme */
async function authSendEmailVerification(explicitIdToken) {
  const token = explicitIdToken || (AUTH.session && AUTH.session.idToken);
  if (!token) throw Object.assign(new Error("UNAUTHENTICATED"), { code: "UNAUTHENTICATED" });
  const apiKey = authGetApiKey();
  return authFetch("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + encodeURIComponent(apiKey), {
    requestType: "VERIFY_EMAIL",
    idToken: token
  });
}

/* 10. E-posta Doğrulama Durumunu Kontrol Etme */
async function authCheckEmailVerified() {
  if (!AUTH.session || !AUTH.session.idToken) return false;
  const apiKey = authGetApiKey();
  try {
    const res = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(apiKey), {
      idToken: AUTH.session.idToken
    });
    if (res && res.users && res.users[0]) {
      const verified = !!res.users[0].emailVerified;
      if (AUTH.user) AUTH.user.emailVerified = verified;
      return verified;
    }
  } catch (_) {}
  return !!(AUTH.user && AUTH.user.emailVerified);
}

/* 11. Hesabı ve Tüm Verileri Kalıcı Olarak Sil (Google Play & Apple Zorunluluğu) */
async function authDeleteAccount(password) {
  if (!AUTH.user || !AUTH.user.email) {
    throw Object.assign(new Error("UNAUTHENTICATED"), { code: "UNAUTHENTICATED" });
  }
  const cleanPass = String(password || "");
  if (!cleanPass) {
    throw Object.assign(new Error("PASSWORD_REQUIRED"), { code: "PASSWORD_REQUIRED" });
  }

  const apiKey = authGetApiKey();
  const uid = AUTH.user.uid;
  const email = AUTH.user.email;

  // (a) Yeniden Doğrulama: Şifreyle taze token al
  let freshIdToken = "";
  try {
    const reAuth = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + encodeURIComponent(apiKey), {
      email,
      password: cleanPass,
      returnSecureToken: true
    });
    freshIdToken = reAuth.idToken;
  } catch (err) {
    // Yanlış şifre girildiğinde hiçbir veri silinmez
    throw err;
  }

  // (b) Sunucu Verisini Sil (messages, friendships, blocks, reports, xp, completions, usage, subscriptions, users)
  let serverDeleted = false;
  try {
    if (typeof socialDeleteAccount === "function") {
      await socialDeleteAccount(freshIdToken);
      serverDeleted = true;
    }
  } catch (err) {
    throw Object.assign(new Error("Sunucu verileri silinemedi: " + (err.message || "")), {
      code: "SERVER_DELETE_FAILED",
      cause: err
    });
  }

  // (c) Firebase Hesabını Sil (accounts:delete)
  try {
    await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:delete?key=" + encodeURIComponent(apiKey), {
      idToken: freshIdToken
    });
  } catch (fbErr) {
    throw Object.assign(new Error("Sunucudaki profiliniz ve verileriniz silindi ancak kimlik hesabı silinirken bir hata oluştu: " + (fbErr.message || "") + " Lütfen tekrar deneyin."), {
      code: "FIREBASE_DELETE_FAILED",
      serverDeleted: true,
      cause: fbErr
    });
  }

  // (d) Yerel Verileri Temizle (localStorage anahtarları, refresh token, XP/ilerleme)
  await authClearSessionTokens();
  try { localStorage.removeItem("cumle_user_" + uid); } catch (_) {}
  try { localStorage.removeItem("cumle-cumle.v3." + uid); } catch (_) {}
  try { localStorage.removeItem("cumle-cumle.userEmail"); } catch (_) {}

  AUTH.user = null;
  AUTH.session = null;
  if (typeof PREM !== "undefined") {
    PREM.auth = null;
    PREM.status = null;
  }
  if (typeof resetUserState === "function") {
    resetUserState();
  }

  // (e) Giriş Ekranına Dön
  if (typeof showAuthScreen === "function") {
    showAuthScreen("signin");
  }

  return { ok: true, deleted: true, serverDeleted: true };
}

if (typeof globalThis !== "undefined") {
  globalThis.AUTH = AUTH;
  globalThis.authSignUp = authSignUp;
  globalThis.authSignIn = authSignIn;
  globalThis.authSignOut = authSignOut;
  globalThis.authDeleteAccount = authDeleteAccount;
  globalThis.authCheckSession = authCheckSession;
  globalThis.authResetPassword = authResetPassword;
  globalThis.authSendEmailVerification = authSendEmailVerification;
  globalThis.authCheckEmailVerified = authCheckEmailVerified;
}

