"use strict";
/* OpenAI anahtarı + gpt-6-luna hızlı sınama. Kullanım (app klasöründe): node server/scripts/test-openai.js
   Anahtar server/.env içinden okunur; ekrana yazdırılmaz. */
const path = require("path"), fs = require("fs");
const envPath = path.join(__dirname, "..", ".env");
if (fs.existsSync(envPath)) process.loadEnvFile(envPath);
const { createAI } = require("../lib/ai");
const key = process.env.OPENAI_API_KEY;
if (!key) { console.error("HATA: server/.env içinde OPENAI_API_KEY yok."); process.exit(1); }
const ai = createAI({
  provider: "openai", apiKey: key,
  reasoningEffort: process.env.OPENAI_REASONING_EFFORT === undefined ? "none" : process.env.OPENAI_REASONING_EFFORT,
  models: { default: process.env.CUMLE_AI_MODEL, quick: process.env.CUMLE_AI_MODEL_QUICK }
});
(async () => {
  const t = Date.now();
  try {
    const text = await ai.complete({
      system: "Sen sabırlı bir İngilizce koçusun. Kısa yanıt ver.",
      messages: [{ role: "user", content: "Hi! My name is Ali. Cümle: ... şeklinde bir cevap ver ve Türkçesini yaz." }],
      maxTokens: 150
    });
    console.log("✅ Çalışıyor (" + (Date.now() - t) + " ms)\n\n" + text);
  } catch (e) {
    console.error("❌ Hata:", e.code || e.message);
    if (e.code === "ai_misconfigured") console.error("Anahtar geçersiz ya da bu modele erişimi yok.");
    process.exit(1);
  }
})();
