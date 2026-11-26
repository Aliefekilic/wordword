"use strict";

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = path.resolve(__dirname, "..");

console.log("=== Temiz Dağıtım ZIP Paketi Oluşturuluyor ===");

// 1. Önce temizlik scriptini çalıştır
const cleanScript = path.join(__dirname, "clean-package.js");
execSync(`node "${cleanScript}" --clean`, { stdio: "inherit" });

const zipName = "cumle-cumle-clean.zip";
const destZip = path.join(path.dirname(root), zipName);

// 2. Geçici temiz bir staging klasörü oluştur
const stagingDir = path.join(path.dirname(root), "_temp_staging_cumle_cumle");
if (fs.existsSync(stagingDir)) {
  fs.rmSync(stagingDir, { recursive: true, force: true });
}
fs.mkdirSync(stagingDir, { recursive: true });

// Kopyalanacak ve hariç tutulacak kurallar
const EXCLUDES = [
  "node_modules",
  ".git",
  ".vscode",
  ".idea",
  "data.sqlite",
  "data.sqlite-wal",
  "data.sqlite-shm",
  "cumle-cumle.db",
  ".env",
  ".env.local",
  "test-results",
  "screenshots",
  "_temp_staging_cumle_cumle"
];

function shouldExclude(name) {
  return EXCLUDES.includes(name) || name.endsWith(".sqlite") || name.endsWith(".sqlite-wal") || name.endsWith(".sqlite-shm");
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const item of fs.readdirSync(src)) {
      if (shouldExclude(item)) continue;
      copyRecursive(path.join(src, item), path.join(dest, item));
    }
  } else {
    if (!shouldExclude(path.basename(src))) {
      fs.copyFileSync(src, dest);
    }
  }
}

console.log("Dosyalar geçici alana kopyalanıyor...");
const projectRoot = path.dirname(root);
for (const item of fs.readdirSync(projectRoot)) {
  if (shouldExclude(item) || item === "_temp_staging_cumle_cumle" || item.endsWith(".zip")) continue;
  copyRecursive(path.join(projectRoot, item), path.join(stagingDir, item));
}

// 3. ZIP oluştur
if (fs.existsSync(destZip)) {
  fs.unlinkSync(destZip);
}

console.log(`ZIP sıkıştırılıyor: ${destZip}`);
if (process.platform === "win32") {
  execSync(`powershell -NoProfile -Command "$ProgressPreference = 'SilentlyContinue'; Compress-Archive -Path '${stagingDir}\\*' -DestinationPath '${destZip}' -Force"`, { stdio: "inherit" });
} else {
  execSync(`cd "${stagingDir}" && zip -r "${destZip}" .`, { stdio: "inherit" });
}

// 4. Staging temizle
fs.rmSync(stagingDir, { recursive: true, force: true });

console.log(`\n✅ Başarılı! Temiz paket oluşturuldu: ${destZip}`);

