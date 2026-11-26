"use strict";

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

const SENSITIVE_OR_RUNTIME_FILES = [
  "server/data.sqlite",
  "server/data.sqlite-wal",
  "server/data.sqlite-shm",
  "cumle-cumle.db",
  "server/.env"
];

const shouldClean = process.argv.includes("--clean") || process.argv.includes("-f");

console.log("=== Cümle Cümle Paket Temizliği ve Doğrulama ===");

let foundCount = 0;
for (const rel of SENSITIVE_OR_RUNTIME_FILES) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    foundCount++;
    if (shouldClean) {
      try {
        fs.unlinkSync(full);
        console.log(`[SİLİNDİ] ${rel}`);
      } catch (err) {
        console.error(`[HATA] ${rel} silinemedi:`, err.message);
      }
    } else {
      console.warn(`[UYARI] Gerçek kullanıcı verisi / geçici dosya mevcut: ${rel} (Temizlemek için: node scripts/clean-package.js --clean)`);
    }
  } else {
    console.log(`[TEMİZ] ${rel} mevcut değil.`);
  }
}

// package.json files listesini doğrula
const pkgPath = path.join(root, "package.json");
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const files = pkg.files || [];
  const leaked = SENSITIVE_OR_RUNTIME_FILES.filter(f => files.includes(f));
  if (leaked.length > 0) {
    console.error("[HATA] package.json files listesinde yasaklı dosya var:", leaked);
    process.exit(1);
  } else {
    console.log("[DOĞRULANDI] package.json files listesi temiz (veritabanı ve .env hariç tutulmuş).");
  }
}

console.log(`\nSonuç: ${foundCount === 0 ? "Tamamen temiz!" : shouldClean ? "Temizlik tamamlandı." : "İnceleme tamamlandı."}\n`);

