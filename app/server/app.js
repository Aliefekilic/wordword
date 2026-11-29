"use strict";
const http = require("http");
const crypto = require("crypto");
const { chatSystem, checkPrompt, evalPrompt, clip } = require("./lib/prompt");

const MAX_BODY = 64 * 1024;
const KINDS = new Set(["chat", "check", "task_eval"]);

const DEFAULT_ALLOWED = new Set([
  "capacitor://localhost",
  "https://localhost",
  "http://localhost",
  "http://127.0.0.1",
  "null"
]);

function getClientIp(req) {
  const raw = req && req.headers && req.headers["x-forwarded-for"];
  if (typeof raw === "string" && raw.trim()) {
    const first = raw.split(",")[0].trim();
    if (first.length <= 64 && /^[0-9a-fA-F:.]+$/.test(first)) return first;
  }
  return (req && req.socket && req.socket.remoteAddress) || "unknown";
}

function createApp({
  store, verifier, ai, payments, plans, langs,
  clock = Date.now,
  rateLimit = { max: 30, windowMs: 60000 },
  socialRateLimit = { max: 60, windowMs: 60000 },
  maxHitsEntries = 10000,
  dailyAiLimit = Number(process.env.CUMLE_AI_DAILY_LIMIT || 200)
}) {
  const hits = new Map();
  let hitChecks = 0;

  function pruneHits(now, windowMs) {
    for (const [k, arr] of hits) {
      const fresh = arr.filter(t => now - t < windowMs);
      if (fresh.length === 0) hits.delete(k);
      else hits.set(k, fresh);
    }
  }

  const checkRateLimit = (key, cfg = rateLimit) => {
    const now = clock();
    if ((++hitChecks % 500 === 0) || (hits.size >= maxHitsEntries && !hits.has(key))) {
      pruneHits(now, cfg.windowMs);
      while (hits.size >= maxHitsEntries && !hits.has(key)) {
        const oldestKey = hits.keys().next().value;
        if (oldestKey === undefined) break;
        hits.delete(oldestKey);
      }
    }
    const a = (hits.get(key) || []).filter(t => now - t < cfg.windowMs);
    a.push(now);
    if (hits.has(key)) hits.delete(key);
    hits.set(key, a);
    if (a.length > cfg.max) {
      const retryAfterSec = Math.max(1, Math.ceil((a[0] + cfg.windowMs - now) / 1000));
      return { limited: true, retryAfterSec };
    }
    return { limited: false, retryAfterSec: 0 };
  };
  const publicPlans = () => Object.values(plans).map(p => ({
    id: p.id,
    title: p.title,
    priceTRY: p.priceTRY,
    priceLabel: p.priceLabel,
    priceUnit: p.priceUnit,
    quota: p.quotaPerWindow,
    quotaLabel: p.quotaLabel,
    purchasable: p.purchasable
  }));

  const extraOrigins = (process.env.CUMLE_ALLOWED_ORIGINS || "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
  const allowedOrigins = new Set(DEFAULT_ALLOWED);
  extraOrigins.forEach(o => allowedOrigins.add(o));

  function getCorsOrigin(req) {
    const origin = req.headers.origin;
    if (!origin) return "*";
    if (allowedOrigins.has(origin)) return origin;
    try {
      const u = new URL(origin);
      if (u.hostname === "localhost" || u.hostname === "127.0.0.1") return origin;
    } catch (_) { }
    return null;
  }

  const send = (res, code, obj, req, extraHeaders) => {
    const origin = req ? getCorsOrigin(req) : "*";
    const headers = Object.assign({
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "referrer-policy": "no-referrer"
    }, extraHeaders || {});
    if (origin) {
      headers["access-control-allow-origin"] = origin;
      headers["access-control-allow-headers"] = "authorization, content-type";
      headers["access-control-allow-methods"] = "GET, POST, OPTIONS";
    }
    const body = JSON.stringify(obj);
    res.writeHead(code, headers);
    res.end(body);
  };

  const err = (res, code, error, message, extra, req, extraHeaders) => send(res, code, Object.assign({ error, message }, extra || {}), req, extraHeaders);

  const readBody = req => new Promise((resolve, reject) => {
    const chunks = []; let n = 0;
    req.on("data", c => {
      n += c.length;
      if (n > MAX_BODY) {
        reject(Object.assign(new Error("too_large"), { code: "too_large" }));
      } else if (n <= MAX_BODY) {
        chunks.push(c);
      }
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });

  async function parseJson(req) {
    const raw = await readBody(req);
    const str = raw.toString("utf8").trim();
    if (!str) return {};
    try {
      const data = JSON.parse(str);
      if (data === null || typeof data !== "object" || Array.isArray(data)) {
        throw Object.assign(new Error("bad_request"), { code: "bad_request" });
      }
      return data;
    } catch (e) {
      if (e.code === "too_large") throw e;
      throw Object.assign(new Error("bad_request"), { code: "bad_request" });
    }
  }

  async function authenticate(req) {
    const m = /^Bearer (.+)$/.exec(req.headers.authorization || "");
    if (!verifier) throw Object.assign(new Error("auth_not_configured"), { code: "auth_not_configured" });
    if (!m) throw Object.assign(new Error("no_token"), { code: "unauthorized" });
    return verifier(m[1]);
  }

  const statusBody = uid => store.status(uid, clock());

  async function handle(req, res) {
    const url = new URL(req.url, "http://x"), path = url.pathname;

    if (req.method === "OPTIONS") {
      const origin = getCorsOrigin(req);
      const headers = {
        "access-control-allow-headers": "authorization, content-type",
        "access-control-allow-methods": "GET, POST, OPTIONS",
        "access-control-max-age": "600"
      };
      if (origin) headers["access-control-allow-origin"] = origin;
      res.writeHead(204, headers);
      return res.end();
    }

    if (req.method === "GET" && path === "/api/health") {
      let dbOk = false;
      try { dbOk = typeof store.ping === "function" ? store.ping() : true; } catch (_) { dbOk = false; }
      if (!dbOk) return send(res, 503, { ok: false, db: false }, req);
      return send(res, 200, { ok: true, db: true, ai: ai.configured, auth: !!verifier, payments: payments.configured() }, req);
    }

    if (req.method === "GET" && path === "/api/plans") {
      return send(res, 200, { plans: publicPlans(), paymentsConfigured: payments.configured(), aiConfigured: ai.configured }, req);
    }

    // Ödeme webhook'u: kimlik doğrulama yerine sağlayıcı imzası (ham gövde üzerinden)
    const wh = /^\/api\/webhooks\/([a-z0-9_-]{1,32})$/.exec(path);
    if (req.method === "POST" && wh) {
      const p = payments.get(wh[1]);
      if (!p) return err(res, 503, "payments_not_configured", "Ödeme sağlayıcısı yapılandırılmadı.", null, req);
      let raw;
      try {
        raw = await readBody(req);
      } catch {
        return err(res, 413, "too_large", "İstek çok büyük.", null, req);
      }
      let events;
      try {
        events = p.verifyWebhook(raw, req.headers);
      } catch {
        return err(res, 400, "bad_signature", "İmza doğrulanamadı.", null, req);
      }
      const results = [];
      for (const ev of events) {
        try {
          results.push(store.applyPaymentEvent(Object.assign({ provider: p.name }, ev), clock()));
        } catch {
          results.push({ result: "error" });
        }
      }
      return send(res, 200, { ok: true, results }, req);
    }

    let user;
    try {
      user = await authenticate(req);
    } catch (e) {
      if (e.code === "auth_not_configured") return err(res, 503, "auth_not_configured", "Kimlik doğrulama sunucuda yapılandırılmadı.", null, req);
      return err(res, 401, "unauthorized", "Oturum doğrulanamadı. Tekrar giriş yap.", null, req);
    }
    const uid = user.uid;

    if (path.startsWith("/api/social/")) {
      const rl = checkRateLimit("social:" + uid, socialRateLimit);
      if (rl.limited) return err(res, 429, "rate_limited", "Çok sık istek gönderiyorsunuz. Lütfen biraz bekleyin.", null, req, { "retry-after": String(rl.retryAfterSec) });
    }

    if (req.method === "GET" && path === "/api/me") {
      return send(res, 200, { uid, status: statusBody(uid) }, req);
    }

    /* ------------------- SOSYAL SİSTEM API UÇ NOKTALARI ------------------- */

    // 1. Profil Senkronizasyonu (totalXp sunucuda birikir, istemciden alınmaz)
    if (req.method === "POST" && path === "/api/social/profile/sync") {
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }

      const username = body.username !== undefined ? String(body.username).trim() : undefined;
      const displayName = body.displayName !== undefined ? String(body.displayName).trim() : undefined;
      const avatarUrl = body.avatarUrl !== undefined ? String(body.avatarUrl).trim() : undefined;
      const bio = body.bio !== undefined ? String(body.bio).trim() : undefined;

      if (username !== undefined && username.length > 0) {
        if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
          return err(res, 400, "invalid_username", "Kullanıcı adı 3-20 karakter uzunluğunda olmalı ve sadece harf, rakam ve alt çizgi içerebilir.", null, req);
        }
      }
      if (displayName !== undefined && displayName.length > 40) {
        return err(res, 400, "display_name_too_long", "Görünen ad en fazla 40 karakter olabilir.", null, req);
      }
      if (bio !== undefined && bio.length > 200) {
        return err(res, 400, "bio_too_long", "Biyografi en fazla 200 karakter olabilir.", null, req);
      }
      if (avatarUrl !== undefined && avatarUrl.length > 0) {
        if (avatarUrl.length > 300 || !avatarUrl.startsWith("https://")) {
          return err(res, 400, "invalid_avatar_url", "Profil fotoğrafı bağlantısı https:// ile başlamalı ve en fazla 300 karakter olmalıdır.", null, req);
        }
      }

      const profile = store.syncUserProfile(uid, {
        username,
        displayName,
        avatarUrl,
        bio,
        streak: body.streak,
        learningLanguages: body.learningLanguages
      }, clock());
      return send(res, 200, { ok: true, profile }, req);
    }

    // 1.1 Tekil Kullanıcı Profil Görüntüleme
    const profMatch = /^\/api\/social\/users\/([a-zA-Z0-9_.-]+)\/profile$/.exec(path);
    if (req.method === "GET" && profMatch) {
      const targetUid = profMatch[1];
      const profile = store.getUserProfile(targetUid, uid);
      if (!profile) return err(res, 404, "not_found", "Kullanıcı bulunamadı.", null, req);
      return send(res, 200, { ok: true, profile }, req);
    }

    // 2. Kullanıcı Arama
    if (req.method === "GET" && path === "/api/social/users/search") {
      const q = url.searchParams.get("q") || "";
      const users = store.searchUsers(q, uid);
      return send(res, 200, { ok: true, users }, req);
    }

    // 3. Arkadaş Listesi & İstekler
    if (req.method === "GET" && path === "/api/social/friends") {
      const data = store.getFriends(uid);
      return send(res, 200, Object.assign({ ok: true }, data), req);
    }

    // 4. Arkadaşlık İsteği Gönder
    if (req.method === "POST" && path === "/api/social/friends/request") {
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const toUid = String(body.toUid || "").trim();
      if (!toUid) return err(res, 400, "bad_request", "Hedef kullanıcı belirtilmedi.", null, req);
      try {
        const resData = store.sendFriendRequest(uid, toUid, clock());
        return send(res, 200, resData, req);
      } catch (e) {
        const msgMap = {
          cannot_friend_self: "Kendine arkadaşlık isteği gönderemezsin.",
          user_blocked: "Bu kullanıcıyla iletişim kurulamaz.",
          already_friends: "Bu kullanıcıyla zaten arkadaşsınız.",
          request_already_pending: "Zaten bekleyen bir arkadaşlık isteği var.",
          user_not_found: "Kullanıcı bulunamadı."
        };
        return err(res, 400, e.code || "request_failed", msgMap[e.code] || "İstek gönderilemedi.", null, req);
      }
    }

    // 5. Arkadaşlık İsteğine Yanıt Ver (accept, decline, cancel)
    if (req.method === "POST" && path === "/api/social/friends/respond") {
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const otherUid = String(body.otherUid || "").trim();
      const action = String(body.action || "").trim();
      if (!otherUid || !action) return err(res, 400, "bad_request", "Eksik parametre.", null, req);
      try {
        const resData = store.respondFriendRequest(uid, otherUid, action, clock());
        return send(res, 200, resData, req);
      } catch (e) {
        return err(res, 400, e.code || "action_failed", "İşlem tamamlanamadı.", null, req);
      }
    }

    // 6. Arkadaşlıktan Çıkar
    if (req.method === "POST" && path === "/api/social/friends/remove") {
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const friendUid = String(body.friendUid || "").trim();
      if (!friendUid) return err(res, 400, "bad_request", "Eksik parametre.", null, req);
      const resData = store.removeFriend(uid, friendUid);
      return send(res, 200, resData, req);
    }

    // 7. Kullanıcı Engelle / Engeli Kaldır
    if (req.method === "POST" && path === "/api/social/friends/block") {
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const targetUid = String(body.targetUid || "").trim();
      if (!targetUid) return err(res, 400, "bad_request", "Eksik parametre.", null, req);
      const resData = store.blockUser(uid, targetUid, clock());
      return send(res, 200, resData, req);
    }

    if (req.method === "POST" && path === "/api/social/friends/unblock") {
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const targetUid = String(body.targetUid || "").trim();
      if (!targetUid) return err(res, 400, "bad_request", "Eksik parametre.", null, req);
      const resData = store.unblockUser(uid, targetUid);
      return send(res, 200, resData, req);
    }

    // 8. Kullanıcı Şikayet Et (günde en fazla 1 kez aynı kullanıcı, günde max 5 toplam şikayet)
    if (req.method === "POST" && path === "/api/social/friends/report") {
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const targetUid = String(body.targetUid || "").trim();
      const reason = String(body.reason || "").trim();
      const details = String(body.details || "").trim();
      if (!targetUid || !reason) return err(res, 400, "bad_request", "Hedef kullanıcı ve şikayet nedeni zorunludur.", null, req);

      try {
        const resData = store.reportUser(uid, targetUid, reason, details, clock());
        return send(res, 200, resData, req);
      } catch (e) {
        if (e.code === "already_reported_today") {
          return err(res, 429, "already_reported_today", "Bu kullanıcıyı son 24 saat içinde zaten şikayet ettiniz.", null, req);
        }
        if (e.code === "daily_report_limit_reached") {
          return err(res, 429, "daily_report_limit_reached", "Günlük şikayet sınırına ulaştınız.", null, req);
        }
        if (e.code === "cannot_report_self") {
          return err(res, 400, "cannot_report_self", "Kendinizi şikayet edemezsiniz.", null, req);
        }
        return err(res, 400, e.code || "report_failed", "Şikayet iletilemedi.", null, req);
      }
    }

    // 8.1 Kullanıcı Hesabını Silme (App Store / Play Store gereksinimi)
    if (req.method === "POST" && path === "/api/social/account/delete") {
      const resData = store.deleteUserAccount(uid);
      return send(res, 200, resData, req);
    }

    // 9. Birebir Mesaj Gönder
    if (req.method === "POST" && path === "/api/social/messages/send") {
      const rl = checkRateLimit("msg:" + uid, rateLimit);
      if (rl.limited) return err(res, 429, "rate_limited", "Çok sık mesaj gönderiyorsunuz. Lütfen biraz bekleyin.", null, req, { "retry-after": String(rl.retryAfterSec) });
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const receiverUid = String(body.receiverUid || "").trim();
      const text = String(body.text || "").trim();
      if (!receiverUid || !text) return err(res, 400, "bad_request", "Mesaj içeriği ve alıcı zorunludur.", null, req);
      try {
        const msg = store.sendMessage(uid, receiverUid, text, clock());
        return send(res, 200, { ok: true, message: msg }, req);
      } catch (e) {
        const msgMap = {
          not_friends: "Yalnızca arkadaş olduğunuz kullanıcılarla mesajlaşabilirsiniz.",
          user_blocked: "Bu kullanıcıya mesaj gönderemezsiniz.",
          empty_message: "Boş mesaj gönderilemez.",
          message_too_long: "Mesaj en fazla 1000 karakter olabilir."
        };
        return err(res, 400, e.code || "send_failed", msgMap[e.code] || "Mesaj gönderilemedi.", null, req);
      }
    }

    // 10. Toplam Okunmamış Mesaj Sayısı
    if (req.method === "GET" && path === "/api/social/messages/unread") {
      const count = store.getTotalUnreadMessagesCount(uid);
      return send(res, 200, { ok: true, unreadCount: count }, req);
    }

    // 11. Birebir Mesaj Geçmişini Getir
    const msgMatch = /^\/api\/social\/messages\/([a-zA-Z0-9_-]{1,128})$/.exec(path);
    if (req.method === "GET" && msgMatch) {
      const friendUid = msgMatch[1];
      const limit = Number(url.searchParams.get("limit")) || 50;
      const before = url.searchParams.get("before") ? Number(url.searchParams.get("before")) : null;
      const messages = store.getMessages(uid, friendUid, { limit, before });
      return send(res, 200, { ok: true, messages }, req);
    }

    // 12. Hile Korumalı Ders Tamamlama XP Kaydı (Müfredat doğrulamalı, sunucu saatli ve tavanlı)
    if (req.method === "POST" && path === "/api/social/xp/award") {
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const lessonKey = String(body.lessonKey || "").trim();
      if (!lessonKey) return err(res, 400, "bad_request", "Ders anahtarı zorunludur.", null, req);
      try {
        const resData = store.awardLessonXP(uid, lessonKey, clock());
        return send(res, 200, resData, req);
      } catch (e) {
        if (e.code === "invalid_lesson_key") {
          return err(res, 400, "invalid_lesson_key", "Geçersiz ders anahtarı.", null, req);
        }
        return err(res, 400, e.code || "xp_award_failed", "XP kaydedilemedi.", null, req);
      }
    }

    // 13. Arkadaşlar Arası Haftalık Liderlik Tablosu
    if (req.method === "GET" && path === "/api/social/leaderboard/weekly") {
      const leaderboardData = store.getWeeklyLeaderboard(uid, clock());
      return send(res, 200, Object.assign({ ok: true }, leaderboardData), req);
    }

    if (req.method === "POST" && path === "/api/checkout") {
      const rl = checkRateLimit("checkout:" + uid, rateLimit);
      if (rl.limited) return err(res, 429, "rate_limited", "Çok sık denendi. Biraz bekleyip tekrar dene.", null, req, { "retry-after": String(rl.retryAfterSec) });
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const plan = plans[body.plan];
      if (!plan) return err(res, 400, "bad_request", "Geçersiz plan.", null, req);
      if (!plan.purchasable) return err(res, 409, "plan_unavailable", "Bu plan için fiyat henüz belirlenmedi.", null, req);
      const p = payments.default();
      if (!p) return err(res, 501, "payments_not_configured", "Ödeme sistemi henüz yapılandırılmadı. Premium şu an satın alınamaz.", null, req);
      if (store.activeSub(uid, clock())) return err(res, 409, "already_subscribed", "Zaten aktif bir aboneliğin var.", null, req);
      try {
        const c = await p.createCheckout({ uid, email: user.email, plan: plan.id, plans });
        return send(res, 200, { url: c.url }, req);
      } catch {
        return err(res, 502, "checkout_failed", "Ödeme sayfası oluşturulamadı. Tekrar dene.", null, req);
      }
    }

    if (req.method === "POST" && path === "/api/subscription/cancel") {
      const sub = store.activeSub(uid, clock());
      if (!sub) return err(res, 404, "no_subscription", "Aktif abonelik yok.", null, req);
      const p = payments.get(sub.provider);
      if (!p || typeof p.cancel !== "function") return err(res, 501, "payments_not_configured", "İptal için ödeme sağlayıcısı yapılandırılmadı.", null, req);
      try {
        await p.cancel({ uid, sub });
        store.applyPaymentEvent({ provider: sub.provider, eventId: "cancel:" + uid + ":" + clock(), type: "cancel_at_period_end", uid }, clock());
        return send(res, 200, { status: statusBody(uid) }, req);
      } catch {
        return err(res, 502, "cancel_failed", "İptal edilemedi. Tekrar dene.", null, req);
      }
    }

    if (req.method === "POST" && path === "/api/ai/chat") {
      const rl = checkRateLimit("ai:" + uid, rateLimit);
      if (rl.limited) return err(res, 429, "rate_limited", "Çok sık denendi. Biraz bekleyip tekrar dene.", null, req, { "retry-after": String(rl.retryAfterSec) });
      let body;
      try {
        body = await parseJson(req);
      } catch (e) {
        return err(res, e.code === "too_large" ? 413 : 400, "bad_request", "Geçersiz istek.", null, req);
      }
      const kind = body.kind || "chat", ctx = body.ctx && typeof body.ctx === "object" ? body.ctx : {};
      const requestId = typeof body.requestId === "string" && /^[A-Za-z0-9_-]{8,64}$/.test(body.requestId) ? body.requestId : null;
      if (!KINDS.has(kind) || !requestId || !langs[ctx.lang]) return err(res, 400, "bad_request", "Geçersiz istek.", null, req);
      let msgs = (Array.isArray(body.messages) ? body.messages : []).filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim()).slice(-(kind === "task_eval" ? 40 : 24)).map(m => ({ role: m.role, content: clip(m.content, 1000) }));
      if (kind === "chat" && msgs.length && msgs[0].role !== "user") msgs.unshift({ role: "user", content: "(konuşmayı başlat)" });
      if (kind === "chat" && !msgs.length) msgs = [{ role: "user", content: "(konuşmayı başlat)" }];
      if (kind === "chat" && msgs[msgs.length - 1].role !== "user") return err(res, 400, "bad_request", "Geçersiz istek.", null, req);
      if (kind !== "chat" && !msgs.length) return err(res, 400, "bad_request", "Geçersiz istek.", null, req);

      // AI yapılandırılmamışsa HİÇ hak tüketilmez
      if (!ai.configured) return err(res, 503, "ai_not_configured", "Yapay zeka servisi henüz yapılandırılmadı.", null, req);
      const r = store.reserve(uid, requestId, clock(), { dailyLimit: dailyAiLimit });
      if (!r.ok) {
        if (r.code === "premium_required") return err(res, 402, "premium_required", "Bu özellik Premium üyelere açık.", null, req);
        if (r.code === "daily_limit_reached") {
          const retryAfter = Math.max(1, Math.ceil((r.nextResetAt - clock()) / 1000));
          return err(res, 429, "daily_limit_reached", "Günlük AI mesaj sınırına ulaştın. Yarın tekrar dene.", { dailyLimit: r.dailyLimit, usedToday: r.usedToday, nextResetAt: r.nextResetAt }, req, { "retry-after": String(retryAfter) });
        }
        if (r.code === "quota_exhausted") return err(res, 429, "quota_exhausted", "Bu dönemki AI mesaj hakkın doldu.", { limit: r.limit, used: r.used, nextResetAt: r.nextResetAt }, req);
        return err(res, 409, "duplicate_request", "Bu istek zaten işlendi.", null, req);
      }
      try {
        let system, messages, maxTokens;
        if (kind === "chat") {
          system = chatSystem(Object.assign({}, ctx, { starting: body.starting === true }), langs);
          messages = msgs;
          maxTokens = ctx.fast ? 300 : 500;
        } else if (kind === "check") {
          system = "Sen bir dil öğretmenisin. Yalnızca istenen biçimde kısa yanıt ver.";
          messages = [{ role: "user", content: checkPrompt(ctx, langs, msgs[msgs.length - 1].content) }];
          maxTokens = 200;
        } else {
          system = "Sen titiz bir dil değerlendiricisisin. Yalnızca geçerli JSON döndür.";
          messages = [{ role: "user", content: evalPrompt(ctx, langs, msgs) }];
          maxTokens = 800;
        }
        const text = await ai.complete({ system, messages, tier: ctx.fast && kind === "chat" ? "quick" : "default", maxTokens });
        store.commit(uid, requestId);
        return send(res, 200, { text, status: statusBody(uid) }, req);
      } catch (e) {
        store.refund(uid, requestId); // başarısız istek hakkı tüketmez
        const map = {
          ai_misconfigured: [503, "AI servisi yapılandırma hatası verdi."],
          ai_busy: [503, "AI servisi şu an yoğun. Biraz sonra tekrar dene."],
          ai_timeout: [504, "AI yanıtı zaman aşımına uğradı. Tekrar dene."],
          bad_request: [400, "Geçersiz istek."]
        };
        const [code, msg] = map[e.code] || [502, "AI servisine ulaşılamadı. Tekrar dene."];
        return err(res, code, e.code && map[e.code] ? e.code : "ai_unavailable", msg, { refunded: true, status: statusBody(uid) }, req);
      }
    }

    return err(res, 404, "not_found", "Bulunamadı.", null, req);
  }

  const server = http.createServer((req, res) => {
    handle(req, res).catch(() => {
      if (!res.headersSent) err(res, 500, "internal", "Sunucu hatası.", null, req);
      else res.end();
    });
  });

  return { server, handle, _hits: hits };
}

module.exports = { createApp, crypto, getClientIp };
