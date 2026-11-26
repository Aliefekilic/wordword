"use strict";
/* Firebase Authentication ID token doğrulaması (RS256, Google'ın herkese açık sertifikalarıyla). Ek bağımlılık gerektirmez. */
const crypto = require("crypto");
const CERT_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
const b64u = s => Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");

function createFirebaseVerifier({ projectId, fetchCerts, clock = Date.now, skewSec = 60 }) {
  if (!projectId) return null;
  let cache = { certs: null, exp: 0 };
  const getCerts = async () => {
    if (cache.certs && clock() < cache.exp) return cache.certs;
    const { certs, maxAgeSec } = await (fetchCerts || defaultFetchCerts)();
    cache = { certs, exp: clock() + Math.max(60, maxAgeSec || 3600) * 1000 };
    return certs;
  };
  return async function verify(token) {
    const bad = why => Object.assign(new Error("invalid_token:" + why), { code: "unauthorized" });
    if (typeof token !== "string" || token.length > 4096) throw bad("format");
    const parts = token.split(".");
    if (parts.length !== 3) throw bad("format");
    let header, payload;
    try { header = JSON.parse(b64u(parts[0]).toString()); payload = JSON.parse(b64u(parts[1]).toString()); } catch { throw bad("json"); }
    if (header.alg !== "RS256" || !header.kid) throw bad("alg");
    const certs = await getCerts();
    const pem = certs[header.kid];
    if (!pem) throw bad("kid");
    const ok = crypto.createVerify("RSA-SHA256").update(parts[0] + "." + parts[1]).verify(crypto.createPublicKey(pem), b64u(parts[2]));
    if (!ok) throw bad("signature");
    const now = Math.floor(clock() / 1000);
    if (payload.aud !== projectId) throw bad("aud");
    if (payload.iss !== "https://securetoken.google.com/" + projectId) throw bad("iss");
    if (typeof payload.sub !== "string" || !payload.sub || payload.sub.length > 128) throw bad("sub");
    if (typeof payload.exp !== "number" || payload.exp <= now) throw bad("expired");
    if (payload.iat > now + skewSec) throw bad("iat");
    if (payload.auth_time && payload.auth_time > now + skewSec) throw bad("auth_time");
    return { uid: payload.sub, email: payload.email || null };
  };
}
async function defaultFetchCerts() {
  const r = await fetch(CERT_URL, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error("cert_fetch_failed");
  const cc = r.headers.get("cache-control") || "", m = cc.match(/max-age=(\d+)/);
  return { certs: await r.json(), maxAgeSec: m ? Number(m[1]) : 3600 };
}
module.exports = { createFirebaseVerifier };
