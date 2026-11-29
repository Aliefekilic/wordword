"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const { createApp } = require("../app");
const { createPayments } = require("../lib/payments");
const { loadLanguages } = require("../lib/languages");
const { mkStore } = require("./helpers");

const langs = loadLanguages();

function bootSocial(appOpts = {}) {
  const { store, plans, t } = mkStore();
  const ai = { configured: true, complete: async () => "ok" };
  const verifier = async tok => {
    const m = /^tok-(.+)$/.exec(tok);
    if (!m) throw new Error("bad");
    return { uid: m[1], email: m[1] + "@test.com" };
  };
  const { server } = createApp(Object.assign({
    store, verifier, ai, payments: createPayments(), plans, langs, clock: () => t.now
  }, appOpts));

  return new Promise(res => server.listen(0, "127.0.0.1", () => {
    const base = "http://127.0.0.1:" + server.address().port;
    const call = async (method, path, { uid, body } = {}) => {
      const r = await fetch(base + path, {
        method,
        headers: Object.assign({ "content-type": "application/json" }, uid ? { authorization: "Bearer tok-" + uid } : {}),
        body: body ? JSON.stringify(body) : undefined
      });
      return { status: r.status, json: await r.json().catch(() => null) };
    };
    res({ store, call, t, close: () => { server.closeAllConnections(); server.close(); } });
  }));
}

test("Sosyal Sistem: Profil senkronizasyonu ve kullanıcı arama", async () => {
  const s = await bootSocial();
  try {
    // 1. Profil Senkronizasyonu
    const p1 = await s.call("POST", "/api/social/profile/sync", {
      uid: "user1",
      body: { username: "aliefekilic", displayName: "Ali Efe Kılıç", bio: "İngilizce öğreniyorum", totalXp: 120 }
    });
    assert.equal(p1.status, 200);
    assert.equal(p1.json.profile.username, "aliefekilic");
    assert.equal(p1.json.profile.display_name, "Ali Efe Kılıç");

    const p2 = await s.call("POST", "/api/social/profile/sync", {
      uid: "user2",
      body: { username: "mehmet_oz", displayName: "Mehmet Öz", totalXp: 80 }
    });
    assert.equal(p2.status, 200);

    // 2. Kullanıcı Arama
    const srch = await s.call("GET", "/api/social/users/search?q=ali", { uid: "user2" });
    assert.equal(srch.status, 200);
    assert.equal(srch.json.users.length, 1);
    assert.equal(srch.json.users[0].username, "aliefekilic");
    assert.equal(srch.json.users[0].friendshipStatus, "none");
  } finally {
    s.close();
  }
});

test("Sosyal Sistem: Arkadaşlık isteği, kabul, ret ve kurallar", async () => {
  const s = await bootSocial();
  try {
    await s.call("POST", "/api/social/profile/sync", { uid: "u1", body: { username: "user_one" } });
    await s.call("POST", "/api/social/profile/sync", { uid: "u2", body: { username: "user_two" } });

    // 1. Kendine istek atamaz
    const selfReq = await s.call("POST", "/api/social/friends/request", { uid: "u1", body: { toUid: "u1" } });
    assert.equal(selfReq.status, 400);

    // 2. u1 -> u2 istek gönderir
    const req1 = await s.call("POST", "/api/social/friends/request", { uid: "u1", body: { toUid: "u2" } });
    assert.equal(req1.status, 200);
    assert.equal(req1.json.ok, true);

    // Tekrar istek atarsa engellenir
    const dupReq = await s.call("POST", "/api/social/friends/request", { uid: "u1", body: { toUid: "u2" } });
    assert.equal(dupReq.status, 400);

    // 3. u2 gelen isteği görür
    const fList1 = await s.call("GET", "/api/social/friends", { uid: "u2" });
    assert.equal(fList1.json.incoming.length, 1);
    assert.equal(fList1.json.incoming[0].uid, "u1");

    // 4. u2 kabul eder
    const acceptRes = await s.call("POST", "/api/social/friends/respond", {
      uid: "u2",
      body: { otherUid: "u1", action: "accept" }
    });
    assert.equal(acceptRes.status, 200);

    // Artık arkadaşlar
    const fList2 = await s.call("GET", "/api/social/friends", { uid: "u1" });
    assert.equal(fList2.json.friends.length, 1);
    assert.equal(fList2.json.friends[0].uid, "u2");

    // 5. Arkadaşlıktan çıkarma
    const removeRes = await s.call("POST", "/api/social/friends/remove", { uid: "u1", body: { friendUid: "u2" } });
    assert.equal(removeRes.status, 200);

    const fList3 = await s.call("GET", "/api/social/friends", { uid: "u1" });
    assert.equal(fList3.json.friends.length, 0);
  } finally {
    s.close();
  }
});

test("Sosyal Sistem: Birebir mesajlaşma ve güvenlik kontrolleri", async () => {
  const s = await bootSocial();
  try {
    await s.call("POST", "/api/social/profile/sync", { uid: "m1", body: { username: "msg_user_1" } });
    await s.call("POST", "/api/social/profile/sync", { uid: "m2", body: { username: "msg_user_2" } });
    await s.call("POST", "/api/social/profile/sync", { uid: "m3", body: { username: "msg_user_3" } });

    // Arkadaş olmadan mesaj atılamaz
    const failMsg = await s.call("POST", "/api/social/messages/send", {
      uid: "m1",
      body: { receiverUid: "m2", text: "Selam!" }
    });
    assert.equal(failMsg.status, 400);

    // m1 ile m2 arkadaş olsun
    await s.call("POST", "/api/social/friends/request", { uid: "m1", body: { toUid: "m2" } });
    await s.call("POST", "/api/social/friends/respond", { uid: "m2", body: { otherUid: "m1", action: "accept" } });

    // m1 -> m2 mesaj gönderir
    const send1 = await s.call("POST", "/api/social/messages/send", {
      uid: "m1",
      body: { receiverUid: "m2", text: "Merhaba, bugün ders çalıştın mı?" }
    });
    assert.equal(send1.status, 200);
    assert.equal(send1.json.ok, true);

    // m2 okunmamış mesajları kontrol eder
    const unread = await s.call("GET", "/api/social/messages/unread", { uid: "m2" });
    assert.equal(unread.json.unreadCount, 1);

    // m2 mesaj geçmişini açar (okundu olarak işaretlenir)
    const history = await s.call("GET", "/api/social/messages/m1", { uid: "m2" });
    assert.equal(history.status, 200);
    assert.equal(history.json.messages.length, 1);
    assert.equal(history.json.messages[0].text, "Merhaba, bugün ders çalıştın mı?");
    assert.equal(history.json.messages[0].isMe, false);

    // Tekrar okunmamış sayısına bakınca 0 olmalı
    const unreadAfter = await s.call("GET", "/api/social/messages/unread", { uid: "m2" });
    assert.equal(unreadAfter.json.unreadCount, 0);

    // m3 başkalarının sohbetini okuyamaz (m3 boş veya yalnızca kendi konuşmalarını görür)
    const m3Read = await s.call("GET", "/api/social/messages/m1", { uid: "m3" });
    assert.equal(m3Read.json.messages.length, 0);
  } finally {
    s.close();
  }
});

test("Sosyal Sistem: Engelleme ve Şikayet Mekanizması", async () => {
  const s = await bootSocial();
  try {
    await s.call("POST", "/api/social/profile/sync", { uid: "b1", body: { username: "b1_user", displayName: "B1" } });
    await s.call("POST", "/api/social/profile/sync", { uid: "b2", body: { username: "b2_user", displayName: "B2" } });

    await s.call("POST", "/api/social/friends/request", { uid: "b1", body: { toUid: "b2" } });
    await s.call("POST", "/api/social/friends/respond", { uid: "b2", body: { otherUid: "b1", action: "accept" } });

    // b1 kendine şikayet gönderemez
    const selfRep = await s.call("POST", "/api/social/friends/report", {
      uid: "b1",
      body: { targetUid: "b1", reason: "Kendimi şikayet" }
    });
    assert.equal(selfRep.status, 400);

    // b1, b2'yi şikayet eder
    const rep = await s.call("POST", "/api/social/friends/report", {
      uid: "b1",
      body: { targetUid: "b2", reason: "Uygunsuz mesaj", details: "Rahatsız edici içerik" }
    });
    assert.equal(rep.status, 200);

    // 24 saat içinde aynı kullanıcıyı ikinci kez şikayet edemez (429)
    const rep2 = await s.call("POST", "/api/social/friends/report", {
      uid: "b1",
      body: { targetUid: "b2", reason: "Uygunsuz mesaj tekrar" }
    });
    assert.equal(rep2.status, 429);

    // b1, b2'yi engeller
    const blk = await s.call("POST", "/api/social/friends/block", { uid: "b1", body: { targetUid: "b2" } });
    assert.equal(blk.status, 200);

    // Engellenen kullanıcı artık mesaj gönderemez
    const msgAttempt = await s.call("POST", "/api/social/messages/send", { uid: "b2", body: { receiverUid: "b1", text: "Orada mısın?" } });
    assert.equal(msgAttempt.status, 400);

    // Aramada da çıkmaz
    const srch = await s.call("GET", "/api/social/users/search?q=b1", { uid: "b2" });
    assert.equal(srch.json.users.length, 0);
  } finally {
    s.close();
  }
});

test("Sosyal Sistem: Hile Korumalı XP ve Haftalık Liderlik Tablosu", async () => {
  const s = await bootSocial();
  try {
    await s.call("POST", "/api/social/profile/sync", { uid: "leadA", body: { username: "leada", displayName: "Lead A" } });
    await s.call("POST", "/api/social/profile/sync", { uid: "leadB", body: { username: "leadb", displayName: "Lead B" } });

    // Arkadaş olsunlar
    await s.call("POST", "/api/social/friends/request", { uid: "leadA", body: { toUid: "leadB" } });
    await s.call("POST", "/api/social/friends/respond", { uid: "leadB", body: { otherUid: "leadA", action: "accept" } });

    // 1. XP Ödüllendirme (Geçerli ders anahtarı: en:A1:0:0 -> 20 XP)
    const xpRes1 = await s.call("POST", "/api/social/xp/award", {
      uid: "leadA",
      body: { lessonKey: "en:A1:0:0", xp: 9999 } // xp istemciden gönderilse de yok sayılır
    });
    assert.equal(xpRes1.status, 200);
    assert.equal(xpRes1.json.ok, true);
    assert.equal(xpRes1.json.awarded, 20); // sunucu hesaplar: 20
    assert.equal(xpRes1.json.weeklyXp, 20);

    // 2. Aynı gün aynı dersten tekrar XP almaya çalışırsa (Hile Koruması)
    const xpHack = await s.call("POST", "/api/social/xp/award", {
      uid: "leadA",
      body: { lessonKey: "en:A1:0:0" }
    });
    assert.equal(xpHack.status, 200);
    assert.equal(xpHack.json.ok, false);
    assert.equal(xpHack.json.awarded, 0);

    // Farklı dersten alırsa kabul edilir (en:A1:0:p pratik dersi: 10 XP)
    const xpRes2 = await s.call("POST", "/api/social/xp/award", {
      uid: "leadA",
      body: { lessonKey: "en:A1:0:p" }
    });
    assert.equal(xpRes2.status, 200);
    assert.equal(xpRes2.json.awarded, 10);
    assert.equal(xpRes2.json.weeklyXp, 30);

    // leadB de XP kazansın (en:A1:0:p: 10 XP)
    await s.call("POST", "/api/social/xp/award", {
      uid: "leadB",
      body: { lessonKey: "en:A1:0:p" }
    });

    // 3. Haftalık Liderlik Tablosu
    const lb = await s.call("GET", "/api/social/leaderboard/weekly", { uid: "leadA" });
    assert.equal(lb.status, 200);
    assert.equal(lb.json.leaderboard.length, 2);
    // 1. sırada leadA (30 XP), 2. sırada leadB (10 XP) olmalı
    assert.equal(lb.json.leaderboard[0].username, "leada");
    assert.equal(lb.json.leaderboard[0].weeklyXp, 30);
    assert.equal(lb.json.leaderboard[0].rank, 1);

    assert.equal(lb.json.leaderboard[1].username, "leadb");
    assert.equal(lb.json.leaderboard[1].weeklyXp, 10);
    assert.equal(lb.json.leaderboard[1].rank, 2);

    assert.equal(lb.json.myRank, 1);
  } finally {
    s.close();
  }
});

test("Anti-Cheat: Sahte lessonKey reddi, Günlük Tavan, totalXp yok sayılması ve 200 istekli saldırı", async () => {
  const s = await bootSocial({ socialRateLimit: { max: 1000, windowMs: 60000 } });
  try {
    // 1. totalXp istemciden verilse bile kaydedilmez, 0 olarak başlar
    const p = await s.call("POST", "/api/social/profile/sync", {
      uid: "attacker",
      body: { username: "attacker_bot", displayName: "Hacker", totalXp: 999999999 }
    });
    assert.equal(p.status, 200);
    assert.equal(p.json.profile.total_xp, 0);

    // Profil detayında da total_xp 0 olmalıdır
    const detail = await s.call("GET", "/api/social/users/attacker/profile", { uid: "attacker" });
    assert.equal(detail.json.profile.totalXp, 0);

    // 2. Sahte lessonKey gönderilirse 400 invalid_lesson_key ile reddedilir
    const fakeRes = await s.call("POST", "/api/social/xp/award", {
      uid: "attacker",
      body: { lessonKey: "fake_lesson_key_123" }
    });
    assert.equal(fakeRes.status, 400);
    assert.equal(fakeRes.json.error, "invalid_lesson_key");

    // 3. 200 sahte ve tekrarlı istekli saldırı senaryosu
    let totalAwardedInAttack = 0;
    for (let i = 0; i < 200; i++) {
      const isFake = i % 2 === 0;
      const key = isFake ? `fake:lesson:${i}` : "en:A1:0:0"; // hep aynı ders veya sahte anahtarlar
      const res = await s.call("POST", "/api/social/xp/award", {
        uid: "attacker",
        body: { lessonKey: key, xp: 500, dayStr: "2099-01-01" }
      });
      if (res.status === 200 && res.json && res.json.ok) {
        totalAwardedInAttack += res.json.awarded;
      }
    }

    // İlk istek dışında tüm sahte ve aynı gün tekrar istekleri engellenmiştir (sadece 1 kez 20 XP verilmiş olmalı)
    assert.equal(totalAwardedInAttack, 20);

    // 4. Günlük Tavan (DAILY_XP_CAP = 300) testi
    // Geçerli 507 dersten farklı farklı dersler tamamlayarak tavanı test edelim
    const curriculum = require("../lib/curriculum").loadCurriculum();
    const validKeyList = Array.from(curriculum.validKeys);

    let accumulatedXpToday = totalAwardedInAttack; // 20 XP cepte
    let reachedCap = false;

    for (const validKey of validKeyList) {
      if (validKey === "en:A1:0:0" || validKey === "A1:0:0") continue;
      const res = await s.call("POST", "/api/social/xp/award", {
        uid: "attacker",
        body: { lessonKey: validKey }
      });
      if (res.status === 200 && res.json) {
        if (res.json.ok) {
          accumulatedXpToday += res.json.awarded;
        } else if (res.json.code === "daily_xp_cap_reached" || res.json.code === "cap_reached") {
          reachedCap = true;
          break;
        }
      }
    }

    assert.equal(reachedCap, true);
    assert.equal(accumulatedXpToday, 300); // Kesinlikle 300'ü geçemez

    // 5. Profil Silme (Account Delete) Testi
    const delRes = await s.call("POST", "/api/social/account/delete", { uid: "attacker" });
    assert.equal(delRes.status, 200);
    assert.equal(delRes.json.deleted, true);

    const checkDel = await s.call("GET", "/api/social/users/attacker/profile", { uid: "attacker" });
    assert.equal(checkDel.status, 404);
  } finally {
    s.close();
  }
});
