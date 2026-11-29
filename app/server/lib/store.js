"use strict";
const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");
const { addMonths } = require("./timeutil");
const { loadCurriculum } = require("./curriculum");

const STALE_RESERVATION_MS = 5 * 60 * 1000;

class Store {
  constructor(file, { plans, clock = Date.now, curriculum } = {}) {
    this.plans = plans; this.clock = clock;
    this.curriculum = curriculum || loadCurriculum();
    if (file && file !== ":memory:" && !String(file).startsWith("file:")) {
      fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
    }
    this.db = new DatabaseSync(file);
    this.db.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;");
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS subscriptions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        uid TEXT NOT NULL,
        plan TEXT NOT NULL,
        status TEXT NOT NULL CHECK (status IN ('active','canceled','expired')),
        period_start INTEGER NOT NULL,
        period_end INTEGER NOT NULL,
        cancel_at_period_end INTEGER NOT NULL DEFAULT 0,
        provider TEXT NOT NULL,
        provider_ref TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        UNIQUE (provider, provider_ref)
      );
      CREATE INDEX IF NOT EXISTS idx_sub_uid ON subscriptions(uid, status, period_end);
      CREATE TABLE IF NOT EXISTS payment_events (
        provider TEXT NOT NULL, event_id TEXT NOT NULL, uid TEXT, type TEXT NOT NULL,
        result TEXT NOT NULL, received_at INTEGER NOT NULL,
        PRIMARY KEY (provider, event_id)
      );
      CREATE TABLE IF NOT EXISTS usage (
        uid TEXT NOT NULL, window_start INTEGER NOT NULL, window_end INTEGER NOT NULL, used INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (uid, window_start)
      );
      CREATE TABLE IF NOT EXISTS usage_events (
        uid TEXT NOT NULL, request_id TEXT NOT NULL, window_start INTEGER NOT NULL,
        state TEXT NOT NULL CHECK (state IN ('reserved','committed','refunded')), created_at INTEGER NOT NULL,
        PRIMARY KEY (uid, request_id)
      );

      /* Sosyal Sistem: Kullanıcı Profilleri */
      CREATE TABLE IF NOT EXISTS users (
        uid TEXT PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        display_name TEXT NOT NULL,
        avatar_url TEXT,
        bio TEXT DEFAULT '',
        total_xp INTEGER NOT NULL DEFAULT 0,
        streak INTEGER NOT NULL DEFAULT 0,
        learning_languages TEXT DEFAULT '[]',
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);

      /* Arkadaşlıklar ve İstekler */
      CREATE TABLE IF NOT EXISTS friendships (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_a TEXT NOT NULL,
        user_b TEXT NOT NULL,
        status TEXT NOT NULL CHECK (status IN ('pending', 'accepted', 'declined', 'blocked')),
        action_uid TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        UNIQUE(user_a, user_b)
      );
      CREATE INDEX IF NOT EXISTS idx_friendships_users ON friendships(user_a, user_b, status);

      /* Birebir Özel Mesajlaşma */
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sender_uid TEXT NOT NULL,
        receiver_uid TEXT NOT NULL,
        text TEXT NOT NULL,
        read_at INTEGER,
        created_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_messages_pair ON messages(sender_uid, receiver_uid, created_at);

      /* Kullanıcı Engelleme */
      CREATE TABLE IF NOT EXISTS user_blocks (
        blocker_uid TEXT NOT NULL,
        blocked_uid TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        PRIMARY KEY (blocker_uid, blocked_uid)
      );

      /* Kullanıcı Şikayetleri */
      CREATE TABLE IF NOT EXISTS user_reports (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reporter_uid TEXT NOT NULL,
        reported_uid TEXT NOT NULL,
        reason TEXT NOT NULL,
        details TEXT,
        created_at INTEGER NOT NULL
      );

      /* Haftalık XP Rekabet Tablosu */
      CREATE TABLE IF NOT EXISTS weekly_xp (
        uid TEXT NOT NULL,
        year_week TEXT NOT NULL,
        xp INTEGER NOT NULL DEFAULT 0,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (uid, year_week)
      );
      CREATE INDEX IF NOT EXISTS idx_weekly_xp_period ON weekly_xp(year_week, xp DESC);

      /* Hile Korumalı Ders Tamamlama Takibi */
      CREATE TABLE IF NOT EXISTS lesson_completions (
        uid TEXT NOT NULL,
        lesson_key TEXT NOT NULL,
        day_str TEXT NOT NULL,
        xp_awarded INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        PRIMARY KEY (uid, lesson_key, day_str)
      );
    `);
    try { this.db.exec("ALTER TABLE users ADD COLUMN streak INTEGER DEFAULT 0"); } catch (_) {}
    try { this.db.exec("ALTER TABLE users ADD COLUMN learning_languages TEXT DEFAULT '[]'"); } catch (_) {}
  }
  close() { this.db.close(); }

  _tx(fn) {
    this.db.exec("BEGIN IMMEDIATE");
    try { const r = fn(); this.db.exec("COMMIT"); return r; }
    catch (e) { try { this.db.exec("ROLLBACK"); } catch (_) {} throw e; }
  }

  /* Şu an geçerli (dönem içinde, iptal/süre bitmemiş) abonelik satırı */
  activeSub(uid, now = this.clock()) {
    return this.db.prepare("SELECT * FROM subscriptions WHERE uid=? AND status='active' AND period_start<=? AND period_end>? ORDER BY period_end DESC LIMIT 1").get(uid, now, now) || null;
  }

  /* Kota penceresi: aylık = dönemin tamamı; yıllık = her abonelik ayı (başlangıçtan hesaplanır). Devir yok. */
  windowFor(sub, now = this.clock()) {
    const plan = this.plans[sub.plan];
    const last = plan.termMonths - 1;
    let k = 0;
    while (k < last && addMonths(sub.period_start, (k + 1) * plan.windowMonths) <= now) k++;
    const start = addMonths(sub.period_start, k * plan.windowMonths);
    const end = k === last ? sub.period_end : Math.min(addMonths(sub.period_start, (k + 1) * plan.windowMonths), sub.period_end);
    return { start, end };
  }

  status(uid, now = this.clock()) {
    const sub = this.activeSub(uid, now);
    if (!sub) return { premium: false, plan: null, limit: 0, used: 0, remaining: 0 };
    const w = this.windowFor(sub, now), limit = this.plans[sub.plan].quotaPerWindow;
    const row = this.db.prepare("SELECT used FROM usage WHERE uid=? AND window_start=?").get(uid, w.start);
    const used = row ? row.used : 0;
    // Dönem sonu: ardışık (kuyruğa alınmış) dönemler varsa gerçek bitiş en geç dönemin sonudur
    const tail = this.db.prepare("SELECT MAX(period_end) AS e FROM subscriptions WHERE uid=? AND status='active'").get(uid).e;
    return {
      premium: true, plan: sub.plan, limit, used, remaining: Math.max(0, limit - used),
      windowStart: w.start, nextResetAt: w.end, subscriptionEndsAt: tail || sub.period_end,
      cancelAtPeriodEnd: !!sub.cancel_at_period_end
    };
  }

  /* Hak ayır (atomik). Aynı requestId ikinci kez asla sayılmaz. */
  reserve(uid, requestId, now = this.clock(), { dailyLimit = 0 } = {}) {
    return this._tx(() => {
      if (this.db.prepare("SELECT 1 FROM usage_events WHERE uid=? AND request_id=?").get(uid, requestId)) return { ok: false, code: "duplicate_request" };
      const sub = this.activeSub(uid, now);
      if (!sub) return { ok: false, code: "premium_required" };
      const w = this.windowFor(sub, now), limit = this.plans[sub.plan].quotaPerWindow;
      const row = this.db.prepare("SELECT used FROM usage WHERE uid=? AND window_start=?").get(uid, w.start);
      const used = row ? row.used : 0;
      if (used >= limit) return { ok: false, code: "quota_exhausted", limit, used, nextResetAt: w.end };
      if (dailyLimit > 0) {
        const dayStart = Math.floor(now / 86400000) * 86400000, dayEnd = dayStart + 86400000;
        const dRow = this.db.prepare("SELECT COUNT(*) AS c FROM usage_events WHERE uid=? AND state IN ('reserved','committed') AND created_at>=? AND created_at<?").get(uid, dayStart, dayEnd);
        const usedToday = dRow ? dRow.c : 0;
        if (usedToday >= dailyLimit) return { ok: false, code: "daily_limit_reached", dailyLimit, usedToday, nextResetAt: dayEnd };
      }
      this.db.prepare("INSERT INTO usage (uid, window_start, window_end, used) VALUES (?,?,?,1) ON CONFLICT(uid, window_start) DO UPDATE SET used=used+1").run(uid, w.start, w.end);
      this.db.prepare("INSERT INTO usage_events (uid, request_id, window_start, state, created_at) VALUES (?,?,?,?,?)").run(uid, requestId, w.start, "reserved", now);
      return { ok: true, limit, used: used + 1, remaining: limit - used - 1, nextResetAt: w.end };
    });
  }
  commit(uid, requestId) {
    return this._tx(() => this.db.prepare("UPDATE usage_events SET state='committed' WHERE uid=? AND request_id=? AND state='reserved'").run(uid, requestId).changes === 1);
  }
  /* Başarısız istekte hakkı geri ver (yalnızca henüz 'reserved' ise; iki kez iade edilemez) */
  refund(uid, requestId) {
    return this._tx(() => {
      const ev = this.db.prepare("SELECT window_start FROM usage_events WHERE uid=? AND request_id=? AND state='reserved'").get(uid, requestId);
      if (!ev) return false;
      this.db.prepare("UPDATE usage_events SET state='refunded' WHERE uid=? AND request_id=?").run(uid, requestId);
      this.db.prepare("UPDATE usage SET used=MAX(0, used-1) WHERE uid=? AND window_start=?").run(uid, ev.window_start);
      return true;
    });
  }
  /* Sunucu yanıt vermeden çökerse takılı kalan ayırmaları iade et */
  sweepStale(now = this.clock()) {
    const rows = this.db.prepare("SELECT uid, request_id FROM usage_events WHERE state='reserved' AND created_at<?").all(now - STALE_RESERVATION_MS);
    let n = 0; for (const r of rows) if (this.refund(r.uid, r.request_id)) n++;
    return n;
  }

  /* Doğrulanmış ödeme olayı. Olay kimliği tekrar gelirse etkisizdir (idempotent). */
  applyPaymentEvent(ev, now = this.clock()) {
    return this._tx(() => {
      const rec = (result, uid) => this.db.prepare("INSERT INTO payment_events (provider, event_id, uid, type, result, received_at) VALUES (?,?,?,?,?,?)").run(ev.provider, ev.eventId, uid || ev.uid || null, ev.type, result, now);
      if (this.db.prepare("SELECT 1 FROM payment_events WHERE provider=? AND event_id=?").get(ev.provider, ev.eventId)) return { result: "duplicate" };
      if (!ev.uid || !ev.provider || !ev.eventId) { throw new Error("invalid_event"); }

      if (ev.type === "payment_succeeded") {
        const plan = this.plans[ev.plan];
        if (!plan || !plan.purchasable) { rec("ignored_unknown_plan"); return { result: "ignored_unknown_plan" }; }
        if (!ev.providerRef) { rec("ignored_no_ref"); return { result: "ignored_no_ref" }; }
        if (this.db.prepare("SELECT 1 FROM subscriptions WHERE provider=? AND provider_ref=?").get(ev.provider, ev.providerRef)) { rec("duplicate_ref"); return { result: "duplicate" }; }
        const live = this.db.prepare("SELECT * FROM subscriptions WHERE uid=? AND status='active' AND period_end>? ORDER BY period_end DESC").all(ev.uid, now);
        let start;
        if (live.length) {
          // Zaten aktif: yalnızca aynı planın bilinçli yenilemesi (renewal) kabul edilir, aksi halde çift abonelik oluşmaz.
          const tail = live[0];
          if (!(ev.renewal === true && tail.plan === ev.plan)) { rec("ignored_already_active"); return { result: "ignored_already_active" }; }
          start = tail.period_end;
        } else start = ev.periodStart || ev.paidAt || now;
        const end = ev.periodEnd || addMonths(start, plan.termMonths);
        if (end <= now) { rec("ignored_stale"); return { result: "ignored_stale" }; }
        const info = this.db.prepare("INSERT INTO subscriptions (uid, plan, status, period_start, period_end, provider, provider_ref, created_at) VALUES (?,?,?,?,?,?,?,?)").run(ev.uid, ev.plan, "active", start, end, ev.provider, ev.providerRef, now);
        rec(live.length ? "renewed" : "created");
        return { result: live.length ? "renewed" : "created", subId: Number(info.lastInsertRowid) };
      }
      if (ev.type === "cancel_at_period_end") {
        this.db.prepare("UPDATE subscriptions SET cancel_at_period_end=1 WHERE uid=? AND status='active' AND period_end>?").run(ev.uid, now);
        rec("canceled_at_period_end"); return { result: "canceled_at_period_end" };
      }
      if (ev.type === "revoked") { // iade / itiraz: erişim hemen biter
        const q = ev.providerRef
          ? this.db.prepare("UPDATE subscriptions SET status='canceled' WHERE uid=? AND provider=? AND provider_ref=? AND status='active'").run(ev.uid, ev.provider, ev.providerRef)
          : this.db.prepare("UPDATE subscriptions SET status='canceled' WHERE uid=? AND status='active'").run(ev.uid);
        rec("revoked"); return { result: "revoked", changes: q.changes };
      }
      rec("ignored_unknown_type"); return { result: "ignored_unknown_type" };
    });
  }

  /* ------------------- SOSYAL SİSTEM METOTLARI ------------------- */

  /* Yıl ve ISO Hafta Hesaplayıcı (Örn: '2026-W47') */
  getYearWeek(ts = this.clock()) {
    const d = new Date(ts);
    const dayNr = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - dayNr + 3);
    const firstThursday = d.getTime();
    d.setUTCMonth(0, 1);
    if (d.getUTCDay() !== 4) {
      d.setUTCMonth(0, 1 + ((4 - d.getUTCDay()) + 7) % 7);
    }
    const weekNr = 1 + Math.ceil((firstThursday - d.getTime()) / 604800000);
    return `${d.getUTCFullYear()}-W${String(weekNr).padStart(2, "0")}`;
  }

  /* Mevcut haftanın bitiş tarihi ve kalan süresi (Pazar 23:59:59.999 UTC) */
  getWeekRemainingMs(ts = this.clock()) {
    const d = new Date(ts);
    const day = d.getUTCDay(); // 0 is Sunday
    const diffToSunday = (7 - day) % 7;
    const endOfWeek = new Date(Date.UTC(
      d.getUTCFullYear(),
      d.getUTCMonth(),
      d.getUTCDate() + diffToSunday,
      23, 59, 59, 999
    ));
    return Math.max(0, endOfWeek.getTime() - ts);
  }

  /* Europe/Istanbul saat diliminde gün dizesi (YYYY-MM-DD) */
  getDayStrIstanbul(ts = this.clock()) {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date(ts));
    } catch (_) {
      const d = new Date(ts + 3 * 3600 * 1000);
      return d.toISOString().slice(0, 10);
    }
  }

  /* 1. Kullanıcı Profili Eşitleme / Oluşturma */
  syncUserProfile(uid, { username, displayName, avatarUrl = "", bio = "", streak = 0, learningLanguages = [] } = {}, now = this.clock()) {
    return this._tx(() => {
      const cleanName = String(displayName || "").trim() || "Öğrenci";
      // Kullanıcı adı belirlenmemişse e-posta veya UID tabanlı temiz bir kullanıcı adı üret
      let cleanUser = String(username || "").trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
      if (!cleanUser || cleanUser.length < 3) {
        cleanUser = "user_" + uid.slice(0, 8).toLowerCase();
      }

      // Kullanıcı adı çakışma kontrolü
      const existing = this.db.prepare("SELECT uid FROM users WHERE username=? AND uid!=?").get(cleanUser, uid);
      if (existing) {
        cleanUser = `${cleanUser}_${uid.slice(0, 4).toLowerCase()}`;
      }

      const langsJson = Array.isArray(learningLanguages) ? JSON.stringify(learningLanguages) : "[]";

      this.db.prepare(`
        INSERT INTO users (uid, username, display_name, avatar_url, bio, total_xp, streak, learning_languages, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?, ?)
        ON CONFLICT(uid) DO UPDATE SET
          username = excluded.username,
          display_name = excluded.display_name,
          avatar_url = COALESCE(NULLIF(excluded.avatar_url, ''), users.avatar_url),
          bio = COALESCE(NULLIF(excluded.bio, ''), users.bio),
          streak = MAX(COALESCE(users.streak, 0), excluded.streak),
          learning_languages = excluded.learning_languages,
          updated_at = excluded.updated_at
      `).run(uid, cleanUser, cleanName, avatarUrl, bio, Number(streak) || 0, langsJson, now, now);

      return this.db.prepare("SELECT * FROM users WHERE uid=?").get(uid);
    });
  }

  /* 1.1 Tekil Kullanıcı Profil Detayı (Öğrendiği Diller, İstatistikler) */
  getUserProfile(targetUid, currentUid) {
    const user = this.db.prepare("SELECT uid, username, display_name, avatar_url, bio, total_xp, streak, learning_languages, created_at FROM users WHERE uid=?").get(targetUid);
    if (!user) return null;

    let friendshipStatus = "none";
    let isActionUser = false;
    if (currentUid === targetUid) {
      friendshipStatus = "self";
    } else {
      const pair = [currentUid, targetUid].sort();
      const rel = this.db.prepare("SELECT status, action_uid FROM friendships WHERE user_a=? AND user_b=?").get(pair[0], pair[1]);
      if (rel) {
        friendshipStatus = rel.status;
        isActionUser = rel.action_uid === currentUid;
      }
    }

    const yw = this.getYearWeek();
    const weekly = this.db.prepare("SELECT xp FROM weekly_xp WHERE uid=? AND year_week=?").get(targetUid, yw);

    let parsedLangs = [];
    try {
      parsedLangs = JSON.parse(user.learning_languages || "[]");
    } catch (_) {}

    return {
      uid: user.uid,
      username: user.username,
      displayName: user.display_name,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      totalXp: user.total_xp,
      streak: user.streak || 0,
      weeklyXp: weekly ? weekly.xp : 0,
      learningLanguages: parsedLangs,
      friendshipStatus,
      isActionUser,
      isSelf: currentUid === targetUid,
      createdAt: user.created_at
    };
  }

  /* 2. Kullanıcı Arama */
  searchUsers(query, currentUid, limit = 20) {
    let q = String(query || "").trim().toLowerCase();
    if (q.length < 2) return [];

    // Eğer email formatında aratıldıysa @ öncesini de kontrol et
    const qClean = q.includes("@") ? q.split("@")[0] : q;

    // Engellenen kullanıcıları filtrele (kendi hesabını da arama sonucunda göster ama isSelf ile işaretle)
    const sql = `
      SELECT u.uid, u.username, u.display_name, u.avatar_url, u.bio, u.total_xp
      FROM users u
      WHERE (
        u.username LIKE ? OR
        u.username LIKE ? OR
        LOWER(u.display_name) LIKE ? OR
        LOWER(u.display_name) LIKE ?
      )
      AND (
        u.uid = ? OR (
          u.uid NOT IN (SELECT blocked_uid FROM user_blocks WHERE blocker_uid=?)
          AND u.uid NOT IN (SELECT blocker_uid FROM user_blocks WHERE blocked_uid=?)
        )
      )
      ORDER BY (CASE WHEN u.uid = ? THEN 1 ELSE 0 END) DESC, u.total_xp DESC
      LIMIT ?
    `;
    const rows = this.db.prepare(sql).all(
      `%${q}%`,
      `%${qClean}%`,
      `%${q}%`,
      `%${qClean}%`,
      currentUid,
      currentUid,
      currentUid,
      currentUid,
      limit
    );

    // Her kullanıcıyla mevcut arkadaşlık durumunu ekle
    return rows.map(u => {
      const isSelf = u.uid === currentUid;
      if (isSelf) {
        return {
          uid: u.uid,
          username: u.username,
          displayName: u.display_name,
          avatarUrl: u.avatar_url,
          bio: u.bio,
          totalXp: u.total_xp,
          friendshipStatus: "self",
          isSelf: true,
          isActionUser: false
        };
      }
      const pair = [currentUid, u.uid].sort();
      const rel = this.db.prepare("SELECT status, action_uid FROM friendships WHERE user_a=? AND user_b=?").get(pair[0], pair[1]);
      return {
        uid: u.uid,
        username: u.username,
        displayName: u.display_name,
        avatarUrl: u.avatar_url,
        bio: u.bio,
        totalXp: u.total_xp,
        friendshipStatus: rel ? rel.status : "none",
        isSelf: false,
        isActionUser: rel ? rel.action_uid === currentUid : false
      };
    });
  }

  /* 3. Arkadaşlık İsteği Gönderme */
  sendFriendRequest(fromUid, toUid, now = this.clock()) {
    if (fromUid === toUid) throw Object.assign(new Error("cannot_friend_self"), { code: "cannot_friend_self" });

    return this._tx(() => {
      // Engelleme kontrolü
      const blocked = this.db.prepare("SELECT 1 FROM user_blocks WHERE (blocker_uid=? AND blocked_uid=?) OR (blocker_uid=? AND blocked_uid=?)").get(fromUid, toUid, toUid, fromUid);
      if (blocked) throw Object.assign(new Error("user_blocked"), { code: "user_blocked" });

      const target = this.db.prepare("SELECT uid FROM users WHERE uid=?").get(toUid);
      if (!target) throw Object.assign(new Error("user_not_found"), { code: "user_not_found" });

      const pair = [fromUid, toUid].sort();
      const existing = this.db.prepare("SELECT * FROM friendships WHERE user_a=? AND user_b=?").get(pair[0], pair[1]);

      if (existing) {
        if (existing.status === "accepted") throw Object.assign(new Error("already_friends"), { code: "already_friends" });
        if (existing.status === "pending") throw Object.assign(new Error("request_already_pending"), { code: "request_already_pending" });
        if (existing.status === "blocked") throw Object.assign(new Error("user_blocked"), { code: "user_blocked" });

        // Reddedilmişse tekrar isteğe aç
        this.db.prepare("UPDATE friendships SET status='pending', action_uid=?, updated_at=? WHERE id=?").run(fromUid, now, existing.id);
        return { ok: true, status: "pending", id: existing.id };
      }

      const info = this.db.prepare(`
        INSERT INTO friendships (user_a, user_b, status, action_uid, created_at, updated_at)
        VALUES (?, ?, 'pending', ?, ?, ?)
      `).run(pair[0], pair[1], fromUid, now, now);

      return { ok: true, status: "pending", id: Number(info.lastInsertRowid) };
    });
  }

  /* 4. Arkadaşlık İsteğine Yanıt Verme (accept, decline, cancel) */
  respondFriendRequest(actionUid, otherUid, action, now = this.clock()) {
    const pair = [actionUid, otherUid].sort();
    return this._tx(() => {
      const rel = this.db.prepare("SELECT * FROM friendships WHERE user_a=? AND user_b=?").get(pair[0], pair[1]);
      if (!rel || rel.status !== "pending") throw Object.assign(new Error("no_pending_request"), { code: "no_pending_request" });

      if (action === "accept") {
        // Yalnızca isteğin geldiği kişi kabul edebilir
        if (rel.action_uid === actionUid) throw Object.assign(new Error("cannot_accept_own_request"), { code: "cannot_accept_own_request" });
        this.db.prepare("UPDATE friendships SET status='accepted', action_uid=?, updated_at=? WHERE id=?").run(actionUid, now, rel.id);
        return { ok: true, status: "accepted" };
      }

      if (action === "decline") {
        if (rel.action_uid === actionUid) throw Object.assign(new Error("cannot_decline_own_request"), { code: "cannot_decline_own_request" });
        this.db.prepare("DELETE FROM friendships WHERE id=?").run(rel.id);
        return { ok: true, status: "declined" };
      }

      if (action === "cancel") {
        // Yalnızca isteği gönderen kişi iptal edebilir
        if (rel.action_uid !== actionUid) throw Object.assign(new Error("cannot_cancel_others_request"), { code: "cannot_cancel_others_request" });
        this.db.prepare("DELETE FROM friendships WHERE id=?").run(rel.id);
        return { ok: true, status: "canceled" };
      }

      throw Object.assign(new Error("invalid_action"), { code: "invalid_action" });
    });
  }

  /* 5. Arkadaşlıktan Çıkarma */
  removeFriend(uid, otherUid) {
    const pair = [uid, otherUid].sort();
    const res = this.db.prepare("DELETE FROM friendships WHERE user_a=? AND user_b=? AND status='accepted'").run(pair[0], pair[1]);
    return { ok: res.changes > 0 };
  }

  /* 6. Kullanıcı Engelleme */
  blockUser(blockerUid, blockedUid, now = this.clock()) {
    if (blockerUid === blockedUid) return { ok: false };
    return this._tx(() => {
      this.db.prepare("INSERT OR IGNORE INTO user_blocks (blocker_uid, blocked_uid, created_at) VALUES (?, ?, ?)").run(blockerUid, blockedUid, now);
      const pair = [blockerUid, blockedUid].sort();
      this.db.prepare("DELETE FROM friendships WHERE user_a=? AND user_b=?").run(pair[0], pair[1]);
      return { ok: true };
    });
  }

  /* 7. Kullanıcı Engelini Kaldırma */
  unblockUser(blockerUid, blockedUid) {
    const res = this.db.prepare("DELETE FROM user_blocks WHERE blocker_uid=? AND blocked_uid=?").run(blockerUid, blockedUid);
    return { ok: res.changes > 0 };
  }

  /* 8. Kullanıcı Şikayet Etme */
  reportUser(reporterUid, reportedUid, reason, details = "", now = this.clock()) {
    if (reporterUid === reportedUid) {
      throw Object.assign(new Error("cannot_report_self"), { code: "cannot_report_self" });
    }
    const cleanReason = String(reason || "").trim();
    if (!cleanReason) {
      throw Object.assign(new Error("missing_reason"), { code: "missing_reason" });
    }
    const cleanDetails = String(details || "").trim().slice(0, 500);

    const oneDayAgo = now - 24 * 60 * 60 * 1000;
    // 1. Aynı kullanıcı aynı kullanıcıyı 24 saat içinde en fazla 1 kez şikayet edebilir
    const recentSame = this.db.prepare("SELECT 1 FROM user_reports WHERE reporter_uid=? AND reported_uid=? AND created_at >= ?").get(reporterUid, reportedUid, oneDayAgo);
    if (recentSame) {
      throw Object.assign(new Error("already_reported_today"), { code: "already_reported_today" });
    }

    // 2. Bir kullanıcı 24 saatte en fazla 5 toplam şikayet gönderebilir
    const totalRow = this.db.prepare("SELECT COUNT(*) as c FROM user_reports WHERE reporter_uid=? AND created_at >= ?").get(reporterUid, oneDayAgo);
    if (totalRow && totalRow.c >= 5) {
      throw Object.assign(new Error("daily_report_limit_reached"), { code: "daily_report_limit_reached" });
    }

    this.db.prepare(`
      INSERT INTO user_reports (reporter_uid, reported_uid, reason, details, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(reporterUid, reportedUid, cleanReason.slice(0, 100), cleanDetails, now);
    return { ok: true };
  }

  /* 8.1 Kullanıcı Hesabını ve Tüm Verilerini Silme (Mağaza Zorunluluğu) */
  deleteUserAccount(uid) {
    return this._tx(() => {
      this.db.prepare("DELETE FROM messages WHERE sender_uid=? OR receiver_uid=?").run(uid, uid);
      this.db.prepare("DELETE FROM friendships WHERE user_a=? OR user_b=?").run(uid, uid);
      this.db.prepare("DELETE FROM user_blocks WHERE blocker_uid=? OR blocked_uid=?").run(uid, uid);
      this.db.prepare("DELETE FROM user_reports WHERE reporter_uid=? OR reported_uid=?").run(uid, uid);
      this.db.prepare("DELETE FROM weekly_xp WHERE uid=?").run(uid);
      this.db.prepare("DELETE FROM lesson_completions WHERE uid=?").run(uid);
      this.db.prepare("DELETE FROM usage WHERE uid=?").run(uid);
      this.db.prepare("DELETE FROM usage_events WHERE uid=?").run(uid);
      this.db.prepare("DELETE FROM subscriptions WHERE uid=?").run(uid);
      this.db.prepare("DELETE FROM payment_events WHERE uid=?").run(uid);
      this.db.prepare("DELETE FROM users WHERE uid=?").run(uid);
      return { ok: true, deleted: true };
    });
  }

  /* 9. Arkadaş Listesi, Gelen ve Giden İstekler */
  getFriends(uid) {
    // A) Kabul Edilmiş Arkadaşlar
    const acceptedRows = this.db.prepare(`
      SELECT 
        CASE WHEN f.user_a = ? THEN f.user_b ELSE f.user_a END as friend_uid,
        f.updated_at as friendship_date
      FROM friendships f
      WHERE (f.user_a = ? OR f.user_b = ?) AND f.status = 'accepted'
    `).all(uid, uid, uid);

    const currentYearWeek = this.getYearWeek();

    const friends = acceptedRows.map(r => {
      const u = this.db.prepare("SELECT uid, username, display_name, avatar_url, bio, total_xp FROM users WHERE uid=?").get(r.friend_uid) || {
        uid: r.friend_uid, username: "user", display_name: "Arkadaş", total_xp: 0
      };
      
      // Haftalık XP
      const wxpRow = this.db.prepare("SELECT xp FROM weekly_xp WHERE uid=? AND year_week=?").get(u.uid, currentYearWeek);
      const weeklyXp = wxpRow ? wxpRow.xp : 0;

      // Son mesaj
      const lastMsg = this.db.prepare(`
        SELECT text, sender_uid, created_at, read_at
        FROM messages
        WHERE (sender_uid=? AND receiver_uid=?) OR (sender_uid=? AND receiver_uid=?)
        ORDER BY created_at DESC LIMIT 1
      `).get(uid, u.uid, u.uid, uid);

      // Okunmamış mesaj sayısı
      const unreadCount = this.db.prepare(`
        SELECT COUNT(*) as c FROM messages WHERE sender_uid=? AND receiver_uid=? AND read_at IS NULL
      `).get(u.uid, uid).c;

      return {
        uid: u.uid,
        username: u.username,
        displayName: u.display_name,
        avatarUrl: u.avatar_url,
        bio: u.bio,
        totalXp: u.total_xp,
        weeklyXp,
        unreadCount,
        lastMessage: lastMsg ? {
          text: lastMsg.text,
          isMe: lastMsg.sender_uid === uid,
          createdAt: lastMsg.created_at,
          read: !!lastMsg.read_at
        } : null
      };
    });

    // B) Gelen İstekler (action_uid != uid)
    const incomingRows = this.db.prepare(`
      SELECT 
        CASE WHEN f.user_a = ? THEN f.user_b ELSE f.user_a END as from_uid,
        f.created_at
      FROM friendships f
      WHERE (f.user_a = ? OR f.user_b = ?) AND f.status = 'pending' AND f.action_uid != ?
    `).all(uid, uid, uid, uid);

    const incoming = incomingRows.map(r => {
      const u = this.db.prepare("SELECT uid, username, display_name, avatar_url, total_xp FROM users WHERE uid=?").get(r.from_uid) || {
        uid: r.from_uid, username: "user", display_name: "Kullanıcı", total_xp: 0
      };
      return {
        uid: u.uid,
        username: u.username,
        displayName: u.display_name,
        avatarUrl: u.avatar_url,
        totalXp: u.total_xp,
        requestedAt: r.created_at
      };
    });

    // C) Giden İstekler (action_uid == uid)
    const outgoingRows = this.db.prepare(`
      SELECT 
        CASE WHEN f.user_a = ? THEN f.user_b ELSE f.user_a END as to_uid,
        f.created_at
      FROM friendships f
      WHERE (f.user_a = ? OR f.user_b = ?) AND f.status = 'pending' AND f.action_uid = ?
    `).all(uid, uid, uid, uid);

    const outgoing = outgoingRows.map(r => {
      const u = this.db.prepare("SELECT uid, username, display_name, avatar_url, total_xp FROM users WHERE uid=?").get(r.to_uid) || {
        uid: r.to_uid, username: "user", display_name: "Kullanıcı", total_xp: 0
      };
      return {
        uid: u.uid,
        username: u.username,
        displayName: u.display_name,
        avatarUrl: u.avatar_url,
        totalXp: u.total_xp,
        requestedAt: r.created_at
      };
    });

    return { friends, incoming, outgoing };
  }

  /* 10. Birebir Özel Mesaj Gönderme */
  sendMessage(senderUid, receiverUid, text, now = this.clock()) {
    const cleanText = String(text || "").trim();
    if (!cleanText) throw Object.assign(new Error("empty_message"), { code: "empty_message" });
    if (cleanText.length > 1000) throw Object.assign(new Error("message_too_long"), { code: "message_too_long" });

    // Yalnızca arkadaş olanlar mesajlaşabilir
    const pair = [senderUid, receiverUid].sort();
    const rel = this.db.prepare("SELECT status FROM friendships WHERE user_a=? AND user_b=?").get(pair[0], pair[1]);
    if (!rel || rel.status !== "accepted") {
      throw Object.assign(new Error("not_friends"), { code: "not_friends" });
    }

    // Engelleme kontrolü
    const blocked = this.db.prepare("SELECT 1 FROM user_blocks WHERE (blocker_uid=? AND blocked_uid=?) OR (blocker_uid=? AND blocked_uid=?)").get(senderUid, receiverUid, receiverUid, senderUid);
    if (blocked) {
      throw Object.assign(new Error("user_blocked"), { code: "user_blocked" });
    }

    const info = this.db.prepare(`
      INSERT INTO messages (sender_uid, receiver_uid, text, created_at)
      VALUES (?, ?, ?, ?)
    `).run(senderUid, receiverUid, cleanText, now);

    return {
      id: Number(info.lastInsertRowid),
      senderUid,
      receiverUid,
      text: cleanText,
      createdAt: now,
      read: false
    };
  }

  /* 11. Birebir Mesaj Geçmişini Getirme & Okundu İşaretleme */
  getMessages(uid, otherUid, { limit = 50, before = null } = {}) {
    // Güvenlik: Kullanıcı yalnızca kendi dahil olduğu sohbete erişebilir
    // Karşıdan gelen okunmamış mesajları okundu yap
    const now = this.clock();
    this.db.prepare("UPDATE messages SET read_at=? WHERE sender_uid=? AND receiver_uid=? AND read_at IS NULL").run(now, otherUid, uid);

    let sql = `
      SELECT id, sender_uid, receiver_uid, text, read_at, created_at
      FROM messages
      WHERE (sender_uid=? AND receiver_uid=?) OR (sender_uid=? AND receiver_uid=?)
    `;
    const params = [uid, otherUid, otherUid, uid];

    if (before) {
      sql += " AND created_at < ?";
      params.push(Number(before));
    }

    sql += " ORDER BY created_at ASC LIMIT ?";
    params.push(Math.min(100, Math.max(1, Number(limit) || 50)));

    const rows = this.db.prepare(sql).all(...params);

    return rows.map(r => ({
      id: r.id,
      senderUid: r.sender_uid,
      receiverUid: r.receiver_uid,
      text: r.text,
      createdAt: r.created_at,
      read: !!r.read_at,
      isMe: r.sender_uid === uid
    }));
  }

  /* 12. Toplam Okunmamış Mesaj Sayısı */
  getTotalUnreadMessagesCount(uid) {
    const row = this.db.prepare("SELECT COUNT(*) as c FROM messages WHERE receiver_uid=? AND read_at IS NULL").get(uid);
    return row ? row.c : 0;
  }

  /* 13. Sunucu Tarafı Güvenli XP Kaydı (Hile Korumalı) */
  awardLessonXP(uid, lessonKey, now = this.clock()) {
    return this._tx(() => {
      const cleanKey = String(lessonKey || "").trim();
      if (!cleanKey) {
        throw Object.assign(new Error("invalid_lesson_key"), { code: "invalid_lesson_key" });
      }

      // 1. Müfredat doğrulaması
      if (this.curriculum && typeof this.curriculum.isValidLessonKey === "function") {
        if (!this.curriculum.isValidLessonKey(cleanKey)) {
          throw Object.assign(new Error("invalid_lesson_key"), { code: "invalid_lesson_key" });
        }
      }

      // 2. Europe/Istanbul gün sınırı (istemciden değil, sunucu saatinden)
      const cleanDay = this.getDayStrIstanbul(now);
      const currentWeek = this.getYearWeek(now);

      // 3. Aynı gün aynı dersten daha önce puan alınmış mı?
      const alreadyAwarded = this.db.prepare("SELECT 1 FROM lesson_completions WHERE uid=? AND lesson_key=? AND day_str=?").get(uid, cleanKey, cleanDay);
      if (alreadyAwarded) {
        return { ok: false, code: "already_completed_today", awarded: 0 };
      }

      // 4. Ders tekrar tavanı (aynı ders tarih boyunca en fazla 5 kez puan verir)
      const lifetimeRow = this.db.prepare("SELECT COUNT(*) as c FROM lesson_completions WHERE uid=? AND lesson_key=?").get(uid, cleanKey);
      const lifetimeCount = lifetimeRow ? lifetimeRow.c : 0;
      if (lifetimeCount >= 5) {
        return { ok: false, code: "lesson_repeat_limit_reached", awarded: 0 };
      }

      // 5. Ders türüne göre temel XP miktarı
      let basePoints = this.curriculum && typeof this.curriculum.getLessonBaseXP === "function"
        ? this.curriculum.getLessonBaseXP(cleanKey)
        : 20;

      if (lifetimeCount > 0) {
        basePoints = Math.max(5, Math.floor(basePoints / 2));
      }

      // 6. Günlük XP tavanı (DAILY_XP_CAP = 300)
      const DAILY_XP_CAP = 300;
      const todayTotalRow = this.db.prepare("SELECT COALESCE(SUM(xp_awarded), 0) as total FROM lesson_completions WHERE uid=? AND day_str=?").get(uid, cleanDay);
      const todayTotal = todayTotalRow ? todayTotalRow.total : 0;
      if (todayTotal >= DAILY_XP_CAP) {
        return { ok: false, code: "daily_xp_cap_reached", awarded: 0 };
      }
      let points = Math.min(basePoints, DAILY_XP_CAP - todayTotal);

      // 7. Haftalık XP tavanı (WEEKLY_XP_CAP = 1500)
      const WEEKLY_XP_CAP = 1500;
      const weeklyRow = this.db.prepare("SELECT xp FROM weekly_xp WHERE uid=? AND year_week=?").get(uid, currentWeek);
      const currentWeekly = weeklyRow ? weeklyRow.xp : 0;
      if (currentWeekly >= WEEKLY_XP_CAP) {
        return { ok: false, code: "weekly_xp_cap_reached", awarded: 0 };
      }
      points = Math.min(points, WEEKLY_XP_CAP - currentWeekly);

      if (points <= 0) {
        return { ok: false, code: "cap_reached", awarded: 0 };
      }

      this.db.prepare(`
        INSERT INTO lesson_completions (uid, lesson_key, day_str, xp_awarded, created_at)
        VALUES (?, ?, ?, ?, ?)
      `).run(uid, cleanKey, cleanDay, points, now);

      // Haftalık XP tablosuna ekle
      this.db.prepare(`
        INSERT INTO weekly_xp (uid, year_week, xp, updated_at)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(uid, year_week) DO UPDATE SET xp=xp+excluded.xp, updated_at=excluded.updated_at
      `).run(uid, currentWeek, points, now);

      // Kullanıcı toplam XP'sini artır
      this.db.prepare("UPDATE users SET total_xp=total_xp+?, updated_at=? WHERE uid=?").run(points, now, uid);

      const newWeekly = this.db.prepare("SELECT xp FROM weekly_xp WHERE uid=? AND year_week=?").get(uid, currentWeek).xp;
      const newTotal = (this.db.prepare("SELECT total_xp FROM users WHERE uid=?").get(uid) || {}).total_xp || 0;

      return {
        ok: true,
        awarded: points,
        weeklyXp: newWeekly,
        totalXp: newTotal,
        yearWeek: currentWeek
      };
    });
  }

  /* 14. Arkadaşlar Arası Haftalık Liderlik Tablosu */
  getWeeklyLeaderboard(uid, now = this.clock()) {
    const currentWeek = this.getYearWeek(now);
    const remainingMs = this.getWeekRemainingMs(now);

    // Kullanıcının kabul edilmiş arkadaşları + kendisi
    const friendUids = this.db.prepare(`
      SELECT CASE WHEN user_a = ? THEN user_b ELSE user_a END as friend_uid
      FROM friendships
      WHERE (user_a = ? OR user_b = ?) AND status = 'accepted'
    `).all(uid, uid, uid).map(r => r.friend_uid);

    const participantUids = [uid, ...friendUids];
    const placeholders = participantUids.map(() => "?").join(",");

    const rows = this.db.prepare(`
      SELECT 
        u.uid, u.username, u.display_name, u.avatar_url,
        COALESCE(w.xp, 0) as weekly_xp,
        u.total_xp
      FROM users u
      LEFT JOIN weekly_xp w ON w.uid = u.uid AND w.year_week = ?
      WHERE u.uid IN (${placeholders})
      ORDER BY weekly_xp DESC, u.total_xp DESC, u.created_at ASC
    `).all(currentWeek, ...participantUids);

    // Sıralama ve eşitlik kuralı
    let currentRank = 1;
    let myRank = 1;

    const leaderboard = rows.map((r, idx) => {
      if (idx > 0 && r.weekly_xp < rows[idx - 1].weekly_xp) {
        currentRank = idx + 1;
      }
      const isMe = r.uid === uid;
      if (isMe) myRank = currentRank;

      return {
        rank: currentRank,
        uid: r.uid,
        username: r.username,
        displayName: r.display_name,
        avatarUrl: r.avatar_url,
        weeklyXp: r.weekly_xp,
        totalXp: r.total_xp,
        isMe
      };
    });

    return {
      yearWeek: currentWeek,
      remainingMs,
      myRank,
      totalParticipants: leaderboard.length,
      leaderboard
    };
  }

  ping() {
    const row = this.db.prepare("SELECT 1 AS ok").get();
    return !!(row && row.ok === 1);
  }

  close() {
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }
}
module.exports = { Store, STALE_RESERVATION_MS };
