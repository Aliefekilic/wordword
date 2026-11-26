"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const { createAI } = require("../lib/ai");
const resp = (status, body, headers = {}) => ({ ok: status >= 200 && status < 300, status, headers: { get: k => headers[k.toLowerCase()] || null }, json: async () => body });
const okBody = { content: [{ type: "text", text: "Cümle: Hello!" }] };
const mk = (seq, extra = {}) => { const calls = []; const f = async (u, o) => { calls.push({ u, o }); const x = seq[Math.min(calls.length - 1, seq.length - 1)]; if (x instanceof Error) throw x; return x; }; return { calls, ai: createAI(Object.assign({ apiKey: "k", fetchImpl: f, sleepImpl: async () => {} }, extra)) }; };

test("anahtar yoksa yapılandırılmadı hatası (ağ çağrısı yok)", async () => {
  const { ai, calls } = mk([resp(200, okBody)], { apiKey: "" });
  assert.equal(ai.configured, false);
  await assert.rejects(ai.complete({ system: "s", messages: [] }), e => e.code === "ai_not_configured");
  assert.equal(calls.length, 0);
});
test("başarılı yanıt: anahtar yalnızca x-api-key başlığında, gövdede değil", async () => {
  const { ai, calls } = mk([resp(200, okBody)]);
  assert.equal(await ai.complete({ system: "s", messages: [{ role: "user", content: "hi" }] }), "Cümle: Hello!");
  assert.equal(calls[0].o.headers["x-api-key"], "k"); assert.ok(!calls[0].o.body.includes('"k"'));
});
test("5xx → 5xx → 200: 2 yeniden denemeyle başarılı olur", async () => {
  const { ai, calls } = mk([resp(500, {}), resp(503, {}), resp(200, okBody)]);
  assert.equal(await ai.complete({ system: "s", messages: [] }), "Cümle: Hello!"); assert.equal(calls.length, 3);
});
test("429 yeniden denenir", async () => {
  const { ai, calls } = mk([resp(429, {}, { "retry-after": "1" }), resp(200, okBody)]);
  await ai.complete({ system: "s", messages: [] }); assert.equal(calls.length, 2);
});
test("sürekli 5xx: en fazla 3 deneme sonra hata", async () => {
  const { ai, calls } = mk([resp(500, {})]);
  await assert.rejects(ai.complete({ system: "s", messages: [] }), e => e.code === "ai_unavailable"); assert.equal(calls.length, 3);
});
test("401/403 yeniden denenmez ve yapılandırma hatası olarak işaretlenir", async () => {
  const { ai, calls } = mk([resp(401, {})]);
  await assert.rejects(ai.complete({ system: "s", messages: [] }), e => e.code === "ai_misconfigured"); assert.equal(calls.length, 1);
});
test("400 yeniden denenmez", async () => {
  const { ai, calls } = mk([resp(400, {})]);
  await assert.rejects(ai.complete({ system: "s", messages: [] })); assert.equal(calls.length, 1);
});
test("ağ hatası ve zaman aşımı yeniden denenir", async () => {
  const to = Object.assign(new Error("t"), { name: "TimeoutError" });
  const { ai, calls } = mk([new Error("ECONNRESET"), to, resp(200, okBody)]);
  assert.equal(await ai.complete({ system: "s", messages: [] }), "Cümle: Hello!"); assert.equal(calls.length, 3);
  const m2 = mk([to]); await assert.rejects(m2.ai.complete({ system: "s", messages: [] }), e => e.code === "ai_timeout");
});
test("boş yanıt başarı sayılmaz", async () => {
  const { ai } = mk([resp(200, { content: [] })]);
  await assert.rejects(ai.complete({ system: "s", messages: [] }));
});

test("openai sağlayıcısı: Chat Completions biçimi, Bearer anahtar, system mesajı başa eklenir", async () => {
  const { ai, calls } = mk([resp(200, { choices: [{ message: { content: " Cümle: Hello! " } }] })], { provider: "openai" });
  assert.equal(await ai.complete({ system: "sis", messages: [{ role: "user", content: "hi" }], maxTokens: 123 }), "Cümle: Hello!");
  assert.equal(calls[0].u, "https://api.openai.com/v1/chat/completions");
  assert.equal(calls[0].o.headers.authorization, "Bearer k");
  const b = JSON.parse(calls[0].o.body);
  assert.equal(b.model, "gpt-6-luna"); assert.equal(b.max_completion_tokens, 123); assert.equal(b.reasoning_effort, "none");
  assert.deepEqual(b.messages, [{ role: "system", content: "sis" }, { role: "user", content: "hi" }]);
  assert.ok(!calls[0].o.body.includes('"k"'));
});
test("openai: boş yanıt ve 401 doğru hata kodlarına çevrilir", async () => {
  const a = mk([resp(200, { choices: [{ message: { content: "" } }] })], { provider: "openai" });
  await assert.rejects(a.ai.complete({ system: "s", messages: [] }), e => e.code === "ai_unavailable");
  const b = mk([resp(401, {})], { provider: "openai" });
  await assert.rejects(b.ai.complete({ system: "s", messages: [] }), e => e.code === "ai_misconfigured");
});
