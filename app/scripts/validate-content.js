#!/usr/bin/env node
"use strict";
/**
 * validate-content.js — İçerik kalite kontrolü
 * Kullanım: node app/scripts/validate-content.js
 */

const fs = require("fs");
const path = require("path");

const BASE = path.join(__dirname, "..", "content");
const LANG_DIR = path.join(__dirname, "..", "languages");

let errors = 0, warnings = 0, totalSents = 0;

function err(msg) { console.error("  ❌ HATA:", msg); errors++; }
function warn(msg) { console.warn("  ⚠️  UYARI:", msg); warnings++; }
function ok(msg) { console.log("  ✅", msg); }

// Dil kodlarını bul
const langs = fs.readdirSync(LANG_DIR)
  .filter(f => f.endsWith(".json"))
  .map(f => f.replace(".json", ""));

for (const lang of langs) {
  console.log(`\n📘 Dil: ${lang}`);
  const allSents = new Map(); // text → dosya:ünite:ders

  const FILES = ["A1A2", "B1B2", "C1C2", "G"];
  for (const section of FILES) {
    const fp = path.join(BASE, `${lang}-${section}.json`);
    if (!fs.existsSync(fp)) {
      if (section !== "G") warn(`${lang}-${section}.json bulunamadı`);
      continue;
    }

    let data;
    try {
      data = JSON.parse(fs.readFileSync(fp, "utf8"));
    } catch (e) {
      err(`${fp} JSON ayrıştırma hatası: ${e.message}`);
      continue;
    }

    for (const [level, units] of Object.entries(data)) {
      if (!Array.isArray(units)) { err(`${level}: birimler dizi değil`); continue; }
      units.forEach((unit, ui) => {
        if (!unit.title) warn(`${level}[${ui}]: başlık boş`);
        if (!Array.isArray(unit.lessons)) { err(`${level}[${ui}]: lessons dizi değil`); return; }
        unit.lessons.forEach((lesson, li) => {
          if (!Array.isArray(lesson)) { err(`${level}[${ui}][${li}]: ders dizi değil`); return; }
          lesson.forEach((sent, si) => {
            totalSents++;
            const loc = `${lang}-${section} > ${level} > ünite ${ui + 1} > ders ${li + 1} > #${si + 1}`;

            // t alanı
            const t = sent[0];
            if (!t || typeof t !== "string" || !t.trim()) {
              err(`${loc}: orijinal cümle (t) boş`);
              return;
            }
            const tTrim = t.trim();

            // tr alanı
            const tr = sent[1];
            if (!tr || typeof tr !== "string" || !tr.trim()) {
              err(`${loc}: Türkçe çeviri (tr) boş — "${tTrim}"`);
            }

            // Kısa cümle uyarısı
            const words = tTrim.split(/\s+/).length;
            if (words < 2) warn(`${loc}: çok kısa cümle (${words} kelime) — "${tTrim}"`);

            // Rusça okunuş kontrolü
            if (lang === "ru" && (!sent[3] || !sent[3].trim())) {
              warn(`${loc}: Rusça için okunuş (rom) boş — "${tTrim}"`);
            }

            // Tekrar kontrolü
            const key = tTrim.toLowerCase();
            if (allSents.has(key)) {
              err(`Tekrar cümle: "${tTrim}" — ilk konum: ${allSents.get(key)}, şimdi: ${loc}`);
            } else {
              allSents.set(key, loc);
            }
          });
        });
      });
    }
  }
  ok(`${lang}: ${allSents.size} benzersiz cümle kontrol edildi`);
}

// Özet
console.log("\n" + "─".repeat(50));
console.log(`Toplam cümle: ${totalSents}`);
if (errors > 0) {
  console.error(`\n❌ ${errors} HATA bulundu — düzeltilmeli!`);
  process.exit(1);
} else if (warnings > 0) {
  console.warn(`\n⚠️  ${warnings} uyarı var (kritik değil)`);
  console.log("✅ İçerik geçerli");
} else {
  console.log("\n✅ İçerik tamamen geçerli, hata yok");
}

