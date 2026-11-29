"use strict";

/* ---------- Cümle Cümle — Sosyal Sistem, Mesajlaşma ve Liderlik Çekirdeği ---------- */

const SOCIAL = {
  initialized: false,
  profile: null,
  friends: [],
  incoming: [],
  outgoing: [],
  leaderboard: {
    yearWeek: "",
    remainingMs: 0,
    myRank: 1,
    totalParticipants: 0,
    list: []
  }
};

function socialGetBackendUrl() {
  let url = "";
  if (typeof PREM !== "undefined" && PREM.cfg && PREM.cfg.backendUrl) {
    url = PREM.cfg.backendUrl;
  } else if (typeof window !== "undefined" && window.CUMLE_CONFIG && window.CUMLE_CONFIG.backendUrl) {
    url = window.CUMLE_CONFIG.backendUrl;
  } else if (typeof window !== "undefined" && window.electronAPI && window.electronAPI.isElectron) {
    url = "http://127.0.0.1:8787";
  }
  return String(url || "").replace(/^http:\/\/localhost:/, "http://127.0.0.1:");
}

async function socialFetch(path, options = {}) {
  const backend = (socialGetBackendUrl() || "").replace(/\/$/, "");
  if (!backend) {
    throw Object.assign(new Error("İnternet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz."), { code: "NETWORK_ERROR" });
  }
  let token = "";
  if (typeof premToken === "function" && typeof PREM !== "undefined" && PREM.auth) {
    try { token = await premToken(); } catch (_) {}
  }
  if (!token && typeof AUTH !== "undefined" && AUTH.session) {
    if (Date.now() > (AUTH.session.exp || 0) - 60000 && typeof authRefreshToken === "function") {
      try { await authRefreshToken(); } catch (_) {}
    }
    token = AUTH.session.idToken || "";
  }
  const headers = Object.assign({
    "Content-Type": "application/json"
  }, token ? { "Authorization": "Bearer " + token } : {}, options.headers || {});

  const url = backend + path;
  let res;
  try {
    res = await fetch(url, {
      method: options.method || "GET",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined
    });
  } catch (e) {
    throw Object.assign(new Error("İnternet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz."), { code: "NETWORK_ERROR" });
  }

  const j = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw Object.assign(new Error(j.message || j.error || "İşlem başarısız."), { code: j.error || "ERROR", data: j });
  }
  return j;
}

/* 1. Profil Senkronizasyonu */
async function socialSyncProfile() {
  if (typeof AUTH === "undefined" || !AUTH.user) return null;
  const user = AUTH.user;
  const bio = (typeof S !== "undefined" && S.bio) ? S.bio.slice(0, 200) : "";
  const streak = (typeof S !== "undefined" && typeof curStreak === "function") ? curStreak() : (S ? S.streak : 0);

  let rawUser = user.email ? user.email.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "") : "user";
  if (rawUser.length < 3) rawUser = (rawUser + "123").slice(0, 20);
  if (rawUser.length > 20) rawUser = rawUser.slice(0, 20);

  const rawName = (user.displayName || (user.email ? user.email.split("@")[0] : "Öğrenci")).slice(0, 40);

  const learningLanguages = [];
  if (typeof LANG_CODES !== "undefined" && typeof META !== "undefined" && typeof S !== "undefined") {
    for (const code of LANG_CODES) {
      const doneCount = (S.done && S.done[code]) ? S.done[code].length : 0;
      const startLv = (S.start && typeof S.start[code] === "number") ? S.start[code] : 0;
      const lvObj = (typeof LEVELS !== "undefined" && LEVELS[startLv]) ? LEVELS[startLv] : { id: "A1" };
      const m = META[code] || {};
      const isLearning = (Array.isArray(S.learningLanguages) && S.learningLanguages.includes(code)) || code === S.lang || doneCount > 0;
      if (isLearning) {
        learningLanguages.push({
          code,
          name: m.name || code,
          flag: m.flag || "🌐",
          level: lvObj.id || "A1",
          completedLessons: doneCount
        });
      }
    }
  }

  // Profil senkronizasyonu öncesinde bekleyen çevrimdışı ders XP'lerini aktar
  if (typeof socialFlushPendingXP === "function") {
    await socialFlushPendingXP().catch(() => {});
  }

  try {
    const res = await socialFetch("/api/social/profile/sync", {
      method: "POST",
      body: {
        username: rawUser,
        displayName: rawName,
        avatarUrl: "",
        bio,
        streak: Number(streak) || 0,
        learningLanguages
      }
    });
    if (res && res.profile) {
      SOCIAL.profile = res.profile;
      SOCIAL.initialized = true;
    }
    return SOCIAL.profile;
  } catch (e) {
    return null;
  }
}

/* 1.1 Tekil Kullanıcı Profilini Sorgula */
async function socialGetUserProfile(targetUid) {
  if (!targetUid) return null;
  try {
    const res = await socialFetch("/api/social/users/" + encodeURIComponent(targetUid) + "/profile");
    return (res && res.profile) || null;
  } catch (e) {
    return null;
  }
}

/* 2. Kullanıcı Arama */
async function socialSearchUsers(query) {
  const q = String(query || "").trim();
  if (q.length < 2) return [];
  SOCIAL.lastSearchError = null;
  if (!SOCIAL.initialized && typeof socialSyncProfile === "function") {
    await socialSyncProfile().catch(() => {});
  }
  try {
    const res = await socialFetch("/api/social/users/search?q=" + encodeURIComponent(q));
    return (res && res.users) || [];
  } catch (e) {
    SOCIAL.lastSearchError = e.message || "Arama sırasında bağlantı hatası oluştu.";
    return [];
  }
}

/* 3. Arkadaş Listesi & İstekler */
async function socialLoadFriends() {
  try {
    SOCIAL.lastFriendsError = null;
    const res = await socialFetch("/api/social/friends");
    SOCIAL.friends = res.friends || [];
    SOCIAL.incoming = res.incoming || [];
    SOCIAL.outgoing = res.outgoing || [];
    return res;
  } catch (e) {
    SOCIAL.lastFriendsError = e.message || "İnternet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz.";
    return { friends: [], incoming: [], outgoing: [] };
  }
}

/* 4. Arkadaşlık İsteği Gönder */
async function socialSendRequest(toUid) {
  return await socialFetch("/api/social/friends/request", {
    method: "POST",
    body: { toUid }
  });
}

/* 5. İsteğe Yanıt Ver (accept, decline, cancel) */
async function socialRespondRequest(otherUid, action) {
  const res = await socialFetch("/api/social/friends/respond", {
    method: "POST",
    body: { otherUid, action }
  });
  await socialLoadFriends();
  return res;
}

/* 6. Arkadaşlıktan Çıkar */
async function socialRemoveFriend(friendUid) {
  const res = await socialFetch("/api/social/friends/remove", {
    method: "POST",
    body: { friendUid }
  });
  await socialLoadFriends();
  return res;
}

/* 7. Engelle / Engeli Kaldır / Şikayet */
async function socialBlockUser(targetUid) {
  const res = await socialFetch("/api/social/friends/block", {
    method: "POST",
    body: { targetUid }
  });
  await socialLoadFriends();
  return res;
}

async function socialUnblockUser(targetUid) {
  return await socialFetch("/api/social/friends/unblock", {
    method: "POST",
    body: { targetUid }
  });
}

async function socialReportUser(targetUid, reason, details) {
  return await socialFetch("/api/social/friends/report", {
    method: "POST",
    body: { targetUid, reason, details }
  });
}

/* 8. Mesajlaşma (Arkadaşlar arası sohbet devre dışı) */
async function socialLoadMessages() {
  return [];
}

async function socialSendMessage() {
  return { ok: false };
}

async function socialCheckUnread() {
  return 0;
}

/* 9. Hile Korumalı Ders Tamamlama XP Ödülü + Çevrimdışı Kuyruk */
function getPendingXPQueue() {
  const uid = (typeof AUTH !== "undefined" && AUTH.user && AUTH.user.uid) || "anon";
  try {
    const raw = localStorage.getItem("cumle_pending_xp_" + uid) || localStorage.getItem("cumle_pending_xp");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function savePendingXPQueue(q) {
  const uid = (typeof AUTH !== "undefined" && AUTH.user && AUTH.user.uid) || "anon";
  try {
    localStorage.setItem("cumle_pending_xp_" + uid, JSON.stringify(q));
    localStorage.removeItem("cumle_pending_xp");
  } catch (e) {}
}

function enqueuePendingXP(lessonKey) {
  if (!lessonKey) return;
  const q = getPendingXPQueue();
  if (!q.includes(lessonKey)) {
    q.push(lessonKey);
    savePendingXPQueue(q);
  }
}

async function socialAwardXP(lessonKey) {
  if (typeof AUTH === "undefined" || !AUTH.user || !lessonKey) return null;
  try {
    const res = await socialFetch("/api/social/xp/award", {
      method: "POST",
      body: { lessonKey }
    });
    const q = getPendingXPQueue();
    if (q.includes(lessonKey)) {
      savePendingXPQueue(q.filter(k => k !== lessonKey));
    }
    return res;
  } catch (e) {
    // Ağ hatası veya çevrimdışı: kuyruğa al
    enqueuePendingXP(lessonKey);
    return null;
  }
}

/* 9.0 Çevrimdışı Kuyruktaki Ders XP'lerini Senkronize Et */
async function socialFlushPendingXP() {
  if (typeof AUTH === "undefined" || !AUTH.user) return { synced: 0, remaining: 0 };
  const q = getPendingXPQueue();
  if (!q.length) return { synced: 0, remaining: 0 };

  const remaining = [];
  let synced = 0;
  for (const lessonKey of q) {
    try {
      const res = await socialFetch("/api/social/xp/award", {
        method: "POST",
        body: { lessonKey }
      });
      if (res && (res.ok || res.awarded !== undefined || res.code === "already_completed_today")) {
        synced++;
      } else {
        remaining.push(lessonKey);
      }
    } catch (e) {
      remaining.push(lessonKey);
    }
  }
  savePendingXPQueue(remaining);
  return { synced, remaining: remaining.length };
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("online", () => {
    if (typeof socialFlushPendingXP === "function") socialFlushPendingXP().catch(() => {});
    if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});
  });
}

/* 9.1 Hesap Silme (GDPR / App Store / Play Store Zorunluluğu) */
async function socialDeleteAccount(explicitToken) {
  return await socialFetch("/api/social/account/delete", {
    method: "POST",
    headers: explicitToken ? { "Authorization": "Bearer " + explicitToken } : {}
  });
}

/* 10. Haftalık Liderlik Tablosu */
async function socialLoadLeaderboard() {
  try {
    SOCIAL.lastLeaderboardError = null;
    const res = await socialFetch("/api/social/leaderboard/weekly");
    SOCIAL.leaderboard = {
      yearWeek: res.yearWeek || "",
      remainingMs: res.remainingMs || 0,
      myRank: res.myRank || 1,
      totalParticipants: res.totalParticipants || 0,
      list: res.leaderboard || []
    };
    return SOCIAL.leaderboard;
  } catch (e) {
    SOCIAL.lastLeaderboardError = e.message || "İnternet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz.";
    return SOCIAL.leaderboard;
  }
}

/* Global erişim köprüsü */
if (typeof globalThis !== "undefined") {
  globalThis.SOCIAL = SOCIAL;
  globalThis.socialSyncProfile = socialSyncProfile;
  globalThis.socialGetUserProfile = socialGetUserProfile;
  globalThis.socialSearchUsers = socialSearchUsers;
  globalThis.socialLoadFriends = socialLoadFriends;
  globalThis.socialSendRequest = socialSendRequest;
  globalThis.socialRespondRequest = socialRespondRequest;
  globalThis.socialRemoveFriend = socialRemoveFriend;
  globalThis.socialBlockUser = socialBlockUser;
  globalThis.socialReportUser = socialReportUser;
  globalThis.socialLoadMessages = socialLoadMessages;
  globalThis.socialSendMessage = socialSendMessage;
  globalThis.socialCheckUnread = socialCheckUnread;
  globalThis.socialAwardXP = socialAwardXP;
  globalThis.socialFlushPendingXP = socialFlushPendingXP;
  globalThis.getPendingXPQueue = getPendingXPQueue;
  globalThis.enqueuePendingXP = enqueuePendingXP;
  globalThis.socialDeleteAccount = socialDeleteAccount;
  globalThis.socialLoadLeaderboard = socialLoadLeaderboard;
}

