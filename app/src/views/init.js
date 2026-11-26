/* ---------- başlangıç ---------- */
/* NOT: window.claude / Firestore (ENV.db, ensureKeys, hydrate) blokları
   artık kullanılmamaktadır. Backend SQLite + Node.js sunucusuna taşındı.
   Bu bloklar legacy/ klasörüne alındı (build.py, firestore.rules, rules-test/). */
async function initCaps() {
  /* Eski Firestore / window.claude bağlantısı kaldırıldı.
     Sosyal sistem, liderlik tablosu ve profil senkronizasyonu artık
     src/core/social.js üzerinden sunucu API'sine bağlanmaktadır. */
  maybeOnboard();
}

migrateP(); srsBackfill();
/* klavye açılınca yüksekliği görünür alana uydur (mobil) */
try {
  const vv = window.visualViewport, appEl = $("#app");
  if (vv && appEl) {
    const fit = () => { appEl.style.height = Math.round(vv.height) + "px"; if (vv.offsetTop) window.scrollTo(0, 0); };
    vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); fit();
  }
} catch (e) {}

async function startApp() {
  // 1. Uygulama açılışında oturum kontrolü (Gated Startup)
  let hasSession = false;
  try {
    if (typeof authCheckSession === "function") {
      hasSession = await authCheckSession();
    }
  } catch (e) {
    hasSession = false;
  }

  // 2. Oturum yoksa doğrudan giriş ekranını göster; özel alanlara erişimi kilitle
  if (!hasSession) {
    if (typeof showAuthScreen === "function") {
      showAuthScreen("signin");
    }
    return;
  }

  // 3. Geçerli oturum varsa doğrudan ana uygulamayı aç
  if (typeof hideAuthScreen === "function") {
    hideAuthScreen();
  } else {
    updateChips(); renderLangSeg(); renderTabs(); renderTab();
  }
  initCaps();
  if (typeof premInit === "function") premInit();
  if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});
  if (typeof checkAchievements === "function") checkAchievements();
  if (typeof Notif !== "undefined" && typeof Notif.checkAndNotify === "function") Notif.checkAndNotify();
}

startApp();
