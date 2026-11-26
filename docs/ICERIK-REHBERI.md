# Cümle Cümle — İçerik Rehberi

> Bu belge yeni ders içeriği eklemek isteyen katkıcılar için rehberdir.

---

## 1. JSON Biçimi

Tüm içerik `app/content/` klasöründe dil-bölüm çiftlerine göre dosyalanır:

| Dosya | Açıklama |
|---|---|
| `en-A1A2.json` | A1 ve A2 seviyeleri (İngilizce) |
| `en-B1B2.json` | B1 ve B2 seviyeleri |
| `en-C1C2.json` | C1 ve C2 seviyeleri |
| `en-G.json` | Günlük kalıplar (seviye dışı) |
| `en-P.json` | Yapı taşları (isteğe bağlı) |
| `en-R.json` | Okuma/dinleme pasajları (isteğe bağlı) |
| `en-E.json` | Ek üniteler (isteğe bağlı genişleme) |

Yeni dil için `ru-*.json` → `xx-*.json` şeklinde kopyala; `languages/xx.json` manifest dosyasını da oluştur.

---

## 2. Seviye Dosyası Yapısı (A1A2, B1B2, C1C2)

```json
{
  "A1": [
    {
      "title": "Ünite Başlığı",
      "lessons": [
        [
          ["Öğrenilen cümle", "Türkçe çeviri", "not (opsiyonel)", "okunuş (opsiyonel)"],
          ["Another sentence", "Başka bir cümle", "", ""]
        ],
        [
          ["İkinci ders cümlesi", "Türkçesi", "", ""]
        ]
      ]
    }
  ],
  "A2": [ ... ]
}
```

**Zorunlu alanlar:** `t` (orijinal cümle), `tr` (Türkçe çeviri)  
**İsteğe bağlı:** `note` (kısa not/açıklama), `rom` (okunuş — Rusça için Latince okunuş)

---

## 3. Günlük Kalıplar (G.json)

```json
{
  "G": [
    {
      "title": "Havaalanında",
      "lessons": [
        [
          ["My flight is delayed.", "Uçuşum gecikti.", "", ""],
          ["Where is gate B12?", "B12 kapısı nerede?", "", ""]
        ]
      ]
    }
  ]
}
```

---

## 4. Kalite Kuralları

| Kural | Açıklama |
|---|---|
| **Gerçek cümle** | Kelime listesi değil, tam cümle olmalı |
| **Uzunluk** | 3–15 kelime arası ideal; tek sözcük kabul edilmez |
| **Çeviri doğruluğu** | Türkçe çeviri doğal ve akıcı olmalı |
| **Tekrar yok** | Aynı cümle aynı dil içinde tekrar edemez |
| **Boş alan yok** | `t` veya `tr` boş olamaz |
| **Okunuş (rom)** | Rusça için zorunlu; İngilizce için boş bırak (`""`) |

---

## 5. Doğrulama Betiği

İçerik dosyalarını kontrol etmek için:

```bash
node app/scripts/validate-content.js
```

Betik şunları kontrol eder:
- Tekrar eden cümleler (aynı dil içinde)
- Boş `t` veya `tr` alanları
- 2 kelimeden kısa cümleler
- Eksik Rusça okunuş alanı

---

## 6. Test Etme

Yeni içerik ekledikten sonra:

```bash
node app/build.js              # Derleme
node app/test-content.js       # İçerik yapı testi
node app/scripts/validate-content.js  # Kalite kontrolü
```

---

## 7. Yeni Dil Ekleme Adımları

1. `app/languages/xx.json` manifest dosyasını oluştur (en/ru.json'ı şablon al)
2. `app/content/xx-A1A2.json`, `xx-B1B2.json`, `xx-C1C2.json`, `xx-G.json` dosyalarını oluştur
3. `node app/build.js` ile derle — hata yoksa yeni dil otomatik tanınır
4. `node app/test-content.js` ile içerik testlerini çalıştır

---

> **Not:** Mevcut İngilizce ve Rusça içerikler (448 cümle/dil) referans kalitededir. Yeni cümleler eklerken bu örnekleri takip et.

