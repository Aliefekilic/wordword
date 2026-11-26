# Cümle Cümle — Premium, Güvenlik ve Dinamik Dil: Teslim Raporu

## 0. Başta bilmeniz gereken (analiz bulguları)
Projeyi incelediğimde prompttaki bazı varsayımların koda yansımadığını gördüm. Bunları çalışıyormuş gibi göstermedim:

- **"Firebase" ve "AI" katmanı Claude Artifact çalışma zamanına bağlıydı** (`window.claude.use("db" | "user" | "sample")`). Electron'da bu nesne yok. Projede Firebase SDK'sı, Firebase yapılandırması, giriş/hesap sistemi, ödeme sağlayıcısı ve gerçek bir AI backend'i **yoktu**. `firestore.rules` dosyası vardı ama bağlı bir Firebase projesi yoktu.
- Mevcut "AI" sağlayıcısı Claude'du (artifact `sample`); Premium AI'ı bu yüzden **Anthropic Messages API** (Claude) üzerinden kurdum. Başka sağlayıcı varsaymadım.
- Yıllık fiyat projede **tanımlı değildi** → fiyat uydurmadım. Yıllık plan, fiyat girilene kadar "Fiyat yakında" gösterir ve satın alınamaz.
- Ödeme sağlayıcısı **yoktu** → hiçbiri seçilmedi/uydurulmadı. Satın alma ve webhook uçları "yapılandırılmadı" döner; Premium yalnızca doğrulanmış ödeme olayıyla açılır.
- Mevcut `firestore.rules` içinde `userData/{uid}` kuralı hiç yoktu (varsayılan reddedilir → ilerleme senkronu çalışmazdı) ve `friendships` liste sorgusu kurallarla kanıtlanamıyordu. İkisi de düzeltildi.

## 1. Değiştirilen / eklenen dosyalar
**Yeni:** `server/` (backend + 49 test), `languages/en.json`, `languages/ru.json`, `src/core/premium.js`, `src/views/premium.js`, `rules-test/` (Firestore kural testleri), `test-premium-ui.js`, `test-dynamic-language.js`, `test-electron-security.js`, `app-config.example.json`, `server/.env.example`, bu rapor.
**Değişen:** `build.js`, `main.js`, `preload.js`, `firestore.rules`, `package.json`, `src/head.html`, `src/extra.css`, `src/core/{curriculum,helpers,i18n,progress,state}.js`, `src/chat/{chat-engine,chat-scenarios}.js`, `src/views/{ai-chat,tasks,friends,init,path,profile,lesson-player,exercises}.js`, üç mevcut test dosyasının sahte-DOM/global tanımları (testler silinmedi, beklentiler değişmedi), üretilen `index.html`, `cumle-cumle.html`, `src/bundle.js`.
**Dokunulmadı:** tüm `content/*.json` (İngilizce/Rusça içerik birebir aynı; hash ile doğrulandı), `locales/`. `src/app.js` ve `build.py` eski tek-dosya sürümdür; kullanılmıyor ve **yeni özellikleri içermez** (silmedim).

## 2. Eklenen özellikler
- Premium backend: abonelik, kota, AI vekili, ödeme olay çekirdeği, hız sınırı.
- Premium sayfası (aylık/yıllık, fiyat, hak, durum, satın alma, e-posta ile giriş/kayıt/şifre sıfırlama). Giriş noktaları: Ana ekran, Profil, Ayarlar, Sohbet ekranı (+ ders sonrası kart).
- Sohbet: "Yerel sohbet | Premium AI" seçimi, kalan hak ve yenilenme tarihi, kilit/CTA ekranı, kota bitişi bilgisi. Görevler ve arkadaş cümle kontrolü artık Premium AI kullanır.
- Ders sonrası Premium tanıtımı (sonuç ekranının altında yumuşak kart; "Premium'u incele", "Şimdi değil", "Bir daha gösterme"; sıklık `PROMO_CFG` ile ayarlanır; Ayarlar'dan kapatılabilir).
- Animasyonlar: ikon girişi, sıralı özellik listesi, hafif ışık süpürmesi, buton hover/tıklama, geçişler; yalnızca transform/opacity; `prefers-reduced-motion` ile kapanır.
- Merkezi dil kaydı (`languages/<kod>.json` + `content/<kod>-*.json` + isteğe bağlı `content/<kod>-chat.json`).

## 3. Düzeltilen güvenlik sorunları
- **Mesajlar şifresiz saklanır.** Önceki sürümde ECDH özel anahtarı ve uçtan uca (E2E) şifreleme iddiası bulunuyordu; bu artık geçerli değildir. Mevcut backend mesajları SQLite'ta **düz metin** olarak saklar. Uçtan uca şifreleme **yoktur** ve bu sürümde planlanmamaktadır. Kullanıcılar bu konuda Gizlilik Politikasında bilgilendirilmiştir.
- Electron: tüm izin istekleri reddedilir (medya dahil); `will-navigate` artık `url.includes('index.html')` gibi gevşek değil, birebir kendi dosya URL'sini kontrol eder; IPC gönderen doğrulaması; `openExternal` yalnızca https (+yerel http); CSP (uzaktan betik yok, satır içi betik hash'li); oturum belirteci OS şifrelemesiyle (`safeStorage`), şifreleme yoksa hiç saklanmaz. `contextIsolation`/`sandbox` korundu.
- AI anahtarı yalnızca sunucu ortamında; istemci sistem istemi gönderemez (sunucu kurar); ücretsiz kullanıcı yolunda `ENV.sample` dahil hiçbir AI çağrısı kalmadı.

## 4. Premium mantığı
- Ücretsiz: yerel JS motoru, sınırsız, ağ yok. Premium AI yoluna girmeye çalışırsa istemci ağ çağrısı yapmaz, sunucu ayrıca 402 döner.
- Karar sunucudadır: Firebase ID token (RS256, Google sertifikalarıyla) → uid → SQLite'taki abonelik. İstemci kotayı/aboneliği değiştirebilecek uç yoktur.
- Aylık: dönem başına 1.000. Yıllık: her abonelik ayında 1.500; pencereler başlangıç tarihinden hesaplanır (ay sonu kayması yok), devir yok, yenilenmede sıfırlanır.
- Hak, istek başında atomik ayrılır (`requestId` ile aynı istek iki kez sayılmaz); AI başarısız olursa iade edilir (çift iade yok); çökme sonrası takılı ayırmalar 5 dk'da iade edilir. AI yapılandırılmamışsa hak hiç ayrılmaz.
- Ödeme olayları idempotent; aktif abonelik varken "yenileme" olmayan ödeme ikinci abonelik açmaz; iptal dönem sonuna kadar erişim bırakır; iade/itiraz erişimi hemen keser.
- AI hatalarında kontrollü yeniden deneme: 429/5xx/ağ/zaman aşımında en çok 2 deneme, üstel bekleme; 401/403/400 denenmez.

## 5–7. Test sonuçları (bu ortamda gerçekten çalıştırılanlar)
| Paket | Sonuç |
|---|---|
| Sohbet motoru (mevcut) | 34/34 |
| İçerik (mevcut) | 34/34 |
| i18n (mevcut) | 42/42 |
| Electron başlatma testi (`run-test.js`, xvfb) | Açıldı, 0 hata; contextIsolation=true, nodeIntegration=false, sandbox=true |
| Backend (store, auth, ai, api) | 49/49 |
| Premium arayüz uçtan uca (gerçek sunucu kodu + Chromium) | 34/34 |
| Dinamik dil (3. dil ekleme) | 9/9 |
| Electron güvenlik yüzeyi (gerçek Electron) | 9/9 |

Kapsanan başlıca maddeler: ücretsiz sınırsız yerel sohbet ve **sıfır** `/api/ai/chat` isteği; 1.000 / 1.500 hak; sayaç; yenilemede sıfırlanma; kota dolunca engel + yenilenme tarihi; ders sonrası tanıtım ve kapatma; tüm giriş noktaları; sahte/imzasız token ve webhook reddi; mobil genişlikte (420 px) görsel kontrol; reduced-motion.

## 8. BAŞARISIZ / ÇALIŞTIRILAMAYAN testler (dürüstçe)
- **Firestore Emulator ile kural testleri ÇALIŞTIRILAMADI.** Emülatör JAR'ı `storage.googleapis.com`'dan iniyor ve bu ortamın ağ izin listesi bunu engelledi. Testler yazıldı (`rules-test/rules.test.js`, 14 senaryo) ama **hiç koşmadı**; kurallar elle gözden geçirildi (iki hata bulunup düzeltildi) fakat emülatörde doğrulanmadı. Dağıtımdan önce `npm --prefix rules-test install && npm run test:rules` çalıştırın. Başarısız olan test çıkarsa kurallarda düzeltme gerekir.
- **Gerçek Anthropic çağrısı test edilmedi** (anahtar yok). İstek/yanıt biçimi ve yeniden deneme mantığı sahte HTTP ile test edildi; canlı yanıt biçimi ve model adları (`claude-sonnet-5-5`, `claude-haiku-5-5`) sizin anahtarınızla doğrulanmalı.
- **Gerçek Firebase Auth çağrıları test edilmedi.** İstemci tarafı REST uçları yakalanıp sahte token ile test edildi; sunucu token doğrulaması gerçek X.509 sertifikalı anahtarlarla test edildi, ama Google'ın canlı sertifika uç noktasıyla denenmedi.
- **Gerçek ödeme akışı yok/test edilemez** (sağlayıcı yok). Yalnızca olay çekirdeği ve imza-doğrulamalı webhook yolu, sahte sağlayıcıyla test edildi.
- Electron mikrofon testi zayıf: ortamda mikrofon aygıtı olmadığı için hata türü izinden değil aygıt yokluğundan da gelebilir. İzin reddi `main.js` kodundadır (`setPermissionRequestHandler`/`CheckHandler`) ama bu testle ayrıştırılamadı. Konum reddi doğrulandı.
- Windows'ta (hedef platform) çalıştırma denenmedi; testler Linux + xvfb'de koştu. `safeStorage` Windows'ta DPAPI kullanır, burada denenmedi.
- Mağaza (Microsoft Store) kuralları kod düzeyinde test edilemez; aşağıya bakın.

## 9. Sizin yapmanız gerekenler
1. **Firebase projesi** açın; Authentication'da *E-posta/Şifre*'yi etkinleştirin; `firestore.rules` dosyasını dağıtın; önce emülatör testlerini koşun.
2. **Sunucu**: Node ≥ 22.5 olan bir yerde `server/` çalıştırın (HTTPS arkasında). Ortam: `FIREBASE_PROJECT_ID`, `ANTHROPIC_API_KEY` (bkz. `server/.env.example`). SQLite dosyası kalıcı bir diskte olmalı ve yedeklenmeli. Tek örnek (instance) varsayımıyla tasarlandı; çoklu örnek için veritabanını Postgres'e taşımak gerekir.
3. **İstemci yapılandırması**: `app-config.example.json` → `app-config.json` (uygulama klasörü veya kullanıcı verisi klasörü) ya da `CUMLE_BACKEND_URL` ve `FIREBASE_WEB_API_KEY` ortam değişkenleri. Yalnızca sunucu adresi ve herkese açık Firebase web anahtarı gerekir.
4. **Ödeme sağlayıcısı seçin** ve `server/lib/payments.js` başındaki sözleşmeyi uygulayan bir adaptör yazın (`createCheckout`, `verifyWebhook` (imza doğrulamalı), `cancel`). Türkiye'de TL tahsilat ve abonelik için yerel sağlayıcılar (ör. iyzico, PayTR) veya Paddle/Stripe gibi seçenekleri kendi koşullarınızla değerlendirin; seçim ve sözleşme sizin kararınız. **Microsoft Store/Google Play/App Store'da dağıtırsanız dijital abonelik için mağazanın kendi uygulama içi satın alma sistemi gerekebilir**; kuralları dağıtım kanalınıza göre kontrol edin. Doğrudan (Store dışı) Windows kurulumunda web ödeme sayfası sistem tarayıcısında açılır (şu an bu akış hazır).
5. **Yıllık fiyatı** belirleyip `CUMLE_YEARLY_PRICE_TRY` ile verin; ödeme sağlayıcınızda aynı tutarı tanımlayın.
6. Yasal metinler: Gizlilik/KVKK aydınlatma, mesafeli satış ve cayma/iptal koşulları, kullanım şartları. Premium sayfasında henüz bu bağlantılar yok.
7. Dağıtımdan sonra `firestore.rules` içindeki "3b" (eski özel anahtar silme) bloğunu, tüm kullanıcılar göç edince kaldırın.
8. `npm install` sonrası arayüz testleri için `npx playwright install chromium`.

## 10. Hâlâ eksik / bilinen sınırlar
- Ödeme adaptörü yok (bilinçli); Premium şu an yalnızca ödeme olayı gelince açılır. Yerel denemeler için `server/scripts/dev-grant.js` (yalnızca DB dosyasına erişimle çalışır, sunucudan erişilemez).
- Arkadaş mesajlaşması için özel anahtar cihaza özeldir: **yeni cihazda yeni anahtar üretilir, eski mesajlar orada okunamaz** (parola ile yedek/çoklu cihaz anahtar yönetimi eklenmedi). Arkadaşlık/mesajlaşma Firebase SDK'sına taşınmadı: bu özellikler hâlâ Artifact çalışma zamanındaki `db` nesnesine bağlı; **Electron'da arkadaşlık çalışmıyordu ve hâlâ çalışmıyor** (Firebase SDK + giriş entegrasyonu gerekir). Güvenlik düzeltmeleri bu yüzden gerçek Firebase'e karşı denenemedi.
- Premium AI akışsız (streaming yok): yanıt tamamen gelince görünür. Premium yanıtı beklerken iptal edilemez (sunucu isteği işler).
- İstemci iptal/yenileme ekranı yok (abonelik iptali ödeme sağlayıcısı tarafında yönetilir; `/api/subscription/cancel` uç noktası adaptöre bağlı).
- Premium arayüz metinleri Türkçe sabit yazıldı (uygulamanın birçok ekranı gibi); locales sistemine taşınmadı.
- Yeni dil: yerel sohbet için dil başına senaryo/serbest sohbet içeriği yoksa serbest sohbet dürüst bir "içerik yok" notu döner; dilbilgisi denetimi yalnızca en/ru için var. Sesli telaffuz (SpeechRecognition) Electron'da zaten çalışmadığından Electron'da sunulmuyor.
- `?cctest=1` yalnızca otomatik testler içindir (Electron `loadFile` ile etkin olmaz).
