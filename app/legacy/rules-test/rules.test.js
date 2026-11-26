"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("fs");
const { initializeTestEnvironment, assertFails, assertSucceeds } = require("@firebase/rules-unit-testing");
const { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, addDoc, getDocs, query, where } = require("firebase/firestore");

let env;
const A = "alice", B = "bob", C = "carol", PAIR = [A, B].sort().join("~");
const db = uid => env.authenticatedContext(uid).firestore();
test.before(async () => {
  env = await initializeTestEnvironment({ projectId: "demo-cumle", firestore: { rules: fs.readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8080 } });
});
test.after(async () => { await env.cleanup(); });
test.beforeEach(async () => { await env.clearFirestore(); });
const seed = fn => env.withSecurityRulesDisabled(async ctx => fn(ctx.firestore()));
const friends = status => seed(d => setDoc(doc(d, "friendships/" + PAIR), { ids: [A, B].sort(), from: A, status, at: 1 }));
const prof = (o = {}) => Object.assign({ xp: 5, streak: 1, lastDay: "2026-01-01", lv: { en: "A1" }, lang: "en", bio: "", updatedAt: 1 }, o);

test("kimliksiz kullanıcı hiçbir şey okuyamaz/yazamaz", async () => {
  const d = env.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(d, "profiles/" + A))); await assertFails(setDoc(doc(d, "profiles/" + A), prof()));
});
test("profil: sahibi yazar, başkası yazamaz, herkes (giriş yapmış) okur", async () => {
  await assertSucceeds(setDoc(doc(db(A), "profiles/" + A), prof()));
  await assertFails(setDoc(doc(db(B), "profiles/" + A), prof()));
  await assertSucceeds(getDoc(doc(db(B), "profiles/" + A)));
});
test("profil: bilinmeyen/premium alanları ve aşırı değerler reddedilir", async () => {
  await assertFails(setDoc(doc(db(A), "profiles/" + A), prof({ premium: true })));
  await assertFails(setDoc(doc(db(A), "profiles/" + A), prof({ aiQuota: 99999 })));
  await assertFails(setDoc(doc(db(A), "profiles/" + A), prof({ xp: -1 })));
  await assertFails(setDoc(doc(db(A), "profiles/" + A), prof({ bio: "x".repeat(400) })));
});
test("userData: yalnızca sahibi okur/yazar; premium/kota alanı yazılamaz", async () => {
  await assertSucceeds(setDoc(doc(db(A), "userData/" + A), { xp: 10, streak: 2 }));
  await assertSucceeds(getDoc(doc(db(A), "userData/" + A)));
  await assertFails(getDoc(doc(db(B), "userData/" + A)));
  await assertFails(setDoc(doc(db(B), "userData/" + A), { xp: 1 }));
  await assertFails(setDoc(doc(db(A), "userData/" + A), { xp: 10, premium: true }));
  await assertFails(setDoc(doc(db(A), "userData/" + A), { xp: 10, messageQuota: { remaining: 99999 } }));
  await assertFails(setDoc(doc(db(A), "userData/" + A), { xp: 10, plan: "yearly" }));
});
test("PREMIUM koleksiyonları: istemci okuyamaz/yazamaz (sahibi de)", async () => {
  for (const p of ["subscriptions/" + A, "entitlements/" + A, "usage/" + A, "premium/" + A, "payments/x"]) {
    await assertFails(setDoc(doc(db(A), p), { plan: "yearly", remaining: 1500 }));
    await assertFails(getDoc(doc(db(A), p)));
  }
  await seed(d => setDoc(doc(d, "subscriptions/" + A), { plan: "monthly" }));
  await assertFails(updateDoc(doc(db(A), "subscriptions/" + A), { plan: "yearly" }));
  await assertFails(deleteDoc(doc(db(A), "subscriptions/" + A)));
});
test("genel anahtar: sahibi yazar; başkası yazamaz; ÖZEL bileşen (d) içeren anahtar reddedilir", async () => {
  const pub = { kty: "EC", crv: "P-256", x: "x", y: "y", ext: true, key_ops: [] };
  await assertSucceeds(setDoc(doc(db(A), "keys/" + A), { jwk: pub }));
  await assertFails(setDoc(doc(db(B), "keys/" + A), { jwk: pub }));
  await assertFails(setDoc(doc(db(A), "keys/" + A), { jwk: Object.assign({ d: "PRIVATE" }, pub) }));
  await assertSucceeds(getDoc(doc(db(B), "keys/" + A)));
});
test("eski özel anahtar belgesi: yeni yazılamaz; sahibi okuyup silebilir; başkası erişemez", async () => {
  await assertFails(setDoc(doc(db(A), "data/users/" + A + "/keys"), { priv: { d: "x" }, pub: {} }));
  await seed(d => setDoc(doc(d, "data/users/" + A + "/keys"), { priv: { d: "x" }, pub: {} }));
  await assertFails(getDoc(doc(db(B), "data/users/" + A + "/keys")));
  await assertSucceeds(getDoc(doc(db(A), "data/users/" + A + "/keys")));
  await assertSucceeds(deleteDoc(doc(db(A), "data/users/" + A + "/keys")));
});
test("arkadaşlık: geçerli istek oluşturulur", async () => {
  await assertSucceeds(setDoc(doc(db(A), "friendships/" + PAIR), { ids: [A, B].sort(), from: A, status: "pending", at: 1 }));
});
test("arkadaşlık: katılımcı olmayan, başkası adına gönderen, sahte ids reddedilir", async () => {
  await assertFails(setDoc(doc(db(C), "friendships/" + PAIR), { ids: [A, B].sort(), from: C, status: "pending", at: 1 }));
  await assertFails(setDoc(doc(db(A), "friendships/" + PAIR), { ids: [A, B].sort(), from: B, status: "pending", at: 1 }));
  await assertFails(setDoc(doc(db(A), "friendships/" + PAIR), { ids: [A, C].sort(), from: A, status: "pending", at: 1 }), "ids belge kimliğiyle uyuşmuyor");
  await assertFails(setDoc(doc(db(A), "friendships/" + PAIR), { ids: [A, B].sort(), from: A, status: "accepted", at: 1 }));
  await assertFails(setDoc(doc(db(A), "friendships/" + PAIR), { ids: [A, B].sort(), from: A, status: "pending", at: 1, extra: 1 }));
});
test("arkadaşlık: yalnızca alıcı kabul eder; gönderen kendi isteğini kabul edemez; başka alan değiştirilemez", async () => {
  await friends("pending");
  await assertFails(updateDoc(doc(db(A), "friendships/" + PAIR), { status: "accepted" }));
  await assertFails(updateDoc(doc(db(C), "friendships/" + PAIR), { status: "accepted" }));
  await assertFails(updateDoc(doc(db(B), "friendships/" + PAIR), { status: "accepted", from: B }));
  await assertSucceeds(updateDoc(doc(db(B), "friendships/" + PAIR), { status: "accepted" }));
});
test("arkadaşlık: yalnızca katılımcılar okur/siler", async () => {
  await friends("accepted");
  await assertSucceeds(getDoc(doc(db(A), "friendships/" + PAIR)));
  await assertFails(getDoc(doc(db(C), "friendships/" + PAIR)));
  await assertFails(deleteDoc(doc(db(C), "friendships/" + PAIR)));
  await assertSucceeds(deleteDoc(doc(db(B), "friendships/" + PAIR)));
});
test("mesaj: kabul edilmiş arkadaşlar gönderir/okur; bekleyen istekte ve yabancıda reddedilir", async () => {
  const m = (from, o = {}) => Object.assign({ from, iv: "iv", ct: "ct", at: 1 }, o);
  await friends("pending");
  await assertFails(addDoc(collection(db(A), "chats/" + PAIR + "/messages"), m(A)));
  await friends("accepted");
  await assertSucceeds(addDoc(collection(db(A), "chats/" + PAIR + "/messages"), m(A)));
  await assertFails(addDoc(collection(db(A), "chats/" + PAIR + "/messages"), m(B)), "başkası adına");
  await assertFails(addDoc(collection(db(C), "chats/" + PAIR + "/messages"), m(C)));
  await assertFails(addDoc(collection(db(A), "chats/" + PAIR + "/messages"), m(A, { plain: "açık metin" })));
  await assertSucceeds(getDocs(collection(db(B), "chats/" + PAIR + "/messages")));
  await assertFails(getDocs(collection(db(C), "chats/" + PAIR + "/messages")));
});
test("mesaj: değiştirilemez ve silinemez", async () => {
  await friends("accepted");
  let id; await seed(async d => { id = (await addDoc(collection(d, "chats/" + PAIR + "/messages"), { from: A, iv: "i", ct: "c", at: 1 })).id; });
  await assertFails(updateDoc(doc(db(A), "chats/" + PAIR + "/messages/" + id), { ct: "z" }));
  await assertFails(deleteDoc(doc(db(A), "chats/" + PAIR + "/messages/" + id)));
});
test("arkadaşlık sorgusu (uygulamanın kullandığı array-contains) kendi kayıtlarına izin verir", async () => {
  await friends("accepted");
  await assertSucceeds(getDocs(query(collection(db(A), "friendships"), where("ids", "array-contains", A))));
  await assertFails(getDocs(collection(db(A), "friendships")));
});
