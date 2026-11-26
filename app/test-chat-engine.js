"use strict";

const fs = require('fs');
const path = require('path');

// Simulate minimal environment
global.S = { lang: 'en', correctionEnabled: true };
global.DATA = {
  en: { name: 'İngilizce' },
  ru: { name: 'Rusça' }
};

global.CHATDATA = {};
global.LANGUAGES = {};
const vm = require('vm');

// Load scenarios and engine in global context
const scenariosCode = fs.readFileSync(path.join(__dirname, 'src/chat/chat-scenarios.js'), 'utf8');
const engineCode = fs.readFileSync(path.join(__dirname, 'src/chat/chat-engine.js'), 'utf8');

vm.runInThisContext(scenariosCode);
vm.runInThisContext(engineCode);

console.log('--- TEST BAŞLANGICI: Yerel Sohbet Motoru ---');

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

// 1. Senaryolar yüklendi mi?
assert(Array.isArray(CHAT_SCENARIOS) && CHAT_SCENARIOS.length >= 3, 'En az 3 senaryo tanımlı');

// 2. EN Kendini Tanıt Senaryosu Testi
const startEn = ChatProvider.startScenario('intro', 'en');
assert(startEn && startEn.includes('What\'s your name?'), 'İngilizce intro senaryosu ilk mesajı doğru');

// Step 1: İsim ver
const r1 = LocalChatEngine.processMessage('My name is Alex', 'en');
assert(r1.includes('Nice to meet you, Alex!'), 'Kullanıcı adı çıkartıldı ve selam verildi: ' + r1.split('\n')[0]);
assert(r1.includes('Where are you from?'), 'Köken sorusu yöneltildi');

// Step 2: Anlaşılmayan mesaj -> Fallback testi
const fallbackTest = LocalChatEngine.processMessage('xyzblabla123', 'en');
assert(fallbackTest.includes('Where are you from? I couldn\'t understand.'), 'Anlaşılmayan mesaja fallback ve yeniden ifade ricası verildi');

// Step 3: Nereli olduğunu söyle
const r2 = LocalChatEngine.processMessage('I am from Turkey', 'en');
assert(r2.includes('Turkey') && r2.includes('What do you do?'), 'Ülke anlaşıldı ve meslek soruldu');

// Step 4: Meslek söyle
const r3 = LocalChatEngine.processMessage('I am a software developer', 'en');
assert(r3.includes('That sounds very interesting!') && r3.includes('You did a great job today!'), 'Meslek anlaşıldı ve senaryo tamamlandı');

// 3. RU Kendini Tanıt Senaryosu Testi
ChatProvider.startScenario('intro', 'ru');
const ru1 = LocalChatEngine.processMessage('Меня зовут Дмитрий', 'ru');
assert(ru1.includes('Дмитрий') && ru1.includes('Откуда ты?'), 'Rusça isim tanındı ve nerelisin soruldu');

const ru2 = LocalChatEngine.processMessage('Я из Турции', 'ru');
assert(ru2.includes('Прекрасно!') && ru2.includes('кем ты работаешь?'), 'Rusça ülke anlaşıldı ve meslek soruldu');

const ruIrrelevant = LocalChatEngine.processMessage('Я люблю музыку', 'ru');
assert(ruIrrelevant.includes('Кем ты работаешь?') && LocalChatEngine.currentNodeId === 'ask_occupation', 'Rusça meslek sorusunda ilgisiz cevap reddedildi ve senaryo aynı adımda kaldı');

// Rusça meslek soruları detaylı doğrulama matrisi
const testRuOccupationMatrix = [
  { input: 'Я люблю музыку', expectedPass: false, desc: 'Rusça meslek: "Я люблю музыку" reddedildi' },
  { input: 'Я из Турции', expectedPass: false, desc: 'Rusça meslek: "Я из Турции" reddedildi' },
  { input: 'Я', expectedPass: false, desc: 'Rusça meslek: tek başına "Я" reddedildi' },
  { input: 'я', expectedPass: false, desc: 'Rusça meslek: tek başına "я" reddedildi' },
  { input: 'Я студент', expectedPass: true, desc: 'Rusça meslek: "Я студент" kabul edildi' },
  { input: 'Я инженер', expectedPass: true, desc: 'Rusça meslek: "Я инженер" kabul edildi' },
  { input: 'Я работаю программистом', expectedPass: true, desc: 'Rusça meslek: "Я работаю программистом" kabul edildi' },
  { input: 'Я работаю учителем', expectedPass: true, desc: 'Rusça meslek: "Я работаю учителем" kabul edildi' },
  { input: 'я учительница', expectedPass: true, desc: 'Rusça meslek: "я учительница" kabul edildi' },
  { input: 'Я работаю учительницей', expectedPass: true, desc: 'Rusça meslek: "Я работаю учительницей" kabul edildi' },
  { input: 'I am an engineer', expectedPass: true, desc: 'Rusça meslek: İngilizce cevap "I am an engineer" kabul edildi' },
  { input: 'Mühendisim', expectedPass: true, desc: 'Rusça meslek: Türkçe cevap "Mühendisim" kabul edildi' }
];

for (const tc of testRuOccupationMatrix) {
  ChatProvider.startScenario('intro', 'ru');
  LocalChatEngine.processMessage('Дмитрий', 'ru');
  LocalChatEngine.processMessage('Я из Турции', 'ru');
  const res = LocalChatEngine.processMessage(tc.input, 'ru');
  if (tc.expectedPass) {
    assert(res.includes('Очень интересно!') && LocalChatEngine.currentNodeId === null, tc.desc);
  } else {
    assert(res.includes('Кем ты работаешь?') && LocalChatEngine.currentNodeId === 'ask_occupation', tc.desc);
  }
}

ChatProvider.startScenario('intro', 'ru');
LocalChatEngine.processMessage('Дмитрий', 'ru');
LocalChatEngine.processMessage('Я из Турции', 'ru');
const ruOccupation = LocalChatEngine.processMessage('Я студент', 'ru');
assert(ruOccupation.includes('Очень интересно!') && ruOccupation.includes('Молодец!'), 'Rusça geçerli meslek cevabı senaryoyu tamamladı');

// 4. Kafede Sipariş Senaryosu Testi
ChatProvider.startScenario('cafe', 'en');
const c1 = LocalChatEngine.processMessage('I want a coffee, please', 'en');
assert(c1.includes('small, medium, or large?'), 'Kahve siparişi anlaşıldı, boyut soruldu');

const c2 = LocalChatEngine.processMessage('Large, please', 'en');
assert(c2.includes('croissant or cake?'), 'Boyut anlaşıldı, yiyecek soruldu');

const c3 = LocalChatEngine.processMessage('A croissant, please', 'en');
assert(c3.includes('5 dollars') && c3.includes('cash or card?'), 'Yiyecek anlaşıldı, ödeme türü soruldu');

const c4 = LocalChatEngine.processMessage('Card, please', 'en');
assert(c4.includes('Here is your order') && c4.includes('Have a wonderful day!'), 'Ödeme anlaşıldı ve sipariş teslim edildi');

// 5. Cümle Düzeltme Motoru (Correction Engine) Testi
global.S.correctionEnabled = true;

const fix1 = LocalChatEngine.checkGrammar('I is a student', 'en');
assert(fix1 && fix1.better === 'I am a student', 'Dilbilgisi düzeltmesi: "I is" -> "I am"');

const fix2 = LocalChatEngine.checkGrammar('He have a car', 'en');
assert(fix2 && fix2.better === 'He has a car', 'Dilbilgisi düzeltmesi: "He have" -> "He has"');

const fixRu = LocalChatEngine.checkGrammar('Я есть студент', 'ru');
assert(fixRu && fixRu.better.includes('Я студент'), 'Rusça düzeltme: "Я есть" -> "Я"');

// Düzeltme açıkken mesaj işlemede Düzeltme kartı ekleniyor mu?
const msgWithFix = LocalChatEngine.processMessage('I is from Turkey', 'en');
assert(msgWithFix.includes('Düzeltme: I am from Turkey'), 'Mesaj yanıtına Düzeltme bloğu eklendi');

// Düzeltme kapatıldığında Düzeltme kartı eklenmiyor mu?
global.S.correctionEnabled = false;
const msgWithoutFix = LocalChatEngine.processMessage('I is from Turkey', 'en');
assert(!msgWithoutFix.includes('Düzeltme:'), 'correctionEnabled=false iken Düzeltme bloğu eklenmedi');

// 6. Serbest Sohbet Testi (Senaryo seçilmemişken)
LocalChatEngine.reset();
const freeHi = LocalChatEngine.processMessage('Hello Emma!', 'en');
assert(freeHi.includes('Hello! How can I help you practice English today?'), 'Serbest selamlaşma yanıtı doğru');

const freeHow = LocalChatEngine.processMessage('How are you?', 'en');
assert(freeHow.includes('I\'m doing great, thank you!'), 'Serbest "nasılsın" yanıtı doğru');

console.log(`\n--- TEST SONUCU: ${passed} / ${total} test başarılı ---`);
if (passed === total) {
  process.exit(0);
} else {
  process.exit(1);
}
