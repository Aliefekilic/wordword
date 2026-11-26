const { spawn, execFileSync } = require('child_process');
const electron = require('electron');
const path = require('path');
const fs = require('fs');

console.log('=== 1. Adım: Sohbet Motoru ve Senaryo Testleri ===');
execFileSync(process.execPath, [path.join(__dirname, 'test-chat-engine.js')], { stdio: 'inherit', cwd: __dirname });

console.log('\n=== 2. Adım: İçerik ve Veri Doğrulama Testleri ===');
execFileSync(process.execPath, [path.join(__dirname, 'test-content.js')], { stdio: 'inherit', cwd: __dirname });

console.log('\n=== 3. Adım: Çok Dilli Mimari ve Kurulum Testleri (i18n) ===');
execFileSync(process.execPath, [path.join(__dirname, 'test-multilingual.js')], { stdio: 'inherit', cwd: __dirname });

console.log('\n=== 4. Adım: Electron Güvenlik ve GUI Entegrasyon Testi ===');
const env = { ...process.env };
for (const k of Object.keys(env)) {
  if (k.toUpperCase() === 'ELECTRON_RUN_AS_NODE') {
    delete env[k];
  }
}

const resultFile = path.join(__dirname, 'test-results.json');
// Önceki çalıştırmadan kalan rapor, yeni test başarısızken başarı gibi okunmamalı.
try { fs.rmSync(resultFile, { force: true }); } catch (e) {}

console.log('Electron yolu:', electron);
const testArgs = ['.', '--test', '--headless', '--no-sandbox'];
const child = spawn(electron, testArgs, {
  cwd: __dirname,
  stdio: 'inherit',
  env: env
});

child.on('close', code => {
  console.log('Electron çıkış kodu:', code);
  if (fs.existsSync(resultFile)) {
    const report = JSON.parse(fs.readFileSync(resultFile, 'utf8'));
    console.log('Test Raporu:');
    console.log(JSON.stringify(report, null, 2));
    process.exit(code);
  } else {
    console.error('Hata: test-results.json üretilmedi.');
    process.exit(1);
  }
});
