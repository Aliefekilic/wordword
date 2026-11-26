# Legacy / Eski Dosyalar

Bu klasördeki dosyalar artık aktif olarak kullanılmamaktadır. Silinmek yerine referans amacıyla burada saklanmaktadır.

## Dosyalar

| Dosya | Açıklama | Neden Kaldırıldı |
|---|---|---|
| `build.py` | Eski Python build betiği | `build.js` (Node.js) ile değiştirildi. Artık `src/app.js` tek dosyası yerine modüler `MODULE_ORDER` dizisi kullanılıyor. |
| `firestore.rules` | Firestore güvenlik kuralları | Backend tamamen SQLite + Node.js sunucusuna taşındı. Firebase Firestore artık kullanılmıyor. |
| `rules-test/` | Firestore kurallarına ait testler | Firestore kaldırıldığı için testler de geçersiz oldu. |

## Neden Silmiyoruz?

- Referans ve tarihsel amaçla saklanıyor.
- `git blame` ve önceki tasarım kararlarını anlama açısından faydalı olabilir.

## Aktif Dosyalar (Silinmemeli)

Aşağıdaki dosyalar Electron geliştirme/test ortamı için hâlâ gereklidir:
- `main.js` — Electron ana işlemi
- `preload.js` — Electron güvenli bağlantı katmanı
- `start.js` — Electron başlatıcı
- `test-electron-security.js` — Electron güvenlik testleri

**Not:** Bu dosyalar mobil (Capacitor) sürümde kullanılmayacaktır.

