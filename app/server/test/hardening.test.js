"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { Store } = require("../lib/store");
const { buildPlans } = require("../lib/plans");
const { createApp, getClientIp } = require("../app");
const { createFirebaseVerifier } = require("../lib/auth");
const { createPayments } = require("../lib/payments");
const { loadLanguages } = require("../lib/languages");
const { resolveHost } = require("../index");
const { mkStore, pay, DAY } = require("./helpers");

async function bootApp(opts = {}) {
  const { store, plans, t } = mkStore(opts.env, opts.t);
  const verifier = opts.verifier || (async tok => {
    if (!tok.startsWith("u:")) throw Object.assign(new Error("bad"), { code: "unauthorized" });
    return { uid: tok.slice(2), email: tok.slice(2) + "@test" };
  });
  const ai = opts.ai || { configured: true, complete: async () => "ok" };
  const payments = opts.payments || createPayments();
  const langs = loadLanguages();
  const app = createApp(Object.assign({ store, verifier, ai, payments, plans, langs, clock: () => t.now }, opts.appOpts || {}));
  await new Promise(r => app.server.listen(0, "127.0.0.1", r));
  const port = app.server.address().port;
  async function call(method, p, { tok, body, headers } = {}) {
    const h = Object.assign({}, headers || {});
    if (tok) h.authorization = "Bearer " + tok;
    if (body !== undefined) h["content-type"] = "application/json";
    const r = await fetch(`http://127.0.0.1:${port}${p}`, {
      method,
      headers: h,
      body: body === undefined ? undefined : (typeof body === "string" ? body : JSON.stringify(body))
    });
    const text = await r.text();
    let json = null;
    try { json = JSON.parse(text); } catch (_) {}
    return { status: r.status, headers: r.headers, json, text };
  }
  return { server: app.server, _hits: app._hits, store, t, call, close: () => { try { app.server.close(); } catch (_) {} try { store.close(); } catch (_) {} } };
}

test("resolveHost: PORT veya RAILWAY_ENVIRONMENT varsa 0.0.0.0, yoksa 127.0.0.1", () => {
  assert.equal(resolveHost({}), "127.0.0.1");
  assert.equal(resolveHost({ PORT: "8080" }), "0.0.0.0");
  assert.equal(resolveHost({ RAILWAY_ENVIRONMENT: "production" }), "0.0.0.0");
  assert.equal(resolveHost({ PORT: "8080", HOST: "10.0.0.2" }), "10.0.0.2");
});

test("Store: CUMLE_DB_FILE için eksik alt dizinleri otomatik oluşturur (mkdirSync)", () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "cumle-db-test-"));
  const dbPath = path.join(tmpRoot, "nested", "dir", "cumle.db");
  const st = new Store(dbPath, { plans: buildPlans({}) });
  try {
    assert.equal(st.ping(), true);
    assert.equal(fs.existsSync(dbPath), true);
  } finally {
    st.close();
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test("/api/health: veritabanı kapalıysa 503 ve db:false döner", async () => {
  const x = await bootApp();
  try {
    const okRes = await x.call("GET", "/api/health");
    assert.equal(okRes.status, 200);
    assert.equal(okRes.json.ok, true);
    assert.equal(okRes.json.db, true);

    x.store.close();
    const failRes = await x.call("GET", "/api/health");
    assert.equal(failRes.status, 503);
    assert.equal(failRes.json.ok, false);
    assert.equal(failRes.json.db, false);
  } finally {
    x.close();
  }
});

test("getClientIp: X-Forwarded-For başlığını güvenli okur ve geçersiz değerde remoteAddress döner", () => {
  assert.equal(getClientIp({ headers: { "x-forwarded-for": "203.0.113.10, 10.0.0.1" }, socket: { remoteAddress: "127.0.0.1" } }), "203.0.113.10");
  assert.equal(getClientIp({ headers: { "x-forwarded-for": "bad<script>ip" }, socket: { remoteAddress: "127.0.0.1" } }), "127.0.0.1");
  assert.equal(getClientIp({ headers: {}, socket: { remoteAddress: "::1" } }), "::1");
});

test("Rate limit: sosyal endpointler ve /api/checkout için 429 + Retry-After döner", async () => {
  const x = await bootApp({
    appOpts: {
      socialRateLimit: { max: 2, windowMs: 60000 },
      rateLimit: { max: 2, windowMs: 60000 }
    }
  });
  try {
    // Sosyal endpoint rate limit
    assert.equal((await x.call("GET", "/api/social/friends", { tok: "u:s1" })).status, 200);
    assert.equal((await x.call("GET", "/api/social/friends", { tok: "u:s1" })).status, 200);
    const sLimited = await x.call("GET", "/api/social/friends", { tok: "u:s1" });
    assert.equal(sLimited.status, 429);
    assert.equal(sLimited.json.error, "rate_limited");
    assert.ok(Number(sLimited.headers.get("retry-after")) >= 1);

    // Farklı kullanıcı etkilenmez
    assert.equal((await x.call("GET", "/api/social/friends", { tok: "u:s2" })).status, 200);

    // /api/checkout rate limit
    assert.equal((await x.call("POST", "/api/checkout", { tok: "u:c1", body: { plan: "monthly" } })).status, 501);
    assert.equal((await x.call("POST", "/api/checkout", { tok: "u:c1", body: { plan: "monthly" } })).status, 501);
    const cLimited = await x.call("POST", "/api/checkout", { tok: "u:c1", body: { plan: "monthly" } });
    assert.equal(cLimited.status, 429);
    assert.equal(cLimited.json.error, "rate_limited");
    assert.ok(Number(cLimited.headers.get("retry-after")) >= 1);
  } finally {
    x.close();
  }
});

test("hits Map boyut sınırı ve süresi dolmuş kayıtların temizliği", async () => {
  const x = await bootApp({
    appOpts: {
      socialRateLimit: { max: 5, windowMs: 10000 },
      maxHitsEntries: 3
    }
  });
  try {
    await x.call("GET", "/api/social/friends", { tok: "u:a" });
    await x.call("GET", "/api/social/friends", { tok: "u:b" });
    await x.call("GET", "/api/social/friends", { tok: "u:c" });
    await x.call("GET", "/api/social/friends", { tok: "u:d" });
    await x.call("GET", "/api/social/friends", { tok: "u:e" });
    assert.ok(x._hits.size <= 3);

    // Süre dolunca eski kayıtlar temizlenir
    x.t.now += 20000;
    await x.call("GET", "/api/social/friends", { tok: "u:f" });
    assert.equal(x._hits.size, 1);
  } finally {
    x.close();
  }
});

test("/api/ai/chat günlük üst sınır: aşılınca 429 daily_limit_reached + Retry-After, ertesi gün sıfırlanır", async () => {
  const x = await bootApp({ appOpts: { dailyAiLimit: 2, rateLimit: { max: 50, windowMs: 60000 } } });
  try {
    x.store.applyPaymentEvent(pay("d1", "monthly"));
    const body = n => ({ kind: "chat", requestId: "daily_req_" + n, ctx: { lang: "en" }, messages: [{ role: "user", content: "hi" }] });

    assert.equal((await x.call("POST", "/api/ai/chat", { tok: "u:d1", body: body(1) })).status, 200);
    assert.equal((await x.call("POST", "/api/ai/chat", { tok: "u:d1", body: body(2) })).status, 200);

    const r3 = await x.call("POST", "/api/ai/chat", { tok: "u:d1", body: body(3) });
    assert.equal(r3.status, 429);
    assert.equal(r3.json.error, "daily_limit_reached");
    assert.ok(Number(r3.headers.get("retry-after")) >= 1);

    // Ertesi gün sıfırlanır
    x.t.now += DAY;
    assert.equal((await x.call("POST", "/api/ai/chat", { tok: "u:d1", body: body(4) })).status, 200);
  } finally {
    x.close();
  }
});

test("CORS kenar durumları: izinli originler geçer, yabancı origin engellenir", async () => {
  const x = await bootApp();
  try {
    const cap = await x.call("GET", "/api/health", { headers: { origin: "capacitor://localhost" } });
    assert.equal(cap.headers.get("access-control-allow-origin"), "capacitor://localhost");

    const httpsLocal = await x.call("GET", "/api/health", { headers: { origin: "https://localhost" } });
    assert.equal(httpsLocal.headers.get("access-control-allow-origin"), "https://localhost");

    const evil = await x.call("GET", "/api/health", { headers: { origin: "https://evil.example.com" } });
    assert.equal(evil.headers.get("access-control-allow-origin"), null);
  } finally {
    x.close();
  }
});

test("Firebase token kenar durumları (süresi dolmuş, yanlış aud/iss) ve kullanıcılar arası veri izolasyonu", async () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
  const pubPem = publicKey.export({ type: "spki", format: "pem" });
  const nowSec = Math.floor(Date.now() / 1000);
  const sign = (payload) => {
    const h = Buffer.from(JSON.stringify({ alg: "RS256", kid: "k1" })).toString("base64url");
    const p = Buffer.from(JSON.stringify(payload)).toString("base64url");
    const s = crypto.createSign("RSA-SHA256").update(`${h}.${p}`).sign(privateKey).toString("base64url");
    return `${h}.${p}.${s}`;
  };
  const verifier = createFirebaseVerifier({
    projectId: "cumle-test-proj",
    fetchCerts: async () => ({ certs: { k1: pubPem }, maxAgeSec: 3600 }),
    clock: () => nowSec * 1000
  });
  const x = await bootApp({ verifier });
  try {
    const validTok = sign({ aud: "cumle-test-proj", iss: "https://securetoken.google.com/cumle-test-proj", sub: "userA", exp: nowSec + 300, iat: nowSec - 10 });
    const expiredTok = sign({ aud: "cumle-test-proj", iss: "https://securetoken.google.com/cumle-test-proj", sub: "userA", exp: nowSec - 10, iat: nowSec - 100 });
    const wrongAudTok = sign({ aud: "other-proj", iss: "https://securetoken.google.com/cumle-test-proj", sub: "userA", exp: nowSec + 300, iat: nowSec - 10 });
    const wrongIssTok = sign({ aud: "cumle-test-proj", iss: "https://evil.example/cumle-test-proj", sub: "userA", exp: nowSec + 300, iat: nowSec - 10 });
    const userBTok = sign({ aud: "cumle-test-proj", iss: "https://securetoken.google.com/cumle-test-proj", sub: "userB", exp: nowSec + 300, iat: nowSec - 10 });

    assert.equal((await x.call("GET", "/api/me", { tok: expiredTok })).status, 401);
    assert.equal((await x.call("GET", "/api/me", { tok: wrongAudTok })).status, 401);
    assert.equal((await x.call("GET", "/api/me", { tok: wrongIssTok })).status, 401);

    const meA = await x.call("GET", "/api/me", { tok: validTok });
    assert.equal(meA.status, 200);
    assert.equal(meA.json.uid, "userA");

    // Kullanıcı B, kullanıcı A adına profil oluşturamaz ve arkadaş değilken mesaj gönderemez
    await x.call("POST", "/api/social/profile/sync", { tok: validTok, body: { username: "alpha_user", displayName: "Alpha" } });
    await x.call("POST", "/api/social/profile/sync", { tok: userBTok, body: { username: "beta_user", displayName: "Beta", uid: "userA" } });
    const meB = await x.call("GET", "/api/me", { tok: userBTok });
    assert.equal(meB.json.uid, "userB");

    const msgAttempt = await x.call("POST", "/api/social/messages/send", { tok: userBTok, body: { receiverUid: "userA", text: "izinsiz" } });
    assert.equal(msgAttempt.status, 400);
    assert.equal(msgAttempt.json.error, "not_friends");

    // Kullanıcı C, kendi token'ı ile başka iki kullanıcının mesajlarını okuyamaz; kendi mesaj geçmişi yalnızca kendisiyle olanlardır
    const userCTok = sign({ aud: "cumle-test-proj", iss: "https://securetoken.google.com/cumle-test-proj", sub: "userC", exp: nowSec + 300, iat: nowSec - 10 });
    const cMsgs = await x.call("GET", "/api/social/messages/userA", { tok: userCTok });
    assert.equal(cMsgs.status, 200);
    assert.deepEqual(cMsgs.json.messages, []);

    // İstemciden gelen sahte premium/kota alanları ile /api/checkout veya /api/social/profile/sync üzerinden premium verilemez
    const chk = await x.call("POST", "/api/checkout", { tok: validTok, body: { plan: "monthly", premium: true, status: "active" } });
    assert.equal(chk.status, 501);
    assert.equal(chk.json.error, "payments_not_configured");
    await x.call("POST", "/api/social/profile/sync", { tok: validTok, body: { displayName: "Alpha", premium: true, plan: "yearly", limit: 99999 } });
    const meAfter = await x.call("GET", "/api/me", { tok: validTok });
    assert.equal(meAfter.status, 200);
    assert.equal(meAfter.json.status.premium, false);
  } finally {
    x.close();
  }
});
