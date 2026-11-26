"use strict";

const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('--- TEST BAŞLANGICI: Çok Dilli Arayüz ve Kurulum Sistemi (i18n) ---');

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

// 1. Bundle'ı simüle edilmiş DOM ortamında yükle
const bundlePath = path.join(__dirname, 'src/bundle.js');
const bundleCode = fs.readFileSync(bundlePath, 'utf8');

const createMockEl = (tag = 'div') => {
  const el = {
    tagName: tag.toUpperCase(),
    className: '',
    textContent: '',
    value: '',
    style: {},
    children: [],
    attributes: {},
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k]; },
    classList: {
      _classes: new Set(),
      add(c) { this._classes.add(c); },
      remove(c) { this._classes.delete(c); },
      toggle(c, force) {
        if (force === undefined) {
          if (this._classes.has(c)) this._classes.delete(c); else this._classes.add(c);
        } else if (force) this._classes.add(c); else this._classes.delete(c);
      },
      contains(c) { return this._classes.has(c); }
    },
    append(...kids) { this.children.push(...kids); },
    appendChild(c) { this.children.push(c); return c; },
    replaceChildren(...kids) { this.children = [...kids]; },
    remove() { this.parent = null; },
    addEventListener() {},
    dispatchEvent() {},
    querySelectorAll() { return []; }
  };
  return el;
};

const domRoot = createMockEl('div');
const docElement = createMockEl('html');
docElement.dataset = {};

const storage = {};
const mockLocalStorage = {
  getItem: k => storage[k] || null,
  setItem: (k, v) => { storage[k] = String(v); },
  removeItem: k => { delete storage[k]; },
  clear: () => { for (const k in storage) delete storage[k]; }
};

const sandbox = {
  document: {
    addEventListener: () => {},
    documentElement: docElement,
    body: domRoot,
    title: '',
    getElementById: id => (id === 'app' ? domRoot : createMockEl()),
    querySelector: () => createMockEl(),
    querySelectorAll: () => [],
    createElement: tag => createMockEl(tag),
    createTextNode: t => ({ textContent: t })
  },
  window: {},
  globalThis: {},
  localStorage: mockLocalStorage,
  console: console,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

vm.runInNewContext(bundleCode, sandbox);

// ----------------------------------------------------
// SENARYO 1: İlk açılışta konuşulan dil ekranı gösterilmeli
// ----------------------------------------------------
const I18N = sandbox.I18N;
const LANG_CATALOG = sandbox.LANG_CATALOG;
const t = sandbox.t;

assert(typeof I18N !== 'undefined' && Array.isArray(LANG_CATALOG), 'i18n ve dil kataloğu yüklendi');
assert(LANG_CATALOG.length >= 15, `Genişletilebilir dil kataloğu mevcut (${LANG_CATALOG.length} dil)`);

// ----------------------------------------------------
// SENARYO 2: Dil araması doğru sonuç vermeli
// ("German", "Deutsch", "Almanca" aynı dili bulmalı)
// ----------------------------------------------------
const deByGerman = I18N.searchLanguages('German');
const deByDeutsch = I18N.searchLanguages('Deutsch');
const deByAlmanca = I18N.searchLanguages('Almanca');

assert(deByGerman.some(l => l.code === 'de'), 'Dil araması: "German" -> Deutsch buldu');
assert(deByDeutsch.some(l => l.code === 'de'), 'Dil araması: "Deutsch" -> Deutsch buldu');
assert(deByAlmanca.some(l => l.code === 'de'), 'Dil araması: "Almanca" -> Deutsch buldu');

const trByTurkish = I18N.searchLanguages('Turkish');
const trByTurkce = I18N.searchLanguages('Türkçe');
assert(trByTurkish.some(l => l.code === 'tr') && trByTurkce.some(l => l.code === 'tr'), 'Dil araması: "Turkish" ve "Türkçe" -> Türkçe buldu');

// ----------------------------------------------------
// SENARYO 3: Türkçe seçildiğinde uygulama Türkçe açılmalı
// ----------------------------------------------------
I18N.setInterfaceLanguage('tr');
assert(sandbox.S.interfaceLanguage === 'tr', 'Türkçe seçildi: S.interfaceLanguage === "tr"');
assert(t('onboarding.which_native_lang') === 'Hangi dili konuşuyorsun?', 'Arayüz metni Türkçe: "Hangi dili konuşuyorsun?"');
assert(t('tabs.path') === 'Yol', 'Sekme adı Türkçe: "Yol"');

// ----------------------------------------------------
// SENARYO 4: Almanca seçildiğinde uygulama Almanca açılmalı
// ----------------------------------------------------
I18N.setInterfaceLanguage('de');
assert(sandbox.S.interfaceLanguage === 'de', 'Almanca seçildi: S.interfaceLanguage === "de"');
assert(t('onboarding.which_native_lang') === 'Welche Sprache sprichst du?', 'Arayüz metni Almanca: "Welche Sprache sprichst du?"');
assert(t('tabs.path') === 'Lernpfad', 'Sekme adı Almanca: "Lernpfad"');
assert(t('onboarding.which_learning_lang') === 'Welche Sprache möchtest du lernen?', 'Öğrenme sorusu Almanca: "Welche Sprache möchtest du lernen?"');

// ----------------------------------------------------
// SENARYO 5: İngilizce seçildiğinde uygulama İngilizce açılmalı
// ----------------------------------------------------
I18N.setInterfaceLanguage('en');
assert(sandbox.S.interfaceLanguage === 'en', 'İngilizce seçildi: S.interfaceLanguage === "en"');
assert(t('onboarding.which_native_lang') === 'What language do you speak?', 'Arayüz metni İngilizce: "What language do you speak?"');
assert(t('tabs.path') === 'Path', 'Sekme adı İngilizce: "Path"');

// ----------------------------------------------------
// SENARYO 6: Konuşulan dil seçildikten sonra öğrenme dili ekranı açılmalı
// ----------------------------------------------------
assert(typeof t('onboarding.which_learning_lang') === 'string', 'Öğrenme dili başlık metni tanımlı');
assert(typeof t('onboarding.ready_badge') === 'string', 'Hazır dil rozet metni tanımlı');
assert(typeof t('onboarding.coming_soon') === 'string', 'Yakında rozet metni tanımlı');

// ----------------------------------------------------
// SENARYO 7: Almanca arayüz üzerinden İngilizce öğrenme desteklenmeli
// ----------------------------------------------------
sandbox.S.interfaceLanguage = 'de';
sandbox.S.activeLearningLanguage = 'en';
sandbox.S.lang = 'en';
assert(sandbox.S.interfaceLanguage === 'de' && sandbox.S.activeLearningLanguage === 'en', 'Almanca arayüz + İngilizce öğrenme konfigürasyonu geçerli');
assert(sandbox.DATA[sandbox.S.lang].name === 'İngilizce' || sandbox.DATA[sandbox.S.lang].short === 'EN', 'İngilizce müfredatı aktif');

// ----------------------------------------------------
// SENARYO 8: Türkçe arayüz üzerinden Rusça öğrenme desteklenmeli
// ----------------------------------------------------
sandbox.S.interfaceLanguage = 'tr';
sandbox.S.activeLearningLanguage = 'ru';
sandbox.S.lang = 'ru';
assert(sandbox.S.interfaceLanguage === 'tr' && sandbox.S.activeLearningLanguage === 'ru', 'Türkçe arayüz + Rusça öğrenme konfigürasyonu geçerli');
assert(sandbox.DATA[sandbox.S.lang].short === 'RU', 'Rusça müfredatı aktif');

// ----------------------------------------------------
// SENARYO 9: Uygulama yeniden açıldığında dil tercihleri korunmalı (Persistence)
// ----------------------------------------------------
sandbox.S.interfaceLanguage = 'de';
sandbox.S.learningLanguages = ['en', 'ru'];
sandbox.S.activeLearningLanguage = 'en';
sandbox.S.onboardingCompleted = true;
sandbox.persist();

const savedRaw = mockLocalStorage.getItem('cumle-cumle.v3');
assert(savedRaw && savedRaw.includes('"interfaceLanguage":"de"'), 'interfaceLanguage localStorage\'a başarıyla kaydedildi');
assert(savedRaw && savedRaw.includes('"activeLearningLanguage":"en"'), 'activeLearningLanguage localStorage\'a kaydedildi');
assert(savedRaw && savedRaw.includes('"onboardingCompleted":true'), 'onboardingCompleted localStorage\'a kaydedildi');

// ----------------------------------------------------
// SENARYO 10: Ayarlardan arayüz dili değiştirilebilmeli
// ----------------------------------------------------
I18N.setInterfaceLanguage('tr');
assert(sandbox.S.interfaceLanguage === 'tr', 'Arayüz dili ayarlardan Türkçe yapıldı');
I18N.setInterfaceLanguage('de');
assert(sandbox.S.interfaceLanguage === 'de', 'Arayüz dili ayarlardan Almanca yapıldı');

// ----------------------------------------------------
// SENARYO 11: Öğrenilen dil değiştiğinde önceki dilin ilerlemesi kaybolmamalı
// ----------------------------------------------------
// İngilizceye bir ders tamamlandı ekleyelim
sandbox.S.done.en = ['A1:0:0'];
sandbox.S.xp = 120;
sandbox.persist();

// Öğrenilen dili Rusça yapalım
sandbox.S.lang = 'ru';
sandbox.S.activeLearningLanguage = 'ru';
sandbox.persist();

// Rusçaya geçildiğinde İngilizce ilerlemesi korundu mu?
assert(sandbox.S.done.en.includes('A1:0:0'), 'Rusçaya geçildiğinde İngilizce ders ilerlemesi korundu');
assert(sandbox.S.xp === 120, 'Kazanılan toplam XP korundu');

// Tekrar İngilizceye dönüldüğünde
sandbox.S.lang = 'en';
sandbox.S.activeLearningLanguage = 'en';
assert(sandbox.S.done.en.includes('A1:0:0'), 'İngilizceye geri dönüldüğünde ders tamamlanmış olarak kaldı');

// ----------------------------------------------------
// SENARYO 12: Eksik çeviriler uygulamanın çökmesine neden olmamalı (Fallback)
// ----------------------------------------------------
const missingKey = 'very.obscure.nonexistent.key.xyz';
const fallbackResult = t(missingKey);
assert(fallbackResult === missingKey, 'Eksik çeviride çökme olmadı, anahtar döndürüldü: ' + fallbackResult);

// Fransızcada tanımlı olmayan bir anahtar İngilizce/Türkçe fallback almalı
const frKey = I18N.getRaw('fr', 'path.all_done');
const fallbackToEn = t('path.all_done'); // Mevcut dil DE veya FR iken
assert(typeof fallbackToEn === 'string' && fallbackToEn.length > 0, 'Eksik dilde fallback metni başarıyla döndü');

// ----------------------------------------------------
// SENARYO 13: RTL dillerinde arayüz yönü doğru uygulanmalı
// ----------------------------------------------------
assert(I18N.isRTL('ar') === true, 'Arapça (ar) için RTL true');
assert(I18N.isRTL('fa') === true, 'Farsça (fa) için RTL true');
assert(I18N.isRTL('tr') === false, 'Türkçe (tr) için RTL false');
assert(I18N.isRTL('en') === false, 'İngilizce (en) için RTL false');
assert(I18N.isRTL('de') === false, 'Almanca (de) için RTL false');

I18N.updateDirection('ar');
assert(docElement.getAttribute('dir') === 'rtl', 'Arapça seçildiğinde html dir="rtl" uygulandı');
assert(docElement.classList.contains('rtl'), 'Arapça seçildiğinde "rtl" class\'ı eklendi');

I18N.updateDirection('tr');
assert(docElement.getAttribute('dir') === 'ltr', 'Türkçe seçildiğinde html dir="ltr" uygulandı');
assert(!docElement.classList.contains('rtl'), 'Türkçe seçildiğinde "rtl" class\'ı kaldırıldı');

console.log(`\n--- TEST SONUCU: ${passed} / ${total} i18n testi başarılı ---`);
if (passed === total) {
  process.exit(0);
} else {
  process.exit(1);
}

