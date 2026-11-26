"use strict";
const path = require("path");
const fs = require("fs");

// Otomatik .env dosyasını yükle
const envPath = path.join(__dirname, ".env");
if (fs.existsSync(envPath) && typeof process.loadEnvFile === "function") {
  try { process.loadEnvFile(envPath); } catch (_) {}
}
const { Store } = require("./lib/store");
const { buildPlans } = require("./lib/plans");
const { createFirebaseVerifier } = require("./lib/auth");
const { createAI } = require("./lib/ai");
const { createPayments } = require("./lib/payments");
const { loadLanguages } = require("./lib/languages");
const { createApp } = require("./app");

const plans = buildPlans();
const store = new Store(process.env.CUMLE_DB_FILE || path.join(__dirname, "data.sqlite"), { plans });
const projectId = process.env.FIREBASE_PROJECT_ID;
if (!projectId) {
  console.error("HATA: FIREBASE_PROJECT_ID ortam değişkeni zorunludur.");
  process.exit(1);
}
const verifier = createFirebaseVerifier({ projectId });
const aiProvider = (process.env.AI_PROVIDER || (!process.env.ANTHROPIC_API_KEY && process.env.OPENAI_API_KEY ? "openai" : "anthropic")).toLowerCase();
const ai = createAI({
  provider: aiProvider,
  apiKey: aiProvider === "openai" ? process.env.OPENAI_API_KEY : process.env.ANTHROPIC_API_KEY,
  reasoningEffort: process.env.OPENAI_REASONING_EFFORT === undefined ? "none" : process.env.OPENAI_REASONING_EFFORT,
  models: { default: process.env.CUMLE_AI_MODEL, quick: process.env.CUMLE_AI_MODEL_QUICK }
});
const payments = createPayments();
const langs = loadLanguages();
const { server } = createApp({ store, verifier, ai, payments, plans, langs });
const port = Number(process.env.PORT || 8787);
store.sweepStale(); setInterval(() => store.sweepStale(), 60 * 1000).unref();
server.listen(port, process.env.HOST || "127.0.0.1", () => {
  console.log(`Cümle Cümle sunucusu :${port}`);
  console.log(`  Kimlik doğrulama : ${verifier ? "hazır (Firebase proje " + projectId + ")" : "YAPILANDIRILMADI (FIREBASE_PROJECT_ID)"}`);
  console.log(`  AI               : ${ai.configured ? "hazır (" + aiProvider + ")" : "YAPILANDIRILMADI (" + (aiProvider === "openai" ? "OPENAI_API_KEY" : "ANTHROPIC_API_KEY") + ")"}`);
  console.log(`  Ödeme            : ${payments.configured() ? "hazır" : "YAPILANDIRILMADI (sağlayıcı kayıtlı değil)"}`);
  console.log(`  Yıllık fiyat     : ${plans.yearly.priceLabel || "tanımsız (CUMLE_YEARLY_PRICE_TRY)"}`);
});
