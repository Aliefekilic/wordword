"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const crypto = require("crypto"), { execFileSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const { createFirebaseVerifier } = require("../lib/auth");

const PROJECT = "cumle-test";
const b64u = b => Buffer.from(b).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
// Gerçek bir X.509 sertifikası üret (Google'ın yayınladığı biçimle aynı: sertifika PEM)
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cc-auth-"));
const gen = () => {
  const { privateKey, publicKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" }
  });
  return { key: privateKey, cert: publicKey };
};
const A = gen(), B = gen();
const NOW = 1_800_000_000_000;
function sign(payload, { key = A.key, kid = "kidA", alg = "RS256" } = {}) {
  const h = b64u(JSON.stringify({ alg, kid, typ: "JWT" })), p = b64u(JSON.stringify(payload));
  const s = crypto.createSign("RSA-SHA256").update(h + "." + p).sign(key);
  return h + "." + p + "." + b64u(s);
}
const good = (o = {}) => Object.assign({ aud: PROJECT, iss: "https://securetoken.google.com/" + PROJECT, sub: "user-123", iat: NOW / 1000 - 10, exp: NOW / 1000 + 3000, auth_time: NOW / 1000 - 10, email: "a@b.c" }, o);
let fetches = 0;
const verify = createFirebaseVerifier({ projectId: PROJECT, clock: () => NOW, fetchCerts: async () => { fetches++; return { certs: { kidA: A.cert }, maxAgeSec: 3600 }; } });

test("geçerli Firebase ID token kabul edilir ve sertifikalar önbelleğe alınır", async () => {
  const r = await verify(sign(good())); assert.equal(r.uid, "user-123");
  await verify(sign(good())); assert.equal(fetches, 1);
});
test("yanlış anahtarla imzalanmış token reddedilir", async () => { await assert.rejects(verify(sign(good(), { key: B.key })), /signature/); });
test("bilinmeyen kid reddedilir", async () => { await assert.rejects(verify(sign(good(), { kid: "yok" })), /kid/); });
test("alg=none / HS256 reddedilir", async () => {
  await assert.rejects(verify(sign(good(), { alg: "none" })), /alg/);
  await assert.rejects(verify(sign(good(), { alg: "HS256" })), /alg/);
});
test("süresi dolmuş token reddedilir", async () => { await assert.rejects(verify(sign(good({ exp: NOW / 1000 - 1 }))), /expired/); });
test("yanlış aud / iss reddedilir", async () => {
  await assert.rejects(verify(sign(good({ aud: "baska" }))), /aud/);
  await assert.rejects(verify(sign(good({ iss: "https://evil" }))), /iss/);
});
test("boş sub ve bozuk biçim reddedilir", async () => {
  await assert.rejects(verify(sign(good({ sub: "" }))), /sub/);
  await assert.rejects(verify("abc"), /format/);
  await assert.rejects(verify(undefined), /format/);
});
test("projectId yoksa doğrulayıcı üretilmez (sahte kabul yok)", () => { assert.equal(createFirebaseVerifier({}), null); });
