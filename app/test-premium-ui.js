"use strict";
/* Premium arayüzü uçtan uca: GERÇEK sunucu kodu (server/) + gerçek istemci paketi (index.html) + Chromium.
   Yalnızca dış servisler taklit edilir: Firebase Auth uçları (istek yakalanır) ve AI sağlayıcısı. */
const path = require("path");
let chromium; try { ({ chromium } = require("playwright")); } catch (e) { console.log("ATLANDI: playwright yüklü değil (npm i -D playwright && npx playwright install chromium)"); process.exit(2); }
const { createApp } = require("./server/app"), { Store } = require("./server/lib/store"), { buildPlans } = require("./server/lib/plans");
const { createPayments } = require("./server/lib/payments"), { loadLanguages } = require("./server/lib/languages");

let pass = 0, total = 0;
const ok = (c, m) => { total++; if (c) { pass++; console.log("✅ [PASS] " + m); } else console.log("❌ [FAIL] " + m); };
const NOW = () => Date.now();

(async () => {
  const plans = buildPlans({ CUMLE_YEARLY_PRICE_TRY: "" });
  const store = new Store(":memory:", { plans });
  let aiCalls = 0, aiMode = "ok";
  const ai = { configured: true, complete: async a => { aiCalls++; if (aiMode === "fail") throw Object.assign(new Error("x"), { code: "ai_unavailable" }); return "Cümle: Nice to meet you!\nTürkçesi: Tanıştığıma memnun oldum!\nNot: Harika cümle."; } };
  const verifier = async tok => { const m = /^tok-(.+)$/.exec(tok); if (!m) throw new Error("bad"); return { uid: m[1], email: m[1] + "@t.t" }; };
  const { server } = createApp({ store, verifier, ai, payments: createPayments(), plans, langs: loadLanguages(), clock: NOW });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const backend = "http://127.0.0.1:" + server.address().port;

  let browser;
  try {
    browser = await chromium.launch();
  } catch (err) {
    if (err.message && (err.message.includes("Executable doesn't exist") || err.message.includes("looks like Playwright was just installed"))) {
      console.log("ℹ️ [ATLANDI] Playwright Chromium tarayıcısı sistemde yüklü değil (kurmak için: npx playwright install chromium).");
      server.closeAllConnections();
      server.close();
      process.exit(0);
    }
    server.closeAllConnections();
    server.close();
    throw err;
  }

  const createContextWithAuth = async (opts = {}) => {
    const uid = opts.uid || "ali";
    const displayName = opts.displayName || "Ali Efe Kılıç";
    const email = uid + "@t.t";
    const { uid: _u, displayName: _d, ...contextOpts } = opts;
    const c = await browser.newContext(Object.assign({ viewport: { width: 420, height: 820 } }, contextOpts));
    await c.addInitScript(({ cfg, user }) => {
      window.CUMLE_CONFIG = cfg;
      window.__CUMLE_CONFIG__ = cfg;
      try {
        localStorage.setItem("cumle_onboarded", "1");
        sessionStorage.setItem("cumle_session_token", "tok-" + user.uid);
        localStorage.setItem("cumle_user_" + user.uid, JSON.stringify(user));
        localStorage.setItem("cumle_current_user", JSON.stringify(user));
        localStorage.setItem("cumle_remember_me", "1");
        if (!localStorage.getItem("cumle-cumle.v3")) {
          localStorage.setItem("cumle-cumle.v3", JSON.stringify({ onboarded: true, onboardingCompleted: true, xp: 50, interfaceLanguage: "tr" }));
        }
      } catch (e) {}
    }, { cfg: { backendUrl: backend, firebaseApiKey: "test-key" }, user: { uid, email, displayName } });
    await c.route(/identitytoolkit\.googleapis\.com|securetoken\.googleapis\.com/, async route => {
      const u = route.request().url(), body = route.request().postData() || "";
      let em = email; try { em = JSON.parse(body).email || em; } catch (e) {}
      const uId = em.split("@")[0];
      const j = /securetoken/.test(u) ? { id_token: "tok-" + uId, refresh_token: "r-" + uId, expires_in: "3600", user_id: uId } : { idToken: "tok-" + uId, refreshToken: "r-" + uId, expiresIn: "3600", localId: uId, email: em };
      await route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(j) });
    });
    return c;
  };

  const ctx = await createContextWithAuth();
  const page = await ctx.newPage(); const errs = [], aiReqs = [];
  page.on("pageerror", e => errs.push(e.message));
  page.on("request", r => { if (/\/api\/ai\/chat/.test(r.url())) aiReqs.push(r.url()); });
  const url = "file://" + path.join(__dirname, "index.html") + "?cctest=1";
  await page.goto(url); await page.waitForTimeout(1200);

  // --- ÜCRETSİZ: yerel sohbet sınırsız, AI API çağrısı yok ---
  await page.locator("#tabs [role=tab]").nth(1).click(); await page.waitForTimeout(300);
  ok((await page.locator(".eng .seg button[aria-pressed=true]").innerText()) === "Yerel sohbet", "Varsayılan sohbet türü yerel");
  for (let i = 0; i < 6; i++) { await page.locator(".composer textarea").fill("hello number " + i); await page.keyboard.press("Enter"); await page.waitForTimeout(450); }
  ok((await page.locator(".msgs .msg, .msgs > *").count()) >= 6, "Ücretsiz kullanıcı yerel sohbette ardışık mesaj gönderebiliyor");
  ok(aiReqs.length === 0, "Yerel sohbet sırasında /api/ai/chat isteği YOK");
  await page.getByRole("button", { name: "Premium AI" }).click(); await page.waitForTimeout(300);
  ok(await page.locator(".pchatlock").isVisible(), "Ücretsiz kullanıcı Premium AI seçince kilit/CTA kartı görüyor");
  ok(await page.locator(".composer").isHidden(), "Kilitliyken mesaj kutusu gizli (AI'a mesaj gönderilemez)");
  ok(aiReqs.length === 0, "Kilit ekranında da AI isteği yok");
  await page.getByRole("button", { name: "Yerel sohbete dön (ücretsiz, sınırsız)" }).click();

  // --- Premium sayfası ve giriş noktaları ---
  await page.locator("#tabs [role=tab]").first().click(); await page.waitForTimeout(300);
  ok(await page.locator(".pentry").first().isVisible(), "Ana ekranda Premium girişi var");
  await page.locator("#tabs [role=tab]").nth(4).click(); await page.waitForTimeout(300);
  ok((await page.locator(".pentry").count()) >= 1 && (await page.getByRole("button", { name: "İncele" }).count()) >= 1, "Profilde ve Ayarlar'da Premium girişi var");
  await page.getByRole("button", { name: "İncele" }).first().click();
  await page.waitForTimeout(600);
  await page.waitForFunction(() => !document.querySelector(".pbuy")?.innerText.includes("Bilgiler yükleniyor"), null, { timeout: 5000 }).catch(() => {});
  const txt = await page.locator("#premium").innerText();
  ok(/99,90 TL/.test(txt) && /1\.000 AI mesajı/.test(txt) && /1\.500 AI mesajı/.test(txt), "Premium sayfası aylık 99,90 TL, 1.000 ve yıllık 1.500 hakkı gösteriyor");
  ok(/Fiyat yakında/.test(txt), "Yıllık fiyat tanımsızken fiyat uydurulmuyor");
  ok(/Bağlı hesap: Ali Efe Kılıç/.test(txt), "Bağlı hesap bilgisi gösteriliyor");
  ok(/Ödeme sistemi henüz etkin değil/.test(await page.locator(".pbuy").innerText()) && await page.locator(".pbuy").isDisabled(), "Ödeme sağlayıcısı yokken satın alma çalışıyormuş gibi gösterilmiyor");
  ok(store.status("ali").premium === false, "Ödeme onayı olmadan sunucuda Premium yok");
  await page.keyboard.press("Escape"); await page.waitForTimeout(400);

  // --- Premium olunca: gerçek AI yolu, sayaç, hata iadesi ---
  store.applyPaymentEvent({ provider: "t", eventId: "e1", type: "payment_succeeded", uid: "ali", plan: "monthly", providerRef: "s1" });
  await page.evaluate(async () => { if (typeof premRefreshStatus === "function") await premRefreshStatus(); });
  await page.locator("#tabs [role=tab]").nth(1).click(); await page.waitForTimeout(300);
  await page.getByRole("button", { name: "Premium AI" }).click();
  await page.waitForFunction(() => /1000/.test(document.querySelector(".engq")?.innerText || "") || /Premium gerekli/.test(document.querySelector(".engq")?.innerText || ""), null, { timeout: 5000 }).catch(() => {});
  if (!(await page.locator(".engq").innerText()).includes("1000")) { // durum yenile (ön plana dönüş benzetimi)
    await page.evaluate(() => { Object.defineProperty(document, "hidden", { value: false, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); }); await page.waitForTimeout(800);
  }
  ok((await page.locator(".engq").innerText()).includes("1000"), "Premium kullanıcı kalan hakkı görüyor (1000 / 1000)");
  await page.locator(".composer textarea").fill("My name is Ali"); await page.keyboard.press("Enter"); await page.waitForTimeout(1200);
  ok(aiCalls === 1 && /Nice to meet you/.test(await page.locator(".msgs").innerText()), "Premium mesajı gerçek AI yoluyla yanıtlandı");
  ok(store.status("ali").used === 1 && (await page.locator(".engq").innerText()).includes("999"), "Sayaç yalnızca Premium mesajını saydı (999 kaldı)");
  aiMode = "fail";
  await page.locator(".composer textarea").fill("second message"); await page.keyboard.press("Enter"); await page.waitForTimeout(1200);
  ok(store.status("ali").used === 1, "AI hatasında hak tüketilmedi");
  ok((await page.locator(".composer textarea").inputValue()) === "second message", "Başarısız mesaj yazı alanına geri konuldu");
  ok(/Hakkın düşmedi/.test(await page.locator(".msgs").innerText()), "Kullanıcıya anlaşılır hata mesajı gösterildi");
  aiMode = "ok";
  // kota bitişi
  store.db.prepare("UPDATE usage SET used=1000").run();
  await page.evaluate(async () => { if (typeof premRefreshStatus === "function") await premRefreshStatus(); }); await page.waitForTimeout(400);
  const before = aiCalls;
  ok(/yenilenir/.test(await page.locator(".hint").allInnerTexts().then(a => a.join(" "))), "Kota bitince yenilenme tarihi gösteriliyor");
  ok(await page.locator(".sendbtn").isDisabled(), "Kota bitince gönderme kapalı");
  ok(aiCalls === before, "Kota bitince AI çağrılmadı");

  // --- Ders sonrası tanıtım: ücretsiz kullanıcı (yeni oturum) ---
  const ctx2 = await createContextWithAuth({ uid: "veli", displayName: "Veli Demir" });
  const p2 = await ctx2.newPage(); p2.on("pageerror", e => errs.push(e.message));
  await p2.goto(url); await p2.waitForTimeout(1000);
  await p2.evaluate(() => __ccTest.completeLesson(0)); await p2.waitForTimeout(300);
  if (process.env.SHOT_DIR) await p2.screenshot({ path: process.env.SHOT_DIR + "/lesson1.png" });
  ok((await p2.locator(".promo").count()) === 0, "1. dersten sonra tanıtım gösterilmedi (minimum ders eşiği)");
  await p2.evaluate(() => { document.querySelector("#lesson .xbtn, #lesson .btn")?.click(); });
  await p2.evaluate(() => __ccTest.completeLesson(1)); await p2.waitForTimeout(1500);
  ok((await p2.locator(".promo").count()) === 1, "2. dersten sonra tanıtım kartı açıldı");
  const pt = await p2.locator(".promo").innerText();
  ok(/99,90 TL/.test(pt) && /1\.500 AI mesajı/.test(pt) && /Premium'u incele/.test(pt) && /Şimdi değil/.test(pt), "Tanıtım doğru fiyat/hak bilgisini ve iki seçeneği içeriyor");
  if (process.env.SHOT_DIR) await p2.screenshot({ path: process.env.SHOT_DIR + "/promo.png" });
  await p2.getByRole("button", { name: "Şimdi değil" }).click(); await p2.waitForTimeout(400);
  ok((await p2.locator(".promo").count()) === 0, "Tanıtım 'Şimdi değil' ile kapandı");
  const promoState = await p2.evaluate(() => JSON.parse(localStorage.getItem("cumle-cumle.promo.v1")));
  ok(promoState.shown === 1 && promoState.snoozeUntil > Date.now(), "Kapatma tercihi kaydedildi (erteleme)");
  await p2.evaluate(() => { document.querySelector("#lesson .xbtn, #lesson .btn")?.click(); });
  await p2.evaluate(() => __ccTest.completeLesson(2)); await p2.waitForTimeout(1200);
  ok((await p2.locator(".promo").count()) === 0, "Sonraki derste tanıtım tekrar zorla açılmadı");
  // sıklık kuralı (saf fonksiyon)
  const R = await p2.evaluate(() => { const c = { cfg: PROMO_CFG, premium: false, lessons: 5 }, D = 864e5, now = Date.now(); return [
    promoEligible({ shown: 0, lastShown: 0, snoozeUntil: 0, never: false }, { ...c, now }),
    promoEligible({ shown: 1, lastShown: now - 1 * D, snoozeUntil: 0, never: false }, { ...c, now }),
    promoEligible({ shown: 1, lastShown: now - 4 * D, snoozeUntil: 0, never: false }, { ...c, now }),
    promoEligible({ shown: 1, lastShown: now - 4 * D, snoozeUntil: now + 5 * D, never: false }, { ...c, now }),
    promoEligible({ shown: 0, lastShown: 0, snoozeUntil: 0, never: true }, { ...c, now }),
    promoEligible({ shown: 0, lastShown: 0, snoozeUntil: 0, never: false }, { ...c, now, premium: true }),
    promoEligible({ shown: 0, lastShown: 0, snoozeUntil: 0, never: false }, { ...c, now, lessons: 1 })]; });
  ok(JSON.stringify(R) === JSON.stringify([true, false, true, false, false, false, false]), "Sıklık kuralları: ilk gösterim, bekleme süresi, erteleme, 'bir daha gösterme', Premium kullanıcı, ders eşiği");

  // --- Premium'u incele (derse dönüş) ---
  const ctx3 = await createContextWithAuth({ uid: "ayse", displayName: "Ayşe Kaya" });
  const p3 = await ctx3.newPage(); await p3.goto(url); await p3.waitForTimeout(800);
  await p3.evaluate(() => { __ccTest.completeLesson(0); }); await p3.evaluate(() => { document.querySelector("#lesson .btn, #lesson .xbtn")?.click(); });
  await p3.evaluate(() => __ccTest.completeLesson(1)); await p3.waitForTimeout(1500);
  await p3.getByRole("button", { name: "Premium'u incele" }).click(); await p3.waitForTimeout(500);
  ok(await p3.locator("#premium").isVisible() && await p3.locator("#lesson").isVisible(), "Tanıtımdan Premium sayfası ders sonucunun ÜSTÜNDE açılır (akıştan kopmaz)");
  await p3.keyboard.press("Escape"); await p3.waitForTimeout(500);
  ok(await p3.locator("#premium").isHidden() && await p3.locator("#lesson").isVisible(), "Premium sayfası kapanınca ders sonucu ekranına dönülür");

  // --- Hareket azaltma ---
  const ctx4 = await createContextWithAuth({ reducedMotion: "reduce" });
  const p4 = await ctx4.newPage(); await p4.goto(url); await p4.waitForTimeout(800);
  await p4.locator(".pentry").first().click(); await p4.waitForTimeout(300);
  const anim = await p4.evaluate(() => [".phero h1", ".pstar", ".pfeat", "#premium"].map(s => getComputedStyle(document.querySelector(s)).animationName));
  ok(anim.every(a => a === "none"), "prefers-reduced-motion: Premium animasyonları kapalı");

  ok(errs.length === 0, "Sayfada JavaScript hatası yok" + (errs.length ? " -> " + errs.join(" | ") : ""));
  await browser.close(); server.closeAllConnections(); server.close(); store.close();
  console.log(`\n--- TEST SONUCU: ${pass} / ${total} Premium arayüz testi başarılı ---`);
  process.exit(pass === total ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
