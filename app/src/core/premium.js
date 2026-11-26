"use strict";

/* ---------- Premium istemcisi ----------
   ÖNEMLİ: Burada hiçbir Premium kararı verilmez. Abonelik, kota ve ödeme durumu SUNUCUDAN okunur ve yalnızca gösterilir.
   Ücretsiz kullanıcı için bu dosyadaki hiçbir yol AI çağrısı yapmaz. */

const PREM = { cfg: null, status: null, plans: null, plansErr: "", auth: null, busy: false, error: "", loaded: false };
const PROMO_KEY = "cumle-cumle.promo.v1";
/* Ders sonrası tanıtım sıklığı: tek yerden ayarlanır */
const PROMO_CFG = { minLessons: 2, intervalDays: [3, 7, 14, 30], snoozeFactor: 2, delayMs: 700 };
const DAY_MS = 864e5;
const fmtDate = ms => new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
IC.sparkle = '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>';

/* ----- yapılandırma (gizli anahtar içermez: yalnızca sunucu adresi ve herkese açık Firebase web anahtarı) ----- */
async function premLoadConfig() {
  if (PREM.cfg) return PREM.cfg;
  let c = null;
  try {
    if (typeof Platform !== "undefined" && typeof Platform.getConfig === "function") c = await Platform.getConfig();
    else if (typeof window !== "undefined") c = Object.assign({}, window.CUMLE_CONFIG || {}, window.__CUMLE_CONFIG__ || {});
  } catch (e) {}
  const url = String((c && c.backendUrl) || "").replace(/\/+$/, "");
  const okUrl = /^https:\/\//.test(url) || /^http:\/\/(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)(:\d+)?$/.test(url); // http yalnızca yerel ağ (test) adreslerinde
  PREM.cfg = { backendUrl: okUrl ? url : "", firebaseApiKey: String((c && c.firebaseApiKey) || "") };
  return PREM.cfg;
}
const premConfigured = () => !!(PREM.cfg && PREM.cfg.backendUrl && PREM.cfg.firebaseApiKey);
const premActive = () => !!(PREM.status && PREM.status.premium);
const premSignedIn = () => !!(PREM.auth && PREM.auth.refreshToken);

/* ----- Firebase Authentication (REST; ek SDK gerekmez) ----- */
const AUTH_MSG = {
  EMAIL_NOT_FOUND: "Bu e-posta ile hesap bulunamadı.", INVALID_PASSWORD: "E-posta veya şifre hatalı.", INVALID_LOGIN_CREDENTIALS: "E-posta veya şifre hatalı.",
  EMAIL_EXISTS: "Bu e-posta zaten kayıtlı. Giriş yapmayı dene.", WEAK_PASSWORD: "Şifre en az 6 karakter olmalı.", INVALID_EMAIL: "E-posta adresi geçersiz.",
  TOO_MANY_ATTEMPTS_TRY_LATER: "Çok fazla deneme. Biraz bekleyip tekrar dene.", USER_DISABLED: "Bu hesap devre dışı bırakılmış.", MISSING_PASSWORD: "Şifre gerekli.", MISSING_EMAIL: "E-posta gerekli."
};
async function premAuthCall(url, body, form) {
  let r;
  try { r = await fetch(url, { method: "POST", headers: { "content-type": form ? "application/x-www-form-urlencoded" : "application/json" }, body: form ? new URLSearchParams(body).toString() : JSON.stringify(body), signal: AbortSignal.timeout(20000) }); }
  catch (e) { throw Object.assign(new Error("network"), { code: "network" }); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const raw = String((j.error && j.error.message) || "").split(" ")[0]; throw Object.assign(new Error(raw || "auth_failed"), { code: raw || "auth_failed" }); }
  return j;
}
function premSetSession(j) {
  const email = j.email || (PREM.auth && PREM.auth.email) || localStorage.getItem("cumle-cumle.userEmail") || "";
  PREM.auth = { idToken: j.idToken || j.id_token, refreshToken: j.refreshToken || j.refresh_token, exp: Date.now() + (Number(j.expiresIn || j.expires_in) || 3600) * 1000, uid: j.localId || j.user_id, email };
  try { if (email) localStorage.setItem("cumle-cumle.userEmail", email); } catch (e) {}
  try { if (typeof Platform !== "undefined" && typeof Platform.secureSet === "function") Platform.secureSet("refresh", PREM.auth.refreshToken).catch(() => {}); } catch (e) {}
  premNotify();
  if (typeof renderProfile === "function" && typeof V !== "undefined" && V.tab === "profile") renderProfile();
}
async function premSignIn(mode, email, password) {
  await premLoadConfig();
  const ep = mode === "signup" ? "accounts:signUp" : "accounts:signInWithPassword";
  const j = await premAuthCall("https://identitytoolkit.googleapis.com/v1/" + ep + "?key=" + encodeURIComponent(PREM.cfg.firebaseApiKey), { email, password, returnSecureToken: true });
  premSetSession(Object.assign({ email }, j));
  await premRefreshStatus();
  if (typeof toast === "function") toast(mode === "signup" ? "Hesap başarıyla oluşturuldu!" : "Giriş yapıldı!");
  if (typeof closePremium === "function" && typeof PV !== "undefined" && PV.open) closePremium();
}
async function premResetPassword(email) {
  await premLoadConfig();
  await premAuthCall("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + encodeURIComponent(PREM.cfg.firebaseApiKey), { requestType: "PASSWORD_RESET", email });
}
function premSignOut() {
  PREM.auth = null; PREM.status = null; PREM.error = "";
  try { localStorage.removeItem("cumle-cumle.userEmail"); } catch (e) {}
  try { if (typeof Platform !== "undefined" && typeof Platform.secureClear === "function") Platform.secureClear("refresh").catch(() => {}); } catch (e) {}
  if (V.tab === "ai" && AI.engine === "premium") AI.engine = "local";
  premNotify();
  if (typeof renderProfile === "function" && typeof V !== "undefined" && V.tab === "profile") renderProfile();
}
async function premToken() {
  if (!PREM.auth) throw Object.assign(new Error("signed_out"), { code: "signed_out" });
  if (Date.now() > PREM.auth.exp - 60000) {
    try { premSetSession(await premAuthCall("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(PREM.cfg.firebaseApiKey), { grant_type: "refresh_token", refresh_token: PREM.auth.refreshToken }, true)); }
    catch (e) { if (e.code !== "network") { PREM.auth = null; premNotify(); throw Object.assign(new Error("signed_out"), { code: "signed_out" }); } throw e; }
  }
  return PREM.auth.idToken;
}

/* ----- sunucu çağrıları ----- */
async function premApi(path, opts = {}) {
  await premLoadConfig();
  if (!premConfigured()) throw Object.assign(new Error("not_configured"), { code: "not_configured" });
  const headers = { "content-type": "application/json" };
  if (!opts.public) headers.authorization = "Bearer " + await premToken();
  let r;
  try { r = await fetch(PREM.cfg.backendUrl + path, { method: opts.method || "GET", headers, body: opts.body ? JSON.stringify(opts.body) : undefined, signal: AbortSignal.timeout(opts.timeout || 30000) }); }
  catch (e) { throw Object.assign(new Error("network"), { code: "network" }); }
  const j = await r.json().catch(() => null);
  if (!r.ok) throw Object.assign(new Error((j && j.error) || "http_" + r.status), { code: (j && j.error) || "http_" + r.status, status: r.status, data: j });
  return j;
}
async function premLoadPlans() {
  try { PREM.plans = await premApi("/api/plans", { public: true }); PREM.plansErr = ""; }
  catch (e) { PREM.plansErr = e.code; }
}
async function premRefreshStatus() {
  if (!premSignedIn()) { PREM.status = null; premNotify(); return; }
  PREM.busy = true; premNotify();
  try { const j = await premApi("/api/me"); PREM.status = j.status; PREM.error = ""; }
  catch (e) { if (e.code !== "signed_out") PREM.error = e.code === "network" ? "Sunucuya ulaşılamadı. İnternet bağlantını kontrol et." : "Abonelik durumu alınamadı."; }
  PREM.busy = false; premNotify();
}
async function premInit() {
  await premLoadConfig();
  if (!premConfigured()) { PREM.loaded = true; premNotify(); return; }
  // Eğer AUTH modülü zaten oturumu açtıysa onu senkronize et
  if (typeof AUTH !== "undefined" && AUTH.session && AUTH.session.refreshToken) {
    PREM.auth = {
      refreshToken: AUTH.session.refreshToken,
      exp: AUTH.session.exp,
      idToken: AUTH.session.idToken,
      email: (AUTH.user && AUTH.user.email) || "",
      uid: (AUTH.user && AUTH.user.uid) || ""
    };
  } else {
    try {
      const rt = (typeof Platform !== "undefined" && typeof Platform.secureGet === "function") ? await Platform.secureGet("refresh") : null;
      if (rt) { PREM.auth = { refreshToken: rt, exp: 0, idToken: "", email: "" }; await premToken(); }
    } catch (e) {}
  }
  await Promise.all([premLoadPlans(), premRefreshStatus()]);
  PREM.loaded = true; premNotify();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && premSignedIn()) premRefreshStatus(); });
}
const premRid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12));
/* Premium AI çağrısı. Her çağrı yeni requestId taşır; sunucu aynı id'yi iki kez saymaz. */
async function premAI(kind, ctx, messages, extra) {
  const j = await premApi("/api/ai/chat", { method: "POST", body: Object.assign({ requestId: premRid(), kind, ctx, messages }, extra || {}), timeout: 80000 });
  if (j.status) { PREM.status = j.status; premNotify(); }
  return j.text;
}
function premErr(e) {
  const d = e && e.data, c = e && e.code;
  if (c === "quota_exhausted") return "Bu dönemki AI mesaj hakkın doldu." + (d && d.nextResetAt ? " Yenilenme tarihi: " + fmtDate(d.nextResetAt) + "." : "");
  return ({
    network: "Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.", signed_out: "Oturumun sona erdi. Premium için tekrar giriş yap.", not_configured: "Premium bu sürümde henüz yapılandırılmadı.",
    premium_required: "Bu özellik Premium üyelere açık.", rate_limited: "Çok sık denendi. Biraz bekleyip tekrar dene.", ai_not_configured: "Yapay zekâ servisi henüz yapılandırılmadı. Hakkın düşmedi.",
    ai_busy: "Yapay zekâ servisi şu an yoğun. Biraz sonra tekrar dene. Hakkın düşmedi.", ai_timeout: "Yanıt zaman aşımına uğradı. Tekrar dene. Hakkın düşmedi.",
    ai_unavailable: "Yapay zekâ servisine ulaşılamadı. Tekrar dene. Hakkın düşmedi.", ai_misconfigured: "Yapay zekâ servisi yapılandırma hatası verdi. Hakkın düşmedi.", duplicate_request: "Bu mesaj zaten işlendi.",
    payments_not_configured: "Ödeme sistemi henüz etkin değil. Premium şu an satın alınamaz.", plan_unavailable: "Bu plan için fiyat henüz belirlenmedi.", already_subscribed: "Zaten aktif bir aboneliğin var."
  })[c] || "Bir sorun oluştu. Tekrar dene.";
}
async function premCheckout(plan) {
  const j = await premApi("/api/checkout", { method: "POST", body: { plan } });
  if (j && typeof j.url === "string" && /^https:\/\//.test(j.url)) {
    if (typeof Platform !== "undefined" && typeof Platform.openExternal === "function") Platform.openExternal(j.url);
    else window.open(j.url, "_blank", "noopener");
    return true;
  }
  throw Object.assign(new Error("checkout_failed"), { code: "checkout_failed" });
}

/* ----- değişiklik bildirimi ----- */
const PREM_LISTENERS = new Set();
function premNotify() { PREM_LISTENERS.forEach(fn => { try { fn(); } catch (e) {} }); }

/* ----- ders sonrası tanıtım: gösterim sıklığı kuralları (saf fonksiyonlar; test edilebilir) ----- */
function promoLoad() {
  const d = { shown: 0, lastShown: 0, snoozeUntil: 0, never: false };
  try { const j = JSON.parse(localStorage.getItem(PROMO_KEY) || "null"); if (j && typeof j === "object") { for (const k in d) if (typeof j[k] === typeof d[k]) d[k] = j[k]; } } catch (e) {}
  return d;
}
function promoSave(p) { try { localStorage.setItem(PROMO_KEY, JSON.stringify(p)); } catch (e) {} }
/* ctx: { premium, lessons, now, cfg } */
function promoEligible(p, ctx) {
  const cfg = ctx.cfg || PROMO_CFG, now = ctx.now;
  if (ctx.premium || p.never) return false;
  if (ctx.lessons < cfg.minLessons) return false;
  if (!p.shown) return true;
  const gap = cfg.intervalDays[Math.min(p.shown - 1, cfg.intervalDays.length - 1)] * DAY_MS;
  return now >= p.lastShown + gap && now >= p.snoozeUntil;
}
function promoMarkShown(p, now) { p.shown++; p.lastShown = now; promoSave(p); }
function promoDismiss(p, now, never) {
  if (never) p.never = true;
  else { const gap = PROMO_CFG.intervalDays[Math.min(Math.max(p.shown - 1, 0), PROMO_CFG.intervalDays.length - 1)] * DAY_MS; p.snoozeUntil = now + gap * PROMO_CFG.snoozeFactor; }
  promoSave(p);
}
const totalLessonsDone = () => Object.keys(META).reduce((n, l) => n + (S.done[l] ? S.done[l].length : 0), 0);
if (typeof globalThis !== "undefined") {
  globalThis.promoEligible = promoEligible;
  globalThis.PROMO_CFG = PROMO_CFG;
  globalThis.promoLoad = promoLoad;
  globalThis.promoSave = promoSave;
  globalThis.promoDismiss = promoDismiss;
  globalThis.PREM = PREM;
  globalThis.premActive = premActive;
  globalThis.premInit = premInit;
  globalThis.premSignedIn = premSignedIn;
  globalThis.premLoadPlans = premLoadPlans;
  globalThis.premRefreshStatus = premRefreshStatus;
  globalThis.totalLessonsDone = totalLessonsDone;
}
