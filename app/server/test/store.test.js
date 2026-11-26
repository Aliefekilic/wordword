"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const { mkStore, pay, DAY, T0, addMonths } = require("./helpers");

test("ödeme yokken kullanıcı Premium değil ve hak ayrılamaz", () => {
  const { store } = mkStore();
  assert.equal(store.status("u1").premium, false);
  assert.deepEqual(store.reserve("u1", "req-00000001"), { ok: false, code: "premium_required" });
});

test("aylık Premium tam 1.000 mesaj verir, 1.001. engellenir ve yenilenme tarihi döner", () => {
  const { store, t } = mkStore();
  assert.equal(store.applyPaymentEvent(pay("u1", "monthly")).result, "created");
  assert.equal(store.status("u1").limit, 1000);
  for (let i = 0; i < 1000; i++) { const r = store.reserve("u1", "q" + String(i).padStart(8, "0")); assert.ok(r.ok, "mesaj " + i); store.commit("u1", "q" + String(i).padStart(8, "0")); }
  const st = store.status("u1");
  assert.equal(st.used, 1000); assert.equal(st.remaining, 0);
  const r = store.reserve("u1", "overflow-0001");
  assert.equal(r.ok, false); assert.equal(r.code, "quota_exhausted"); assert.equal(r.nextResetAt, addMonths(T0, 1));
});

test("yıllık Premium her abonelik ayında 1.500 hak verir; ay dönünce sayaç sıfırlanır, devir olmaz", () => {
  const { store, t } = mkStore();
  store.applyPaymentEvent(pay("u1", "yearly"));
  assert.equal(store.status("u1").limit, 1500);
  for (let i = 0; i < 100; i++) { store.reserve("u1", "a" + String(i).padStart(8, "0")); store.commit("u1", "a" + String(i).padStart(8, "0")); }
  assert.equal(store.status("u1").remaining, 1400);
  t.now = addMonths(T0, 1) + 1000; // 2. abonelik ayı
  const st = store.status("u1");
  assert.equal(st.used, 0); assert.equal(st.remaining, 1500, "kullanılmayan 1.400 hak devredilmemeli (1.500 olmalı, 2.900 değil)");
  assert.equal(st.nextResetAt, addMonths(T0, 2));
  // 12. aya kadar her ay yenilenir; son pencere dönem sonunda biter
  t.now = addMonths(T0, 11) + 1000;
  const last = store.status("u1");
  assert.equal(last.remaining, 1500); assert.equal(last.nextResetAt, addMonths(T0, 12));
  t.now = addMonths(T0, 12) + 1000;
  assert.equal(store.status("u1").premium, false, "yıl bitince erişim kapanır");
});

test("aylık abonelik yenilenince (ardışık dönem) haklar sıfırlanır", () => {
  const { store, t } = mkStore();
  store.applyPaymentEvent(pay("u1", "monthly"));
  for (let i = 0; i < 1000; i++) store.reserve("u1", "m" + String(i).padStart(8, "0"));
  assert.equal(store.status("u1").remaining, 0);
  const r = store.applyPaymentEvent(pay("u1", "monthly", { renewal: true }));
  assert.equal(r.result, "renewed");
  assert.equal(store.status("u1").remaining, 0, "yeni dönem başlayana kadar eski dönem geçerli");
  t.now = addMonths(T0, 1) + 5000;
  const st = store.status("u1");
  assert.equal(st.premium, true); assert.equal(st.used, 0); assert.equal(st.remaining, 1000);
});

test("aynı requestId iki kez sayılmaz", () => {
  const { store } = mkStore();
  store.applyPaymentEvent(pay("u1", "monthly"));
  assert.ok(store.reserve("u1", "same-req-001").ok);
  assert.equal(store.reserve("u1", "same-req-001").code, "duplicate_request");
  assert.equal(store.status("u1").used, 1);
});

test("başarısız istekte hak iade edilir; çift iade olmaz; commit sonrası iade olmaz", () => {
  const { store } = mkStore();
  store.applyPaymentEvent(pay("u1", "monthly"));
  store.reserve("u1", "fail-req-001");
  assert.equal(store.status("u1").used, 1);
  assert.equal(store.refund("u1", "fail-req-001"), true);
  assert.equal(store.status("u1").used, 0);
  assert.equal(store.refund("u1", "fail-req-001"), false);
  assert.equal(store.status("u1").used, 0, "ikinci iade sayacı eksiye düşürmemeli");
  store.reserve("u1", "ok-req-0001"); store.commit("u1", "ok-req-0001");
  assert.equal(store.refund("u1", "ok-req-0001"), false);
  assert.equal(store.status("u1").used, 1);
});

test("takılı kalan ayırmalar süpürülür", () => {
  const { store, t } = mkStore();
  store.applyPaymentEvent(pay("u1", "monthly"));
  store.reserve("u1", "stuck-req-01");
  t.now += 6 * 60 * 1000;
  assert.equal(store.sweepStale(), 1);
  assert.equal(store.status("u1").used, 0);
});

test("tekrar gelen ödeme olayı çift abonelik oluşturmaz (aynı eventId ve aynı providerRef)", () => {
  const { store } = mkStore();
  const ev = pay("u1", "monthly");
  assert.equal(store.applyPaymentEvent(ev).result, "created");
  assert.equal(store.applyPaymentEvent(ev).result, "duplicate");
  assert.equal(store.applyPaymentEvent(Object.assign({}, ev, { eventId: "yeni-event-id" })).result, "duplicate"); // aynı providerRef
  assert.equal(store.db.prepare("SELECT COUNT(*) c FROM subscriptions").get().c, 1);
});

test("aktif abonelik varken yenileme olmayan ikinci ödeme yeni abonelik açmaz", () => {
  const { store } = mkStore();
  store.applyPaymentEvent(pay("u1", "monthly"));
  assert.equal(store.applyPaymentEvent(pay("u1", "monthly")).result, "ignored_already_active");
  assert.equal(store.applyPaymentEvent(pay("u1", "yearly")).result, "ignored_already_active");
  assert.equal(store.db.prepare("SELECT COUNT(*) c FROM subscriptions").get().c, 1);
});

test("fiyatı tanımsız yıllık plan için ödeme kabul edilmez", () => {
  const { store } = mkStore({});
  assert.equal(store.applyPaymentEvent(pay("u1", "yearly")).result, "ignored_unknown_plan");
  assert.equal(store.status("u1").premium, false);
});

test("iptal (dönem sonunda): dönem bitene kadar erişim sürer, sonra kapanır", () => {
  const { store, t } = mkStore();
  store.applyPaymentEvent(pay("u1", "monthly"));
  store.applyPaymentEvent({ provider: "test", eventId: "c1", type: "cancel_at_period_end", uid: "u1" });
  assert.equal(store.status("u1").premium, true); assert.equal(store.status("u1").cancelAtPeriodEnd, true);
  t.now = addMonths(T0, 1) + 1;
  assert.equal(store.status("u1").premium, false);
  assert.equal(store.reserve("u1", "after-end-001").code, "premium_required");
});

test("iade/itiraz (revoked): erişim hemen kapanır", () => {
  const { store } = mkStore();
  const ev = pay("u1", "monthly"); store.applyPaymentEvent(ev);
  store.applyPaymentEvent({ provider: "test", eventId: "rv1", type: "revoked", uid: "u1", providerRef: ev.providerRef });
  assert.equal(store.status("u1").premium, false);
});

test("süresi geçmiş (bayat) ödeme erişim vermez", () => {
  const { store } = mkStore();
  assert.equal(store.applyPaymentEvent(pay("u1", "monthly", { periodStart: T0 - 90 * DAY })).result, "ignored_stale");
});

test("kullanıcılar birbirinin sayacını/aboneliğini etkilemez", () => {
  const { store } = mkStore();
  store.applyPaymentEvent(pay("a", "monthly"));
  assert.equal(store.status("b").premium, false);
  assert.equal(store.reserve("b", "b-req-00001").code, "premium_required");
  store.reserve("a", "a-req-00001");
  assert.equal(store.status("a").used, 1); assert.equal(store.status("b").used, 0);
});

test("ay sonu kayması: 31 Ocak başlangıçlı yıllık abonelikte pencereler sapmaz", () => {
  const { store, t } = mkStore();
  const s = Date.UTC(2026, 0, 31, 12);
  t.now = s; store.applyPaymentEvent(pay("u1", "yearly"));
  t.now = Date.UTC(2026, 2, 1); // Mart başı = 2. pencere (Şubat 28'de başladı)
  assert.equal(store.windowFor(store.activeSub("u1", t.now), t.now).start, Date.UTC(2026, 1, 28, 12));
  t.now = Date.UTC(2026, 2, 31, 13); // 31 Mart 13:00 = 3. pencere
  assert.equal(store.windowFor(store.activeSub("u1", t.now), t.now).start, Date.UTC(2026, 2, 31, 12));
});
