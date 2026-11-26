"use strict";

const fs = require("fs");
const path = require("path");

function loadCurriculum(contentDir = process.env.CUMLE_CONTENT_DIR || path.join(__dirname, "..", "..", "content")) {
  const validKeys = new Set();
  const langDir = process.env.CUMLE_LANG_DIR || path.join(__dirname, "..", "..", "languages");
  let languages = ["en", "ru", "es", "de", "tr", "it", "pt"];
  if (fs.existsSync(langDir)) {
    try {
      const files = fs.readdirSync(langDir).filter(f => f.endsWith(".json")).map(f => f.replace(".json", ""));
      if (files.length) languages = files;
    } catch (_) {}
  }
  const CORE = ["A1A2", "B1B2", "C1C2", "G"];
  const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "G"];

  if (fs.existsSync(contentDir)) {
    for (const lang of languages) {
      const merged = {};
      for (const core of CORE) {
        const fp = path.join(contentDir, `${lang}-${core}.json`);
        if (fs.existsSync(fp)) {
          try {
            Object.assign(merged, JSON.parse(fs.readFileSync(fp, "utf8")));
          } catch (_) {}
        }
      }

      // Ek ve parça dosyaları
      for (const sfx of ["P", "E"]) {
        const fp = path.join(contentDir, `${lang}-${sfx}.json`);
        if (fs.existsSync(fp)) {
          try {
            const d = JSON.parse(fs.readFileSync(fp, "utf8"));
            if (sfx === "E") {
              for (const [lv, us] of Object.entries(d)) {
                if (!merged[lv]) merged[lv] = [];
                merged[lv].push(...us);
              }
            } else {
              Object.assign(merged, d);
            }
          } catch (_) {}
        }
      }

      // Okuma dosyaları (R)
      const rfp = path.join(contentDir, `${lang}-R.json`);
      if (fs.existsSync(rfp)) {
        try {
          const rd = JSON.parse(fs.readFileSync(rfp, "utf8"));
          Object.keys(rd).forEach(k => {
            validKeys.add(k); // örn: 0:0:r, 0:0:l
            validKeys.add(`${lang}:${k}`);
          });
        } catch (_) {}
      }

      // Seviye ve ünite dersleri
      for (const lv of LEVELS) {
        const units = merged[lv] || [];
        units.forEach((u, ui) => {
          if (Array.isArray(u.lessons)) {
            u.lessons.forEach((_, l) => {
              validKeys.add(`${lv}:${ui}:${l}`);
              validKeys.add(`${lang}:${lv}:${ui}:${l}`);
            });
          }
          // Pratik / parçalar
          validKeys.add(`${lv}:${ui}:p`);
          validKeys.add(`${lang}:${lv}:${ui}:p`);
        });
      }
    }
  }

  function isValidLessonKey(key) {
    if (typeof key !== "string") return false;
    const clean = key.trim();
    if (!clean || clean.length > 64) return false;
    return validKeys.has(clean);
  }

  function getLessonBaseXP(key) {
    if (typeof key !== "string") return 10;
    if (key.endsWith(":p")) return 10; // Pratik
    if (key.includes(":r") || key.includes(":l")) return 15; // Okuma
    return 20; // Standart yeni ders
  }

  return {
    validKeys,
    isValidLessonKey,
    getLessonBaseXP
  };
}

module.exports = { loadCurriculum };

