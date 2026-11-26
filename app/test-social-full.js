"use strict";

const assert = require("node:assert/strict");
const { createApp } = require("./server/app");
const { createPayments } = require("./server/lib/payments");
const { loadLanguages } = require("./server/lib/languages");
const { mkStore } = require("./server/test/helpers");

const langs = loadLanguages();

async function runSocialFullTests() {
  console.log("====================================================");
  console.log("CÜMLE CÜMLE — SOSYAL SİSTEM & REKABET TAM TEST SETİ");
  console.log("====================================================\n");

  const { store, plans, t } = mkStore();
  const ai = { configured: true, complete: async () => "ok" };
  const verifier = async tok => {
    const m = /^tok-(.+)$/.exec(tok);
    if (!m) throw new Error("bad token");
    return { uid: m[1], email: m[1] + "@cumle.com" };
  };

  const { server } = createApp({
    store, verifier, ai, payments: createPayments(), plans, langs, clock: () => t.now
  });

  await new Promise(res => server.listen(0, "127.0.0.1", res));
  const base = "http://127.0.0.1:" + server.address().port;

  const api = async (method, path, { uid, body } = {}) => {
    const r = await fetch(base + path, {
      method,
      headers: Object.assign(
        { "content-type": "application/json" },
        uid ? { authorization: "Bearer tok-" + uid } : {}
      ),
      body: body ? JSON.stringify(body) : undefined
    });
    return { status: r.status, json: await r.json().catch(() => null) };
  };

  let passed = 0;
  const testCase = async (name, fn) => {
    try {
      await fn();
      console.log(`✅ [PASS] ${name}`);
      passed++;
    } catch (e) {
      console.error(`❌ [FAIL] ${name}:`, e.message);
      throw e;
    }
  };

  try {
    // Profil Kayıtları
    await api("POST", "/api/social/profile/sync", { uid: "user_ali", body: { username: "aliefe", displayName: "Ali Efe Kılıç", totalXp: 150 } });
    await api("POST", "/api/social/profile/sync", { uid: "user_ayse", body: { username: "aysekaya", displayName: "Ayşe Kaya", totalXp: 120 } });
    await api("POST", "/api/social/profile/sync", { uid: "user_can", body: { username: "candemir", displayName: "Can Demir", totalXp: 90 } });

    // Test 1: İki farklı kullanıcı birbirini arayabiliyor mu?
    await testCase("Test 1: Kullanıcı arama", async () => {
      const res = await api("GET", "/api/social/users/search?q=ayse", { uid: "user_ali" });
      assert.equal(res.status, 200);
      assert.equal(res.json.users.length, 1);
      assert.equal(res.json.users[0].username, "aysekaya");
      assert.equal(res.json.users[0].displayName, "Ayşe Kaya");
    });

    // Test 2: Arkadaşlık isteği gönderilebiliyor mu?
    await testCase("Test 2: Arkadaşlık isteği gönderme", async () => {
      const res = await api("POST", "/api/social/friends/request", { uid: "user_ali", body: { toUid: "user_ayse" } });
      assert.equal(res.status, 200);
      assert.equal(res.json.status, "pending");

      const ayseFriends = await api("GET", "/api/social/friends", { uid: "user_ayse" });
      assert.equal(ayseFriends.json.incoming.length, 1);
      assert.equal(ayseFriends.json.incoming[0].uid, "user_ali");
    });

    // Test 3: İstek kabul edildiğinde arkadaşlık oluşuyor mu?
    await testCase("Test 3: Arkadaşlık isteği kabul etme", async () => {
      const res = await api("POST", "/api/social/friends/respond", { uid: "user_ayse", body: { otherUid: "user_ali", action: "accept" } });
      assert.equal(res.status, 200);
      assert.equal(res.json.status, "accepted");

      const aliFriends = await api("GET", "/api/social/friends", { uid: "user_ali" });
      assert.equal(aliFriends.json.friends.length, 1);
      assert.equal(aliFriends.json.friends[0].uid, "user_ayse");
    });

    // Test 4: Reddedilen istek doğru işleniyor mu?
    await testCase("Test 4: Reddedilen istek kontrolü", async () => {
      await api("POST", "/api/social/friends/request", { uid: "user_can", body: { toUid: "user_ali" } });
      const dec = await api("POST", "/api/social/friends/respond", { uid: "user_ali", body: { otherUid: "user_can", action: "decline" } });
      assert.equal(dec.status, 200);
      assert.equal(dec.json.status, "declined");

      const aliAfter = await api("GET", "/api/social/friends", { uid: "user_ali" });
      assert.equal(aliAfter.json.incoming.length, 0);
    });

    // Test 5: Reddedildikten sonra tekrar istek gönderilebiliyor mu?
    await testCase("Test 5: Tekrar istek gönderebilme", async () => {
      const reReq = await api("POST", "/api/social/friends/request", { uid: "user_can", body: { toUid: "user_ali" } });
      assert.equal(reReq.status, 200);
      assert.equal(reReq.json.status, "pending");
      // Ali bu sefer kabul etsin
      await api("POST", "/api/social/friends/respond", { uid: "user_ali", body: { otherUid: "user_can", action: "accept" } });
    });

    // Test 6: Arkadaşlar birbirlerine mesaj gönderebiliyor mu?
    await testCase("Test 6: Birebir mesaj gönderme", async () => {
      const sendRes = await api("POST", "/api/social/messages/send", {
        uid: "user_ali",
        body: { receiverUid: "user_ayse", text: "Selam Ayşe, bugün İngilizce çalıştın mı?" }
      });
      assert.equal(sendRes.status, 200);
      assert.equal(sendRes.json.ok, true);
      assert.equal(sendRes.json.message.text, "Selam Ayşe, bugün İngilizce çalıştın mı?");
    });

    // Test 7: Mesajlar gerçek zamanlı ulaşıyor mu?
    await testCase("Test 7: Mesajların karşı tarafa ulaşması", async () => {
      const msgs = await api("GET", "/api/social/messages/user_ali", { uid: "user_ayse" });
      assert.equal(msgs.status, 200);
      assert.equal(msgs.json.messages.length, 1);
      assert.equal(msgs.json.messages[0].text, "Selam Ayşe, bugün İngilizce çalıştın mı?");
      assert.equal(msgs.json.messages[0].isMe, false);
    });

    // Test 8: Yetkisiz kullanıcı özel mesajları okuyabiliyor mu?
    await testCase("Test 8: Yetkisiz kullanıcı mesaj erişim kısıtlaması", async () => {
      const spy = await api("GET", "/api/social/messages/user_ayse", { uid: "user_can" });
      assert.equal(spy.json.messages.length, 0); // Can, Ali ile Ayşe arasındaki mesajları göremez
    });

    // Test 9: Engellenen kullanıcı mesaj gönderebiliyor mu?
    await testCase("Test 9: Engellenen kullanıcı mesajlaşma engeli", async () => {
      await api("POST", "/api/social/friends/block", { uid: "user_ayse", body: { targetUid: "user_ali" } });
      const blockedSend = await api("POST", "/api/social/messages/send", {
        uid: "user_ali",
        body: { receiverUid: "user_ayse", text: "Neden engelledin?" }
      });
      assert.equal(blockedSend.status, 400); // 400 user_blocked
      // Engeli kaldır ve tekrar arkadaş yap
      await api("POST", "/api/social/friends/unblock", { uid: "user_ayse", body: { targetUid: "user_ali" } });
      await api("POST", "/api/social/friends/request", { uid: "user_ali", body: { toUid: "user_ayse" } });
      await api("POST", "/api/social/friends/respond", { uid: "user_ayse", body: { otherUid: "user_ali", action: "accept" } });
    });

    // Test 10: Haftalık XP doğru hesaplanıyor mu? (Yeni hile korumalı API)
    await testCase("Test 10: Haftalık XP hesaplaması & Hile koruması", async () => {
      // Geçerli lessonKey formatı: "en:A1:0:0" (dil:seviye:ünite:ders)
      // İstemci xp ve dayStr GÖNDERMİYOR; sunucu kendisi hesaplıyor.

      // Ali geçerli bir ders bitirdi → sunucu 20 XP (standart ders)
      const r1 = await api("POST", "/api/social/xp/award", { uid: "user_ali", body: { lessonKey: "en:A1:0:0" } });
      assert.equal(r1.status, 200);
      assert.equal(r1.json.ok, true);
      assert.equal(r1.json.awarded, 20, "Standart ders 20 XP vermeli");
      assert.equal(r1.json.weeklyXp, 20);

      // Aynı dersten aynı gün tekrar: 0 XP (already_completed_today)
      const rDup = await api("POST", "/api/social/xp/award", { uid: "user_ali", body: { lessonKey: "en:A1:0:0" } });
      assert.equal(rDup.status, 200);
      assert.equal(rDup.json.ok, false);
      assert.equal(rDup.json.awarded, 0);
      assert.equal(rDup.json.code, "already_completed_today");

      // Farklı geçerli ders: 20 XP eklenir → toplam 40
      const r2 = await api("POST", "/api/social/xp/award", { uid: "user_ali", body: { lessonKey: "en:A1:0:1" } });
      assert.equal(r2.status, 200);
      assert.equal(r2.json.ok, true);
      assert.equal(r2.json.awarded, 20);
      assert.equal(r2.json.weeklyXp, 40);

      // Geçersiz lessonKey → 400 invalid_lesson_key
      const rBad = await api("POST", "/api/social/xp/award", { uid: "user_ali", body: { lessonKey: "en:A1:0" } });
      assert.equal(rBad.status, 400, "3 parçalı key reddedilmeli");

      // İstemciden gönderilen xp değeri dikkate alınmaz (sunucu belirler)
      const rIgnored = await api("POST", "/api/social/xp/award", { uid: "user_ali", body: { lessonKey: "en:A1:1:0", xp: 9999 } });
      assert.equal(rIgnored.status, 200);
      assert.equal(rIgnored.json.ok, true);
      assert.equal(rIgnored.json.awarded, 20, "İstemciden gelen 9999 XP dikkate alınmamalı, sunucu 20 vermeli");

      // Ayşe de XP kazansın (liderlik tablosu testi için)
      await api("POST", "/api/social/xp/award", { uid: "user_ayse", body: { lessonKey: "en:A1:0:0" } }); // 20
      await api("POST", "/api/social/xp/award", { uid: "user_ayse", body: { lessonKey: "en:A1:0:1" } }); // 20
      await api("POST", "/api/social/xp/award", { uid: "user_ayse", body: { lessonKey: "en:A1:1:0" } }); // 20
      await api("POST", "/api/social/xp/award", { uid: "user_ayse", body: { lessonKey: "en:A1:1:1" } }); // 20 → toplam 80

      // Can 20 XP kazansın
      await api("POST", "/api/social/xp/award", { uid: "user_can", body: { lessonKey: "en:A1:0:0" } }); // 20
    });

    // Test 10b: profile/sync totalXp'yi artık dikkate almıyor
    await testCase("Test 10b: totalXp profile/sync'te yok sayılması", async () => {
      // totalXp istemciden gönderilse bile sunucudaki birikimli değer korunmalı
      const before = await api("GET", "/api/social/users/user_ali/profile", { uid: "user_ali" });
      const xpBefore = (before.json && before.json.profile && before.json.profile.totalXp) || 0;

      // 9e9 ile sync denemesi
      await api("POST", "/api/social/profile/sync", { uid: "user_ali", body: { username: "aliefe", displayName: "Ali Efe Kılıç", totalXp: 9000000000 } });

      const after = await api("GET", "/api/social/users/user_ali/profile", { uid: "user_ali" });
      const xpAfter = (after.json && after.json.profile && after.json.profile.totalXp) || 0;
      // totalXp artmamalı (9e9 kesinlikle reddedilmeli/yok sayılmalı)
      assert.equal(xpAfter, xpBefore, `totalXp hileden korunmalı: beklenen ${xpBefore}, gelen ${xpAfter}`);
    });

    // Test 10c: 200 sahte lessonKey saldırısı
    await testCase("Test 10c: 200 sahte lessonKey saldırısı düşük XP", async () => {
      // Yeni kullanıcı oluştur
      await api("POST", "/api/social/profile/sync", { uid: "user_hacker", body: { username: "hacker", displayName: "Hacker" } });
      let rejectCount = 0;
      for (let i = 0; i < 200; i++) {
        const fakeKey = `en:FAKE:${i}:${i}`;
        const r = await api("POST", "/api/social/xp/award", { uid: "user_hacker", body: { lessonKey: fakeKey } });
        if (r.status === 400) rejectCount++;
      }
      // Hepsi reddedilmeli (geçersiz key)
      assert.equal(rejectCount, 200, `200 sahte key'in tamamı reddedilmeli, reddedilen: ${rejectCount}`);
    });

    // Test 11: Liderlik tablosu doğru sıralanıyor mu?
    await testCase("Test 11: Haftalık liderlik tablosu ve podyum sıralaması", async () => {
      const lb = await api("GET", "/api/social/leaderboard/weekly", { uid: "user_ali" });
      assert.equal(lb.status, 200);
      // En az 3 kişi olmalı (ali, ayse, can)
      assert.ok(lb.json.leaderboard.length >= 3, `En az 3 katılımcı bekleniyor, gelen: ${lb.json.leaderboard.length}`);

      // Ayşe 80 XP ile 1. sırada (4 ders × 20 XP)
      assert.equal(lb.json.leaderboard[0].username, "aysekaya");
      assert.equal(lb.json.leaderboard[0].weeklyXp, 80);
      assert.equal(lb.json.leaderboard[0].rank, 1);

      // Ali 60 XP ile 2. sırada (3 ders × 20 XP)
      assert.equal(lb.json.leaderboard[1].username, "aliefe");
      assert.equal(lb.json.leaderboard[1].weeklyXp, 60);
      assert.equal(lb.json.leaderboard[1].rank, 2);

      // Can 20 XP ile 3. sırada (1 ders × 20 XP)
      assert.equal(lb.json.leaderboard[2].username, "candemir");
      assert.equal(lb.json.leaderboard[2].weeklyXp, 20);
      assert.equal(lb.json.leaderboard[2].rank, 3);

      // Ali'nin kendi sırası 2 olmalı
      assert.equal(lb.json.myRank, 2);
    });

    // Test 12: Yeni hafta başladığında dönem doğru yenileniyor mu?
    await testCase("Test 12: Yeni hafta başlangıcında dönem yenilenmesi", async () => {
      // Zamanı 8 gün ileri al (bir sonraki hafta)
      t.now += 8 * 24 * 3600 * 1000;
      const lbNext = await api("GET", "/api/social/leaderboard/weekly", { uid: "user_ali" });
      assert.notEqual(lbNext.json.yearWeek, "");
      // Yeni haftada başlangıçta herkesin haftalık XP'si 0 olmalı
      assert.equal(lbNext.json.leaderboard[0].weeklyXp, 0);
      assert.equal(lbNext.json.leaderboard[1].weeklyXp, 0);
      assert.equal(lbNext.json.leaderboard[2].weeklyXp, 0);
    });

    // Test 13: Eski ders, XP ve Premium özellikleri çalışmaya devam ediyor mu?
    await testCase("Test 13: Mevcut ders, XP ve Premium altyapısının korunması", async () => {
      const plansRes = await api("GET", "/api/plans");
      assert.equal(plansRes.status, 200);
      assert.equal(plansRes.json.plans.length >= 2, true);

      const me = await api("GET", "/api/me", { uid: "user_ali" });
      assert.equal(me.status, 200);
      assert.equal(me.json.uid, "user_ali");
    });

    // Test 14: Veri izolasyonu ve mobil API doğrulaması
    await testCase("Test 14: Veri güvenliği ve e-posta gizliliği", async () => {
      const searchRes = await api("GET", "/api/social/users/search?q=ayse", { uid: "user_ali" });
      // Kullanıcının e-posta adresi arama sonucunda veya profilde ASLA ifşa edilmez
      assert.equal(searchRes.json.users[0].email, undefined);
    });

    console.log("\n====================================================");
    console.log(`TEST ÖZETİ: ${passed} / 16 BAŞARILI`);
    console.log("====================================================\n");

  } finally {
    server.closeAllConnections();
    server.close();
  }
}

runSocialFullTests().catch(err => {
  console.error("Testler başarısız oldu:", err);
  process.exit(1);
});

