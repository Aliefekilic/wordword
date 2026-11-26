"use strict";

const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('--- TEST BAŞLANGICI: İçerik Veri Doğrulama ---');

let passed = 0;
let total = 0;

function assert(condition, desc) {
  total++;
  if (condition) {
    console.log(`✅ [PASS] ${desc}`);
    passed++;
  } else {
    console.error(`❌ [FAIL] ${desc}`);
  }
}

// 1. Bundle ve derlenmiş index.html kontrolü
const bundlePath = path.join(__dirname, 'src/bundle.js');
assert(fs.existsSync(bundlePath), 'src/bundle.js dosyası mevcut');

const bundleCode = fs.readFileSync(bundlePath, 'utf8');

// 2. Simüle edilmiş tarayıcı ortamında bundle'ı çalıştır
const createMockEl = () => ({
  replaceChildren: () => {},
  append: () => {},
  appendChild: () => {},
  classList: { add: () => {}, remove: () => {}, toggle: () => {} },
  style: {},
  setAttribute: () => {},
  addEventListener: () => {},
  querySelectorAll: () => []
});

const sandbox = {
  document: {
    addEventListener: () => {},
    documentElement: {
      dataset: {},
      setAttribute: () => {},
      classList: { add: () => {}, remove: () => {}, toggle: () => {} }
    },
    title: '',
    getElementById: () => createMockEl(),
    querySelector: () => createMockEl(),
    querySelectorAll: () => [],
    createElement: () => createMockEl(),
    createTextNode: (t) => ({ textContent: t })
  },
  window: {},
  globalThis: {},
  localStorage: { getItem: () => null, setItem: () => null },
  console: console,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

try {
  vm.runInNewContext(bundleCode, sandbox);
  assert(true, 'Bundle hatasız şekilde yürütüldü');
} catch (e) {
  assert(false, 'Bundle yürütme hatası: ' + e.message);
}

// 3. hasContent ve dataset.contentLoaded doğrulaması
assert(sandbox.document.documentElement.dataset.contentLoaded === "true", 'document.documentElement.dataset.contentLoaded === "true" (Yanlış negatif giderildi)');

// 4. __getContentStats API kontrolü
assert(typeof sandbox.__getContentStats === 'function', '__getContentStats API erişilebilir');
const stats = typeof sandbox.__getContentStats === 'function' ? sandbox.__getContentStats() : null;

if (stats) {
  assert(stats.hasContent === true, 'stats.hasContent === true');
  assert(stats.languages.includes('en') && stats.languages.includes('ru'), 'İngilizce ve Rusça dilleri yüklü');

  // İngilizce seviye ve ünite kontrolü
  assert(stats.en.levels.includes('A1') && stats.en.levels.includes('C2'), 'İngilizce A1–C2 seviyeleri mevcut');
  assert(stats.en.totalUnits >= 50, `İngilizce müfredat üniteleri tam yüklendi (${stats.en.totalUnits} ünite)`);

  // Rusça seviye ve ünite kontrolü
  assert(stats.ru.levels.includes('A1') && stats.ru.levels.includes('C2'), 'Rusça A1–C2 seviyeleri mevcut');
  assert(stats.ru.totalUnits >= 50, `Rusça müfredat üniteleri tam yüklendi (${stats.ru.totalUnits} ünite)`);
}

// 5. Bağımsız JSON kaynak dosyalarının doğrudan kontrolü
const base = path.join(__dirname, 'content');
for (const lang of ['en', 'ru']) {
  for (const sfx of ['A1A2', 'B1B2', 'C1C2', 'G', 'R', 'E']) {
    const file = path.join(base, `${lang}-${sfx}.json`);
    assert(fs.existsSync(file), `${lang.toUpperCase()} ${sfx} JSON dosyası mevcut`);
    try {
      const data = JSON.parse(fs.readFileSync(file, 'utf8'));
      assert(Object.keys(data).length > 0, `${lang.toUpperCase()} ${sfx} veri içeriyor`);
    } catch (e) {
      assert(false, `${lang.toUpperCase()} ${sfx} geçerli JSON: ` + e.message);
    }
  }
}

console.log(`\n--- TEST SONUCU: ${passed} / ${total} içerik testi başarılı ---`);
if (passed === total) {
  process.exit(0);
} else {
  process.exit(1);
}
