# Cümle Cümle

**Cümle Cümle**, ezber yerine gerçek cümleler üzerinden adım adım dil öğreten; masaüstü (Electron), web ve mobil (Capacitor Android) platformlarını destekleyen çok dilli bir dil öğrenme uygulamasıdır.

---

## Ekran Görüntüleri

| Öğrenme Yolu & Günlük Seri | Okuma ve Dinleme | Ayarlar & Kişiselleştirme |
| :---: | :---: | :---: |
| <img src="docs/images/screen-home.png" alt="Öğrenme Yolu ve Günlük Seri" width="260" /> | <img src="docs/images/screen-reading.png" alt="Okuma ve Dinleme" width="260" /> | <img src="docs/images/screen-settings.png" alt="Ayarlar ve Dil Seçenekleri" width="260" /> |

---

## Öne Çıkan Özellikler

- **Cümle Temelli Müfredat (A1–C2 + Günlük Kalıplar):** Seviye belirleme testi, ünite bazlı dersler ve gerçek hayattan günlük konuşma kalıpları.
- **Çok Dilli Arayüz (7 Dil + RTL):** Türkçe, İngilizce, Almanca, İspanyolca, Fransızca, Rusça ve Arapça (sağdan sola / RTL desteği dahil) arasında anında geçiş.
- **Okuma, Dinleme ve Konuşma Egzersizleri:** Metin okuma (TTS), yavaş/normal/hızlı dinleme hızı, konuşma tanıma tabanlı telaffuz kontrolü.
- **Aralıklı Tekrar (SRS) ve Hata Defteri:** Öğrenilen cümleleri akıllı tekrar döngüsüyle pekiştirme.
- **Sosyal Sistem & Haftalık Lig:** Arkadaş ekleme, birebir mesajlaşma, canlı profil istatistikleri ve haftalık XP liderlik tablosu.
- **AI Sohbet Pratiği:** Yerel senaryo tabanlı pratik modu ve isteğe bağlı gerçek yapay zekâ sohbet desteği.
- **Sentezlenmiş Ses Efektleri:** Web Audio API ile üretilen düşük gecikmeli doğru/yanlış cevap sesleri ve ayarlardan aç/kapa kontrolü.

---

## Proje Yapısı

```text
.
├── docs/
│   └── images/              # README ekran görüntüleri
└── app/
    ├── src/                 # İstemci modülleri (core, views, chat)
    ├── locales/             # 7 dil için arayüz çeviri dosyaları (tr, en, de, es, fr, ru, ar)
    ├── content/             # Seviye bazlı ders ve okuma içerikleri
    ├── languages/           # Öğrenilen dil tanımları
    ├── scripts/             # Derleme ve temiz paketleme (package-clean.js)
    ├── server/              # Node.js + SQLite (node:sqlite) backend sunucusu
    ├── build.js             # Tek dosya HTML/uygulama derleyicisi
    └── main.js              # Electron masaüstü giriş noktası
```

---

## Kurulum ve Çalıştırma

### 1. Gereksinimler
- **Node.js** `>= 22.13`
- **npm**

### 2. İstemciyi Derleme ve Başlatma
```bash
cd app
npm install
npm run build
npm start
```

### 3. Backend Sunucusunu Başlatma
```bash
cd app/server
cp .env.example .env
```

`.env` dosyasında en azından `FIREBASE_PROJECT_ID` ve üretim ortamında `CUMLE_DB_FILE` değerlerini tanımlayın:
```bash
# Geliştirme (varsayılan olarak proje dışında ~/.cumle-dev/dev.db kullanır)
npm start

# Üretim (CUMLE_DB_FILE zorunludur)
NODE_ENV=production CUMLE_DB_FILE=/data/cumle.db npm start
```

---

## Testler ve Dağıtım

```bash
# Çok dilli arayüz (i18n) testleri
cd app
npm run test:i18n

# Sunucu testleri (izole :memory: ve geçici dizin kullanır)
npm run test:server

# Veritabanı ve .env dosyaları hariç temiz dağıtım ZIP'i oluşturma
npm run package:clean
```

