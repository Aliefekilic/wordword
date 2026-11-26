"use strict";
/**
 * test-platform-isolation.js
 *
 * Garanti Kuralı: src/ içindeki kaynak kodlarda (src/core/platform.js hariç)
 * hiçbir doğrudan Electron API köprüsüne (electronAPI, cumleDesktop, ipcRenderer)
 * erişim OLMAMALIDIR. Tüm platform çağrıları Platform soyutlaması üzerinden geçmelidir.
 */

const fs = require("fs");
const path = require("path");
const assert = require("node:assert/strict");

console.log("====================================================");
console.log("CÜMLE CÜMLE — PLATFORM İZOLASYON & GEÇİŞ TESTİ");
console.log("====================================================\n");

const srcDir = path.join(__dirname, "src");
const FORBIDDEN_PATTERNS = [
  /\belectronAPI\b/,
  /\bcumleDesktop\b/,
  /\bipcRenderer\b/
];

const ALLOWED_FILES = new Set([
  path.resolve(srcDir, "core", "platform.js"),
  path.resolve(srcDir, "bundle.js") // derleme çıktısı
]);

function scanDir(dir) {
  let violations = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      violations = violations.concat(scanDir(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      const resolved = path.resolve(fullPath);
      if (ALLOWED_FILES.has(resolved)) continue;

      const content = fs.readFileSync(resolved, "utf8");
      const lines = content.split("\n");

      lines.forEach((line, index) => {
        // Yorum satırlarını veya zararsız eşleşmeleri kontrol et
        for (const pattern of FORBIDDEN_PATTERNS) {
          if (pattern.test(line)) {
            violations.push({
              file: path.relative(__dirname, resolved),
              line: index + 1,
              match: pattern.toString(),
              snippet: line.trim()
            });
          }
        }
      });
    }
  }

  return violations;
}

const violations = scanDir(srcDir);

if (violations.length > 0) {
  console.error("❌ [FAIL] platform.js dışında doğrudan Electron köprüsü erişimi tespit edildi:\n");
  violations.forEach(v => {
    console.error(`  - ${v.file}:${v.line} [${v.match}] -> ${v.snippet}`);
  });
  process.exit(1);
} else {
  console.log("✅ [PASS] platform.js dışında src/ altında hiçbir doğrudan ElectronAPI erişimi yok.");
  console.log("✅ [PASS] Tüm köprü çağrıları Platform soyutlaması üzerinden izole edildi.");
  console.log("====================================================");
  console.log("TEST ÖZETİ: PLATFORM İZOLASYONU BAŞARILI");
  console.log("====================================================\n");
}

