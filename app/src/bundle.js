(() => {
const CONTENT = {"de":{"A1":[{"title":"Tanışma","lessons":[[["Hallo, ich bin Ali.","Merhaba, ben Ali.","Almancada 'ich bin' (sein fiili) 'ben ...-im' anlamına gelir ve cümle kurmanın temelidir.",""],["Wie heißt du?","Adın ne?","Heißen 'adlandırılmak/adı olmak' fiilidir; 'Wie' soru zamiriyle kullanılır.",""],["Freut mich, Ali.","Tanıştığımıza memnun oldum, Ali.","Freut mich, tanışmada söylenen kısa ve samimi 'memnun oldum' kalıbıdır.",""],["Freut mich auch.","Ben de memnun oldum.","Auch 'de/da' bağlacıdır; cümlenin sonuna ya da fiilden sonraya gelebilir.",""]],[["Woher kommst du?","Nerelisin?","Woher 'nereden' soru kelimesidir; kommen aus kalıbıyla memleket sorulur.",""],["Ich komme aus der Türkei, und du?","Ben Türkiye'denim, ya sen?","Türkiye artikelli (die Türkei) bir ülke olduğu için 'aus der Türkei' denir.",""],["Wie alt bist du?","Kaç yaşındasın?","Almancada yaş sein fiiliyle ve 'Wie alt' (ne kadar yaşlı) kalıbıyla sorulur.",""],["Ich bin achtzehn Jahre alt.","On sekiz yaşındayım.","Yaş söylerken 'Jahre alt' denir; 'Jahre' tek başına bırakılmaz.",""]]]},{"title":"Aile ve arkadaşlar","lessons":[[["Das ist meine Schwester.","Bu benim kız kardeşim.","Das ist 'bu ...-dir' kalıbıdır; dişil isimlerde 'meine' iyelik sıfatı kullanılır.",""],["Ihr Name ist Ayşe.","Onun adı Ayşe.","Ihr, kadın üçüncü şahıs için 'onun' anlamına gelen iyelik sıfatıdır.",""],["Sie ist Studentin.","O bir üniversite öğrencisidir.","Kadın öğrenciler ve meslekler için ismin sonuna '-in' eki getirilir (Studentin).",""],["Sie hat eine große Familie.","Onun büyük bir ailesi var.","Haben fiili 'sahip olmak' demektir; sie hat 'o sahiptir' çekimidir.",""]],[["Er ist mein bester Freund.","O benim en iyi arkadaşımdır.","Bester Freund eril isim için 'en iyi arkadaş' tamlamasıdır.",""],["Sie sind meine Eltern.","Onlar benim ebeveynlerimdir.","Eltern çoğul isimdir ('anne-baba'); 'sie sind' çoğul çekimidir.",""],["Hast du Geschwister?","Hiç kardeşin var mı?","Geschwister hem kız hem erkek kardeşleri kapsayan 'kardeşler' sözcüğüdür.",""],["Nein, aber ich habe zwei Schwestern.","Hayır, ama iki kız kardeşim var.","Aber 'ama/fakat' bağlacıdır; zwei 'iki' sayısıdır.",""]]]},{"title":"Kafede ve restoranda","lessons":[[["Hallo, einen Tisch für zwei, bitte.","Merhaba, iki kişilik bir masa lütfen.","Für zwei 'iki kişi için' demektir; bitte 'lütfen' anlamındadır.",""],["Hier ist die Speisekarte.","İşte menü.","Hier ist 'işte burada' anlamına gelen gösterme kalıbıdır.",""],["Ich hätte gerne einen Kaffee, bitte.","Bir kahve rica ediyorum lütfen.","Ich hätte gerne 'rica ediyorum / isterdim' en kibar sipariş kalıbıdır.",""],["Möchten Sie etwas Wasser?","Biraz su arzu eder misiniz?","Möchten Sie...? kibar 'ister misiniz?' ikram sorusudur.",""]],[["Ich nehme die Hühnersuppe.","Tavuk çorbası alıyorum.","Nehmen (almak) fiili sipariş verirken 'ich nehme' şeklinde sıkça kullanılır.",""],["Gibt es dazu Reis?","Yanında pilav var mı?","Es gibt 'var', dazu 'buna ek olarak / yanında' demektir.",""],["Das Essen schmeckt sehr gut.","Yemek çok lezzetli.","Schmecken fiili yiyeceğin tadının güzel olduğunu belirtir.",""],["Können wir bitte die Rechnung haben?","Hesabı alabilir miyiz lütfen?","Die Rechnung 'hesap' demektir; 'haben' ile kibarca istenir.",""]]]},{"title":"Alışveriş","lessons":[[["Wie viel kostet dieses Hemd?","Bu gömlek ne kadar?","Wie viel kostet...? bir şeyin fiyatını sormanın temel yoludur.",""],["Es kostet zwanzig Euro.","Yirmi avro.","Kosten fiili 'mal olmak / fiyatında olmak' demektir.",""],["Haben Sie eine kleinere Größe?","Daha küçük bir bedeniniz var mı?","Größe 'giysi bedeni'dir; kleiner 'daha küçük' komparatifidir.",""],["Ich nehme es, danke.","Bunu alıyorum, teşekkürler.","Es nötr zamirdir ve nötr olan Hemd (gömlek) sözcüğünün yerini tutar.",""]],[["Wo kann ich bezahlen?","Nerede ödeyebilirim?","Bezahlen 'ödemek' fiilidir; modal fiil kann başa, bezahlen sona gelir.",""],["Akzeptieren Sie Kreditkarten?","Kredi kartı kabul ediyor musunuz?","Kreditkarte 'kredi kartı' tamlamasıdır.",""],["Leider nur Barzahlung.","Maalesef yalnızca nakit ödeme.","Barzahlung 'nakit ödeme' terimidir.",""],["Kann ich bitte eine Tüte haben?","Bir poşet alabilir miyim lütfen?","Tüte 'poşet / kese kâğıdı' anlamına gelir.",""]]]},{"title":"Yol sorma","lessons":[[["Gibt es hier in der Nähe eine Apotheke?","Buralarda yakın bir eczane var mı?","Gibt es...? 'Var mı?', in der Nähe 'yakında' demektir.",""],["Ja, gehen Sie geradeaus und biegen Sie links ab.","Evet, düz gidin ve sola dönün.","Geradeaus 'düz', links abbiegen 'sola dönmek'tir.",""],["Nehmen Sie die zweite Straße rechts.","Sağdaki ikinci caddeden girin.","Rechts 'sağ / sağda' yön ifadesidir.",""],["Die Apotheke ist neben der Bank.","Eczane bankanın yanındadır.","Neben '+ dativ' konum bildiren 'yanında' edatıdır.",""]],[["Entschuldigung, wo ist der Bahnhof?","Affedersiniz, tren istasyonu nerede?","Entschuldigung 'affedersiniz' özür ve dikkat çekme sözüdür.",""],["Ist es weit von hier?","Buradan uzak mı?","Weit von '...-den uzak' demektir.",""],["Nein, es ist fünf Minuten entfernt.","Hayır, beş dakika mesafede.","Fünf Minuten entfernt 'beş dakika uzaklıkta' kalıbıdır.",""],["Super, vielen Dank für Ihre Hilfe.","Harika, yardımınız için çok teşekkürler.","Vielen Dank für '... için çok teşekkürler' kalıbıdır.",""]]]},{"title":"Günlük rutin","lessons":[[["Ich stehe um sieben Uhr auf.","Saat yedide kalkarım.","Aufstehen ayrılabilen fiildir; 'auf' cümlenin en sonuna gider.",""],["Ich frühstücke zu Hause.","Evde kahvaltı yaparım.","Frühstücken doğrudan 'kahvaltı yapmak' fiilidir; zu Hause 'evde'dir.",""],["Ich fahre mit dem Bus zur Schule.","Okula otobüsle giderim.","Mit dem Bus 'otobüsle' demektir; mit edatı Dativ gerektirir.",""],["Ich komme um vier Uhr nach Hause.","Saat dörtte eve dönerim / gelirim.","Nach Hause 'eve doğru / eve' yönelme ifadesidir.",""]],[["Um wie viel Uhr gehst du schlafen?","Saat kaçta uyumaya gidersin?","Um wie viel Uhr 'saat kaçta' soru kalıbıdır.",""],["Ich gehe meistens um elf Uhr ins Bett.","Genellikle saat on birde yatağa giderim.","Meistens 'çoğunlukla', ins Bett 'yatağa' demektir.",""],["Abends trinke ich nie Kaffee.","Akşamları asla kahve içmem.","Almancada zaman zarfı başa gelirse fiil (trinke) hemen ardından gelir.",""],["Am Wochenende schlafe ich bis neun Uhr.","Hafta sonu saat dokuza kadar uyurum.","Bis '...-e kadar' sınır bildiren edattır.",""]]]}],"A2":[{"title":"Seyahat ve ulaşım","lessons":[[["Ich hätte gerne eine Rückfahrkarte nach München.","Münih'e gidiş-dönüş bir bilet rica ediyorum.","Rückfahrkarte 'gidiş-dönüş bileti' anlamına gelir.",""],["Wann fährt der nächste Zug ab?","Bir sonraki tren ne zaman hareket ediyor?","Abfahren 'hareket etmek/kalkmak' ayrılabilen fiilidir.",""],["Der Zug fährt von Gleis vier ab.","Tren dört numaralı perondan kalkıyor.","Gleis tren istasyonlarında 'peron / ray hattı'dır.",""],["Wir kommen vor dem Mittag am Flughafen an.","Öğleden önce havalimanına varacağız.","Ankommen 'varmak' fiilidir; vor dem Mittag 'öğleden önce'dir.",""]],[["Entschuldigung, ist dieser Platz noch frei?","Affedersiniz, bu yer hâlâ boş mu?","Frei 'boş/serbest', noch 'hâlâ' anlamındadır.",""],["Ich habe meinen Bus verpasst, deshalb bin ich zu Fuß gegangen.","Otobüsümü kaçırdım, bu yüzden yürüyerek gittim.","Deshalb 'bu yüzden' bağlacıdır ve devrik cümle kurar.",""],["Die U-Bahn ist viel schneller als der Bus.","Metro otobüsten çok daha hızlıdır.","Als karşılaştırmalarda '...-den/dan' anlamına gelir.",""],["Ich fliege lieber, weil es Zeit spart.","Uçmayı tercih ederim çünkü zaman kazandırır.","Weil yan cümle bağlacıdır ve fiili (spart) cümlenin sonuna atar.",""]]]},{"title":"Otelde","lessons":[[["Ich habe eine Reservierung auf den Namen Ali.","Ali adına bir rezervasyonum var.","Auf den Namen '... adına' otel rezervasyon kalıbıdır.",""],["Könnte ich ein Zimmer mit schöner Aussicht haben?","Güzel manzaralı bir oda alabilir miyim?","Zimmer mit Aussicht 'manzaralı oda' demektir.",""],["Das Frühstück ist im Preis inbegriffen.","Kahvaltı fiyata dâhildir.","Im Preis inbegriffen 'fiyata dâhil' tamlamasıdır.",""],["Wann muss man morgen auschecken?","Yarın odadan ne zaman çıkış yapmak gerekiyor?","Auschecken 'otelden çıkış yapmak' terimidir.",""]],[["Das WLAN in meinem Zimmer funktioniert leider nicht.","Odamdaki kablosuz internet maalesef çalışmıyor.","Funktioniert nicht 'çalışmıyor / arızalı' demektir.",""],["Könnten Sie jemanden schicken, der das repariert?","Bunu tamir edecek birini gönderebilir misiniz?","Reparieren 'tamir etmek, onarmak' fiilidir.",""],["Das Zimmer war gestern Nacht viel zu laut.","Oda dün gece fazlasıyla gürültülüydü.","Viel zu laut 'fazlasıyla / çok gürültülü'dür.",""],["Wir möchten gerne noch eine Nacht länger bleiben.","Bir gece daha uzun kalmak istiyoruz.","Länger bleiben 'daha uzun kalmak' fiilidir.",""]]]},{"title":"Sağlık ve doktor","lessons":[[["Ich fühle mich heute gar nicht wohl.","Bugün kendimi hiç iyi hissetmiyorum.","Sich wohlfühlen 'iyi/sıhhatli hissetmek' dönüşlü fiilidir.",""],["Ich habe starke Kopfschmerzen und Fieber.","Şiddetli baş ağrım ve ateşim var.","Kopfschmerzen 'baş ağrısı', Fieber 'ateş'tir.",""],["Seit wann haben Sie diese Schmerzen?","Bu ağrılarınız ne zamandan beri var?","Seit wann 'ne zamandan beri' soru kalıbıdır.",""],["Sie haben vor zwei Tagen angefangen.","İki gün önce başladılar.","Anfangen 'başlamak' fiilidir; 'haben angefangen' geçmiş zamandır.",""]],[["Sie sollten sich ausruhen und viel Wasser trinken.","Dinlenmeli ve bol su içmelisiniz.","Sich ausruhen 'dinlenmek' dönüşlü fiilidir.",""],["Nehmen Sie diese Tabletten zweimal täglich ein.","Bu hapları günde iki kez içiniz / alınız.","Einnehmen ilaç 'yutmak/içmek' ayrılabilen fiilidir.",""],["Ich bin allergisch gegen Penicillin, passen Sie bitte auf.","Penisiline alerjim var, lütfen dikkat edin.","Allergisch gegen '...-e alerjik olmak' yapısıdır.",""],["Wenn es schlimmer wird, kommen Sie morgen wieder.","Daha kötüleşirse yarın tekrar geliniz.","Wenn 'eğer' şart bağlacıdır ve fiili sona atar.",""]]]},{"title":"Hava durumu ve mevsimler","lessons":[[["Heute ist es ziemlich kalt und bewölkt.","Bugün hava oldukça soğuk ve bulutlu.","Bewölkt 'bulutlu', kalt 'soğuk' hava durumu sıfatlarıdır.",""],["Wie ist das Wetter normalerweise im Winter?","Kışın hava normalde nasıldır?","Wie ist das Wetter? 'Hava nasıl?' temel sorusudur.",""],["Im Januar schneit es gewöhnlich sehr viel.","Ocak ayında genellikle çok kar yağar.","Schneien 'kar yağmak' fiilidir.",""],["Ich liebe den Frühling, weil alle Blumen blühen.","İlkbaharı seviyorum çünkü tüm çiçekler açıyor.","Blühen 'çiçek açmak' fiilidir.",""]],[["Gestern hat es den ganzen Tag geregnet.","Dün bütün gün yağmur yağdı.","Regnen 'yağmur yağmak' fiilidir.",""],["Morgen soll es wieder sonnig werden.","Yarın havanın yine güneşli olacağı söyleniyor.","Sonnig werden 'güneşli hâle gelmek'tir.",""],["Der Sommer hier ist deutlich wärmer als der Frühling.","Burada yaz ilkbahardan belirgin şekilde daha sıcaktır.","Wärmer als '...-den daha sıcak' komparatifidir.",""],["Nimm einen Schirm mit, sonst wirst du nass.","Yanına bir şemsiye al, yoksa ıslanırsın.","Mitnehmen 'yanına almak', nass werden 'ıslanmak'tır.",""]]]},{"title":"Geçmişte olanlar","lessons":[[["Letztes Wochenende bin ich an den Strand gefahren.","Geçen hafta sonu sahile gittim.","Fahren hareket fiili olduğu için perfekt 'sein' (bin gefahren) ile kurulur.",""],["Wir haben in einem kleinen Hotel übernachtet.","Küçük bir otelde geceledik / konakladık.","Übernachten 'gecelemek / konaklamak' fiilidir.",""],["Das Wetter war herrlich, deshalb sind wir geschwommen.","Hava harikaydı, bu yüzden yüzdük.","Schwimmen 'yüzmek' fiilinin perfekt hâli 'sind geschwommen'dir.",""],["Hast du dort eine schöne Zeit gehabt?","Orada güzel vakit geçirdin mi?","Eine schöne Zeit haben 'güzel vakit geçirmek'tir.",""]],[["Ich habe letzte Nacht überhaupt nicht gut geschlafen.","Dün gece hiç iyi uyuyamadım.","Überhaupt nicht 'hiç mi hiç / asla' olumsuzluk pekiştirir.",""],["Mein Handy ging kaputt, darum konnte ich dich nicht anrufen.","Telefonum bozuldu, bu yüzden seni arayamadım.","Kaputtgehen 'bozulmak', anrufen 'telefonla aramak'tır.",""],["Sie kaufte eine neue Tasche, aber sie war sehr teuer.","Yeni bir çanta satın aldı ama çok pahalıydı.","Kaufte geçmiş zaman (Präteritum) hikâye anlatımıdır.",""],["Was hast du eigentlich nach dem Unterricht gemacht?","Dersten sonra doğrusu ne yaptın?","Nach dem Unterricht 'dersten sonra' Dativ yapısıdır.",""]]]},{"title":"Planlar ve davetler","lessons":[[["Hast du am Samstagabend schon etwas vor?","Cumartesi akşamı için bir planın var mı?","Etwas vorhaben 'bir planı/niyeti olmak' kalıbıdır.",""],["Ich gebe eine kleine Party bei mir zu Hause.","Kendi evimde küçük bir parti veriyorum.","Eine Party geben 'parti vermek' kalıbıdır.",""],["Möchtest du auch vorbeikommen?","Sen de uğramak / gelmek ister misin?","Vorbeikommen 'uğramak, ziyaret etmek'tir.",""],["Ich würde sehr gerne kommen, aber ich bin leider verabredet.","Çok gelmek isterdim ama maalesef randevum var.","Verabredet sein 'başkasıyla önceden sözleşmiş olmak'tır.",""]],[["Ich treffe mich um sechs Uhr mit meinen Freunden.","Saat altıda arkadaşlarımla buluşuyorum.","Sich treffen mit 'biriyle buluşmak' dönüşlü fiilidir.",""],["Vielleicht schauen wir uns später einen Film an.","Belki daha sonra bir film izleriz.","Sich anschauen 'film izlemek/seyretmek'tir.",""],["Ich kann ein paar Snacks mitbringen, wenn du möchtest.","İstersen birkaç atıştırmalık getirebilirim.","Mitbringen 'beraberinde getirmek' ayrılabilen fiildir.",""],["Treffen wir uns doch um sieben vor dem Kino.","Saat yedide sinemanın önünde buluşalım bari.","Vor dem Kino 'sinemanın önünde' konum edatıdır.",""]]]}],"B1":[{"title":"İş görüşmesi ve iş hayatı","lessons":[[["Ich habe mich um die Stelle als Verkaufsassistent beworben.","Şirketinizdeki satış asistanı pozisyonuna başvurdum.","Sich bewerben um 'bir işe başvurmak' kalıbıdır.",""],["Ich war zwei Jahre lang in einem kleinen Geschäft tätig.","İki yıl boyunca küçük bir dükkânda görev aldım/çalıştım.","Tätig sein 'bir işte çalışıyor/faal olmak'tır.",""],["Wenn Sie mich einstellen, kann ich nächsten Montag anfangen.","Beni işe alırsanız, önümüzdeki pazartesi başlayabilirim.","Einstellen 'işe almak' ayrılabilen fiildir.",""],["Man hat mich gefragt, ob ich auch am Wochenende arbeiten könnte.","Bana hafta sonu da çalışıp çalışamayacağımı sordular.","'Ob' dolaylı soru bağlacıdır ve fiili sona atar.",""]],[["Ich freue mich darauf, bald von Ihnen zu hören.","Sizden yakında haber almayı sabırsızlıkla bekliyorum.","Sich freuen auf 'dört gözle beklemek'tir.",""],["Mein Vorgesetzter bat mich, den Bericht heute noch abzugeben.","Amirim benden raporu bugün teslim etmemi rica etti.","Vorgesetzter 'amir/yönetici' demektir.",""],["Das Druckerpapier ist ausgegangen, ich bestelle neues.","Yazıcı kâğıdı bitti, yenisini sipariş ediyorum.","Ausgehen tükenmek/bitmek anlamına gelir.",""],["Ich finde Homeoffice wesentlich bequemer als das tägliche Pendeln.","Evden çalışmayı her gün işe gidip gelmekten çok daha rahat buluyorum.","Pendeln 'iş ile ev arasında mekik dokumak'tır.",""]]]},{"title":"Okul ve eğitim","lessons":[[["Ich lerne schon Deutsch, seitdem ich zwölf Jahre alt war.","On iki yaşımda olduğumdan beri Almanca öğreniyorum.","Seitdem '...-den beri' zaman bağlacıdır.",""],["Unsere Lehrerin hat uns gestern extrem viele Hausaufgaben aufgegeben.","Öğretmenimiz dün bize aşırı derecede çok ödev verdi.","Hausaufgaben aufgeben 'ödev vermek'tir.",""],["Falls ich die Prüfung bestehe, bewerbe ich mich an der Universität.","Sınavı geçersem üniversiteye başvuracağım.","Die Prüfung bestehen 'sınavı başarmak/geçmek'tir.",""],["Sie erwähnte, dass sie den Unterricht krankheitsbedingt verpasst habe.","Hastalığı nedeniyle dersi kaçırdığını belirtti.","Krankheitsbedingt 'hastalık sebebiyle' zarfıdır.",""]],[["Ich kann mich einfach nicht entscheiden, welches Fach ich wählen soll.","Hangi dersi seçmem gerektiğine bir türlü karar veremiyorum.","Sich entscheiden 'karar vermek' dönüşlü fiilidir.",""],["Die Vorlesung war so trocken, dass ich beinahe eingeschlafen wäre.","Ders öylesine kuruydu ki neredeyse uyuyakalacaktım.","Einschlafen 'uyuyakalmak' fiilidir.",""],["Man sollte seine Notizen gründlich wiederholen, bevor die Klausur beginnt.","Yazılı sınav başlamadan önce notları etraflıca tekrar etmek gerekir.","Die Klausur 'üniversitede yazılı sınav'dır.",""],["Hätte ich doch nur mehr Zeit gehabt, um mich auf die Abschlussprüfungen vorzubereiten.","Keşke mezuniyet sınavlarına hazırlanmak için daha çok vaktim olsaydı.","Konjunktiv II geçmiş zaman pişmanlık dileğidir.",""]]]},{"title":"Teknoloji ve internet","lessons":[[["Ich habe mir gerade eine neue App zum Vokabellernen heruntergeladen.","Kelime öğrenmek için az önce yeni bir uygulama indirdim.","Herunterladen 'indirmek' ayrılabilen fiilidir.",""],["Mein Smartphone stürzt ständig ab, deshalb muss ich es neu starten.","Akıllı telefonum durmadan çöküyor, bu yüzden yeniden başlatmak zorundayım.","Abstürzen bilgisayar ve telefonlar için 'çökmek'tir.",""],["Klicken Sie auf den Link, falls Sie Ihr Passwort vergessen haben.","Şifrenizi unuttuysanız bağlantıya tıklayınız.","Klicken auf '+ akkusativ' bağlantıya tıklamaktır.",""],["Er versicherte mir, dass er sämtliche Benachrichtigungen stummgeschaltet habe.","Bütün bildirimleri sessize aldığını bana temin etti.","Stummschalten 'sessize almak' terimidir.",""]],[["Haben Sie jemals ein Produkt über einen Online-Shop bestellt?","Hiç çevrim içi bir mağazadan bir ürün sipariş ettiniz mi?","Jemals 'şimdiye kadar hiç' anlamındadır.",""],["Ich misstraue Webseiten, die unnötig viele persönliche Daten verlangen.","Gereksiz yere çok kişisel veri talep eden web sitelerine güvenmem.","Misstrauen '+ dativ' güven duymamaktır.",""],["Soziale Netzwerke sind nützlich, solange man verantwortungsbewusst damit umgeht.","Sosyal ağlar sorumlu davranıldığı sürece yararlıdır.","Umgang mit 'bir şeyle başa çıkma/kullanım tarzı'dır.",""],["Mitten im Hochladen einer wichtigen Datei fiel plötzlich der Strom aus.","Önemli bir dosyayı yüklemenin ortasındayken aniden elektrik kesildi.","Der Stromausfall 'elektrik kesintisi'dir.",""]]]},{"title":"Fikir bildirme","lessons":[[["Meiner Ansicht nach sollten die öffentlichen Verkehrsmittel gebührenfrei sein.","Benim görüşüme göre toplu taşıma araçları ücretsiz olmalıdır.","Meiner Ansicht nach 'benim görüşüme göre' fikir girişidir.",""],["Ich stimme deiner Einschätzung in diesem Punkt keineswegs vollkommen zu.","Bu noktadaki değerlendirmene hiçbir şekilde bütünüyle katılmıyorum.","Zustimmen '+ dativ' aynı fikirde olmaktır.",""],["Einerseits ist die Lösung praktisch, andererseits jedoch recht kostspielig.","Bir yandan çözüm pratik, diğer yandan ise oldukça masraflı.","Einerseits... andererseits 'bir yandan... diğer yandan'dır.",""],["Es scheint mir so, als ob die Mehrheit lieber daheimbleiben würde.","Bana öyle geliyor ki çoğunluk evde kalmayı tercih ederdi.","Als ob + Konjunktiv 'sanki ... gibi' benzetmesidir.",""]],[["Das kommt ganz auf die individuelle Lebenslage an.","Bu tamamen bireysel hayat koşullarına bağlıdır.","Ankommen auf '+ akkusativ' bir şeye bağlı olmaktır.",""],["Ich bezweifle stark, dass sich die Angelegenheit von alleine regelt.","Meselenin kendiliğinden çözüleceğinden ciddi şüphe duyuyorum.","Bezweifeln 'şüpheyle karşılamak' fiilidir.",""],["Müsste ich wählen, würde ich mich für die zweite Alternative entscheiden.","Seçmek zorunda kalsaydım, ikinci alternatife karar verirdim.","Sich entscheiden für '...-i seçmek'tir.",""],["Es steht außer Zweifel, dass die Digitalisierung unseren Alltag grundlegend verändert hat.","Dijitalleşmenin gündelik hayatımızı kökten değiştirdiği şüphe götürmez.","Außer Zweifel stehen 'şüphe götürmez olmak'tır.",""]]]},{"title":"Deneyimler ve hatıralar","lessons":[[["Jener Sommer in Heidelberg bleibt der unvergesslichste meiner gesamten Jugend.","Heidelberg'deki o yaz tüm gençliğimin en unutulmazı olarak kalacak.","Unvergesslich 'unutulmaz' sıfatıdır.",""],["Ich werde nie den Augenblick vergessen, als ich zum ersten Mal das Meer erblickte.","Denizi ilk kez gördüğüm ânı asla unutmayacağım.","Den Augenblick vergessen 'ânı unutmak'tır.",""],["Früher saßen wir stundenlang auf dem Balkon und führten lange Gespräche.","Eskiden balkonda saatlerce oturur ve uzun sohbetler ederdik.","Früher geçmişteki alışkanlıkları anlatır.",""],["Diese prägende Erfahrung lehrte mich, die kleinen Dinge des Lebens wertzuschätzen.","Bu dönüştürücü deneyim bana hayatın küçük şeylerine değer vermeyi öğretti.","Wertschätzen 'kıymetini bilmek/değer vermek'tir.",""]],[["Ich erinnere mich gerne an die Erzählungen meines Großvaters zurück.","Dedemin anlattıklarını severek ve özlemle anımsıyorum.","Sich erinnern an '+ akkusativ' hatırlamaktır.",""],["Das war zweifellos ein Wendepunkt, der meine persönliche Einstellung wandelte.","Kişisel bakış açımı dönüştüren, şüphesiz bir dönüm noktasıydı.","Der Wendepunkt 'dönüm noktası' terimidir.",""],["Trotz aller Widrigkeiten gelang es uns schließlich, die Hürde zu meistern.","Tüm tersliklere rağmen nihayet engeli aşmayı başardık.","Eine Hürde meistern 'engelin üstesinden gelmek'tir.",""],["Wenn ich zurückblicke, wird mir klar, wie viel Glück ich damals hatte.","Geriye dönüp baktığımda o vakitler ne kadar şanslı olduğum bana aşikâr oluyor.","Zurückblicken 'geçmişe göz atmak'tır.",""]]]}],"B2":[{"title":"Haberler ve toplum","lessons":[[["Die Bundesregierung kündigte umfassende Maßnahmen zur Eindämmung der Teuerung an.","Federal hükümet pahalılığı dizginlemek için kapsamlı tedbirler duyurdu.","Eindämmung der Teuerung 'enflasyonu dizginleme'dir.",""],["Die friedlichen Protestzüge breiteten sich rasch über das gesamte Bundesgebiet aus.","Barışçıl protesto yürüyüşleri ülke geneline hızla yayıldı.","Sich ausbreiten 'yayılmak' ayrılabilen fiildir.",""],["Wissenschaftler warnen eindringlich vor den verheerenden Folgen gezielter Desinformation.","Bilim insanları hedefe yönelik dezenformasyonun yıkıcı sonuçları konusunda ısrarla uyarıyor.","Warnen vor '... konusunda uyarmak'tır.",""],["Die Erwerbslosenquote verzeichnete im abgelaufenen Quartal einen erfreulichen Rückgang.","İşsizlik oranı geride kalan çeyrekte sevindirici bir düşüş kaydetti.","Erwerbslosenquote 'işsizlik oranı' resmî terimdir.",""]],[["Ein gleichberechtigter Zugang zu Bildungseinrichtungen muss zwingend gewährleistet sein.","Eğitim kurumlarına eşitlikçi erişim mutlak surette güvence altına alınmalıdır.","Gewährleisten 'garanti etmek/güvenceye almak'tır.",""],["Die Kontroverse über den sozialen Wohnungsbau wird im Bundestag lebhaft fortgeführt.","Sosyal konut inşasına ilişkin tartışma mecliste hararetle sürdürülüyor.","Sozialer Wohnungsbau 'sosyal konut yapımı'dır.",""],["Gemeinnützige Organisationen leisten einen unverzichtbaren Beitrag zum Zusammenhalt.","Kamu yararına çalışan kuruluşlar toplumsal birlikteliğe vazgeçilmez bir katkı sağlıyor.","Gemeinnützig 'kamu yararına kâr gözetmeyen'dir.",""],["Erforderlich ist eine engere Verzahnung zwischen Forschung und Industriezweigen.","Araştırma ile sanayi dalları arasında daha sıkı bir kenetlenme gerekmektedir.","Verzahnung 'birbirine geçme / kenetlenme'dir.",""]]]},{"title":"Çevre ve sürdürülebilirlik","lessons":[[["Der fortschreitende Klimawandel bedroht das ökologische Gleichgewicht der Meere.","İlerleyen iklim değişikliği denizlerin ekolojik dengesini tehdit ediyor.","Ökologisches Gleichgewicht 'ekolojik denge'dir.",""],["Wir müssen den Verbrauch von Einwegplastik auf ein Minimum drosseln.","Tek kullanımlık plastik tüketimini asgari seviyeye indirmeliyiz.","Drosseln 'kısmak/azaltmak' fiilidir.",""],["Die staatlichen Investitionen in erneuerbare Energieträger sind sprunghaft gestiegen.","Yenilenebilir enerji kaynaklarına yönelik devlet yatırımları sıçrama yaparak arttı.","Erneuerbare Energieträger 'yenilenebilir enerji kaynakları'dır.",""],["Der Erhalt intakter Moorlandschaften ist entscheidend für die Speicherung von Treibhausgasen.","Bozulmamış bataklık alanların korunması sera gazlarının tutulması için hayatidir.","Treibhausgase 'sera gazları' terimidir.",""]],[["Nachhaltiges Konsumverhalten fängt bei den alltäglichen Kaufentscheidungen jedes Einzelnen an.","Sürdürülebilir tüketim davranışı her bireyin günlük satın alma kararlarında başlar.","Nachhaltiges Konsumverhalten 'sürdürülebilir tüketim'dir.",""],["Die Verknappung trinkbarer Wasserressourcen zählt zu den drängendsten Krisen der Moderne.","İçilebilir su kaynaklarının daralması modernitenin en acil krizleri arasında sayılmaktadır.","Verknappung 'kıtlaşma / daralma'dır.",""],["Zukunftsorientierte Städteplaner setzen verstärkt auf emissionsarme Nahverkehrskonzepte.","Geleceğe odaklanan şehir plancıları düşük emisyonlu yerel ulaşım modellerine ağırlık veriyor.","Emissionsarm 'düşük emisyonlu' sıfatıdır.",""],["Der Schutz natürlicher Lebensräume ist eine unausweichliche Verpflichtung gegenüber den Nachkommen.","Doğal yaşam alanlarını korumak sonraki nesillere karşı kaçınılmaz bir yükümlülüktür.","Die Verpflichtung 'yükümlülük/sorumluluk'tur.",""]]]},{"title":"Tartışma ve ikna","lessons":[[["Die empirischen Erhebungen stützen unsere ursprüngliche Annahme auf ganzer Linie.","Ampirik araştırmalar başlangıçtaki varsayımımızı baştan sona desteklemektedir.","Empirische Erhebungen 'ampirik veri toplamaları'dır.",""],["Man darf den ursächlichen Zusammenhang keinesfalls leichtfertig übergehen.","Nedensel bağlantıyı hiçbir surette hafife alarak geçiştiremeyiz.","Ursächlicher Zusammenhang 'nedensellik bağı'dır.",""],["Obgleich ich deine Argumentation nachvollziehen kann, übersiehst du einen gravierenden Aspekt.","Argümanını kavrayabilsem de vahim bir boyutu gözden kaçırıyorsun.","Nachvollziehen 'akıl erdirebilmek / empati kurmak'tır.",""],["Die bisher vorgelegten Beweismittel wirken bei genauerem Hinsehen kaum stichhaltig.","Şu ana kadar sunulan deliller daha yakından bakıldığında pek tutarlı görünmüyor.","Stichhaltig 'sağlam temelli / inandırıcı'dır.",""]],[["Gestatten Sie mir, diesen Einwand anhand eines anschaulichen Beispiels zu entkräften.","Açıklayıcı bir örnek yardımıyla bu itirazı çürütmeme müsaade ediniz.","Einen Einwand entkräften 'itirazı geçersiz kılmak/çürütmek'tir.",""],["Es empfiehlt sich, die jeweiligen Vor- und Nachteile sorgsam gegeneinander abzuwägen.","İlgili lehte ve aleyhte noktaları birbirine karşı özenle tartmak tavsiye edilir.","Abwägen 'enine boyuna tartmak'tır.",""],["Um einen tragfähigen Kompromiss zu erzielen, müssen beide Streitparteien Zugeständnisse machen.","Sağlam bir uzlaşmaya varmak için her iki uyuşmazlık tarafının da taviz vermesi gerekir.","Zugeständnisse machen 'ödünler/tavizler vermek'tir.",""],["Alles in allem überwiegen die chancenreichen Potenziale des Vorhabens die verbleibenden Bedenken.","Genel olarak değerlendirildiğinde projenin fırsat dolu potansiyelleri kalan endişelere ağır basmaktadır.","Überwiegen 'ağır basmak' fiilidir.",""]]]},{"title":"Sağlıklı yaşam ve ruh hâli","lessons":[[["Eine ausgewogene Balance zwischen Berufsleben und Freizeit ist unverzichtbar für das Wohlbefinden.","İş yaşamı ile serbest zaman arasında dengeli bir uyum esenlik için vazgeçilmezdir.","Das Wohlbefinden 'esenlik / genel sağlık hissi'dir.",""],["Regelmäßige Ausdauerbewegungen senken nachweislich die Ausschüttung von Stresshormonen.","Düzenli dayanıklılık egzersizleri stres hormonlarının salgılanmasını kanıtlanabilir biçimde düşürür.","Nachweislich 'kanıtlanabilir şekilde' zarfıdır.",""],["Anhaltender Schlafmangel beeinträchtigt sowohl die kognitive Leistungsfähigkeit als auch die Stimmung.","Süregelen uykusuzluk hem bilişsel verimi hem de duygu durumunu olumsuz etkiler.","Beeinträchtigen 'zedelemek/olumsuz etkilemek'tir.",""],["Achtsamkeitsübungen können dabei helfen, akute Panikzustände im Alltag rechtzeitig abzufangen.","Farkındalık alıştırmaları günlük hayattaki ani panik durumlarını vaktinde dizginlemeye yardım edebilir.","Achtsamkeitsübungen 'farkındalık alıştırmaları'dır.",""]],[["Eine vollwertige Ernährung stärkt das Immunsystem und beugt chronischen Beschwerden vor.","Tam değerinde bir beslenme bağışıklık sistemini güçlendirir ve kronik rahatsızlıkları önler.","Vorbeugen '+ dativ' koruyucu hekimlikte önlemektir.",""],["Das bewusste Abschalten an freien Tagen lädt die geistigen Batterien spürbar wieder auf.","Tatil günlerinde zihni bilinçli olarak kapatabilmek zihinsel pilleri gözle görülür şekilde doldurur.","Abschalten işten zihnen kopabilmektir.",""],["Die gravierenden Auswirkungen seelischer Leiden auf den Körper werden immer noch unterschätzt.","Ruhsal acıların beden üzerindeki vahim etkileri hâlâ hafife alınıyor.","Unterschätzen 'hafife almak' fiilidir.",""],["Kreative Betätigungen fördern die Selbstwirksamkeit und verschaffen tiefe innere Genugtuung.","Yaratıcı uğraşlar öz yeterliliği besler ve derin bir içsel tatmin sağlar.","Die Genugtuung 'tatmin / doyum hissi'dir.",""]]]},{"title":"Kariyer ve toplantılar","lessons":[[["Lassen Sie uns die Besprechung eröffnen, indem wir die Tagesordnungspunkte durchgehen.","Gündem maddelerini tek tek ele alarak toplantıyı açalım.","Tagesordnungspunkte 'gündem maddeleri'dir.",""],["Ich schätze die Gelegenheit sehr, Ihnen unsere zukunftsweisende Roadmap vorzustellen.","Geleceğe ışık tutan yol haritamızı sizlere sunma fırsatına son derece değer veriyorum.","Zukunftsweisend 'çığır açıcı / geleceği belirleyen'dir.",""],["Wir müssen Arbeitsabläufe optimieren, um die vorgegebenen Fristen verlässlich einzuhalten.","Belirlenen teslim sürelerine güvenle uymak için iş süreçlerini eniyilemeliyiz.","Fristen einhalten 'sürelere riayet etmek'tir.",""],["Für eventuelle Rückfragen stehe ich Ihnen selbstverständlich jederzeit gerne zur Verfügung.","Olası sorularınız için elbette her an hizmetinizde olmaktan memnuniyet duyarım.","Zur Verfügung stehen 'hizmete hazır olmak'tır.",""]],[["Erfolgreiche Führung zeichnet sich dadurch aus, dass sie Eigenverantwortung gezielt fördert.","Başarılı liderlik, kişisel sorumluluğu hedefli biçimde teşvik etmesiyle temayüz eder.","Sich auszeichnen durch '... ile öne çıkmak'tır.",""],["Unser Team hat die quartalsbezogenen Zielvorgaben der Geschäftsführung übertroffen.","Ekibimiz yönetimin çeyrek döneme ait hedef yönergelerini aşmıştır.","Zielvorgaben übertreffen 'hedefleri aşmak'tır.",""],["Die Fähigkeit zur Problemlösung unter Zeitdruck gilt als Schlüsselkompetenz im Management.","Zaman baskısı altında sorun çözme yeteneği yönetimde anahtar yetkinlik sayılır.","Schlüsselkompetenz 'kilit yetkinlik'tir.",""],["Lassen Sie uns ein kurzes Follow-up-Meeting ansetzen, um die Zwischenergebnisse zu prüfen.","Ara sonuçları denetlemek için kısa bir takip toplantısı kararlaştıralım.","Ein Meeting ansetzen 'toplantı tarihi belirlemek'tir.",""]]]}],"C1":[{"title":"Soyut kavramlar ve eleştirel düşünce","lessons":[[["Der Begriff der objektiven Wahrheit wird im postfaktischen Zeitalter unaufhörlich hinterfragt.","Nesnel hakikat kavramı hakikat-sonrası çağda durmaksızın sorgulanmaktadır.","Hinterfragen 'derinlemesine sorgulamak'tır.",""],["Man muss sorgsam differenzieren zwischen tatsächlicher Kausalität und bloßer Koinzidenz.","Gerçek nedensellik ile kuru rastlantı arasında özenli bir ayrım gözetilmelidir.","Differenzieren zwischen 'arasında ayrım yapmak'tır.",""],["Das aufgeworfene ethische Dilemma sprengt den eng gesteckten Rahmen rein juristischer Normen.","Ortaya atılan ahlaki ikilem salt hukuki normların dar çerçevesini paramparça etmektedir.","Den Rahmen sprengen 'çerçeveyi aşmak/patlatmak'tır.",""],["Die kritische Reflexion eigener Denkmuster bildet das Fundament geistiger Unabhängigkeit.","Kişinin kendi düşünce kalıplarını eleştirel biçimde gözden geçirmesi zihinsel bağımsızlığın temelini oluşturur.","Denkmuster 'düşünce kalıpları' felsefi terimdir.",""]],[["Die inhärente Ambiguität dichterischer Sprache eröffnet mannigfaltige Interpretationsräume.","Şiirsel dilin doğasında var olan çok anlamlılık zengin yorum alanları açar.","Mannigfaltig 'çeşit çeşit / çok yönlü' yüksek sıfattır.",""],["Kulturelle Identität ist keineswegs monolithisch, sondern konstituiert sich im permanenten Diskurs.","Kültürel kimlik asla yekpare değildir, aksine kesintisiz söylem içinde teşekkül eder.","Sich konstituieren 'kurulmak / meydana gelmek'tir.",""],["Methodologische Akribie darf nicht mit unbeweglicher Dogmatik verwechselt werden.","Metodolojik kılı kırk yarma katı dogmatizm ile karıştırılmamalıdır.","Akribie 'aşırı bilimsel titizlik'tir.",""],["Kritisches Hinterfragen erfordert den Mut, vorgefasste Meinungen schonungslos zu zerlegen.","Eleştirel sorgulama, peşin hükümleri acımasızca parçalarına ayırma cesaretini gerektirir.","Schonungslos 'tavizsiz / acımasız' zarfıdır.",""]]]},{"title":"Akademik ve resmi yazışma","lessons":[[["Die vorliegende Abhandlung bezweckt die detaillierte Untersuchung der wirtschaftlichen Folgewirkungen.","Eldeki bilimsel inceleme ekonomik ardıl etkilerin ayrıntılı incelenmesini amaçlamaktadır.","Die Abhandlung 'bilimsel risale/makale'dir.",""],["Vor dem Hintergrund neuester Erkenntnisse drängt sich eine Revision der gängigen Lehrmeinung auf.","En yeni bulguların ışığında genel kabul gören öğretinin revize edilmesi kendini dayatmaktadır.","Sich aufdrängen 'kaçınılmaz şekilde belirmek'tir.",""],["Die erhobenen Datensätze untermauern die Plausibilität des formulierten Erklärungsansatzes.","Toplanan veri kümeleri formüle edilen açıklama modelinin akla yatkınlığını desteklemektedir.","Untermauern 'sağlamlaştırmak/desteklemek'tir.",""],["Es sei ausdrücklich hervorgehoben, dass sich die Ergebnisse nicht vorbehaltlos verallgemeinern lassen.","Sonuçların kayıtsız şartsız genellenemeyeceği önemle vurgulanmalıdır.","Konjunktiv I resmî bilimsel aktarımdır.",""]],[["Gemäß den einschlägigen Bestimmungen des Paragrafen wird dem gestellten Antrag stattgegeben.","İlgili paragrafın amir hükümleri uyarınca sunulan dilekçeye muvafakat verilmiştir.","Stattgeben '+ dativ' talebi onaylamak/kabul etmektir.",""],["Die Ratifizierung durch das zuständige Kontrollgremium steht gegenwärtig noch aus.","Yetkili denetim kurulu tarafından onaylanması hali hazırda henüz beklenmektedir.","Ausstehen 'henüz tamamlanmamış olmak'tır.",""],["Der Verfasser entgegnet den vorgebrachten Einwänden mit bestechender sachlicher Argumentation.","Yazar öne sürülen itirazlara büyüleyici bir nesnel argümantasyonla karşılık vermektedir.","Bestechend 'hayranlık uyandıracak derecede net'tir.",""],["In Erwartung Ihrer geschätzten Rückmeldung verbleibe ich mit vorzüglicher Hochachtung.","Değerli geri dönüşünüzü bekler, en derin saygılarımla mektubuma son veririm.","Mit vorzüglicher Hochachtung klasik üst düzey mektup kapanışıdır.",""]]]},{"title":"Kültür, sanat ve medya","lessons":[[["Die retrospektive Werkschau wirft ein erhellendes Licht auf das vielschichtige Schaffen des Meisters.","Retrospektif sergi ustanın çok katmanlı yaratımına aydınlatıcı bir ışık tutuyor.","Vielschichtiges Schaffen 'çok boyutlu üretkenlik'tir.",""],["Die filmische Erzählstruktur verwebt meisterhaft historische Traumata mit persönlicher Verstrickung.","Sinemasal anlatı kurgusu tarihsel travmalar ile kişisel çıkmazları ustalıkla harmanlıyor.","Verstricken 'düğümlenmek/içine çekilmek'tir.",""],["Der Siegeszug digitaler Medienkanäle hat die Rezeption bildender Kunst von Grund auf verändert.","Dijital medya kanallarının zafer yürüyüşü plastik sanatların algılanışını temelden değiştirdi.","Der Siegeszug 'zafer yürüyüşü/hızlı yayılma'dır.",""],["Die kühne Inszenierung bricht radikal mit den erstarrten ästhetischen Konventionen des Genres.","Cesur sahneleme türün katılaşmış estetik teamülleriyle radikal biçimde bağını koparıyor.","Brechen mit '... ile bağları koparmak'tır.",""]],[["Das immaterielle Kulturerbe droht unwiederbringlich zu verblassen, wenn Gegenmaßnahmen ausbleiben.","Karşı tedbirler alınmazsa somut olmayan kültürel miras telafisiz biçimde silinme tehlikesiyle yüz yüzedir.","Unwiederbringlich 'geri getirilemez biçimde'dir.",""],["Das Gegenwartstheater fungiert als unerbittlicher Spiegel gesellschaftlicher Verwerfungen.","Günümüz tiyatrosu toplumsal kırılmaların acımasız bir aynası olarak işlev görmektedir.","Gesellschaftliche Verwerfungen 'toplumsal fay kırıkları'dır.",""],["Das Feuilleton zollte dem Sprachwitz des Autors einhellig uneingeschränkten Beifall.","Kültür-sanat basını yazarın dil kıvraklığına oybirliğiyle sınırsız alkış tuttu.","Das Feuilleton 'kültür-sanat eki/eleştirisi'dir.",""],["Lyrikübertragung erfordert die behutsame Nachschöpfung des inneren Rhythmus der Vorlage.","Şiir tercümesi özgün metnin iç ritminin hassasiyetle yeniden yaratılmasını icap ettirir.","Die Nachschöpfung 'yeniden yaratım' sanat terimidir.",""]]]},{"title":"Diplomasi ve nezaket","lessons":[[["Die Vertragsparteien bekräftigten ihren unerschütterlichen Willen zur friedlichen Beilegung des Konflikts.","Akit taraflar çatışmanın barışçıl yollarla çözülmesine yönelik sarsılmaz iradelerini teyit ettiler.","Beilegung des Konflikts 'ihtilafın çözümü'dür.",""],["Gestatten Sie mir, im Namen unserer Delegation unser tief empfundenes Beileid auszusprechen.","Heyetimiz adına en derin taziyelerimizi ifade etmeme lütfen müsaade buyurunuz.","Tief empfundenes Beileid 'yürekten gelen taziye'dir.",""],["Wir hegen die aufrichtige Hoffnung, dass die Verhandlungen in ein für beide Seiten fruchtbares Abkommen münden.","Müzakerelerin her iki taraf için verimli bir anlaşmayla neticelenmesine dair samimi bir umut besliyoruz.","Münden in '... ile sonuçlanmak'tır.",""],["Die Staatengemeinschaft mahnt alle Akteure zur äußersten Zurückhaltung an.","Devletler topluluğu tüm aktörleri azami itidale davet etmektedir.","Zurückhaltung 'itidal / kendini tutma'dır.",""]],[["Es gereicht uns zur besonderen Ehre, Sie als Ehrengast bei diesem Festakt begrüßen zu dürfen.","Sizi bu resmî törende onur konuğu olarak selamlayabilmek bize müstesna bir onur bahşetmektedir.","Es gereicht zur Ehre 'şeref vermektedir' yüksek kalıbıdır.",""],["Es versteht sich von selbst, dass auftretende Differenzen auf diplomatischem Wege beigelegt werden.","Ortaya çıkacak fikir ayrılıklarının diplomatik yollarla giderileceği kendiliğinden anlaşılır bir durumdur.","Es versteht sich von selbst 'aşikârdır ki'dir.",""],["Wir wissen die außergewöhnliche Gastfreundschaft Ihres Landes zutiefst zu schätzen.","Ülkenizin sergilediği fevkalade misafirperverliği takdir etmeyi en içten şekilde biliyoruz.","Zu schätzen wissen 'kıymetini bilip takdir etmek'tir.",""],["Mögen die freundschaftlichen Bande zwischen unseren Völkern auch künftig ungetrübt gedeihen.","Halklarımız arasındaki dostane bağların gelecekte de lekesizce serpilip gelişmesini temenni ederiz.","Mögen ile kurulan yüksek dilek ve temennidir.",""]]]}],"C2":[{"title":"Deyimler ve mecazlar","lessons":[[["Man sollte den Teufel nicht an die Wand malen, solange noch Hoffnung besteht.","Hâlâ umut varken felaket tellallığı yapıp şeytanı duvara çizmemek gerekir.","Den Teufel an die Wand malen 'kötüyü çağırıp felaket tellallığı yapmak'tır.",""],["Mit dieser bestechenden Analyse traf die Forscherin zweifellos den Nagel auf den Kopf.","Bu çarpıcı analiziyle araştırmacı kadın şüphesiz çiviyi tam kafasından vurdu (taşı gediğine koydu).","Den Nagel auf den Kopf treffen 'tam isabet kaydetmek'tir.",""],["Das kommt mir reichlich spanisch vor; da ist doch gewiss etwas faul im Staate.","Bu bana fazlasıyla tuhaf ve şüpheli geliyor; bu işte kesinlikle bir bit yeniği var.","Spanisch vorkommen 'tuhaf/anlaşılmaz gelmek'tir.",""],["Er redete unablässig um den heißen Brei herum, anstatt Ross und Reiter zu nennen.","Açıkça isim verip doğrudan konuşmak yerine durmaksızın lafı geveleyip durdu.","Um den heißen Brei herumreden 'lafı dolandırmak'tır.",""]],[["Die Instandsetzung des historischen Anwesens hat den Eigentümern ein Vermögen gekostet.","Tarihi mülkün bakımı mülk sahiplerine tam bir servete mal oldu.","Ein Vermögen kosten 'ateş pahası olmak / servet tutmak'tır.",""],["In den sauren Apfel zu beißen blieb ihr einziger Ausweg aus der verzwickten Lage.","Dişini sıkıp acı elmayı ısırmak (hoşnutsuzluğa katlanmak) bu çetrefil durumdan tek çıkış yoluydu.","In den sauren Apfel beißen 'katlanmak/razı olmak'tır.",""],["Man hat ihm bei dem windigen Geschäft schlichtweg ein X für ein U vorgemacht.","Bu tekinsiz ticarette ona resmen yutturmaca yaptılar, onu kandırdılar.","Ein X für ein U vormachen 'aldatmak/kandırmak'tır.",""],["Ihre wohlmeinenden Ratschläge verhallten im Nirgendwo und stießen auf taube Ohren.","Onun iyi niyetli tavsiyeleri boşlukta yankılandı ve sağır kulaklara çarptı.","Auf taube Ohren stoßen 'kulak asılmamak / duyulmamak'tır.",""]]]},{"title":"İnce anlam farkları","lessons":[[["Es klafft eine feine, gleichwohl entscheidende Kluft zwischen kluger Zurückhaltung und Feigheit.","Akıllıca bir geri duruş ile tabansız korkaklık arasında ince ama belirleyici bir uçurum açılır.","Die Kluft 'derin uçurum' anlamındadır.",""],["Sich stoisch zu fügen ist beileibe nicht gleichbedeutend mit souveräner Gelassenheit.","Kaderine boyun eğmek asude bir vakur sükûnet ile katiyen eş anlamlı değildir.","Beileibe nicht 'kesinlikle ve katiyen değil'dir.",""],["Sie beklagte sich mit keiner Silbe, weshalb ihre eisige Distanz umso beredter wirkte.","Tek bir heceyle bile yakınmadı; bu yüzden buz gibi mesafesi çok daha manidar görünüyordu.","Beredt 'çok şey anlatan / manidar'dır.",""],["Weniger erzürnt als vielmehr zutiefst ernüchtert verfolgte er den unwürdigen Streit.","Öfkeli olmaktan ziyade son derece ayılmış ve hayal kırıklığına uğramış olarak seviyesiz kavgayı izledi.","Ernüchtert 'illüzyondan kurtulmuş / ayılmış'tır.",""]],[["Das scheinbar großzügige Angebot barg im Kleingedruckten einen tückischen Fallstrick.","Görünüşte cömert olan teklif küçük yazılarda sinsi bir tuzak barındırıyordu.","Der Fallstrick 'tuzak / ayak bağı'dır.",""],["Es wäre mir ungleich lieber gewesen, du hättest reinen Tisch gemacht, als mich im Unklaren zu lassen.","Beni belirsizlikte bırakmaktansa her şeyi açıkça ortaya dökmeni katbekat yeğlerdim.","Reinen Tisch machen 'her şeyi açıkça konuşup temizlemek'tir.",""],["Wie geartet seine Vorbehalte auch gewesen sein mochten, er fügte sich letztlich dem Beschluss.","Çekinceleri her ne şekilde olursa olsun, nihayetinde karara rıza gösterdi.","Wie geartet auch 'her nasıl olursa olsun'dur.",""],["Sein feiner Spott entsprang keineswegs Zynismus, sondern einer melancholisch grundierten Hellsicht.","Onun ince alayı asla sinizmden değil hüzünle mayalanmış bir basiretten kaynaklanıyordu.","Hellsicht 'durugörü / yüksek basiret'tir.",""]]]},{"title":"Edebî ve yüksek üslup","lessons":[[["Durch die nachtdunkle Gasse wehte der wehmütige Klang einer Geige, zart und herzzerreißend.","Gecenin karanlığına bürünmüş sokaktan bir kemanın hüzünlü sesi esti, narin ve yürek paralayıcı.","Wehmütig 'hüzünlü / nostaljik' edebi sıfattır.",""],["Wenig ahnte sie in jener Schicksalsstunde, dass dies versiegelte Schreiben ihr Leben umwälzen würde.","O mühürlü yazının hayatını altüst edeceğini o kader saatinde pek de kestiremezdi.","Versiegeltes Schreiben 'mühürlü yazı'dır.",""],["Das Meer ruhte reglos unter einem bleigrauen Firmament von unendlicher Schwere.","Deniz, sonsuz bir ağırlığa sahip kurşuni gökkubbenin altında kımıldamadan dinleniyordu.","Das Firmament 'gökkubbe' yüksek dildir.",""],["So ehrfurchtgebietend war das Schweigen, dass selbst das Rascheln der Blätter frevelhaft anmutete.","Sessizlik öylesine huşu uyandırıcıydı ki yaprakların hışırtısı dahi hürmetsizlik gibi görünüyordu.","Frevelhaft 'günahkâr / hürmetsiz'dir.",""]],[["Nicht die körperlich Mächtigen überdauern den Wandel, sondern die Wandlungsfähigsten.","Değişimi atlatanlar bedenen kudretliler değil, dönüşüm yeteneği en yüksek olanlardır.","Überdauern 'sağ kalarak atlatmak'tır.",""],["Umfassend zu lesen bedeutet unzählige Leben zu durchmessen; zu schreiben heißt, sie zu verewigen.","Kapsamlı okumak sayısız hayatı katetmek demektir; yazmak ise onları ölümsüzleştirmek anlamına gelir.","Verewigen 'ölümsüzleştirmek'tir.",""],["Was immer die Zukunft an Wirren bereithalten mag, wir tragen die Prägung dieses Tals in uns.","Gelecek kargaşa namına ne hazırlarsa hazırlasın, bu vadinin damgasını içimizde taşıyacağız.","Die Prägung 'damga / iz'dir.",""],["Kein Tag zieht ins Land, an dem ich nicht wehmutsvoll der Stätte meiner Kindheit gedenke.","Çocukluğumun geçtiği mekânı hüzünle yâd etmediğim tek bir gün bile akıp geçmiyor.","Gedenken '+ genitiv' yâd etmek/anmaktır.",""]]]},{"title":"Ekonomi, hukuk ve bilim dili","lessons":[[["Die grassierende Geldentwertung hat die reale Kaufkraft untergraben und weite Bevölkerungsteile verarmt.","Hızla yayılan para değer kaybı reel alım gücünü oymuş ve toplumun geniş kesimlerini yoksullaştırmıştır.","Kaufkraft untergraben 'alım gücünü oymak/aşındırmak'tır.",""],["Die drastische Nachfrageüberhitzung am Wohnungsmarkt trieb die Mieten überproportional in die Höhe.","Konut piyasasındaki sert talep aşırı ısınması kiraları orantısız biçimde yukarı tırmandırdı.","Überproportional 'orantısız şekilde'dir.",""],["Wirtschaftswissenschaftler mahnen, dass eine anhaltende Stagnation strukturelle Narben im Gefüge hinterlässt.","İktisatçılar süregelen bir durgunluğun toplumsal dokuda yapısal yaralar bırakacağı konusunda uyarıyor.","Strukturelle Narben 'yapısal izler/yaralar'dır.",""],["Sollte die Notenbank den Leitzins weiter anheben, dürften die Finanzierungskosten spürbar anziehen.","Merkez bankasının politika faizini daha da artırması durumunda finansman maliyetlerinin belirgin şekilde tırmanması muhtemeldir.","Der Leitzins 'politika faizi'dir.",""]],[["Der Beschuldigte wurde mangels hinreichender Beweise freigesprochen, das Urteil ist jedoch anfechtbar.","Sanık yeterli delil bulunmaması sebebiyle beraat etti, ancak hüküm itiraza açıktır.","Mangels hinreichender Beweise 'delil yetersizliğinden'dir.",""],["Die vertragliche Vereinbarung gilt als von Rechts wegen nichtig, sofern elementare Pflichten verletzt werden.","Temel yükümlülükler ihlal edildiği takdirde sözleşme hükmü hukuken kendiliğinden batıl sayılır.","Von Rechts wegen nichtig 'hukuken hükümsüz/batıl'dır.",""],["Wenngleich die Arbeitshypothese stichhaltig anmutet, bedarf sie noch der Verifikation im Labor.","Çalışma hipotezi tutarlı görünse dahi laboratuvarda doğrulanmaya muhtaçtır.","Der Verifikation bedürfen 'doğrulamaya gereksinim duymak'tır.",""],["Die Resultate weisen auf eine statistisch signifikante Korrelation hin, die weiterführende Studien verlangt.","Sonuçlar daha kapsamlı çalışmaları zorunlu kılan istatistiksel açıdan anlamlı bir korelasyona işaret etmektedir.","Statistisch signifikant 'istatistiki bakımdan anlamlı'dır.",""]]]}],"G":[{"title":"Selamlaşma ve nezaket","lessons":[[["Entschuldigen Sie, könnten Sie mir kurz behilflich sein?","Affedersiniz, bana kısaca yardımcı olabilir misiniz?","Könnten Sie... behilflich sein? 'Yardımcı olabilir misiniz?' nazik kalıbıdır.",""],["Vielen herzlichen Dank für alles.","Her şey için çok teşekkür ederim.","Herzlichen Dank 'yürekten teşekkürler' demektir.",""],["Gern geschehen, keine Ursache.","Rica ederim, lafı bile olmaz.","Gern geschehen 'rica ederim', keine Ursache 'sorun değil'dir.",""],["Es tut mir leid, aber ich verstehe das nicht.","Üzgünüm ama bunu anlamıyorum.","Es tut mir leid 'üzgünüm/özür dilerim' kalıbıdır.",""]],[["Könnten Sie bitte ein wenig langsamer sprechen?","Lütfen biraz daha yavaş konuşabilir misiniz?","Langsamer sprechen 'daha yavaş konuşmak'tır.",""],["Wie bitte? Könnten Sie das wiederholen?","Efendim? Bunu tekrar edebilir misiniz?","Wie bitte? 'Efendim / anlayamadım' nazik soru sözüdür.",""],["Sprechen Sie zufällig Englisch?","Acaba tesadüfen İngilizce biliyor musunuz?","Zufällig 'tesadüfen / acaba' kibarlık katar.",""],["Wie geht es Ihnen heute?","Bugün nasılsınız?","Wie geht es Ihnen? resmî hâl hatır sormadır.",""]]]},{"title":"Havalimanında","lessons":[[["Ihren Reisepass, bitte.","Pasaportunuz lütfen.","Der Reisepass 'pasaport' demektir.",""],["Was ist der Zweck Ihres Aufenthalts?","Ziyaretinizin / kalışınızın amacı nedir?","Der Zweck 'amaç', der Aufenthalt 'konaklama'dır.",""],["Ich bin rein privat im Urlaub hier.","Burada tamamen şahsi olarak tatildeyim.","Im Urlaub 'tatilde' demektir.",""],["Wie lange beabsichtigen Sie zu bleiben?","Ne kadar süre kalmayı düşünüyorsunuz / planlıyorsunuz?","Beabsichtigen 'niyetinde olmak/planlamak'tır.",""]],[["Möchten Sie einen Fensterplatz oder Gangplatz?","Cam kenarı mı koridor kenarı mı istersiniz?","Fensterplatz 'pencere kenarı', Gangplatz 'koridor'dur.",""],["Haben Sie zollpflichtige Waren anzumelden?","Gümrüğe tabi beyan edeceğiniz eşyanız var mı?","Zollpflichtig 'gümrüğe tabi' terimidir.",""],["Wo genau befindet sich Flugsteig zwölf?","On iki numaralı uçuş kapısı tam olarak nerede bulunuyor?","Flugsteig havalimanında uçuş kapısıdır (gate).",""],["Wo kann ich mein aufgegebenes Gepäck abholen?","Verdiğim bagajı nereden teslim alabilirim?","Gepäck abholen 'bagajı teslim almak'tır.",""]]]},{"title":"Taksi ve toplu taşıma","lessons":[[["Zum Flughafen, bitte so schnell wie möglich.","Havalimanına lütfen, olabildiğince çabuk.","So schnell wie möglich 'mümkün olduğunca çabuk'tur.",""],["Wie viel wird die Fahrt ungefähr kosten?","Yolculuk yaklaşık ne kadar tutacaktır?","Die Fahrt 'yolculuk/sürüş'tür.",""],["Könnten Sie bitte das Taxameter einschalten?","Taksimetreyi açabilir misiniz lütfen?","Das Taxameter 'taksimetre'dir.",""],["Stimmt so, vielen Dank.","Üstü kalsın, teşekkürler.","Stimmt so takside bahşiş bırakırken 'tamamdır/üstü kalsın' demektir.",""]],[["Eine Einzelfahrkarte in die Innenstadt, bitte.","Şehir merkezine tek yön bir bilet lütfen.","Einzelfahrkarte 'tek yön bilet'tir.",""],["Von welchem Gleis fährt der Zug ab?","Tren hangi perondan kalkıyor?","Von welchem Gleis? peron sorusudur.",""],["Fährt dieser Linienbus direkt ins Stadtzentrum?","Bu belediye otobüsü doğrudan şehir merkezine gidiyor mu?","Der Linienbus 'tarifeli belediye otobüsü'dür.",""],["Könnten Sie mir Bescheid geben, wann ich aussteigen muss?","Ne zaman inmem gerektiğini bana haber verebilir misiniz?","Bescheid geben 'haber vermek'tir.",""]]]},{"title":"Otele giriş","lessons":[[["Ich habe ein Zimmer im Voraus gebucht.","Önceden bir oda ayırtmıştım.","Im Voraus buchen 'önceden rezervasyon yaptırmak'tır.",""],["Auf welchen Nachnamen lautet die Buchung?","Rezervasyon hangi soyadı üzerine kayıtlı?","Lautet auf '... adına kayıtlı olmak'tır.",""],["Hier ist Ihre Zimmerkarte samt WLAN-Code.","İşte oda kartınız ve kablosuz internet kodunuz.","Samt '... ile birlikte' edatıdır.",""],["Das Frühstücksbuffet steht von sieben bis zehn Uhr bereit.","Açık büfe kahvaltı saat yediden ona kadar hazırdır.","Das Frühstücksbuffet 'açık büfe kahvaltı'dır.",""]],[["Wäre ein späterer Check-out gegen Aufpreis denkbar?","Ek ücret karşılığında daha geç bir çıkış düşünülebilir mi?","Gegen Aufpreis 'ek ücret karşılığında'dır.",""],["Die Klimaanlage kühlt leider überhaupt nicht.","Klima maalesef hiç soğutmuyor.","Kühlen 'soğutmak' fiilidir.",""],["Könnten Sie uns frische Handtücher aufs Zimmer bringen?","Odaya temiz havlu getirebilir misiniz?","Frische Handtücher 'temiz havlular'dır.",""],["Bis wann müssen wir das Zimmer geräumt haben?","Odayı saat kaça kadar boşaltmış olmalıyız?","Ein Zimmer räumen 'odayı boşaltmak'tır.",""]]]},{"title":"Restoranda sipariş","lessons":[[["Wir hätten gerne einen ruhigen Tisch für zwei Personen.","İki kişi için sakin bir masa rica ediyoruz.","Ruhiger Tisch 'sakin masa' tamlamasıdır.",""],["Dürften wir bitte einen Blick in die Weinkarte werfen?","Şarap listesine bir göz atabilir miyiz lütfen?","Einen Blick werfen 'göz atmak' deyimidir.",""],["Ich entscheide mich für den gegrillten Fisch.","Ben ızgara balığı tercih ediyorum.","Sich entscheiden für '...-e karar vermek'tir.",""],["Wir möchten gerne zahlen, bitte getrennt.","Hesabı ödemek istiyoruz, lütfen ayrı ayrı.","Getrennt zahlen 'ayrı ayrı ödemek'tir.",""]],[["Haben Sie schon gewählt oder darf ich Ihnen behilflich sein?","Seçiminizi yaptınız mı yoksa yardımcı olabilir miyim?","Wählen restoranda 'menüden seçmek'tir.",""],["Wünschen Sie stilles Mineralwasser oder mit Kohlensäure?","Durgun madensuyu mu yoksa gazlı mı arzu edersiniz?","Mit Kohlensäure 'gazlı / sodalı'dır.",""],["Sind in dieser Speise Spuren von Nüssen enthalten?","Bu yemekte kuruyemiş kalıntıları var mı?","Spuren enthalten 'eser miktarda içermek'tir.",""],["Ich leide leider an einer ausgeprägten Glutenunverträglichkeit.","Maalesef belirgin bir glüten intoleransım var.","Die Unverträglichkeit 'intolerans/alerjik tepki'dir.",""]]]},{"title":"Alışveriş ve pazarlık","lessons":[[["Was verlangen Sie für dieses Ausstellungsstück?","Bu teşhir ürünü için ne kadar talep ediyorsunuz?","Verlangen 'fiyat talep etmek'tir.",""],["Führen Sie diesen Artikel auch in einer Konfektionsgröße größer?","Bu ürünü bir beden daha büyük olarak da bulunduruyor musunuz?","Einen Artikel führen 'ürünü satmak/stokta bulundurmak'tır.",""],["Darf ich das kurz in der Umkleidekabine anprobieren?","Bunu soyunma kabininde kısaca deneyebilir miyim?","Anprobieren 'giysi denemek'tir.",""],["Ich schaue mich vorerst bloß ein wenig um, danke.","Şimdilik yalnızca biraz etrafa bakınıyorum, teşekkürler.","Sich umschauen 'etraftaki vitrinlere bakmak'tır.",""]],[["Das übersteigt mein eingeplantes Budget doch deutlich.","Bu miktar planladığım bütçeyi oldukça aşıyor.","Das Budget übersteigen 'bütçeyi aşmak'tır.",""],["Ließe sich am Preis noch ein kleiner Nachlass einräumen?","Fiyatta henüz küçük bir indirim sağlamak mümkün olur muydu?","Einen Nachlass einräumen 'indirim tanımak'tır.",""],["Handelt es sich hierbei bereits um Ihr letztes Wort?","Bu teklifiniz artık son sözünüz mü?","Das letzte Wort 'son söz/fiyat'tır.",""],["Einverstanden, ich nehme das Angebot dankend an.","Anlaştık, teklifi memnuniyetle kabul ediyorum.","Einverstanden 'mutabıkız / anlaştık'tır.",""]]]},{"title":"Yol tarifi","lessons":[[["Wo befindet sich die nächstgelegene Haltestelle?","En yakın durak nerede bulunuyor?","Nächstgelegen 'en yakında bulunan' sıfatıdır.",""],["Gehen Sie immer geradeaus weiter.","Daima dosdoğru ilerlemeye devam edin.","Immer geradeaus 'durmadan düz' demektir.",""],["Biegen Sie an der übernächsten Kreuzung links ein.","Bir sonraki değil daha sonraki kavşaktan sola sapın.","Die Kreuzung 'kavşak' sözcüğüdür.",""],["Das gesuchte Gebäude liegt direkt zu Ihrer Rechten.","Aradığınız bina tam sağınızda kalmaktadır.","Zu Ihrer Rechten 'sağ tarafınızda' demektir.",""]],[["Ist die Fußgängerzone weit von hier entlegen?","Yaya bölgesi buradan çok mu uzakta kalıyor?","Die Fußgängerzone 'yaya bölgesi'dir.",""],["Das sind höchstens zehn Minuten gemächlicher Fußweg.","Burası en fazla on dakikalık aheste bir yürüme yoludur.","Gemächlicher Fußweg 'rahat yürüme mesafesi'dir.",""],["Könnten Sie mir die Wegstrecke auf dem Stadtplan markieren?","Şehir haritasında güzergâhı benim için işaretleyebilir misiniz?","Die Wegstrecke 'güzergâh/yol'dur.",""],["Überqueren Sie die Fahrbahn drüben bei der Fußgängerampel.","Karşıdaki yaya trafik ışığından taşıt yolunu geçiniz.","Die Fahrbahn überqueren 'yolu karşıdan karşıya geçmek'tir.",""]]]},{"title":"Para ve ödeme","lessons":[[["Besteht die Möglichkeit, bargeldlos zu begleichen?","Nakit kullanmadan (kartla) hesabı kapatma imkânı var mı?","Bargeldlos begleichen 'nakitsiz ödemek'tir.",""],["Möchten Sie den Betrag bar entrichten oder mit Karte?","Tutarı nakit mi ödemek istersiniz yoksa kartla mı?","Einen Betrag entrichten 'tutarı ödemek'tir.",""],["Wird kontaktloses Bezahlen hier unterstützt?","Temassız ödeme burada destekleniyor mu?","Kontaktloses Bezahlen 'temassız ödeme'dir.",""],["Hier haben Sie Ihr Rückgeld samt Quittung.","İşte para üstünüz ve makbuzunuz.","Das Rückgeld 'para üstü', die Quittung 'makbuz'dur.",""]],[["Wo stoße ich auf die nächste Wechselstube?","En yakın döviz bürosuna nerede rastlarım / bulurum?","Die Wechselstube 'döviz bürosu'dur.",""],["Ist die Bedienung bereits im Gesamtbetrag inbegriffen?","Servis ücreti toplam tutara önceden dâhil edilmiş midir?","Die Bedienung restoranda servis ücretidir.",""],["Könnten Sie mir bitte einen ordentlichen Bewirtungsbeleg ausstellen?","Bana kurallara uygun bir ağırlama makbuzu düzenleyebilir misiniz?","Der Bewirtungsbeleg gider gösterilen resmî restoran fişidir.",""],["Mir scheint, bei der Gesamtsumme ist ein Rechenfehler unterlaufen.","Bana öyle geliyor ki genel toplamda bir hesap hatası meydana gelmiş.","Ein Fehler ist unterlaufen 'hata meydana gelmiş'tir.",""]]]},{"title":"Sağlık ve eczane","lessons":[[["Ich leide unter akutem Unwohlsein.","Şiddetli bir rahatsızlık çekiyorum.","Leiden unter '+ dativ' rahatsızlık çekmektir.",""],["Mich plagen heftige Migräneanfälle.","Şiddetli migren nöbetleri bana eziyet ediyor.","Plagen 'acı vermek/eziyet etmek'tir.",""],["Welche Apotheke versieht heute den Notdienst?","Bugün hangi eczane nöbetçi hizmeti veriyor?","Den Notdienst versehen 'nöbet görevini yerine getirmek'tir.",""],["Haben Sie ein rezeptfreies Mittel gegen fiebrige Erkältung?","Ateşli soğuk algınlığına karşı reçetesiz bir ilacınız var mı?","Rezeptfreies Mittel 'reçetesiz ilaç'tır.",""]],[["Ich muss mich unverzüglich in ärztliche Behandlung begeben.","Derhâl bir doktora muayene olmak / tedaviye gitmek zorundayım.","In Behandlung begeben 'tedaviye başvurmak'tır.",""],["Können Sie die Schmerzquelle genauer lokalisieren?","Ağrı kaynağını daha kesin şekilde belirleyebilir misiniz?","Lokalisieren 'yerini tespit etmek'tir.",""],["Verabreichen Sie sich jeweils eine Dosis alle acht Stunden.","Her sekiz saatte bir defa bir doz alınız.","Eine Dosis verabreichen 'doz uygulamak/almak'tır.",""],["Ich klage über hohes Fieber und heftige Halsschmerzen.","Yüksek ateş ve şiddetli boğaz ağrısından şikâyetçiyim.","Klagen über '+ akkusativ' bir rahatsızlıktan yakınmaktır.",""]]]},{"title":"Acil durumlar","lessons":[[["Kommen Sie mir bitte schleunigst zu Hilfe!","Lütfen derhâl imdadıma yetişin!","Zu Hilfe kommen 'yardıma koşmak'tır.",""],["Verständigen Sie augenblicklich den Rettungsdienst!","Derhâl acil yardım servisine haber verin!","Verständigen 'haberdar etmek'tir.",""],["Ich habe sämtliche Ausweispapiere verloren.","Bütün kimlik evraklarımı kaybettim.","Sämtliche Ausweispapiere 'tüm kimlik evrakları'dır.",""],["Wo liegt das nächste Polizeirevier?","En yakın polis karakolu nerede bulunuyor?","Das Polizeirevier 'polis karakolu'dur.",""]],[["Man hat mir unbemerkt meine Geldbörse entwendet.","Fark ettirmeden cüzdanımı çaldılar.","Entwenden resmî hırsızlık tutanağında 'çalmak'tır.",""],["Könnten Sie umgehend die Polizei hinzuziehen?","Gecikmeksizin polisi çağırabilir misiniz?","Die Polizei hinzuziehen 'polisi devreye sokmak'tır.",""],["Dort vorne hat sich ein schwerer Verkehrsunfall ereignet.","Orada ileride ağır bir trafik kazası meydana geldi.","Sich ereignen 'meydana gelmek / vuku bulmak'tır.",""],["Ich habe die Orientierung verloren, können Sie mich leiten?","Yön duygumu kaybettim / kayboldum, bana yol gösterebilir misiniz?","Die Orientierung verlieren 'yolunu şaşırmak'tır.",""]]]},{"title":"Telefon, internet ve SIM kart","lessons":[[["Bieten Sie hier einen frei zugänglichen WLAN-Hotspot an?","Burada serbestçe erişilebilir bir kablosuz internet sunuyor musunuz?","Frei zugänglich 'serbestçe erişilebilir'dir.",""],["Würden Sie mir freundlicherweise den Netzwerkschlüssel mitteilen?","Ağ parolasını bana lütfedip bildirebilir miydiniz?","Den Netzwerkschlüssel mitteilen 'ağ anahtarını bildirmek'tir.",""],["Ich möchte eine aufladbare Prepaid-SIM-Karte erwerben.","Yüklenebilir bir ön ödemeli SIM kart satın almak istiyorum.","Erwerben 'satın almak / edinmek'tir.",""],["Verkaufen Sie Tarife mit unbegrenztem Datenvolumen?","Sınırsız veri hacmine sahip tarifeler satıyor musunuz?","Unbegrenztes Datenvolumen 'sınırsız internet'tir.",""]],[["Wie viele Gigabyte Highspeed-Volumen sind im Paket enthalten?","Pakete kaç gigabayt yüksek hızlı internet dâhildir?","Im Paket enthalten 'pakete dâhil'dir.",""],["Wären Sie so zuvorkommend, die Freischaltung für mich vorzunehmen?","Aktivasyonu benim adıma yapma nezaketini gösterir miydiniz?","Die Freischaltung vornehmen 'aktivasyonu yapmak'tır.",""],["Mein Endgerät findet keinerlei Netzempfang.","Cihazım hiçbir şekilde şebeke sinyali bulamıyor.","Der Netzempfang 'şebeke çekimi'dir.",""],["Hätten Sie eine freie Steckdose, an der ich kurz laden darf?","Kısaca şarj edebileceğim boş bir priziniz var mıydı?","Die Steckdose 'elektrik prizi'dir.",""]]]},{"title":"Gezilecek yerler","lessons":[[["Um wie viel Uhr öffnet das Museum seine Pforten?","Müze kapılarını saat kaçta ziyaretçilere açıyor?","Die Pforten öffnen 'kapılarını açmak' mecazıdır.",""],["Wie hoch beläuft sich der reguläre Eintrittspreis?","Normal giriş ücreti ne kadara tekabül etmektedir?","Sich belaufen auf 'bir tutara tekabül etmek'tir.",""],["Gibt es vergünstigte Konditionen für Studierende?","Öğrenciler için indirimli koşullar mevcut mudur?","Vergünstigte Konditionen 'indirimli şartlar'dır.",""],["Wo genau kann man Eintrittskarten im Vorverkauf erwerben?","Ön satış biletleri tam olarak nereden temin edilebilir?","Der Vorverkauf 'ön satış'tır.",""]],[["Wären Sie wohl so nett, ein Foto von uns zu knipsen?","Fotoğrafımızı çekme inceliğinde bulunur muydunuz acaba?","Ein Foto knipsen 'fotoğraf çekivermek' samimi kalıbıdır.",""],["Werden auch Führungen in deutscher Sprache offeriert?","Almanca dilinde rehberli turlar da sunuluyor mu?","Führungen offerieren 'rehberli tur teklif etmek'tir.",""],["Welche Reiseroute würden Sie uns wärmstens ans Herz legen?","Hangi gezi rotasını bize canıgönülden tavsiye ederdiniz?","Ans Herz legen 'hararetle tavsiye etmek'tir.",""],["Welche historischen Sehenswürdigkeiten lohnen hier wirklich den Besuch?","Buralarda hangi tarihi görülecek yerler gerçekten ziyarete değer?","Den Besuch lohnen 'ziyarete değer olmak'tır.",""]]]}],"P":{"A1":[[["Hallo","Merhaba",""],["Ich heiße …","Benim adım …",""],["Wie heißt du?","Adın ne?",""],["Freut mich","Memnun oldum",""],["Woher kommst du?","Nerelisin?",""],["Ich komme aus …","…-den geliyorum",""]],[["Das ist …","Bu …",""],["Meine Familie","Ailem",""],["Mein Vater","Babam",""],["Meine Mutter","Annem",""],["Hast du Geschwister?","Kardeşin var mı?",""],["Ich habe …","Benim … var",""]],[["Einen Tisch für zwei","İki kişilik masa",""],["Die Speisekarte, bitte","Menü lütfen",""],["Ich hätte gerne …","… rica ediyorum",""],["Die Rechnung, bitte","Hesap lütfen",""],["Sehr lecker","Çok lezzetli",""],["Wie viel kostet das?","Bu ne kadar?",""]],[["Wie viel kostet das?","Ne kadar tutuyor?",""],["Das ist zu teuer","Çok pahalı",""],["Eine Nummer kleiner","Bir numara küçük",""],["Ich nehme es","Bunu alıyorum",""],["Wo kann ich zahlen?","Nerede ödeyebilirim?",""],["Bar oder mit Karte?","Nakit mi kartla mı?",""]],[["Wo ist …?","… nerede?",""],["Geradeaus","Düz",""],["Nach links","Sola",""],["Nach rechts","Sağa",""],["In der Nähe","Yakında",""],["Ganz weit","Çok uzakta",""]],[["Ich stehe auf","Kalkarım",""],["Ich frühstücke","Kahvaltı yaparım",""],["Ich fahre zur Arbeit","İşe giderim",""],["Ich komme nach Hause","Eve gelirim",""],["Ich gehe schlafen","Uyumaya giderim",""],["Am Wochenende","Hafta sonu",""]]]},"R":[[{"title":"Ein Tag in Berlin","text":"Mein Name ist Lukas. Ich bin zwanzig Jahre alt und wohne seit einem Jahr in Berlin. Jeden Morgen fahre ich mit der U-Bahn zur Universität. Berlin ist eine sehr lebendige Stadt mit vielen Museen und Parks. Am liebsten lerne ich neue Sprachen.","tr":"Benim adım Lukas. Yirmi yaşındayım ve bir yıldır Berlin'de yaşıyorum. Her sabah metroyla üniversiteye gidiyorum. Berlin çok sayıda müzesi ve parkıyla son derece canlı bir şehirdir. En çok yeni diller öğrenmeyi severim."}],[{"title":"Grüße aus Hamburg","text":"Hallo mein Freund! Ich schreibe dir aus Hamburg. Die Stadt am Wasser ist wunderschön und die frische Brise tut gut. Gestern habe ich den berühmten Hafen besucht und ein leckeres Fischbrötchen gegessen. Ich hoffe, du besuchst mich bald.","tr":"Merhaba dostum! Sana Hamburg'dan yazıyorum. Su kenarındaki bu şehir muhteşem ve taze esinti çok iyi geliyor. Dün meşhur limanı ziyaret ettim ve lezzetli bir balık ekmek yedim. Umarım yakında beni ziyaret edersin."}],[{"title":"Mit dem Rad durch die Stadt","text":"Das Fahrrad ist in deutschen Städten oft das schnellste Verkehrsmittel. Es gibt gut ausgebaute Radwege, man spart Geld und schont gleichzeitig das Klima. Immer mehr Pendler verzichten ganz bewusst auf das Auto.","tr":"Alman şehirlerinde bisiklet çoğunlukla en hızlı ulaşım aracıdır. İyi inşa edilmiş bisiklet yolları vardır; hem para tasarrufu sağlarsınız hem de aynı zamanda iklimi korursunuz. Gittikçe daha fazla çalışan bilinçli olarak arabadan vazgeçiyor."}],[{"title":"Arbeitswelt im Wandel","text":"Die Möglichkeit, von zu Hause aus zu arbeiten, hat den Arbeitsalltag vieler Menschen revolutioniert. Man spart sich den morgendlichen Berufsverkehr, muss jedoch diszipliniert auf eine klare Trennung zwischen Beruf und Feierabend achten.","tr":"Evden çalışma imkânı pek çok insanın günlük iş hayatında devrim yarattı. Sabahki iş trafiğinden kurtulunuyor; ancak mesai ile iş çıkışı dinlenmesi arasında net bir ayrıma disiplinle dikkat edilmesi gerekiyor."}],[{"title":"Wissen im digitalen Zeitalter","text":"Suchmaschinen und digitale Datenbanken machen Wissen allzeit abrufbar. Dadurch verlagert sich die Denkleistung: Statt reine Fakten auswendig zu lernen, kommt es heute vielmehr darauf an, verlässliche Quellen von Fehlinformationen zu unterscheiden.","tr":"Arama motorları ve dijital veri tabanları bilgiyi her an ulaşılabilir kılıyor. Bu nedenle düşünce emeğinin yönü değişti: Salt olguları ezberlemek yerine, günümüzde güvenilir kaynakları yanlış bilgilerden ayırt etmek çok daha önem kazandı."}],[{"title":"Die Kunst der Übersetzung","text":"Eine gelungene literarische Übersetzung ist stets ein schöpferischer Akt. Es genügt keineswegs, Wörter eins zu eins zu übertragen; vielmehr muss die feine Melodie des Urtextes in der Zielsprache völlig neu zum Klingen gebracht werden.","tr":"Başarılı bir edebi çeviri daima yaratıcı bir eylemdir. Sözcükleri bire bir aktarmak asla yetmez; aksine kaynak metnin ince melodisinin erek dilde tamamen yeni baştan tınlatılması gerekir."}]]},"en":{"A1":[{"title":"Tanışma","lessons":[[["Hello, I'm Ali.","Merhaba, ben Ali.","I'm, I am'in kısaltmasıdır; İngilizcede am olmadan cümle kurulmaz.",""],["What's your name?","Adın ne?","Soruda your (senin) kullanılır; Türkçedeki 'adın' ekinin yerini tutar.",""],["Nice to meet you, Ali.","Tanıştığımıza memnun oldum, Ali.","Tanışırken 'I am pleased' yerine kısa ve doğal olan Nice to meet you denir.",""],["Nice to meet you too.","Ben de memnun oldum.","'Ben de' anlamındaki too, cümlenin sonuna gelir; başa gelmez.",""]],[["Where are you from?","Nerelisin?","From soru cümlesinin sonunda kalır; Türkçedeki 'nereden' ekine denk gelir.",""],["I'm from Turkey, and you?","Ben Türkiyeliyim, ya sen?","And you? karşı soruyu kısaca sormanın yaygın yoludur; 'ya sen' anlamındadır.",""],["How old are you?","Kaç yaşındasın?","Yaş sorarken have değil be fiili kullanılır: How old are you.",""],["I'm eighteen years old.","On sekiz yaşındayım.","Yaşta 'I have 18' denmez; I am ile söylenir ve years old çoğul olur.",""]]]},{"title":"Aile ve arkadaşlar","lessons":[[["This is my sister.","Bu benim kız kardeşim.","Sahiplik sıfatı isimden önce gelir: my sister; 'sister my' denmez.",""],["Her name is Ayşe.","Adı Ayşe.","Kız için her, erkek için his kullanılır; Türkçede 'onun' ikisi için de aynıdır.",""],["She is a student.","O bir öğrenci.","Meslek ve durumda tekil isimden önce a veya an gerekir: a student.",""],["She has a big family.","Onun büyük bir ailesi var.","Türkçedeki 'var' burada has ile karşılanır; she, he, it ile has gelir.",""]],[["He is my best friend.","O benim en yakın arkadaşım.","Sıfat isimden önce gelir: best friend; 'friend best' denmez.",""],["They are my parents.","Bunlar benim anne babam.","Parents anne-babadır; relatives akraba demektir, ikisi karıştırılır.",""],["Do you have any brothers?","Hiç erkek kardeşin var mı?","Do ile soruda fiil yalın kalır: have; sorularda some yerine any kullanılır.",""],["No, but I have two sisters.","Hayır, ama iki kız kardeşim var.","İki ve üzeri sayıdan sonra isim çoğul olur: two sisters.",""]]]},{"title":"Kafede ve restoranda","lessons":[[["Hello, a table for two, please.","Merhaba, iki kişilik bir masa lütfen.","Kişi sayısı for two ile söylenir; 'two persons' doğal durmaz.",""],["Here is the menu.","Buyurun, menü.","Bir şeyi uzatırken Here is kullanılır; çoğulsa Here are denir.",""],["I'd like a coffee, please.","Bir kahve istiyorum lütfen.","I'd like, I want'tan daha kibardır; sipariş verirken tercih edilir.",""],["Would you like some water?","Biraz su ister misiniz?","Teklif ederken soruda bile some kullanılır; any değil.",""]],[["I'll have the chicken soup.","Ben tavuk çorbası alayım.","Sipariş verirken I'll have, 'ben alayım' anlamında doğal bir kalıptır.",""],["Does it come with rice?","Yanında pilav geliyor mu?","Does ile soruda fiil yalın kalır: come; 'comes' denmez.",""],["The food is very good.","Yemek çok güzel.","Very sıfattan önce gelir: very good; 'good very' denmez.",""],["Can we have the bill, please?","Hesabı alabilir miyiz lütfen?","Hesap için İngiltere'de bill, Amerika'da check denir.",""]]]},{"title":"Alışveriş","lessons":[[["How much is this shirt?","Bu gömlek ne kadar?","Tek şey için is, çoğul için are: How much are these shoes?",""],["It's twenty dollars.","Yirmi dolar.","Para birimi sayıdan sonra çoğul olur: twenty dollars.",""],["Do you have a smaller size?","Daha küçük bir bedeniniz var mı?","Kısa sıfatlara -er eklenerek karşılaştırma yapılır: small, smaller.",""],["I'll take it, thanks.","Bunu alıyorum, teşekkürler.","Karar verince I'll take it denir; burada buy kullanmak gerekmez.",""]],[["Where can I pay?","Nerede ödeme yapabilirim?","Sıra şöyledir: soru sözcüğü, can, özne, fiil; fiil yalın kalır.",""],["Do you take credit cards?","Kredi kartı geçiyor mu?","Take burada 'kabul etmek' demektir; kelimesi kelimesine 'almak' değildir.",""],["Only cash, I'm afraid.","Maalesef sadece nakit.","I'm afraid kötü haberi yumuşatır; 'korkuyorum' diye çevrilmez.",""],["Can I have a bag, please?","Bir poşet alabilir miyim lütfen?","Can I have, bir şey isterken kullanılan kibar ve çok yaygın bir kalıptır.",""]]]},{"title":"Yol sorma","lessons":[[["Is there a pharmacy near here?","Yakınlarda eczane var mı?","Tekil için Is there, çoğul için Are there; 'Have there' denmez.",""],["Yes, go straight and turn left.","Evet, dümdüz gidin ve sola dönün.","Turn left edat almaz; 'turn to left' sık yapılan bir hatadır.",""],["Take the second street on the right.","Sağdaki ikinci sokağa girin.","Sıra sayısı the ile gelir: the second; sağ taraf için on the right.",""],["The pharmacy is next to the bank.","Eczane bankanın yanında.","Next to 'yanında' demektir; near ise 'yakınında' anlamı verir.",""]],[["Excuse me, where is the station?","Pardon, istasyon nerede?","Where is the station sırası sabittir; 'the station is where' denmez.",""],["Is it far from here?","Buradan uzak mı?","Far soru ve olumsuzda kullanılır; 'Is it far' doğal bir sorudur.",""],["No, it's five minutes away.","Hayır, beş dakika uzaklıkta.","Uzaklık süresi sayı, minutes ve away ile söylenir.",""],["Great, thank you for your help.","Harika, yardımınız için teşekkürler.","Teşekkür edilen şey for ile bağlanır: thank you for.",""]]]},{"title":"Günlük rutin","lessons":[[["I wake up at seven.","Saat yedide uyanırım.","Saat için at kullanılır: at seven; 'in seven' denmez.",""],["I have breakfast at home.","Kahvaltıyı evde yaparım.","Öğün için have kullanılır: have breakfast; do breakfast denmez.",""],["I go to school by bus.","Okula otobüsle giderim.","Araç için by kullanılır ve a veya the gelmez: by bus.",""],["I get home at four.","Eve dörtte gelirim.","Get home'da to kullanılmaz; home burada yer zarfı gibi davranır.",""]],[["What time do you go to bed?","Saat kaçta yatarsın?","What time do you + fiil, Türkçedeki 'saat kaçta' sorusuna denk gelir.",""],["I usually go to bed at eleven.","Genellikle saat on birde yatarım.","Usually ana fiilden önce gelir; 'go usually' denmez.",""],["I never drink coffee at night.","Geceleri asla kahve içmem.","Never zaten olumsuzdur; yanında don't kullanılmaz.",""],["On weekends, I sleep until nine.","Hafta sonları dokuza kadar uyurum.","Until 'e kadar' demektir; hafta sonları için on weekends denir.",""]]]},{"title":"Ev ve odalar","lessons":[[["I live in a small flat.","Küçük bir dairede yaşıyorum.","flat İngiltere'de, apartment ABD'de kullanılır; tekil isimden önce a gelir.",""],["There is a table in the kitchen.","Mutfakta bir masa var.","There is 'var' demektir ve tekil isimlerle kullanılır.",""],["There are two beds in my room.","Odamda iki yatak var.","Çoğul isimlerle there are denir; bed çoğulda beds olur.",""],["The bathroom is next to the bedroom.","Banyo yatak odasının yanında.","next to 'yanında' demektir; yer bildirirken is ile birlikte kullanılır.",""]],[["Is there a TV in the living room?","Oturma odasında televizyon var mı?","Soruda is başa geçer: Is there...? biçiminde sorulur.",""],["No, there isn't.","Hayır, yok.","Kısa cevapta there tekrar edilir; isn't, is not'ın kısaltmasıdır.",""],["My favourite room is the kitchen.","En sevdiğim oda mutfak.","favourite İngiliz yazımıdır; Amerikan yazımı favorite şeklindedir.",""],["The keys are on the sofa.","Anahtarlar koltuğun üzerinde.","Keys çoğul olduğu için is değil are kullanılır; on 'üzerinde' demektir.",""]]]},{"title":"Saat ve günler","lessons":[[["What time is it?","Saat kaç?","Saati sorarken özne olarak it kullanılır: What time is it?",""],["It's half past seven.","Saat yedi buçuk.","half past 'buçuk' demektir; half past seven 7:30'dur.",""],["The lesson starts at nine o'clock.","Ders saat dokuzda başlıyor.","Saatlerle at kullanılır; o'clock yalnızca tam saatlerde söylenir.",""],["I work from Monday to Friday.","Pazartesiden cumaya kadar çalışıyorum.","from ... to ... 'den ... e kadar' demektir; gün adları büyük harfle başlar.",""]],[["What day is it today?","Bugün günlerden ne?","Gün sorulurken What day...? denir; tarih için What's the date? kullanılır.",""],["Today is Saturday, so I'm at home.","Bugün cumartesi, o yüzden evdeyim.","so 'o yüzden' anlamında sonuç bildirir ve virgülden sonra gelir.",""],["My birthday is on the tenth of May.","Doğum günüm on Mayıs.","Tarihlerle on kullanılır ve gün sıra sayısıyla söylenir: the tenth.",""],["See you on Sunday at five.","Pazar günü saat beşte görüşürüz.","Günle on, saatle at kullanılır; See you... veda ederken yaygın bir kalıptır.",""]]]}],"A2":[{"title":"Seyahat ve ulaşım","lessons":[[["I'd like a return ticket to Manchester.","Manchester'a gidiş dönüş bir bilet istiyorum.","Gidiş dönüş bilet İngiltere'de return ticket, Amerika'da round-trip'tir.",""],["What time does the next train leave?","Bir sonraki tren kaçta kalkıyor?","Does ile soruda fiil yalın kalır: leave; 'leaves' denmez.",""],["The train leaves from platform four.","Tren dördüncü perondan kalkıyor.","Tarifedeki seferler için şimdiki değil, geniş zaman kullanılır: leaves.",""],["We'll arrive at the airport before noon.","Öğleden önce havaalanında olacağız.","Arrive sonrası yer için at veya in gelir, to gelmez: arrive at.",""]],[["Excuse me, is this seat taken?","Pardon, bu koltuk dolu mu?","Dolu koltuk için taken denir; full burada doğal durmaz.",""],["I missed my bus, so I walked.","Otobüsü kaçırdım, o yüzden yürüdüm.","So sonucu, because sebebi bildirir; so sonuç cümlesinin başına gelir.",""],["The metro is faster than the bus.","Metro otobüsten daha hızlı.","Than 'den' ekine karşılık gelir; 'faster that' yazılmaz.",""],["I prefer flying because it saves time.","Uçmayı tercih ederim çünkü zaman kazandırır.","Prefer sonrası fiil -ing alır; because arkasında özne ve fiil ister.",""]]]},{"title":"Otelde","lessons":[[["I have a reservation under the name Ali.","Ali adına rezervasyonum var.","Rezervasyon adı under the name ile söylenir; 'on the name' denmez.",""],["Could I have a room with a view?","Manzaralı bir oda alabilir miyim?","Could, can'dan daha kibardır; with ile 'manzaralı' gibi özellik belirtilir.",""],["Breakfast is included in the price.","Kahvaltı fiyata dahil.","Dahil için is included denir; edilgen yapıdır, 'include' tek başına yetmez.",""],["What time is check-out tomorrow?","Yarın çıkış saat kaçta?","Check-out isimdir, fiil olarak check out ayrı yazılır.",""]],[["The Wi-Fi in my room doesn't work.","Odamdaki Wi-Fi çalışmıyor.","Doesn't sonrası fiil yalın kalır: work; 'doesn't works' sık yapılan bir hatadır.",""],["Could you send someone to fix it?","Birini gönderip düzeltmesini sağlar mısınız?","Amaç bildirmek için to + yalın fiil kullanılır: send someone to fix.",""],["The room was too noisy last night.","Oda dün gece çok gürültülüydü.","Too olumsuz bir fazlalık bildirir; very ise sadece derece belirtir.",""],["We'd like to stay one more night.","Bir gece daha kalmak istiyoruz.","Would like to + yalın fiil; one more night tekil kalır.",""]]]},{"title":"Sağlık ve doktor","lessons":[[["I don't feel well today.","Bugün kendimi iyi hissetmiyorum.","Hastalık hissini anlatırken I don't feel well en doğal kalıptır; well burada sıfattır ('iyi, sağlıklı'). feel good daha çok keyifli hissetmeyi anlatır.",""],["I have a headache and a fever.","Başım ağrıyor ve ateşim var.","Ağrılar have a + ağrı adı ile söylenir: have a headache.",""],["When did the pain start?","Ağrı ne zaman başladı?","Did ile soruda fiil yalın kalır: start; 'started' denmez.",""],["It started two days ago.","İki gün önce başladı.","Ago geçmiş zamanla kullanılır ve süreden sonra gelir: two days ago.",""]],[["You should rest and drink more water.","Dinlenmeli ve daha çok su içmelisin.","Should sonrası to gelmez: should rest; fiil yalın kalır.",""],["Take this medicine twice a day.","Bu ilacı günde iki kez al.","Günde iki kez: twice a day; a burada 'başına' anlamındadır.",""],["I'm allergic to penicillin, so please be careful.","Penisiline alerjim var, o yüzden dikkatli olun.","Allergic ile to kullanılır: allergic to; 'with' denmez.",""],["If you feel worse, come back tomorrow.","Daha kötü hissedersen yarın tekrar gel.","If cümlesinde gelecek için şimdiki zaman kullanılır: if you feel.",""]]]},{"title":"Hava durumu ve mevsimler","lessons":[[["It's cold and cloudy today.","Bugün hava soğuk ve bulutlu.","Hava durumunda özne it olur: It's cold; 'Weather is cold' pek denmez.",""],["What's the weather like in winter?","Kışın hava nasıldır?","What's X like? 'X nasıl?' diye betimleme ister; buradaki like fiil (sevmek) değil, edattır.",""],["It usually snows a lot in January.","Ocakta genellikle çok kar yağar.","Snow burada fiildir: it snows; aylarda in kullanılır: in January.",""],["I love spring because the flowers bloom.","Baharı seviyorum çünkü çiçekler açıyor.","Because sebep cümlesi başlatır ve arkasında özne ile fiil ister.",""]],[["It rained all day yesterday.","Dün bütün gün yağmur yağdı.","Rain düzenli fiildir: rained; all day önüne edat almaz.",""],["It's going to be sunny tomorrow.","Yarın hava güneşli olacak.","Belirgin tahminlerde be going to kullanılır; to sonrası fiil yalın kalır.",""],["Summer is hotter than spring here.","Burada yaz, bahardan daha sıcak.","Hot'ta t ikilenir: hotter; kısa sıfatlara -er eklenir.",""],["Take an umbrella, or you'll get wet.","Şemsiye al, yoksa ıslanırsın.","Or burada 'yoksa' demektir; get wet 'ıslanmak' anlamında kullanılır.",""]]]},{"title":"Geçmişte olanlar","lessons":[[["I went to the beach last weekend.","Geçen hafta sonu plaja gittim.","Go'nun geçmişi went'tir; last weekend önüne edat almaz.",""],["We stayed in a small hotel.","Küçük bir otelde kaldık.","Düzenli fiiller geçmişte -ed alır: stay, stayed.",""],["The weather was great, so we swam.","Hava harikaydı, bu yüzden yüzdük.","Swim düzensiz bir fiildir: swam; ezberlemek gerekir.",""],["Did you have fun there?","Orada eğlendin mi?","Did ile soruda fiil yalın kalır: have; 'had' denmez.",""]],[["I didn't sleep well last night.","Dün gece iyi uyuyamadım.","Didn't sonrası fiil yalın kalır: sleep; 'slept' denmez.",""],["My phone broke, so I couldn't call you.","Telefonum bozuldu, o yüzden seni arayamadım.","Couldn't geçmişteki yetersizliği anlatır; sonrasında yalın fiil gelir.",""],["She bought a new bag, but it was expensive.","Yeni bir çanta aldı ama pahalıydı.","But zıtlık bildirir; buy düzensizdir: bought.",""],["What did you do after the class?","Dersten sonra ne yaptın?","Soruda did varsa ana fiil yalın kalır: What did you do.",""]]]},{"title":"Planlar ve davetler","lessons":[[["Are you free on Saturday evening?","Cumartesi akşamı boş musun?","Günler için on kullanılır: on Saturday; 'at Saturday' denmez.",""],["I'm going to have a small party.","Küçük bir parti vereceğim.","Parti için have denir; 'make a party' Türkçeden gelen yaygın bir hatadır.",""],["Would you like to come?","Gelmek ister misin?","Would you like to + fiil bir davettir; Do you want daha az kibardır.",""],["I'd love to, but I'm busy.","Çok isterdim ama meşgulüm.","I'd love to sonrasında fiil tekrar edilmez; to tek başına kalır.",""]],[["I'm meeting my friends at six.","Altıda arkadaşlarımla buluşuyorum.","Kesinleşmiş plan için şimdiki zaman kullanılır: I'm meeting.",""],["Maybe we'll watch a movie later.","Belki sonra bir film izleriz.","Anlık karar ve ihtimalde will kullanılır; maybe cümle başında gelir.",""],["I'll bring some snacks if you like.","İstersen atıştırmalık getiririm.","If cümlesinde gelecek için şimdiki zaman kullanılır: if you like.",""],["Let's meet outside the cinema at seven.","Saat yedide sinemanın önünde buluşalım.","Let's + yalın fiil; outside burada 'önünde' anlamındadır.",""]]]},{"title":"Hobiler ve spor","lessons":[[["I love playing football with my friends on weekends.","Hafta sonları arkadaşlarımla futbol oynamayı seviyorum.","love fiilinden sonra -ing gelir; takım ve top oyunlarında play kullanılır.",""],["She goes swimming every Tuesday evening.","O her salı akşamı yüzmeye gidiyor.","Spor etkinliklerinde go + -ing kalıbı kullanılır: go swimming, go running.",""],["I'm not very good at drawing, but I enjoy it.","Çizimde pek iyi değilim ama zevk alıyorum.","good at edatından sonra fiil -ing alır; enjoy fiilinin nesnesi de gerekir (it).",""],["How often do you go to the gym?","Ne sıklıkla spor salonuna gidersin?","How often sıklığı sorar; cevap twice a week gibi olur.",""]],[["We usually play cards when it rains.","Yağmur yağınca genelde kâğıt oynarız.","usually gibi sıklık zarfları ana fiilden önce gelir.",""],["Would you like to join our running club?","Koşu kulübümüze katılmak ister misin?","Would you like to + fiil nazik bir davettir; join edatsız kullanılır.",""],["He started learning the guitar last year.","Geçen yıl gitar öğrenmeye başladı.","last year geçmiş zaman gerektirir; enstrümanlarda the kullanılır: the guitar.",""],["I prefer reading to watching TV.","Okumayı televizyon izlemeye tercih ederim.","prefer A to B kalıbında her iki taraf da -ing alabilir.",""]]]},{"title":"Telefon ve randevular","lessons":[[["Hello, could I speak to Mr Brown, please?","Merhaba, Bay Brown ile görüşebilir miyim lütfen?","Could I speak to...? telefonda kişiyi istemenin nazik yoludur.",""],["I'm afraid he isn't in the office today.","Maalesef bugün ofiste değil.","I'm afraid burada 'korkuyorum' değil, kötü haberi yumuşatan 'maalesef' demektir.",""],["Can I take a message?","Mesaj alabilir miyim?","take a message 'mesaj almak' demektir; telefonda sık kullanılır.",""],["Please tell her that I called.","Lütfen ona aradığımı söyleyin.","tell'den sonra kişi gelir: tell her that...; say ise kişi almaz.",""]],[["I'd like to make an appointment with the dentist.","Diş hekimine randevu almak istiyorum.","Randevu için take değil make an appointment denir; I'd like to nazik isteği bildirir.",""],["Is Thursday at three o'clock OK for you?","Perşembe saat üçte sana uygun mu?","OK for you 'sana uygun' demektir; gün ve saat ayrı edatlarla verilir.",""],["Sorry, I can't hear you. The line is very bad.","Üzgünüm, sizi duyamıyorum. Hat çok kötü.","Telefon hattı için line kullanılır; can't hear 'duyamıyorum' demektir.",""],["I'll call you back in ten minutes.","On dakika sonra seni geri arayacağım.","in + süre 'şu kadar sonra' demektir; call back 'geri aramak' anlamındadır.",""]]]}],"B1":[{"title":"İş görüşmesi ve iş hayatı","lessons":[[["I've applied for the sales assistant position at your company.","Şirketinizdeki satış asistanlığı pozisyonuna başvurdum.","Present perfect başvuruyu şimdiyle bağlar; apply for denir, apply to değil.",""],["I have worked in a small shop for two years.","İki yıldır küçük bir dükkânda çalışıyorum.","For + süre ile present perfect, Türkçedeki 'iki yıldır çalışıyorum' yapısına denk gelir.",""],["If you give me the job, I'll start next Monday.","Bana işi verirseniz, gelecek pazartesi başlarım.","First conditional: if cümlesinde present simple, ana cümlede will kullanılır.",""],["They asked me if I could work on weekends.","Hafta sonları çalışıp çalışamayacağımı sordular.","Reported speech'te evet/hayır sorusu if ile aktarılır ve düz cümle sırasına döner.",""]],[["I'm looking forward to hearing from you soon.","En kısa zamanda sizden haber almayı dört gözle bekliyorum.","Look forward to'dan sonra fiil -ing alır; buradaki to bir edattır, hearing denir.",""],["My manager told me to hand in the report today.","Müdürüm bana raporu bugün teslim etmemi söyledi.","Tell someone to + fiil kalıbı; hand in 'teslim etmek' anlamında bir phrasal verb'dür.",""],["We've run out of paper, so I'll order some more.","Kâğıdımız bitti, o yüzden biraz daha sipariş vereceğim.","Run out of 'tükenmek' demektir; tükenen şey of'tan sonra gelir.",""],["I think working from home is better than commuting every day.","Bence evden çalışmak her gün işe gidip gelmekten daha iyi.","Karşılaştırmada better than kullanılır; fiil özne olunca -ing alır.",""]]]},{"title":"Okul ve eğitim","lessons":[[["I've been studying English since I was twelve years old.","On iki yaşımdan beri İngilizce çalışıyorum.","Since bir başlangıç noktası verir (since I was twelve); for ise süre verir.",""],["Our teacher gave us a lot of homework yesterday.","Öğretmenimiz dün bize çok ödev verdi.","Homework sayılamayan bir addır; a homework ya da homeworks denmez.",""],["If I pass the exam, I'll apply to university.","Sınavı geçersem üniversiteye başvuracağım.","If cümlesinde gelecek anlamı olsa da will kullanılmaz, present simple gelir.",""],["She said she had missed the lesson because she was ill.","Hasta olduğu için dersi kaçırdığını söyledi.","Reported speech'te geçmişteki olay past perfect'e kayar: had missed.",""]],[["I can't make up my mind about which course to take.","Hangi kursu alacağıma bir türlü karar veremiyorum.","Make up one's mind 'karar vermek' demektir; my, özneye göre değişir.",""],["The lecture was so boring that I nearly fell asleep.","Ders o kadar sıkıcıydı ki neredeyse uyuyakalacaktım.","So + sıfat + that 'o kadar ki' anlamı verir; nearly 'az kalsın' demektir.",""],["You should revise your notes before the exam starts.","Sınav başlamadan önce notlarını tekrar etmelisin.","İngilizcede revise 'tekrar çalışmak' demektir; 'revize etmek' ile karıştırma.",""],["I wish I had more time to study for my finals.","Keşke finallerime çalışmak için daha fazla vaktim olsa.","Wish + past simple şimdiki zamandaki isteği anlatır: had, have değil.",""]]]},{"title":"Teknoloji ve internet","lessons":[[["I've just downloaded a new app to learn vocabulary.","Kelime öğrenmek için az önce yeni bir uygulama indirdim.","Just ile present perfect 'az önce' anlamı verir; just yardımcı fiilden sonra gelir.",""],["My phone keeps freezing, so I have to restart it.","Telefonum sürekli donuyor, bu yüzden yeniden başlatmam gerekiyor.","Keep + -ing bir şeyin tekrar tekrar olduğunu anlatır.",""],["If you forget your password, click on the reset link.","Şifreni unutursan sıfırlama bağlantısına tıkla.","If cümlesinden sonra emir cümlesi gelebilir; click on 'üzerine tıklamak' demektir.",""],["He told me that he had turned off his notifications.","Bildirimlerini kapattığını bana söyledi.","Turn off 'kapatmak' demektir; zamirle turned them off denir, turned off them değil.",""]],[["Have you ever bought something from an online store?","Hiç online bir mağazadan bir şey satın aldın mı?","Have you ever...? deneyim sorar; ever soruda, never olumsuz anlamda kullanılır.",""],["I don't trust websites that ask for too much personal information.","Çok fazla kişisel bilgi isteyen sitelere güvenmem.","That, websites'i niteleyen ilgi zamiridir; Türkçedeki -en sıfat-fiil ekine denk gelir.",""],["Social media can be useful as long as you use it carefully.","Sosyal medya dikkatli kullandığın sürece faydalı olabilir.","As long as 'olduğu sürece' demektir; sonrasında present simple gelir.",""],["I'd rather read a book than scroll on my phone.","Telefonumda gezinmektense kitap okumayı tercih ederim.","Would rather + yalın fiil, than ile birlikte kullanılır ve to almaz.",""]]]},{"title":"Fikir bildirme","lessons":[[["In my opinion, public transport should be cheaper for students.","Bence toplu taşıma öğrenciler için daha ucuz olmalı.","In my opinion virgülle başlar; 'bence' demektir ve I think ile aynı işlevdedir.",""],["I don't think it's a good idea to quit now.","Şimdi bırakmanın iyi bir fikir olduğunu sanmıyorum.","Olumsuzluk think'e gelir: I don't think; I think it isn't denmez.",""],["I see what you mean, but I disagree with that point.","Ne demek istediğini anlıyorum ama bu noktada katılmıyorum.","Disagree with bir şeye ya da kişiye katılmamaktır; am disagree denmez.",""],["If you ask me, we should spend less time on homework.","Bana sorarsan, ödeve daha az vakit ayırmalıyız.","If you ask me, 'bana sorarsan' anlamında samimi bir fikir bildirme kalıbıdır.",""]],[["As far as I'm concerned, learning to cook is essential.","Bana kalırsa yemek yapmayı öğrenmek şart.","As far as I'm concerned 'bana kalırsa' demektir; kişisel görüşü yumuşak sunar.",""],["I'm not sure, but I'd say it's worth trying.","Emin değilim ama bence denemeye değer.","Worth'ten sonra fiil -ing alır: worth trying denir, worth to try denmez.",""],["Personally, I prefer studying in the morning to studying at night.","Şahsen sabahları çalışmayı gece çalışmaya tercih ederim.","Prefer X to Y yapısında than değil to kullanılır; ikisi de -ing alır.",""],["That's a good point, although I'm still not completely convinced.","İyi bir nokta ama yine de tam ikna olmadım.","Although karşıtlık bağlacıdır; but ile aynı cümlede kullanılmaz.",""]]]},{"title":"Deneyimler ve hatıralar","lessons":[[["I'll never forget the day I moved to a new city.","Yeni bir şehre taşındığım günü asla unutmayacağım.","The day'den sonra that ya da when gerekmez; ilgi cümleciği doğrudan gelebilir.",""],["As a child, I used to play outside every day.","Çocukken her gün dışarıda oynardım.","Used to geçmişte bırakılmış alışkanlığı anlatır; fiil yalın kalır: used to play.",""],["I've never been abroad, but I'd love to go someday.","Hiç yurt dışına çıkmadım ama bir gün gitmeyi çok isterim.","Been to 'gidip gelmek' demektir; gone to 'gitti, hâlâ orada' anlamı taşır.",""],["We were walking home when it suddenly started to rain.","Eve yürüyorduk ki birden yağmur başladı.","Süren eylem past continuous, araya giren olay past simple ile anlatılır.",""]],[["Last summer, I got to know a lot of interesting people.","Geçen yaz çok ilginç insanlarla tanıştım.","Get to know 'yakından tanımak' demektir; meet'ten farkı daha derin tanışmadır.",""],["It took us two hours to get to the station.","İstasyona ulaşmamız iki saat sürdü.","It takes + kişi + süre + to-fiil kalıbı 'ne kadar sürdü' anlatır.",""],["That was the best meal I've ever had in my life.","Hayatımda yediğim en güzel yemekti.","Superlative'den sonra present perfect gelir: the best ... I've ever had.",""],["Looking back, I'm glad I didn't give up on my dream.","Dönüp bakınca hayalimden vazgeçmediğime sevindim.","Give up on 'vazgeçmek' demektir; Looking back geriye dönük bir söylem kalıbıdır.",""]]]},{"title":"Para ve bütçe","lessons":[[["I try to save at least twenty percent of my salary every month.","Her ay maaşımın en az yüzde yirmisini biriktirmeye çalışıyorum.","try to + fiil çabalamak, try + -ing ise denemek anlamına gelir.",""],["If I had more money, I would travel around the world.","Daha fazla param olsa dünyayı gezerdim.","If + geçmiş zaman, would + fiil: şimdiki hayalî durumları anlatır.",""],["I spent far too much on clothes last month.","Geçen ay kıyafetlere gereğinden çok fazla para harcadım.","far too much 'aşırı derecede çok' demektir; far, too'yu güçlendirir.",""],["Could you lend me some money until Friday?","Cuma gününe kadar bana biraz borç verir misin?","lend borç vermek, borrow borç almaktır; sık karıştırılırlar.",""]],[["She is saving up for a new laptop.","Yeni bir dizüstü bilgisayar için para biriktiriyor.","save up for 'bir şey için biriktirmek' anlamında bir phrasal verb'dür.",""],["The rent has gone up again, so we need a cheaper flat.","Kira yine arttı, bu yüzden daha ucuz bir daireye ihtiyacımız var.","go up 'artmak' demektir; has gone up sonucu şimdiyle ilişkilendirir.",""],["I rarely carry cash; I usually pay by card.","Nadiren nakit taşırım; genelde kartla öderim.","pay by card'da by ile ödeme aracı a veya the olmadan kullanılır; rarely zaten olumsuz anlamlıdır.",""],["It's worth paying a little more for a product that lasts.","Uzun ömürlü bir ürün için biraz daha fazla ödemeye değer.","worth'ten sonra fiil -ing alır; last burada 'dayanmak' anlamındadır.",""]]]},{"title":"Şikâyet ve müşteri hizmetleri","lessons":[[["I'd like to complain about the service we received last night.","Dün gece aldığımız hizmet hakkında şikâyet etmek istiyorum.","complain about 'hakkında şikâyet etmek' demektir; edat about'tur.",""],["The jacket I bought here yesterday has a hole in it.","Dün buradan aldığım ceketin bir yerinde delik var.","jacket'ten sonra that/which düşebilir: the jacket (that) I bought.",""],["Would it be possible to get a refund?","Paramı geri alabilmem mümkün mü?","Would it be possible to...? çok kibar bir istek kalıbıdır; refund para iadesidir.",""],["I've been waiting for over an hour and nobody has helped me.","Bir saatten fazladır bekliyorum ve kimse bana yardım etmedi.","for + süre ile present perfect continuous kullanılır; nobody zaten olumsuz olduğu için fiil olumlu kalır.",""]],[["I'm sorry for the inconvenience; we'll fix it immediately.","Verdiğimiz rahatsızlık için özür dileriz; hemen düzelteceğiz.","sorry for + isim resmî özür kalıbıdır; inconvenience 'zahmet, rahatsızlık' demektir.",""],["If the problem isn't solved by tomorrow, I'll contact your manager.","Sorun yarına kadar çözülmezse yöneticinizle iletişime geçeceğim.","If cümlesinde gelecek için şimdiki zaman, ana cümlede will kullanılır.",""],["The package arrived damaged, and one item was missing.","Paket hasarlı geldi ve bir ürün eksikti.","arrive'dan sonra durumu bildiren sıfat doğrudan gelir: arrived damaged.",""],["Thank you for your patience; I really appreciate it.","Sabrınız için teşekkürler; gerçekten minnettarım.","appreciate nesne ister, bu yüzden it unutulmaz; 'takdir etmek' anlamındadır.",""]]]},{"title":"Hedefler ve hayaller","lessons":[[["One day I hope to open my own bakery.","Bir gün kendi fırınımı açmayı umuyorum.","hope'tan sonra to + fiil gelir; hope -ing denmez.",""],["By the time I'm thirty, I want to have bought a house.","Otuz yaşına geldiğimde bir ev almış olmak istiyorum.","want to have + V3 gelecekte tamamlanmış olmayı anlatır; by the time 'e geldiğimde' demektir.",""],["I'm planning to take a course in graphic design next year.","Gelecek yıl grafik tasarım kursuna katılmayı planlıyorum.","plan to + fiil; take a course 'kursa katılmak' anlamındadır.",""],["She's determined to pass the exam, whatever it takes.","Ne gerekirse gereksin sınavı geçmeye kararlı.","be determined to 'kararlı olmak' demektir; whatever it takes 'ne gerekirse'.",""]],[["I'll probably move abroad if I find a good job.","İyi bir iş bulursam muhtemelen yurt dışına taşınırım.","probably will'den sonra gelir, olumsuzda ise önce: I probably won't.",""],["My goal is to be fluent in English within two years.","Hedefim iki yıl içinde İngilizceyi akıcı konuşmak.","within two years 'en geç iki yıl içinde' demektir; fluent in bir dil için kullanılır.",""],["It would be great to live by the sea one day.","Bir gün denizin kenarında yaşamak harika olurdu.","would hayalî bir durumu anlatır; by the sea 'deniz kıyısında' demektir.",""],["Setting small goals makes big dreams feel less scary.","Küçük hedefler koymak büyük hayalleri daha az korkutucu hissettirir.","Fiil ismi (Setting) özne olabilir; make + nesne + yalın fiil: makes dreams feel.",""]]]}],"B2":[{"title":"Haberler ve toplum","lessons":[[["According to the report, traffic in big cities has worsened over the past decade.","Rapora göre büyük şehirlerdeki trafik son on yılda kötüleşti.","According to + kaynak, bilginin kaynağını belirtir; to'dan sonra isim gelir.",""],["More bike lanes are being built in order to reduce congestion downtown.","Şehir merkezindeki sıkışıklığı azaltmak için daha fazla bisiklet yolu yapılıyor.","Present continuous passive: are being built, şu anda süren işi edilgen anlatır.",""],["The new metro line, which opened last month, has already attracted thousands of passengers.","Geçen ay açılan yeni metro hattı şimdiden binlerce yolcu çekti.","Virgüllü which ek bilgi verir (non-defining); burada that kullanılamaz.",""],["If the city had invested earlier, commuters wouldn't be stuck in traffic now.","Şehir daha erken yatırım yapsaydı, işe gidenler şimdi trafikte sıkışıp kalmazdı.","Mixed conditional: geçmişteki sebep (had invested), şimdiki sonucu (wouldn't be) etkiler.",""]],[["Volunteering has become more popular among young people, although it takes up free time.","Gönüllülük boş zamanı alsa da gençler arasında daha popüler hâle geldi.","Although ile but birlikte kullanılmaz; take up 'zaman almak' anlamına gelir.",""],["Hundreds of residents are said to have joined the neighborhood clean-up last weekend.","Geçen hafta sonu yüzlerce mahalle sakininin temizliğe katıldığı söyleniyor.","Is said to have + V3 geçmişteki bir olayla ilgili duyumu edilgen aktarır.",""],["Whereas some see volunteering as a duty, others treat it as a hobby.","Kimileri gönüllülüğü bir görev olarak görürken, kimileri onu hobi sayıyor.","Whereas iki karşıt durumu yan yana koyar; 'iken, oysa' anlamındadır.",""],["Local clinics must be better supported if waiting times are to improve.","Yerel kliniklere daha iyi destek verilmeli ki bekleme süreleri düzelsin.","If ... are to improve, bir amaç için gereken koşulu resmî biçimde belirtir.",""]]]},{"title":"Çevre ve sürdürülebilirlik","lessons":[[["If more people recycled, we wouldn't need so many landfill sites.","Daha fazla insan geri dönüşüm yapsa, bu kadar çok çöp sahasına ihtiyacımız olmazdı.","Second conditional: if + past simple, would + yalın fiil; 'olsa, olurdu' kalıbına denk gelir.",""],["Plastic bags, which take centuries to decompose, are being banned in many countries.","Çürümesi yüzyıllar süren plastik poşetler birçok ülkede yasaklanıyor.","Which cümleciği virgüllerle araya girer; Türkçede sıfat-fiil gibi çevrilir.",""],["I wish public transport were more reliable; then fewer people would drive.","Keşke toplu taşıma daha güvenilir olsa; o zaman daha az insan araba kullanırdı.","Wish sonrası were tüm öznelerle kullanılabilir; günlük dilde was da duyulur.",""],["Had we acted ten years ago, the damage would have been much smaller.","On yıl önce harekete geçseydik, zarar çok daha küçük olurdu.","Had we acted, if we had acted'in devrik biçimidir; resmî ve yazılı dilde yaygındır.",""]],[["Solar panels have become so cheap that many households can afford them.","Güneş panelleri o kadar ucuzladı ki birçok hane bunları satın alabiliyor.","So + sıfat + that sonuç bildirir; afford, can ile 'maddi olarak karşılamak' demektir.",""],["Energy that is wasted at home could easily be saved with better insulation.","Evde boşa harcanan enerji, daha iyi yalıtımla kolayca tasarruf edilebilir.","Could be + V3, edilgen yapıda bir olasılığı ya da imkânı anlatır.",""],["Not only does cycling cut emissions, but it also keeps people fit.","Bisiklet sürmek yalnızca salımları azaltmakla kalmaz, insanları formda da tutar.","Not only başa gelirse özne ile yardımcı fiil yer değiştirir: does cycling cut.",""],["Sustainable living must be seen as a long-term habit rather than a trend.","Sürdürülebilir yaşam bir moda değil, uzun vadeli bir alışkanlık olarak görülmeli.","Rather than 'yerine' demektir; must be seen edilgen modal yapıdır.",""]]]},{"title":"Tartışma ve ikna","lessons":[[["I understand your point; however, the evidence suggests otherwise.","Ne demek istediğini anlıyorum; ancak kanıtlar aksini gösteriyor.","However noktalı virgülden sonra gelir ve virgül alır; 'ancak' anlamındadır.",""],["You can't deny that remote work has changed how companies operate.","Uzaktan çalışmanın şirketlerin işleyişini değiştirdiğini inkâr edemezsin.","Deny'dan sonra that cümleciği ya da -ing gelir; 'inkâr etmek' demektir.",""],["If you had listened carefully, you would have noticed the flaw in his argument.","Dikkatle dinleseydin, onun argümanındaki hatayı fark ederdin.","Third conditional: if + had + V3, would have + V3; geçmişte olmayan şeyi anlatır.",""],["It could be argued that strict rules do more harm than good.","Katı kuralların fayda yerine zarar verdiği savunulabilir.","It could be argued that, görüşü ihtiyatlı sunan edilgen bir akademik kalıptır.",""]],[["Many people assume that older workers resist change, but that isn't necessarily true.","Birçok kişi yaşlı çalışanların değişime direndiğini varsayar ama bu mutlaka doğru değil.","Not necessarily 'her zaman öyle değil' demektir; karşı görüşü yumuşakça düzeltir.",""],["Let me put it another way, so that there's no misunderstanding.","Başka türlü ifade edeyim ki yanlış anlaşılma olmasın.","So that amaç bildirir; sonrasında genellikle can, could ya da present simple gelir.",""],["Whatever you say, I still think we should hear both sides.","Ne dersen de, bence yine de iki tarafı da dinlemeliyiz.","Whatever 'her ne olursa' anlamında kullanılır: whatever + özne + fiil.",""],["He must have misunderstood the question, otherwise he wouldn't have answered like that.","Soruyu yanlış anlamış olmalı, yoksa öyle cevap vermezdi.","Must have + V3 geçmişle ilgili güçlü çıkarım yapar; otherwise 'aksi halde' demektir.",""]]]},{"title":"Sağlıklı yaşam ve ruh hâli","lessons":[[["I've been feeling exhausted lately, probably because I haven't been sleeping well.","Son zamanlarda kendimi bitkin hissediyorum, muhtemelen iyi uyuyamadığım için.","Present perfect continuous şimdiyi etkileyen süregelen durumu anlatır: have been feeling.",""],["If I got more sleep, I would probably be much less stressed.","Daha çok uyusam, muhtemelen çok daha az stresli olurdum.","Probably yardımcı fiilden sonra gelir: would probably be; olumsuzda probably wouldn't.",""],["Doctors recommend that adults exercise at least thirty minutes a day.","Doktorlar yetişkinlerin günde en az otuz dakika egzersiz yapmasını önerir.","Recommend that'ten sonra fiil yalın kalır: adults exercise; -s eki gelmez.",""],["Stress can be motivating in small doses, whereas constant pressure is harmful.","Stres küçük dozlarda motive edici olabilir, oysa sürekli baskı zararlıdır.","Whereas cümle ortasında karşıtlık kurar; but'tan daha resmî ve dengeli durur.",""]],[["I used to skip breakfast, but I can't imagine doing that now.","Eskiden kahvaltıyı atlardım ama şimdi bunu yapmayı hayal bile edemiyorum.","Can't imagine'dan sonra fiil -ing alır: doing; 'hayal edememek' anlamındadır.",""],["Being surrounded by supportive friends makes it easier to cope with difficult times.","Destekleyici arkadaşlarla çevrili olmak zor zamanlarla başa çıkmayı kolaylaştırır.","Cope with 'başa çıkmak' demektir; with edatı unutulmaz; make it easier to + fiil.",""],["She looks pale; she might be coming down with something.","Rengi solgun; bir şeye yakalanıyor olabilir.","Come down with 'hasta olmaya başlamak' demektir; might be + -ing tahmin bildirir.",""],["I wish I had taken my mental health more seriously back then.","Keşke o zamanlar ruh sağlığımı daha ciddiye alsaydım.","Wish + past perfect geçmişteki pişmanlığı anlatır; if only ile de aynı kurulur.",""]]]},{"title":"Kariyer ve toplantılar","lessons":[[["Could we go over the agenda before the others join the call?","Diğerleri görüşmeye katılmadan önce gündemi gözden geçirebilir miyiz?","Go over 'gözden geçirmek' demektir; Could we...? teklifi nazikçe sunar.",""],["The deadline has been pushed back, so we have a little more time.","Son tarih ertelendi, yani biraz daha vaktimiz var.","Push back 'ertelemek' demektir; has been pushed back edilgen present perfect'tir.",""],["I'd like to point out that the budget hasn't been approved yet.","Bütçenin henüz onaylanmadığını belirtmek isterim.","Point out 'belirtmek, dikkat çekmek' demektir; resmî toplantılarda sık kullanılır.",""],["Should anything go wrong, please let me know straight away.","Bir şeyler ters giderse lütfen hemen haber verin.","Should + özne, 'if anything should go wrong'un devrik hâlidir; resmî yazışmalarda kullanılır.",""]],[["I'm hoping to be promoted by the end of next year.","Gelecek yıl sonuna kadar terfi etmeyi umuyorum.","Hope + to be + V3 edilgen kurar; promote 'terfi ettirmek' demektir.",""],["She was offered a job abroad, which she turned down without hesitation.","Yurt dışında bir iş teklif edildi, o da hiç tereddüt etmeden reddetti.","Virgülden sonra which önceki cümlenin tamamına gönderme yapar; turn down 'reddetmek'.",""],["Whether you stay or leave, the skills you gain will always be useful.","Kalsan da ayrılsan da kazandığın beceriler her zaman işe yarayacak.","Whether ... or 'ister ... ister' demektir; iki seçeneği birlikte kapsar.",""],["It's essential that every candidate be given an equal chance to prove themselves.","Her adaya kendini kanıtlamak için eşit bir şans verilmesi şart.","It's essential that'ten sonra yalın fiil gelir: be given; should da kullanılabilir.",""]]]},{"title":"Yapay zekâ ve gelecek","lessons":[[["Many experts warn that automation could make some jobs obsolete within a decade.","Birçok uzman, otomasyonun bazı meslekleri on yıl içinde modası geçmiş hâle getirebileceği konusunda uyarıyor.","make + nesne + sıfat: make jobs obsolete; obsolete 'miyadını doldurmuş' demektir.",""],["Whether machines can truly be creative remains a matter of debate.","Makinelerin gerçekten yaratıcı olup olamayacağı tartışma konusu olmaya devam ediyor.","Whether ile başlayan cümlecik özne olabilir; 'olup olmadığı' anlamı verir.",""],["The software was trained on millions of images without the artists' consent.","Yazılım, sanatçıların izni olmadan milyonlarca görsel üzerinde eğitildi.","was trained edilgendir; without + isim 'olmadan' anlamındadır.",""],["Not only does it save time, but it also reduces human error.","Yalnızca zaman kazandırmıyor, insan hatasını da azaltıyor.","Not only başa gelince özne-yardımcı fiil sırası ters döner: does it save.",""]],[["Had the system been tested properly, the accident might never have happened.","Sistem düzgünce test edilmiş olsaydı kaza hiç yaşanmayabilirdi.","If atılıp Had başa alınır; üçüncü tip koşulun resmî ve yazı dilindeki biçimidir.",""],["Critics argue that algorithms tend to reproduce the biases in their data.","Eleştirmenler algoritmaların verilerindeki önyargıları yeniden üretme eğiliminde olduğunu savunuyor.","tend to + fiil 'eğiliminde olmak' demektir; argue that görüş savunmaya yarar.",""],["It is essential that companies be transparent about how their models work.","Şirketlerin modellerinin nasıl çalıştığı konusunda şeffaf olması şarttır.","essential that'ten sonra yalın fiil gelir (be); are değil, subjunctive kullanılır.",""],["I'm not convinced that we should hand such decisions over to a computer.","Bu tür kararları bir bilgisayara bırakmamız gerektiğine ikna olmuş değilim.","hand over 'devretmek' demektir; be convinced that 'ikna olmuş olmak'.",""]]]},{"title":"Kültürel farklılıklar","lessons":[[["It took me a while to get used to the local customs.","Yerel âdetlere alışmam biraz zaman aldı.","get used to + isim/-ing 'alışmak' demektir; used to + fiil ise 'eskiden' anlamındadır.",""],["In some cultures, it is considered rude to refuse a second helping.","Bazı kültürlerde ikinci porsiyonu geri çevirmek kaba sayılır.","It is considered + sıfat + to ... genel kanıyı bildiren resmî bir kalıptır.",""],["What strikes visitors most is how punctual everyone is.","Ziyaretçileri en çok etkileyen şey herkesin ne kadar dakik olduğu.","What ... is ... yapısı bir şeyi vurgular; strike burada 'dikkat çekmek, etkilemek' demektir.",""],["She felt like an outsider until she learned the language.","Dili öğrenene kadar kendini yabancı hissetti.","until + geçmiş zaman 'e kadar' demektir; feel like 'gibi hissetmek'.",""]],[["Humour often doesn't translate well from one language to another.","Mizah çoğu zaman bir dilden diğerine iyi aktarılamaz.","translate burada nesnesiz kullanılır ve 'çevirisi tutmak' anlamına gelir.",""],["Greeting someone with a kiss on the cheek is quite normal in southern Europe.","Güney Avrupa'da birini yanağından öperek selamlamak oldukça normaldir.","Greeting gibi fiil ismi özne olabilir; kiss on the cheek'te edat on'dur.",""],["Although we spoke the same language, we often misunderstood each other.","Aynı dili konuşsak da birbirimizi sık sık yanlış anlıyorduk.","Although ile kurulan cümlede ana cümleye ayrıca but eklenmez.",""],["Living abroad has made me far more open-minded than I used to be.","Yurt dışında yaşamak beni eskisinden çok daha açık fikirli yaptı.","far, more'u güçlendirir; than I used to be 'eskiden olduğumdan' demektir.",""]]]},{"title":"Ekonomi ve tüketim","lessons":[[["Prices have risen sharply since the beginning of the year.","Fiyatlar yılbaşından beri keskin biçimde yükseldi.","since + başlangıç noktası present perfect ile kullanılır; rise nesne almaz.",""],["Consumers are increasingly turning to second-hand goods to cut costs.","Tüketiciler maliyetleri düşürmek için giderek daha çok ikinci el ürünlere yöneliyor.","turn to 'yönelmek' demektir; to cut costs amaç bildirir.",""],["The government is under pressure to bring inflation under control.","Hükümet enflasyonu kontrol altına almak için baskı altında.","under pressure to + fiil; bring ... under control 'kontrol altına almak'.",""],["Were it not for tourism, the local economy would collapse.","Turizm olmasa yerel ekonomi çökerdi.","Were it not for 'olmasaydı/olmasa' demektir; resmî ve yazılı bir kalıptır.",""]],[["Many people buy things they don't need simply because they are on sale.","Birçok insan, sadece indirimde oldukları için ihtiyaç duymadıkları şeyleri satın alıyor.","on sale ABD'de 'indirimde' demektir; İngiltere'de bunun için genelde in the sale denir.",""],["Small businesses struggle to compete with large online retailers.","Küçük işletmeler büyük çevrim içi perakendecilerle rekabet etmekte zorlanıyor.","struggle to + fiil 'zorlanmak'; compete with 'ile rekabet etmek'.",""],["The company went bankrupt after its debts piled up.","Şirket borçları birikince iflas etti.","go + sıfat durum değişimini anlatır: go bankrupt; pile up 'birikmek'.",""],["The economy is expected to grow by two percent next year.","Ekonominin gelecek yıl yüzde iki büyümesi bekleniyor.","is expected to + fiil beklentiyi edilgen bildirir; grow by oranı gösterir.",""]]]}],"C1":[{"title":"Soyut kavramlar ve eleştirel düşünce","lessons":[[["It is important to draw a clear distinction between correlation and causation.","Korelasyon ile nedensellik arasında net bir ayrım yapmak önemlidir.","draw a distinction: ayrım yapmak; between A and B ile birlikte kullanılır.",""],["The study sheds light on why some people resist changing their long-held beliefs.","Çalışma, bazı insanların neden köklü inançlarını değiştirmeye direndiğine ışık tutuyor.","shed light on: ışık tutmak, bir konuyu aydınlatmak demektir.",""],["Rarely do we question assumptions that seem perfectly obvious to us.","Bize son derece açık görünen varsayımları nadiren sorgularız.","Rarely başa gelince yardımcı fiil özneden önce gelir: Rarely do we.",""],["Not only did the experiment fail, but it also challenged everything we had taken for granted.","Deney yalnızca başarısız olmakla kalmadı, doğru kabul ettiğimiz her şeyi de sorgulattı.","Not only did + özne + yalın fiil devrik yapıdır; take for granted: doğal kabul etmek.",""]],[["Before accepting the claim, we should examine the evidence it is based on.","İddiayı kabul etmeden önce dayandığı kanıtları incelemeliyiz.","Cümle sonundaki on edatı, based on yapısından kalır: dayandığı kanıtlar.",""],["Her argument rests on the assumption that human behavior is entirely predictable.","Onun argümanı, insan davranışının tamamen öngörülebilir olduğu varsayımına dayanıyor.","rest on: dayanmak; the assumption that ... ile varsayımın içeriği açıklanır.",""],["Had the data been analyzed more carefully, the error would have been spotted earlier.","Veriler daha dikkatli analiz edilseydi hata daha erken fark edilirdi.","If'siz devrik koşul: Had + özne + V3, would have + V3 (geçmişe yönelik).",""],["The tendency to seek out only confirming evidence undermines even the most rigorous reasoning.","Yalnızca doğrulayıcı kanıt arama eğilimi, en titiz akıl yürütmeyi bile zayıflatır.","tendency to + fiil: isim öbeği özne olur; undermine: temelinden zayıflatmak.",""]]]},{"title":"Akademik ve resmi yazışma","lessons":[[["I am writing to enquire about the availability of the position advertised on your website.","Web sitenizde ilan edilen pozisyonun açık olup olmadığını öğrenmek için yazıyorum.","I am writing to ...: resmî yazının klasik açılışı; enquire about: bilgi almak.",""],["Please find attached the documents you requested, together with a brief covering letter.","Talep ettiğiniz belgeler, kısa bir ön yazıyla birlikte ekte sunulmuştur.","Please find attached: ekte sunulmuştur anlamında resmî e-posta kalıbı.",""],["Should you require any further information, please do not hesitate to contact me.","Daha fazla bilgiye ihtiyaç duyarsanız lütfen benimle iletişime geçmekten çekinmeyin.","Should you require = If you require; if'siz devrik koşul resmî yazışmada yaygındır.",""],["I would be grateful if you could confirm receipt of this message at your earliest convenience.","Bu iletinin size ulaştığını en kısa zamanda teyit ederseniz minnettar olurum.","at your earliest convenience: size uygun ilk fırsatta; nazik bir süre isteme kalıbı.",""]],[["This paper seeks to examine the extent to which social media influences academic performance.","Bu makale, sosyal medyanın akademik başarıyı ne ölçüde etkilediğini incelemeyi amaçlıyor.","the extent to which: ne ölçüde; akademik girişlerde sık kullanılan bir kalıptır.",""],["The findings are consistent with previous research, although the sample size was relatively limited.","Bulgular önceki araştırmalarla tutarlı, ancak örneklem büyüklüğü nispeten sınırlıydı.","consistent with: ile tutarlı; edat with'tir, to değil.",""],["It has been argued that these results should be interpreted with considerable caution.","Bu sonuçların büyük bir dikkatle yorumlanması gerektiği ileri sürülmüştür.","It has been argued that: edilgen, kişisiz akademik yapı; kaynak belirtmeden görüş aktarır.",""],["Notwithstanding these limitations, the study makes a valuable contribution to the existing literature.","Bu sınırlılıklara rağmen çalışma, mevcut literatüre değerli bir katkı sağlıyor.","Notwithstanding = despite; make a contribution: katkı sağlamak.",""]]]},{"title":"Kültür, sanat ve medya","lessons":[[["The exhibition brings together works that explore the fragile relationship between memory and identity.","Sergi, bellek ile kimlik arasındaki kırılgan ilişkiyi irdeleyen eserleri bir araya getiriyor.","bring together: bir araya getirmek; works burada sanat eserleri anlamındadır.",""],["What makes her paintings so striking is the way she uses light.","Resimlerini bu kadar etkileyici yapan şey, ışığı kullanış biçimi.","What ... is ...: vurgulu yarık cümle; asıl nokta cümlenin sonuna gelir.",""],["Critics have praised the film for its restraint, though some found the pacing sluggish.","Eleştirmenler filmi ölçülülüğü için övdü, ancak bazıları temposunu ağır buldu.","praise someone for something: övmek; though ikinci bir karşıt görüş ekler.",""],["Few works of contemporary art have provoked such heated debate in recent years.","Çağdaş sanatta son yıllarda bu kadar hararetli tartışma yaratan çok az eser olmuştur.","Few olumsuz anlam taşır (çok az); a few ise olumludur (birkaç).",""]],[["Most of us get our news from sources that simply confirm what we already believe.","Çoğumuz haberleri, zaten inandığımız şeyi doğrulayan kaynaklardan alıyoruz.","get news from: haber almak; what we already believe: zaten inandığımız şey.",""],["The documentary raises uncomfortable questions about how headlines can shape public perception.","Belgesel, manşetlerin kamuoyu algısını nasıl biçimlendirebildiği hakkında rahatsız edici sorular gündeme getiriyor.","raise questions: soru gündeme getirmek; raise geçişli, rise geçişsizdir.",""],["Only when readers learn to question sources will misinformation lose its power.","Ancak okurlar kaynakları sorgulamayı öğrendiğinde yanlış bilgi gücünü yitirecek.","Only when başta gelince ana cümlede devrik düzen kurulur: will misinformation lose.",""],["Whether or not you enjoy the genre, it is hard to deny the series' cultural impact.","Türü sevseniz de sevmeseniz de dizinin kültürel etkisini yadsımak zor.","Whether or not: ister ... ister ...; it is hard to deny ölçülü bir kabul bildirir.",""]]]},{"title":"Diplomasi ve nezaket","lessons":[[["I was wondering whether you might be able to reschedule our meeting for next week.","Toplantımızı gelecek haftaya alıp alamayacağınızı merak ediyordum.","I was wondering whether + might: çifte yumuşatma; rica çok kibar ve dolaylı olur.",""],["With all due respect, I see the matter slightly differently from my colleagues.","Tüm saygımla, konuya meslektaşlarımdan biraz farklı bakıyorum.","With all due respect: karşı görüşü nazikçe açar; genelde bir itirazın habercisidir.",""],["I'm afraid we won't be able to accept the proposal in its current form.","Maalesef teklifi mevcut haliyle kabul edemeyeceğiz.","I'm afraid: kötü haberi yumuşatır; gerçek bir korku değil, nezaket kalıbıdır.",""],["Much as we appreciate your offer, we feel the timing is not quite right.","Teklifinizi ne kadar takdir etsek de zamanlamanın pek uygun olmadığını düşünüyoruz.","Much as = although; resmî bir karşıtlık bağlacıdır ve reddi nazikçe başlatır.",""]],[["We are delighted to announce a new partnership between our two research institutions.","İki araştırma kurumumuz arasında yeni bir ortaklık duyurmaktan memnuniyet duyuyoruz.","delighted to announce: resmî duyuru kalıbı; announce a partnership: ortaklık duyurmak.",""],["Both parties have agreed to work towards a mutually beneficial solution.","Her iki taraf, karşılıklı fayda sağlayacak bir çözüm için çalışmayı kabul etti.","Both parties: diplomasi ve hukuk dilinde taraflar; work towards: hedefe doğru çalışmak.",""],["Had it not been for your support, the negotiations might well have collapsed.","Desteğiniz olmasaydı müzakereler büyük olasılıkla çökerdi.","Had it not been for = olmasaydı; might well: oldukça olası anlamında güçlü ihtimal.",""],["We look forward to deepening our cooperation and to hearing your thoughts on the matter.","İşbirliğimizi derinleştirmeyi ve konuya dair görüşlerinizi duymayı sabırsızlıkla bekliyoruz.","look forward to + -ing: buradaki to bir edattır, bu yüzden fiil -ing alır.",""]]]},{"title":"Temkinli ve yumuşatılmış dil","lessons":[[["It would seem that the figures have been somewhat overstated.","Rakamlar bir ölçüde abartılmış gibi görünüyor.","It would seem ve somewhat iddiayı yumuşatan temkinli dil (hedging) örnekleridir.",""],["This is, to some extent, a matter of personal preference.","Bu, bir dereceye kadar kişisel tercih meselesi.","to some extent araya girerek iddianın kapsamını daraltır; virgüllerle ayrılır.",""],["I may be wrong, but I suspect the delay was deliberate.","Yanılıyor olabilirim ama gecikmenin kasıtlı olduğundan şüpheleniyorum.","I may be wrong, but itirazdan önce nezaket katar; suspect 'sanmak, şüphelenmek' demektir.",""],["The evidence points to, rather than proves, a link between the two.","Kanıtlar, ikisi arasındaki bağı kanıtlamaktan çok ona işaret ediyor.","point to ile prove arasındaki farka dayanır; rather than karşıtlık kurar.",""]],[["Tentatively, I'd suggest we postpone the launch.","Temkinli bir öneri olarak lansmanı ertelememizi önerirdim.","Tentatively cümle başında kesin olmayan bir öneriyi işaretler; I'd suggest sertliği azaltır.",""],["Few, if any, of the participants noticed the change.","Katılımcıların çok azı, hatta hiçbiri, değişikliği fark etmedi.","few, if any 'varsa bile çok az' anlamına gelir; sayıyı sıfıra yaklaştırır.",""],["That is not to say the plan is without merit.","Bu, planın hiçbir değeri olmadığı anlamına gelmez.","That is not to say ... önceki cümlenin yanlış anlaşılmasını önleyen bir kalıptır.",""],["By and large, the results tend to bear out the original hypothesis.","Genel olarak sonuçlar özgün hipotezi doğrular nitelikte.","bear out 'doğrulamak', by and large 'genel olarak' demektir.",""]]]},{"title":"Psikoloji ve davranış","lessons":[[["Procrastination is rarely about laziness; it is more often a way of avoiding discomfort.","Erteleme alışkanlığı nadiren tembellikle ilgilidir; çoğunlukla rahatsızlıktan kaçmanın bir yoludur.","Noktalı virgül birbiriyle bağlantılı iki bağımsız cümleyi birleştirir; a way of + -ing kullanılır.",""],["Once a habit has taken root, it is remarkably hard to dislodge.","Bir alışkanlık kök saldı mı onu yerinden oynatmak çok zordur.","Once + present perfect 'bir kez ...dı mı' anlamındadır; take root mecazi olarak 'yerleşmek'.",""],["People tend to overestimate how closely others are scrutinising them.","İnsanlar başkalarının kendilerini ne kadar yakından incelediğini abartma eğilimindedir.","Dolaylı soruda düz cümle sırası kullanılır: how closely others are; scrutinise 'dikkatle incelemek'.",""],["Having been rejected once, he became wary of putting himself forward again.","Bir kez reddedildikten sonra yeniden öne çıkmaktan çekinir oldu.","Having been + V3 önceki edilgen olayı gösterir; wary of + -ing 'çekinmek'.",""]],[["Her composure under pressure belied the anxiety she felt inside.","Baskı altındaki soğukkanlılığı içindeki kaygının tam tersini gösteriyordu.","belie, görünüşün gerçeği yansıtmadığını anlatan resmî bir fiildir; composure 'soğukkanlılık'.",""],["The more we dwell on a mistake, the harder it becomes to move on.","Bir hatanın üzerinde ne kadar çok durursak, devam etmek o kadar zorlaşır.","The more ..., the harder ... orantılı artışı anlatır; dwell on 'üzerinde durmak'.",""],["Empathy is not so much a feeling as a skill that can be trained.","Empati bir duygudan çok, geliştirilebilen bir beceridir.","not so much A as B 'A'dan çok B' demektir.",""],["He was prone to bouts of self-doubt, however accomplished he appeared.","Ne kadar başarılı görünürse görünsün, ara ara kendinden şüphe etmeye yatkındı.","however + sıfat + özne + fiil 'ne kadar ... olursa olsun' demektir; prone to 'yatkın'.",""]]]}],"C2":[{"title":"Deyimler ve mecazlar","lessons":[[["Learning a language is a marathon, not a sprint, so pace yourself.","Dil öğrenmek sprint değil maraton; o yüzden gücünü iyi kullan.","a marathon, not a sprint: uzun soluklu iş benzetmesi; pace yourself: temponu ayarla.",""],["She finally broke the ice by asking everyone about their favorite childhood meal.","Herkese çocukluktaki en sevdiği yemeği sorarak sonunda buzları eritti.","break the ice: ortamı yumuşatmak; Türkçedeki 'buzları eritmek' ile aynı mecazdır.",""],["Don't beat around the bush; just tell me what the manager actually said.","Lafı dolandırma; müdürün tam olarak ne dediğini söyle bana.","beat around the bush: lafı dolandırmak; doğrudan konuşma isteyen bir uyarıdır.",""],["That last remark was the straw that broke the camel's back for most of us.","O son söz, çoğumuz için bardağı taşıran son damla oldu.","the straw that broke the camel's back: 'bardağı taşıran son damla' deyimine denk gelir.",""]],[["Time is a thief that steals our best years before we notice.","Zaman, en güzel yıllarımızı biz fark etmeden çalan bir hırsızdır.","Time is a thief: zamanı kişileştiren doğrudan mecaz; like ya da as kullanılmaz.",""],["Their relationship hit a rough patch, but they weathered the storm together.","İlişkileri zor bir döneme girdi ama fırtınayı birlikte atlattılar.","weather the storm: fırtınayı atlatmak; weather burada fiildir, dayanmak anlamına gelir.",""],["He has been burning the candle at both ends since the new project started.","Yeni proje başladığından beri hem gündüz hem gece çalışıp kendini tüketiyor.","burn the candle at both ends: aşırı çalışıp dinlenmemek; has been + -ing süreklilik verir.",""],["Her words were music to my ears after months of uncertainty and silence.","Aylarca süren belirsizlik ve sessizlikten sonra sözleri kulağıma müzik gibi geldi.","music to my ears: duymak istediğim güzel haber; sevindiren söz için kullanılır.",""]]]},{"title":"İnce anlam farkları","lessons":[[["I could barely hear the speaker, so I hardly understood the second half.","Konuşmacıyı zar zor duyuyordum, bu yüzden ikinci yarıyı neredeyse hiç anlamadım.","barely: güçlükle başarmak; hardly: neredeyse hiç; ikisi de not ile kullanılmaz.",""],["Hardly had we sat down when the lights went out.","Daha yeni oturmuştuk ki ışıklar söndü.","Hardly had ... when: '-ir -mez' anlamı verir (oturur oturmaz); başta olunca devrik olur, ardından when gelir.",""],["Are you implying that I made a mistake, or am I inferring too much?","Hata yaptığımı mı ima ediyorsun, yoksa ben mi fazla anlam çıkarıyorum?","imply: ima etmek (söyleyen); infer: çıkarım yapmak (dinleyen); sık karıştırılır.",""],["He seldom complains, which is why his silence today seemed so telling.","Nadiren şikâyet eder, bu yüzden bugünkü sessizliği çok şey anlatıyordu.","telling sıfat olarak 'çok şey ele veren, manidar' demektir.",""]],[["She was not angry so much as disappointed by how the evening had gone.","Kızgın olmaktan çok, akşamın nasıl geçtiğinden hayal kırıklığına uğramıştı.","not so much A as B: A'dan çok B; duygunun doğru adını koyan ince bir karşılaştırma.",""],["The offer sounded generous, but there was a catch hidden in the small print.","Teklif cömert görünüyordu ama küçük puntolarda gizli bir tuzak vardı.","catch: gizli engel ya da tuzak; the small print: sözleşmedeki küçük yazılı şartlar.",""],["I would rather you told me now than let me find out later.","Daha sonra kendi başıma öğrenmektense şimdi söylemeni tercih ederim.","would rather + özne + V2: şimdiki ya da gelecek tercih bildirir; geçmiş zaman anlamı yoktur.",""],["Whatever you may think of his methods, you cannot deny that they worked.","Yöntemleri hakkında ne düşünürsen düşün, işe yaradıklarını inkâr edemezsin.","Whatever you may think of: ne düşünüyor olursan ol; may burada kabulü gösterir.",""]]]},{"title":"Edebî ve yüksek üslup","lessons":[[["Down the narrow lane came the sound of a violin, thin and achingly sweet.","Dar sokağın aşağısından, ince ve yürek burkan tatlılıkta bir keman sesi geliyordu.","Yer zarfı başa gelince özne fiilden sonra gelir: came the sound; edebî devriklik.",""],["Little did she know that the letter would change the course of her life.","Mektubun hayatının akışını değiştireceğini hiç bilmiyordu.","Little did she know: olacaklardan habersizliği anlatan klasik anlatı kalıbı; devrik yapı.",""],["The sea lay still beneath a sky the colour of old pewter.","Deniz, eski kalay rengi bir gökyüzünün altında durgun uzanıyordu.","the colour of ...: renk benzetmesi; lay, lie fiilinin geçmişi (uzanmak, durmak).",""],["So vast was the silence that even our footsteps seemed an intrusion.","Sessizlik o kadar uçsuz bucaksızdı ki adım seslerimiz bile rahatsız edici bir müdahale gibi geldi.","So + sıfat + was + özne: o kadar ki; sıfatı öne almak edebî vurgu sağlar.",""]],[["It is not the strongest who survive, but those most able to adapt.","Hayatta kalanlar en güçlüler değil, uyum sağlamaya en yatkın olanlardır.","It is not X but Y: yarık cümleyle karşıtlık kurar; retorikte vurgu yaratır.",""],["To read widely is to live many lives, and to write is to keep them.","Çok okumak pek çok hayat yaşamaktır, yazmak ise onları saklamaktır.","To + fiil is to + fiil: iki eylemi eşitleyen özdeyiş kalıbı; paralel yapı etkiyi artırır.",""],["Whatever the future holds, whoever we become, we will carry this place with us.","Gelecek ne getirirse getirsin, kim olursak olalım, bu yeri yanımızda taşıyacağız.","Art arda Whatever / whoever yapıları ritim ve vurgu katar; buna anafora denir.",""],["Not a day passes without my thinking of the village where I grew up.","Çocukluğumun geçtiği köyü düşünmediğim tek bir gün bile geçmiyor.","Not a day passes without + -ing: hiçbir gün ... olmadan; without sonrası iyelik + -ing alır.",""]]]},{"title":"Ekonomi, hukuk ve bilim dili","lessons":[[["Inflation has eroded purchasing power, leaving many households struggling to make ends meet.","Enflasyon alım gücünü aşındırdı; birçok hane geçimini zor sağlıyor.","make ends meet: geçinmek; erode: yavaş yavaş değer kaybettirmek, aşındırmak.",""],["Demand for housing has outstripped supply, driving prices up sharply across the region.","Konut talebi arzı aştı ve bölge genelinde fiyatları keskin biçimde yukarı çekti.","outstrip: aşmak, geride bırakmak; sondaki -ing sonucu belirtir: driving prices up.",""],["Economists caution that a prolonged downturn could leave the labor market permanently scarred.","Ekonomistler, uzun süren bir durgunluğun işgücü piyasasında kalıcı izler bırakabileceği uyarısında bulunuyor.","caution that: uyarmak; scarred mecazi olarak kalıcı hasar görmüş demektir.",""],["Were the central bank to raise rates further, borrowing costs would climb considerably.","Merkez bankası faizleri daha da artıracak olursa borçlanma maliyetleri hayli yükselir.","Were + özne + to + fiil: varsayımsal if'siz koşul; resmî ekonomi metinlerinde yaygındır.",""]],[["The defendant was acquitted for lack of evidence, but the ruling remains open to appeal.","Sanık delil yetersizliğinden beraat etti, ancak karara karşı temyize gidilebilir.","acquit: beraat ettirmek (edilgen: beraat etmek); open to appeal: temyize açık.",""],["The contract shall be deemed void if either party fails to fulfil its obligations.","Taraflardan biri yükümlülüklerini yerine getirmezse sözleşme hükümsüz sayılır.","shall be deemed: sayılır; sözleşme dilinde shall zorunluluk bildirir, gelecek değil.",""],["While the hypothesis is plausible, it has yet to be tested under controlled conditions.","Hipotez makul olsa da henüz kontrollü koşullarda sınanmadı.","has yet to be + V3: henüz yapılmadı; olumsuz çekim olmadan 'henüz' anlamı verir.",""],["The results, though preliminary, suggest a significant correlation that warrants further investigation.","Sonuçlar ön nitelikte olsa da daha fazla araştırmayı gerektiren anlamlı bir ilişki olduğunu düşündürüyor.","warrant: gerektirmek, haklı kılmak; though preliminary = though they are preliminary.",""]]]},{"title":"Retorik araçlar","lessons":[[["He promised much, delivered little, and apologised for nothing.","Çok söz verdi, az iş yaptı ve hiçbir şey için özür dilemedi.","Üç öğeli sayım (tricolon) ritim yaratır; son öğe genelde en sert olandır.",""],["To err is human; to blame others is political.","Hata yapmak insanidir; başkasını suçlamak siyasidir.","Pope'un 'To err is human' sözünü andıran paralel yapı ve karşıtlık (antitez) kullanılmıştır.",""],["Surely no one here would argue that we should do nothing?","Burada hiç kimse hiçbir şey yapmamamız gerektiğini savunmaz, değil mi?","Surely ile başlayan soru retoriktir; cevap olarak zaten 'hayır' beklenir.",""],["I will not rest, I will not yield, and I will not be silenced.","Dinlenmeyeceğim, pes etmeyeceğim, susturulamayacağım.","Aynı yapının başta tekrarı (anafora) kararlılığı vurgular.",""]],[["With all due respect, that argument collapses under its own weight.","Tüm saygımla, bu argüman kendi ağırlığı altında çöküyor.","With all due respect çoğu zaman sert bir itirazın habercisidir; collapse under its own weight mecazdır.",""],["If this is progress, then I fear we have mistaken motion for direction.","Bu ilerlemeyse, hareketle yönü karıştırmışız demektir.","mistake A for B 'A'yı B sanmak' demektir; alaycı bir If ... then yapısı kullanılmıştır.",""],["One might be forgiven for thinking the report was written to confirm its conclusions.","Raporun, sonuçlarını doğrulamak için yazıldığını düşünen birini kimse suçlayamaz.","be forgiven for -ing 'öyle düşünmek şaşırtıcı değil' demenin iğneleyici bir yoludur.",""],["Let us be clear: this is not a setback; it is a reckoning.","Açık olalım: bu bir gerileme değil, bir hesaplaşma.","not A; it is B düzeltici karşıtlık kurar; Let us be clear dikkat çeker.",""]]]},{"title":"İroni ve ima","lessons":[[["Well, that went swimmingly.","Eh, pek güzel gitti doğrusu.","Kötü bir sonuçtan sonra söylenirse swimmingly ('sorunsuzca') alaycı olur; ironiyi ton belirler.",""],["She was, shall we say, economical with the truth.","O, tabiri caizse, gerçeği idareli kullanıyordu.","economical with the truth 'yalan söylemek'in ironik ve kibar karşılığıdır.",""],["That was no small achievement for a first-time director.","İlk kez yönetmenlik yapan biri için bu hiç de küçük bir başarı değildi.","no small gibi olumsuzla olumluyu vurgulamaya litotes denir.",""],["Her praise was so faint that it read as criticism.","Övgüsü o kadar cılızdı ki eleştiri gibi okunuyordu.","faint praise, damn with faint praise ('cılız övgüyle yermek') kalıbını çağrıştırır.",""]],[["How refreshing to hear a politician admit a mistake; I almost fainted.","Bir politikacının hata kabul ettiğini duymak ne ferahlatıcı; neredeyse bayılacaktım.","Abartılı övgüyle yapılan alay, beklenti ile gerçek arasındaki uçurumdan doğar.",""],["I'm sure it was merely an oversight that my name was left off the list.","Adımın listeye alınmaması herhalde sadece bir gözden kaçmaydı.","I'm sure ... merely, söylenenin aksine inanılmadığını ima eder; leave off 'dışarıda bırakmak'.",""],["To say the meeting was productive would be a generous exaggeration.","Toplantının verimli geçtiğini söylemek cömert bir abartı olurdu.","To say ... would be ... kalıbı eleştiriyi kibar ama sert biçimde dile getirir.",""],["The silence that followed said more than any reply could have.","Ardından gelen sessizlik her cevaptan daha fazlasını söyledi.","could have + V3 geçmişteki olasılığı anlatır; sessizliğin 'söylemesi' kişileştirmedir.",""]]]}],"G":[{"title":"Selamlaşma ve nezaket","lessons":[[["Excuse me, could you help me?","Affedersiniz, bana yardım edebilir misiniz?","Could you ...? en yaygın kibar rica kalıbıdır; Excuse me ile dikkat çekilir.",""],["Thank you very much.","Çok teşekkür ederim.","Very much teşekkürü güçlendirir; cevap olarak genelde You're welcome denir.",""],["You're welcome.","Rica ederim.","Teşekküre verilen standart yanıttır; No problem de aynı anlama gelir.",""],["Sorry, I don't understand.","Üzgünüm, anlamıyorum.","Anlamadığında en çok işe yarayan kalıp; Sorry konuşmayı nazikçe başlatır.",""]],[["Could you speak more slowly, please?","Biraz daha yavaş konuşabilir misiniz?","More slowly daha yavaş demektir; please ricayı yumuşatır.",""],["Pardon? Could you say that again?","Efendim? Bunu tekrar söyler misiniz?","Pardon? duyamadığında söylenir; Türkçedeki Efendim? gibi kullanılır.",""],["Do you speak English?","İngilizce konuşuyor musunuz?","Do you speak ...? dil sormanın kalıbıdır; You speak English mi denmez.",""],["How are you today?","Bugün nasılsınız?","How are you? selamlaşma sorusudur; cevap genelde Fine, thanks. And you? olur.",""]]]},{"title":"Havalimanında","lessons":[[["Your passport, please.","Pasaportunuz, lütfen.","Görevlinin söyleyeceği kalıp; passport pasaport demektir.",""],["What's the purpose of your visit?","Ziyaretinizin amacı nedir?","Purpose amaç demektir; yanıt genelde Tourism veya Business olur.",""],["I'm here on holiday.","Tatil için buradayım.","On holiday tatilde demektir; in holiday denmez.",""],["How long will you stay?","Ne kadar kalacaksınız?","How long süre sorar; yanıt For one week gibi For ile başlar.",""]],[["Window or aisle?","Cam kenarı mı koridor mu?","Check-in'de koltuk sorulurken duyulur; aisle koridor tarafıdır, s okunmaz.",""],["Do you have anything to declare?","Beyan edecek bir şeyiniz var mı?","Gümrükte sorulur; declare beyan etmek demektir.",""],["Where is gate twelve?","On iki numaralı kapı nerede?","Where is ...? yer sormanın en temel kalıbıdır.",""],["Where can I pick up my luggage?","Bagajımı nereden alabilirim?","Pick up teslim almak demektir; luggage sayılamaz isimdir, luggages denmez.",""]]]},{"title":"Taksi ve toplu taşıma","lessons":[[["To the airport, please.","Havalimanına, lütfen.","To ... please gidilecek yeri söylemenin en kısa yoludur.",""],["How much is the fare?","Ücret ne kadar?","Ulaşım ücretine price değil fare denir.",""],["Could you turn on the meter?","Taksimetreyi açar mısınız?","Turn on açmak demektir; meter taksimetredir.",""],["Keep the change.","Üstü kalsın.","Bahşiş bırakırken kullanılan kısa ve nazik kalıptır.",""]],[["One ticket to the city center, please.","Şehir merkezine bir bilet, lütfen.","Bilet isterken One ticket to ..., please kalıbı kullanılır.",""],["Which platform does the train leave from?","Tren hangi perondan kalkıyor?","Leave from edatı sonda kalır; Türkçe sıralamadan farklıdır.",""],["Does this bus go downtown?","Bu otobüs şehir merkezine gidiyor mu?","Does this bus go ...? güzergah sorar; downtown şehir merkezi demektir.",""],["Could you tell me when to get off?","Ne zaman ineceğimi söyler misiniz?","Get off araçtan inmek, get on binmek demektir.",""]]]},{"title":"Otele giriş","lessons":[[["I have a reservation.","Rezervasyonum var.","Resepsiyonda ilk söylenen kalıp; reservation rezervasyondur.",""],["What name is it under?","Hangi isimle yapıldı?","Under the name kalıbıyla görevli rezervasyon adını sorar.",""],["Here is your key card.","İşte oda kartınız.","Key card otellerde anahtar yerine kullanılan karttır.",""],["Breakfast is from seven to ten.","Kahvaltı yedi ile on arasında.","From ... to ... saat aralığını bildirir.",""]],[["Could I have a late checkout?","Geç çıkış yapabilir miyim?","Checkout odayı boşaltma saatidir; late geç demektir.",""],["The air conditioner isn't working.","Klima çalışmıyor.","Isn't working o anda çalışmayan bir şeyi anlatır.",""],["Could you send extra towels, please?","Fazladan havlu gönderir misiniz?","Extra fazladan demektir; Could you send ...? oda servisi için kalıptır.",""],["What time is checkout?","Çıkış saati kaç?","What time is ...? saat sormanın temel kalıbıdır.",""]]]},{"title":"Restoranda sipariş","lessons":[[["A table for two, please.","İki kişilik masa, lütfen.","A table for + sayı, kişi sayısını belirtir.",""],["Could I see the menu?","Menüye bakabilir miyim?","Could I ...? en kibar isteme kalıplarından biridir.",""],["I'll have the grilled fish.","Izgara balık alacağım.","I'll have sipariş verirken kullanılan doğal kalıptır.",""],["Could we have the bill, please?","Hesabı getirir misiniz?","Bill hesap demektir; Amerikan İngilizcesinde check de denir.",""]],[["Are you ready to order?","Sipariş vermeye hazır mısınız?","Garsonun sorusu; ready to order sipariş için hazır demektir.",""],["Still or sparkling water?","Sade su mu maden suyu mu?","Still gazsız, sparkling gazlı su demektir.",""],["Is there any meat in this?","Bunun içinde et var mı?","Is there any ...? içinde ne olduğunu sormanın kalıbıdır.",""],["I'm allergic to nuts.","Kuruyemişe alerjim var.","Allergic to ... alerjini anlatır; to edatını unutma.",""]]]},{"title":"Alışveriş ve pazarlık","lessons":[[["How much is this?","Bu ne kadar?","Fiyat sormanın en kısa ve en yaygın yoludur.",""],["Do you have this in a larger size?","Bunun daha büyük bedeni var mı?","Do you have ...? aradığın ürünü sormanın kalıbıdır.",""],["Can I try it on?","Deneyebilir miyim?","Try on kıyafet denemektir; try tek başına denemek demektir.",""],["I'm just looking, thanks.","Sadece bakıyorum, teşekkürler.","Satıcı yardım teklif edince verilen klasik yanıttır.",""]],[["That's too expensive for me.","Bu benim için çok pahalı.","Too bir şeyin fazla olduğunu söyler; very ile karıştırma.",""],["Could you give me a discount?","Bana indirim yapabilir misiniz?","Discount indirimdir; pazarlıkta kibarca sorulur.",""],["Is this your best price?","Bu son fiyatınız mı?","Best price en iyi fiyat demektir; pazarlığın klasik sorusudur.",""],["I'll take it.","Bunu alıyorum.","Karar verince söylenir; take burada satın almak demektir.",""]]]},{"title":"Yol tarifi","lessons":[[["Where is the nearest bus stop?","En yakın otobüs durağı nerede?","Nearest en yakın demektir; başına the gelir.",""],["Go straight ahead.","Dümdüz ilerleyin.","Straight ahead düz devam et demektir.",""],["Turn left at the corner.","Köşeden sola dönün.","Turn left sola, turn right sağa dön demektir.",""],["It's on your right.","Sağ tarafınızda.","On your right sağ tarafta, on your left sol tarafta demektir.",""]],[["Is it far from the station?","İstasyondan uzak mı?","Far from ... uzak demektir; yakın için close denir.",""],["It's about five minutes on foot.","Yürüyerek yaklaşık beş dakika.","On foot yürüyerek demektir; araçla için by car denir.",""],["Can you show me on the map?","Haritada gösterebilir misiniz?","Show me on the map yön sorarken çok işe yarar.",""],["Cross the street at the lights.","Işıklardan karşıya geçin.","Cross the street karşıya geçmek; lights trafik ışıklarıdır.",""]]]},{"title":"Para ve ödeme","lessons":[[["Do you accept credit cards?","Kredi kartı kabul ediyor musunuz?","Accept kabul etmek demektir; kartla ödeme sorarken kullanılır.",""],["Cash or card?","Nakit mi kart mı?","Kasada sorulan klasik soru; cash nakit demektir.",""],["Can I pay by card?","Kartla ödeyebilir miyim?","Pay by card kartla ödemektir; by ödeme yöntemini belirtir.",""],["Here's your change.","Para üstünüz.","Change hem bozuk para hem para üstü demektir.",""]],[["Where can I exchange money?","Nerede para bozdurabilirim?","Exchange money döviz bozdurmak demektir.",""],["Is service included?","Servis ücreti dahil mi?","Included dahil demektir; restoranda bahşiş için sorulur.",""],["Could I have a receipt, please?","Fiş alabilir miyim, lütfen?","Receipt fiş demektir; içindeki p harfi okunmaz.",""],["I think there's a mistake in the bill.","Sanırım hesapta bir hata var.","I think ile itiraz kibarca yumuşatılır; mistake hata demektir.",""]]]},{"title":"Sağlık ve eczane","lessons":[[["I don't feel well.","Kendimi iyi hissetmiyorum.","Feel well iyi hissetmek demektir; rahatsızlığı anlatan en kısa kalıp.",""],["I have a headache.","Başım ağrıyor.","Ağrılarda I have a ... kalıbı kullanılır: headache, toothache.",""],["Is there a pharmacy nearby?","Yakınlarda eczane var mı?","Pharmacy eczanedir; ph burada f sesi verir.",""],["Do you have something for a cold?","Soğuk algınlığına iyi gelen bir şey var mı?","Something for ... bir rahatsızlık için ilaç sormanın kalıbıdır.",""]],[["I need to see a doctor.","Doktora görünmem lazım.","Need to + fiil bir şeyi yapma ihtiyacını anlatır.",""],["Where does it hurt?","Neresi ağrıyor?","Doktorun sorusu; hurt acımak, ağrımak demektir.",""],["Take one tablet three times a day.","Günde üç kez bir tablet alın.","Three times a day günde üç kez demektir.",""],["I have a fever and a sore throat.","Ateşim ve boğaz ağrım var.","Fever ateş, sore throat boğaz ağrısıdır.",""]]]},{"title":"Acil durumlar","lessons":[[["Please help me!","Lütfen bana yardım edin!","Acil durumda kısa ve net söylenir; Help! diye de bağırılır.",""],["Call an ambulance, please!","Lütfen ambulans çağırın!","Ambulance önünde a değil an kullanılır.",""],["I've lost my passport.","Pasaportumu kaybettim.","I've lost bir şeyin şu an kayıp olduğunu anlatır.",""],["Where is the police station?","Karakol nerede?","Police station karakol demektir; police 'pılîs' diye okunur, vurgu ikinci hecededir (Türkçedeki 'polis' gibi ilk hecede değil).",""]],[["My wallet has been stolen.","Cüzdanım çalındı.","Has been stolen edilgen yapıdır; çalındı demektir.",""],["Could you call the police?","Polisi arar mısınız?","Could you call ...? başkasından yardım isterken kibar kalıptır.",""],["There's been an accident.","Bir kaza oldu.","There's been yeni olmuş bir olayı bildirir.",""],["I'm lost, can you help me?","Kayboldum, bana yardım edebilir misiniz?","Lost kayıp ya da yolunu şaşırmış demektir; I lost kaybettim demektir.",""]]]},{"title":"Telefon, internet ve SIM kart","lessons":[[["Is there free Wi-Fi here?","Burada ücretsiz Wi-Fi var mı?","Free burada bedava demektir; özgür anlamı yoktur.",""],["What's the Wi-Fi password?","Wi-Fi şifresi nedir?","Password şifre demektir; Türkçedeki parola gibi.",""],["I need a SIM card.","Bir SIM karta ihtiyacım var.","I need + ürün, bir şeye ihtiyaç duymanın temel kalıbıdır.",""],["Do you sell prepaid SIM cards?","Ön ödemeli SIM kart satıyor musunuz?","Prepaid ön ödemeli, kontörlü hat demektir.",""]],[["How much data is included?","Ne kadar internet paketi dahil?","Data mobil internet kotasıdır; included dahil demektir.",""],["Could you activate it for me?","Bunu benim için etkinleştirir misiniz?","Activate etkinleştirmek demektir; hat açtırırken kullanılır.",""],["My phone has no signal.","Telefonum çekmiyor.","No signal çekmiyor demektir; signal sinyaldir.",""],["Can I charge my phone here?","Telefonumu burada şarj edebilir miyim?","Charge şarj etmek demektir; Can I ...? izin sorar.",""]]]},{"title":"Gezilecek yerler","lessons":[[["What time does the museum open?","Müze kaçta açılıyor?","What time does ... open? açılış saatini sormanın kalıbıdır.",""],["How much is the entrance fee?","Giriş ücreti ne kadar?","Entrance fee giriş ücretidir; ticket bilet demektir.",""],["Are there any student discounts?","Öğrenci indirimi var mı?","Are there any ...? çoğul şeyler için var mı diye sorar.",""],["Where can I buy tickets?","Biletleri nereden alabilirim?","Buy tickets bilet satın almak demektir.",""]],[["Could you take a photo of us?","Bizim fotoğrafımızı çeker misiniz?","Take a photo fotoğraf çekmek demektir; make a photo denmez.",""],["Is there a guided tour?","Rehberli tur var mı?","Guided tour rehberli gezidir; guide rehber demektir.",""],["What do you recommend?","Ne önerirsiniz?","Recommend önermek demektir; tavsiye isterken çok işe yarar.",""],["What's worth seeing around here?","Burada görmeye değer ne var?","Worth seeing görmeye değer demektir; fiile -ing eklenir.",""]]]}],"P":{"A1":[[["Hello","Merhaba",""],["I'm …","Ben … (adım …)",""],["What's your name?","Adın ne?",""],["Nice to meet you","Tanıştığımıza memnun oldum",""],["Where are you from?","Nerelisin?",""],["I'm from …","Ben …'liyim / …'denim",""],["How old are you?","Kaç yaşındasın?",""]],[["This is my …","Bu benim …",""],["Her name is …","Onun adı … (kadın)",""],["She is a …","O bir … (kadın)",""],["He is my …","O benim … (erkek)",""],["They are my …","Bunlar benim …",""],["Do you have any …?","Hiç … var mı?",""],["I have two …","İki … var",""]],[["a table for two","iki kişilik masa",""],["please","lütfen",""],["I'd like …","… istiyorum",""],["Would you like …?","… ister misiniz?",""],["I'll have …","Ben … alayım",""],["Here is the menu","Buyurun, menü",""],["Can we have the bill?","Hesabı alabilir miyiz?",""]],[["How much is this …?","Bu … ne kadar?",""],["Do you have a smaller size?","Daha küçük bedeniniz var mı?",""],["I'll take it","Bunu alıyorum",""],["Where can I pay?","Nerede ödeme yapabilirim?",""],["Do you take credit cards?","Kredi kartı geçiyor mu?",""],["Can I have a bag?","Bir poşet alabilir miyim?",""],["Only cash","Sadece nakit",""]],[["Is there a … near here?","Yakınlarda … var mı?",""],["Go straight","Dümdüz gidin",""],["Turn left","Sola dönün",""],["on the right","sağda",""],["next to the …","…'nin yanında",""],["Is it far from here?","Buradan uzak mı?",""],["five minutes away","beş dakika uzaklıkta",""]],[["I wake up at …","Saat …'de uyanırım",""],["I have breakfast","Kahvaltı yaparım",""],["I go to … by bus","…'e otobüsle giderim",""],["I get home at …","Eve saat …'de gelirim",""],["What time do you go to bed?","Saat kaçta yatarsın?",""],["I usually …","Genellikle …",""],["On weekends","Hafta sonları",""]]]},"R":[[{"title":"Ali'nin Sabahı","text":"My name is Ali. I am twelve years old. I get up at seven o'clock every morning. I eat bread and cheese for breakfast and I drink milk. Then I go to school with my sister. We walk there.","tr":"Benim adım Ali. On iki yaşındayım. Her sabah saat yedide kalkarım. Kahvaltıda ekmek ve peynir yerim, süt içerim. Sonra kız kardeşimle okula giderim. Oraya yürüyerek gideriz.","rom":"","qs":[{"q":"Ali kaç yaşında?","o":["12","10","14","7"],"a":0},{"q":"Ali kahvaltıda ne içer?","o":["Çay","Süt","Meyve suyu","Su"],"a":1},{"q":"Ali okula nasıl gider?","o":["Otobüsle","Bisikletle","Yürüyerek","Arabayla"],"a":2}]},{"title":"Benim Kedim","text":"I have a small cat. Her name is Misty. She is white and she has green eyes. She likes fish and milk. In the evening she sleeps on my bed. I love my cat very much.","tr":"Küçük bir kedim var. Adı Misty. Beyaz ve yeşil gözleri var. Balığı ve sütü sever. Akşamları yatağımda uyur. Kedimi çok seviyorum.","rom":"","qs":[{"q":"Kedinin gözleri ne renk?","o":["Mavi","Kahverengi","Sarı","Yeşil"],"a":3},{"q":"Kedi akşamları nerede uyur?","o":["Koltukta","Sahibinin yatağında","Bahçede","Mutfakta"],"a":1},{"q":"Kedi neleri sever?","o":["Et ve su","Kuş ve ekmek","Balık ve süt","Peynir ve çay"],"a":2}]},{"title":"Kafe Duyurusu","text":"Café Sun is open every day. It opens at eight o'clock and closes at six. Tea costs two pounds. Coffee costs three pounds. A sandwich costs five pounds. There are tables in the garden. Welcome!","tr":"Café Sun her gün açıktır. Saat sekizde açılır ve altıda kapanır. Çay iki pound. Kahve üç pound. Bir sandviç beş pound. Bahçede masalar var. Hoş geldiniz!","rom":"","qs":[{"q":"Kafe saat kaçta kapanır?","o":["8'de","5'te","9'da","6'da"],"a":3},{"q":"Kahve ne kadar?","o":["3 pound","2 pound","5 pound","4 pound"],"a":0},{"q":"Masalar nerede?","o":["İçeride","Sokakta","Bahçede","Çatıda"],"a":2}]}],[{"title":"Antalya'dan Mesaj","text":"Hi Ayşe, how are you? I am in Antalya with my family. The weather is hot and sunny, so we go to the beach every day. Yesterday we visited an old castle and took many photos. In the evening we eat fish in a small restaurant near the sea. I miss you! I will come back to Ankara next week. Let's meet on Saturday. Love, Zeynep","tr":"Merhaba Ayşe, nasılsın? Ailemle birlikte Antalya'dayım. Hava sıcak ve güneşli, bu yüzden her gün plaja gidiyoruz. Dün eski bir kaleyi gezdik ve çok fotoğraf çektik. Akşamları deniz kenarındaki küçük bir restoranda balık yiyoruz. Seni özledim! Gelecek hafta Ankara'ya döneceğim. Cumartesi buluşalım. Sevgiler, Zeynep","rom":"","qs":[{"q":"Zeynep nerede?","o":["Ankara'da, arkadaşlarıyla","İstanbul'da, yalnız başına","Bodrum'da, işte","Antalya'da, ailesiyle"],"a":3},{"q":"Zeynep dün ne yaptı?","o":["Eski bir kaleyi gezdi","Müzeye gitti","Alışverişe çıktı","Evde dinlendi"],"a":0},{"q":"Zeynep Ayşe'ye ne öneriyor?","o":["Antalya'ya gelmesini","Cumartesi günü buluşmayı","Cuma günü telefonla konuşmayı","Gelecek ay görüşmeyi"],"a":1}]},{"title":"Tom'un Yeni İşi","text":"Tom started a new job last Monday. He works in a bookshop in the city centre. At first he was nervous because he did not know the customers or the books. But his boss, Mrs Brown, was very kind. She showed him the shelves and told him where everything is. Now Tom is happy. He likes talking to people about books, and he reads one new book every week.","tr":"Tom geçen pazartesi yeni bir işe başladı. Şehir merkezindeki bir kitapçıda çalışıyor. Başta gergindi çünkü ne müşterileri ne de kitapları tanıyordu. Ama patronu Bayan Brown çok nazikti. Ona rafları gösterdi ve her şeyin nerede olduğunu anlattı. Şimdi Tom mutlu. İnsanlarla kitaplar hakkında konuşmayı seviyor ve her hafta yeni bir kitap okuyor.","rom":"","qs":[{"q":"Tom nerede çalışıyor?","o":["Bir kütüphanede","Bir kafede","Bir okulda","Bir kitapçıda"],"a":3},{"q":"Tom başta neden gergindi?","o":["Müşterileri ve kitapları tanımıyordu","Patronundan korkuyordu","İşe geç kalmıştı","Çok uzakta oturuyordu"],"a":0},{"q":"Bayan Brown nasıl biri?","o":["Çok sert","Çok nazik","Çok sessiz","Çok meşgul"],"a":1}]},{"title":"Kütüphane Duyurusu","text":"Notice: City Library. The library will be closed on Monday because of repairs. It will open again on Tuesday at nine o'clock. You can return your books in the blue box outside the door. Members can borrow five books for three weeks. If you want to keep a book longer, please call us or visit our website. Thank you for understanding.","tr":"Duyuru: Şehir Kütüphanesi. Kütüphane tadilat nedeniyle pazartesi günü kapalı olacaktır. Salı günü saat dokuzda yeniden açılacaktır. Kitaplarınızı kapının dışındaki mavi kutuya iade edebilirsiniz. Üyeler üç hafta için beş kitap ödünç alabilir. Bir kitabı daha uzun süre saklamak istiyorsanız lütfen bizi arayın veya internet sitemizi ziyaret edin. Anlayışınız için teşekkürler.","rom":"","qs":[{"q":"Kütüphane pazartesi neden kapalı?","o":["Resmî tatil olduğu için","Çalışanlar hasta olduğu için","Tadilat yapılacağı için","Kitaplar sayıldığı için"],"a":2},{"q":"Kitaplar nereye iade edilebilir?","o":["Kapının dışındaki mavi kutuya","Danışma masasına","Yan binadaki ofise","Posta kutusuna"],"a":0},{"q":"Üyeler en fazla kaç kitap ödünç alabilir?","o":["Üç","Beş","Yedi","On"],"a":1}]}],[{"title":"İşe Bisikletle","text":"Last year I decided to stop taking the bus and cycle to work instead. At first it was difficult because the road to my office is long and there are some steep hills. After two weeks, however, I felt stronger and I started to enjoy it. I save about thirty pounds a month, and I no longer have to wait for late buses. The only problem is the rain. When the weather is really bad, I take the train. My colleagues say I look healthier, and I sleep much better at night. I would recommend it to anyone who lives within ten kilometres of their job.","tr":"Geçen yıl otobüse binmeyi bırakıp işe bisikletle gitmeye karar verdim. Başta zordu çünkü ofisime giden yol uzun ve bazı dik yokuşlar var. Ancak iki hafta sonra kendimi daha güçlü hissettim ve bundan keyif almaya başladım. Ayda yaklaşık otuz pound tasarruf ediyorum ve artık geç kalan otobüsleri beklemek zorunda değilim. Tek sorun yağmur. Hava gerçekten kötü olduğunda trene biniyorum. İş arkadaşlarım daha sağlıklı göründüğümü söylüyor ve geceleri çok daha iyi uyuyorum. İş yerine on kilometre mesafe içinde yaşayan herkese bunu tavsiye ederim.","rom":"","qs":[{"q":"Yazar hava gerçekten kötü olduğunda ne yapıyor?","o":["Otobüse biniyor","Evde kalıyor","Trene biniyor","Arabasıyla gidiyor"],"a":2},{"q":"Yazar bisiklet sayesinde ayda ne kadar tasarruf ediyor?","o":["Yaklaşık yüz pound","Yaklaşık on pound","Hiç tasarruf etmiyor","Yaklaşık otuz pound"],"a":3},{"q":"İş arkadaşları yazar hakkında ne söylüyor?","o":["Daha yorgun göründüğünü","Daha sağlıklı göründüğünü","Daha hızlı çalıştığını","Daha sık geç kaldığını"],"a":1}]},{"title":"Kayıp Bavul","text":"When Sara arrived at the airport in Lisbon, she waited for her suitcase for almost an hour, but it never came. She went to the information desk, where a friendly man asked her to fill in a form. He explained that the bag had probably stayed in Madrid and would arrive the next day. Sara was annoyed because her clothes and her camera were inside. Fortunately, she had put her phone charger and a toothbrush in her hand luggage. The airline gave her some money to buy a few things. The next evening, a driver delivered the suitcase to her hotel, and everything was still inside.","tr":"Sara Lizbon'daki havalimanına vardığında bavulunu neredeyse bir saat bekledi ama bavul hiç gelmedi. Danışma masasına gitti; orada nazik bir adam ondan bir form doldurmasını istedi. Adam, bavulun büyük olasılıkla Madrid'de kaldığını ve ertesi gün geleceğini açıkladı. Sara'nın canı sıkıldı çünkü kıyafetleri ve fotoğraf makinesi bavulun içindeydi. Neyse ki telefon şarj aletini ve bir diş fırçasını el bagajına koymuştu. Havayolu şirketi birkaç şey almak için ona biraz para verdi. Ertesi akşam bir şoför bavulu otele getirdi ve her şey hâlâ içindeydi.","rom":"","qs":[{"q":"Bavul neden gelmemişti?","o":["Çalınmıştı","Yanlış otele gönderilmişti","Büyük olasılıkla Madrid'de kalmıştı","Kaybolup bulunamamıştı"],"a":2},{"q":"Sara'nın el bagajında ne vardı?","o":["Fotoğraf makinesi ve kıyafetler","Pasaportu ve para","Kitap ve su","Telefon şarj aleti ve diş fırçası"],"a":3},{"q":"Bavul Sara'ya nasıl ulaştı?","o":["Bir şoför otele getirdi","Sara havalimanından aldı","Postayla gönderildi","Bir arkadaşı getirdi"],"a":0}]},{"title":"Kasabada Yemek Festivali","text":"A small town in the north of England has organised a free food festival this weekend. More than fifty local farmers and bakers will sell cheese, bread, honey and vegetables in the main square. There will also be cooking lessons for children, and a famous chef will give a talk on Sunday afternoon. The mayor said that the aim of the festival is to help local businesses and teach people about healthy eating. Last year, about eight thousand visitors came, and this year the organisers expect even more. Parking in the town centre will be closed, so visitors are asked to use the free buses from the railway station.","tr":"İngiltere'nin kuzeyindeki küçük bir kasaba bu hafta sonu ücretsiz bir yemek festivali düzenliyor. Elliden fazla yerel çiftçi ve fırıncı ana meydanda peynir, ekmek, bal ve sebze satacak. Çocuklar için yemek dersleri de olacak ve ünlü bir şef pazar öğleden sonra bir konuşma yapacak. Belediye başkanı festivalin amacının yerel işletmelere yardım etmek ve insanlara sağlıklı beslenmeyi öğretmek olduğunu söyledi. Geçen yıl yaklaşık sekiz bin ziyaretçi geldi ve bu yıl organizatörler daha da fazlasını bekliyor. Kasaba merkezindeki park yerleri kapalı olacak, bu yüzden ziyaretçilerden tren istasyonundan kalkan ücretsiz otobüsleri kullanmaları isteniyor.","rom":"","qs":[{"q":"Satıcılar ürünlerini nerede satacak?","o":["Tren istasyonunda","Okul bahçesinde","Ana meydanda","Otoparkta"],"a":2},{"q":"Pazar öğleden sonra ne olacak?","o":["Çocuklara yemek dersi verilecek","Belediye başkanı seçilecek","Festival sona erecek","Ünlü bir şef konuşma yapacak"],"a":3},{"q":"Ziyaretçiler neden ücretsiz otobüsleri kullanmalı?","o":["Kasaba merkezindeki park yerleri kapalı olacak","Bilet çok pahalı olacak","Meydana araç girmesi yasak değil","Kasaba çok uzakta"],"a":0}]}],[{"title":"Evden Çalışmak","text":"Since my company introduced a hybrid schedule, I have spent three days a week working from home, and my opinion of it has changed more than once. At first it felt like a luxury: no commute, no noisy open-plan office, and the freedom to organise my day as I pleased. Gradually, though, I noticed that the boundary between work and leisure was disappearing. I answered emails at ten at night and skipped lunch breaks without even realising it. I also missed the casual conversations by the coffee machine, which, it turns out, often led to my best ideas. These days I follow a few simple rules. I stop working at six, I go for a walk every lunchtime, and I schedule my most creative tasks for the days when I am in the office. The system is far from perfect, but it suits me better than either extreme.","tr":"Şirketim hibrit çalışma düzenini başlattığından beri haftada üç gün evden çalışıyorum ve bu konudaki fikrim bir kereden fazla değişti. Başta bir lüks gibi gelmişti: yolculuk yok, gürültülü açık ofis yok ve günümü istediğim gibi düzenleme özgürlüğü. Ancak zamanla iş ile boş zaman arasındaki sınırın kaybolduğunu fark ettim. Gece onda e-postaları yanıtlıyor, farkına bile varmadan öğle molalarını atlıyordum. Ayrıca kahve makinesinin başındaki gündelik sohbetleri de özledim; anlaşılan o ki en iyi fikirlerim çoğu zaman onlardan çıkıyordu. Bugünlerde birkaç basit kurala uyuyorum. Altıda çalışmayı bırakıyorum, her öğle arasında yürüyüşe çıkıyorum ve en yaratıcı işlerimi ofiste olduğum günlere planlıyorum. Sistem mükemmel olmaktan uzak ama bana iki uç seçeneğin ikisinden de daha iyi uyuyor.","rom":"","qs":[{"q":"Yazar evden çalışmaya başlangıçta nasıl bakıyordu?","o":["Bir yük olarak","Bir lüks olarak","Geçici bir çözüm olarak","Bir zaman kaybı olarak"],"a":1},{"q":"Zamanla yazarın fark ettiği sorun neydi?","o":["Evde internetin yavaş olması","Maaşının düşmesi","İş arkadaşlarının kendisini aramaması","İş ile boş zaman arasındaki sınır kayboluyordu"],"a":3},{"q":"Yazar en yaratıcı işlerini ne zaman yapmaya planlıyor?","o":["Ofiste olduğu günlerde","Evde çalıştığı günlerde","Hafta sonları","Geceleri"],"a":0}]},{"title":"Yanlış Tren","text":"Daniel was late for his sister's wedding, and he knew it. He had spent the morning looking for his suit, which his flatmate had accidentally taken to the dry cleaner's, and by the time he reached the station, his train was already pulling away. He jumped on the next one, assuming that it would stop at the same places. Twenty minutes later, he realised, with growing panic, that it was an express service that would not stop anywhere near the village. A kind conductor listened to his story and, instead of simply telling him to get off at the next station, phoned a colleague who arranged for a taxi to be waiting there. Daniel arrived just as the guests were taking their seats. His sister, who had been terrified he would miss everything, hugged him so tightly that he could hardly breathe.","tr":"Daniel kız kardeşinin düğününe geç kalmıştı ve bunun farkındaydı. Sabahı, ev arkadaşının yanlışlıkla kuru temizlemeciye götürdüğü takım elbisesini arayarak geçirmişti ve istasyona vardığında treni çoktan hareket etmeye başlamıştı. Aynı yerlerde duracağını varsayarak bir sonraki trene atladı. Yirmi dakika sonra, giderek artan bir panikle, bunun köyün yakınında hiçbir yerde durmayacak bir ekspres sefer olduğunu fark etti. Nazik bir kondüktör hikâyesini dinledi ve ona sadece bir sonraki istasyonda inmesini söylemek yerine, orada bir taksi ayarlayacak bir meslektaşını aradı. Daniel tam misafirler yerlerine otururken vardı. Her şeyi kaçıracağından çok korkan kız kardeşi ona o kadar sıkı sarıldı ki neredeyse nefes alamadı.","rom":"","qs":[{"q":"Daniel sabahı neden geç kaldı?","o":["Taksi bulamadı","Takım elbisesini aramakla zaman kaybetti","Alarmı çalmadı","Kız kardeşiyle tartıştı"],"a":1},{"q":"Kondüktör Daniel'e nasıl yardım etti?","o":["Onu kendi arabasıyla götürdü","Trenin durmasını sağladı","Bir meslektaşını arayıp taksi ayarlattı","Ona bir sonraki tren için bilet verdi"],"a":2},{"q":"Daniel düğüne ne zaman vardı?","o":["Misafirler yerlerini alırken","Tören bittikten sonra","Düğün başlamadan çok önce","Yemek servis edilirken"],"a":0}]},{"title":"Arabasız Şehir Merkezi","text":"Several European cities have recently experimented with closing their centres to private cars, and the results have surprised even supporters of the idea. In one Spanish town, shopkeepers initially feared that customers would stay away. In fact, the opposite happened: the number of people walking through the main street rose by almost a third, and many businesses reported higher sales within a year. Air pollution fell noticeably, and children began playing in squares that had previously been used as car parks. Not everyone is happy, however. Elderly residents and people with disabilities have complained that getting around has become more difficult, and some delivery drivers say that the new rules waste their time. Local officials admit that the policy needs adjusting, but they insist that there is no case for going back to the old system.","tr":"Birçok Avrupa şehri son zamanlarda merkezlerini özel araçlara kapatmayı denedi ve sonuçlar fikrin destekçilerini bile şaşırttı. İspanya'daki bir kasabada esnaf başlangıçta müşterilerin uzak duracağından korkuyordu. Aslında tam tersi oldu: ana caddede yürüyen insan sayısı neredeyse üçte bir oranında arttı ve pek çok işletme bir yıl içinde satışlarının yükseldiğini bildirdi. Hava kirliliği gözle görülür biçimde azaldı ve çocuklar daha önce otopark olarak kullanılan meydanlarda oynamaya başladı. Ancak herkes memnun değil. Yaşlı sakinler ve engelli kişiler ulaşımın zorlaştığından yakındı, bazı kuryeler de yeni kuralların zamanlarını boşa harcattığını söylüyor. Yerel yetkililer politikanın ayarlanması gerektiğini kabul ediyor ama eski sisteme dönmek için hiçbir gerekçe olmadığında ısrar ediyor.","rom":"","qs":[{"q":"İspanyol kasabasında esnaf başlangıçta neden endişeliydi?","o":["Kiraların artacağını düşünüyorlardı","Müşterilerin gelmeyeceğinden korkuyorlardı","Ürün bulamayacaklarından korkuyorlardı","Vergilerin artmasından çekiniyorlardı"],"a":1},{"q":"Ana caddede yürüyen insan sayısına ne oldu?","o":["İkiye katlandı","Biraz azaldı","Yaklaşık üçte bir oranında arttı","Aynı kaldı"],"a":2},{"q":"Yerel yetkililerin tutumu nedir?","o":["Politika tamamen kaldırılmalı","Politika olduğu gibi sürmeli","Karar halk oylamasına bırakılmalı","Politika ayarlanmalı ama eski sisteme dönülmemeli"],"a":3}]}],[{"title":"Telefonlar ve İrade","text":"It has become fashionable to blame smartphones for every problem of modern life, from poor concentration to political division. While I do not deny that these devices can be harmful, I think the debate often overlooks an uncomfortable truth: we choose how we use them. Nobody forces us to check our notifications forty times a day. The apps are, admittedly, designed by engineers whose aim is to keep us scrolling, and it would be naive to pretend that willpower alone can resist such sophisticated techniques. Yet that does not absolve us entirely. Previous generations faced their own distractions, whether television, radio or the cheap novel, and each was condemned as a threat to civilised society. What is genuinely new is the scale and personalisation of the temptation. Rather than demanding that technology companies fix everything, or retreating to a cabin in the woods, we should perhaps cultivate a more modest skill: the ability to put the phone down, deliberately, for a few hours, and notice how the world feels without it.","tr":"Odaklanma güçlüğünden siyasi bölünmeye kadar modern hayatın her sorunu için akıllı telefonları suçlamak moda hâline geldi. Bu cihazların zararlı olabileceğini inkâr etmesem de tartışmanın çoğu zaman rahatsız edici bir gerçeği gözden kaçırdığını düşünüyorum: onları nasıl kullanacağımızı biz seçiyoruz. Kimse bizi günde kırk kez bildirimlerimize bakmaya zorlamıyor. Doğrusu uygulamalar, amacı bizi kaydırmaya devam ettirmek olan mühendisler tarafından tasarlanıyor ve tek başına irade gücünün bu kadar gelişmiş tekniklere direnebileceğini sanmak saflık olur. Yine de bu bizi tümüyle aklamaz. Önceki nesillerin de televizyon, radyo ya da ucuz roman gibi kendi dikkat dağıtıcıları vardı ve her biri medeni topluma yönelik bir tehdit olarak kınandı. Gerçekten yeni olan, cazibenin ölçeği ve kişiselleştirilmiş olması. Teknoloji şirketlerinden her şeyi düzeltmelerini beklemek ya da ormanda bir kulübeye çekilmek yerine, belki daha mütevazı bir beceri geliştirmeliyiz: telefonu bilerek birkaç saatliğine bırakabilmek ve dünyanın onsuz nasıl hissettirdiğini fark edebilmek.","rom":"","qs":[{"q":"Yazarın ana görüşü nedir?","o":["Telefonlar tamamen yasaklanmalıdır","Sorun kısmen telefonları nasıl kullanmayı seçtiğimizle ilgilidir","Telefonlar hiçbir zarar vermez","Sorumluluk yalnızca teknoloji şirketlerindedir"],"a":1},{"q":"Yazar uygulama tasarımcıları hakkında neyi kabul ediyor?","o":["Kullanıcıları bilerek zarara uğrattıklarını","Etik kurallara her zaman uyduklarını","Kullanıcıyı ekranda tutmak için tasarım yaptıklarını ve irade gücünün yetmeyebileceğini","Artık bu teknikleri kullanmadıklarını"],"a":2},{"q":"Önceki nesillerle ilgili hangi noktaya değiniliyor?","o":["Hiç dikkat dağıtıcıları yoktu","Daha güçlü iradeye sahiplerdi","Televizyonu hemen benimsediler","Onların da dikkat dağıtıcıları vardı ve bunlar tehdit olarak görüldü"],"a":3}]},{"title":"Balıkçı Köyüne İkinci Şans","text":"For decades, the harbour village of Porth Merrin looked destined to disappear. Fishing quotas had halved the fleet, young people left for the cities, and the village school closed its doors in 2009. Then, almost by accident, the community's fortunes began to turn. A retired marine biologist, Helen Carver, started offering guided walks to observe seals along the coast, and the idea proved unexpectedly popular, and visitors soon arrived from as far away as Germany and Japan. Within three years, the village's two guesthouses were fully booked each summer, and a former fisherman had converted his boat into a wildlife-watching vessel. Not everyone welcomes the change. Some residents complain that house prices have risen beyond the reach of local families, and that the quiet they valued is being eroded by visitors. Helen herself is sympathetic to these concerns. \"We saved the village from emptiness,\" she says, \"but we must be careful not to turn it into a museum of itself.\"","tr":"On yıllar boyunca liman köyü Porth Merrin'in yok olmaya mahkûm olduğu düşünüldü. Balıkçılık kotaları filoyu yarıya indirmişti, gençler şehirlere gitmişti ve köy okulu 2009'da kapanmıştı. Sonra, neredeyse tesadüfen, topluluğun kaderi dönmeye başladı. Emekli bir deniz biyoloğu olan Helen Carver, kıyı boyunca fokları gözlemlemek için rehberli yürüyüşler düzenlemeye başladı ve fikir beklenmedik biçimde çok tuttu ve çok geçmeden Almanya ve Japonya kadar uzaklardan ziyaretçiler gelmeye başladı. Üç yıl içinde köyün iki pansiyonu her yaz tamamen doldu ve eski bir balıkçı kendi teknesini doğa gözlem teknesine dönüştürdü. Herkes bu değişimi memnuniyetle karşılamıyor. Bazı sakinler ev fiyatlarının yerel ailelerin ulaşamayacağı kadar yükseldiğinden ve değer verdikleri sessizliğin ziyaretçiler tarafından aşındırıldığından yakınıyor. Helen bu kaygılara kendisi de sempatiyle yaklaşıyor. \"Köyü boşalmaktan kurtardık,\" diyor, \"ama onu kendi müzesine dönüştürmemeye dikkat etmeliyiz.\"","rom":"","qs":[{"q":"Köyün gerilemesinin nedenleri arasında ne vardı?","o":["Balıkçılık kotaları ve gençlerin şehre gitmesi","Doğal bir afet ve yangın","Turistlerin köyü terk etmesi","Okulun çok büyümesi"],"a":0},{"q":"Helen Carver köyün kaderini nasıl değiştirdi?","o":["Yeni bir okul açarak","Balıkçılık kotalarını değiştirerek","Fok gözlemi için rehberli yürüyüşler düzenleyerek","Bir müze kurarak"],"a":2},{"q":"Bazı sakinlerin şikâyeti nedir?","o":["Pansiyonlar çok az geliyor","Turistler çok az para harcıyor","Köyde artık hiç pansiyon kalmadı","Ev fiyatları yerel ailelerin ulaşamayacağı kadar arttı"],"a":3}]},{"title":"Neden Unutuyoruz","text":"Most of us regard forgetting as a failure of memory, an irritating defect that we would remove if we could. Neuroscientists, however, increasingly argue that the opposite is true. A brain that retained every detail of every day would be overwhelmed, unable to distinguish what matters from what does not. Forgetting, in this view, is an active process by which the brain prunes away information that is unlikely to be useful, making room for patterns and general principles. Experiments support the idea: participants who were encouraged to forget irrelevant details performed better on later tasks requiring flexible thinking. This does not mean that we should abandon note-taking or neglect revision. Rather, it suggests that the most effective way to learn is to revisit material at spaced intervals, allowing the brain to decide what is worth keeping. Cramming the night before an examination may produce short-term results, but it tells the brain nothing about what is truly important.","tr":"Çoğumuz unutmayı hafızanın bir başarısızlığı, mümkün olsa ortadan kaldıracağımız can sıkıcı bir kusur olarak görürüz. Oysa nörobilimciler giderek bunun tersinin doğru olduğunu savunuyor. Her günün her ayrıntısını saklayan bir beyin bunalırdı ve neyin önemli neyin önemsiz olduğunu ayırt edemezdi. Bu görüşe göre unutma, beynin işe yarama olasılığı düşük bilgileri ayıkladığı ve örüntülere ve genel ilkelere yer açtığı etkin bir süreçtir. Deneyler bu fikri destekliyor: ilgisiz ayrıntıları unutmaya teşvik edilen katılımcılar, sonradan esnek düşünmeyi gerektiren görevlerde daha iyi performans gösterdi. Bu, not almayı bırakmamız ya da tekrarı ihmal etmemiz gerektiği anlamına gelmiyor. Daha çok, öğrenmenin en etkili yolunun konuyu aralıklı olarak yeniden gözden geçirmek ve neyin saklanmaya değer olduğuna beynin karar vermesine izin vermek olduğunu gösteriyor. Sınavdan bir gece önce ezberlemek kısa vadeli sonuç verebilir ama beyne neyin gerçekten önemli olduğu hakkında hiçbir şey söylemez.","rom":"","qs":[{"q":"Nörobilimcilere göre unutma nedir?","o":["Beynin yararsız bilgiyi ayıkladığı etkin bir süreç","Beynin yaşlanma belirtisi","Dikkatsizliğin kaçınılmaz sonucu","Hastalıktan kaynaklanan bir kusur"],"a":0},{"q":"Deneylerde ne görülmüştür?","o":["Her şeyi hatırlayanlar daha başarılıydı","İlgisiz ayrıntıları unutmaya teşvik edilenler esnek düşünmede daha iyiydi","Not alanlar hiçbir şey öğrenmedi","Unutmaya teşvik edilenler daha kötü performans gösterdi"],"a":1},{"q":"Metin hangi öğrenme yöntemini öneriyor?","o":["Sınavdan önceki gece ezberlemeyi","Not almayı bırakmayı","Her şeyi tek seferde okumayı","Konuyu aralıklarla tekrar etmeyi"],"a":3}]}],[{"title":"İnce İfade Sanatı","text":"The British are often credited with a talent for understatement, though the habit is less a national virtue than a social technology. To describe a catastrophe as \"a bit of a nuisance\" is not to misjudge its gravity; it is to signal, to those who understand the code, that one has no intention of burdening the listener with one's distress. The phrase works precisely because both parties recognise what is being withheld. Foreigners, who tend to take words at face value, are frequently bewildered. A colleague who remarks that a proposal is \"interesting\" may in fact be consigning it to oblivion, while an invitation to \"pop round sometime\" is rarely meant as a literal summons. Critics regard all this as evasive, even dishonest, a culture of mutual pretence in which nobody says what they mean. Defenders reply that the convention preserves dignity and spares everyone the tedium of emotional display. My own view is that it is both, and that its charm lies in the fact that the system only functions as long as everybody is slightly complicit in it. Once explained too plainly, the joke, like most jokes, is gone.","tr":"İngilizlerin ince ifade konusunda bir yeteneği olduğu sık sık söylenir; ancak bu alışkanlık bir ulusal erdemden çok toplumsal bir teknolojidir. Bir felaketi \"biraz can sıkıcı\" diye tanımlamak onun ciddiyetini yanlış değerlendirmek değildir; kodu anlayanlara, dinleyiciyi kendi sıkıntısıyla yüklemek niyetinde olunmadığını göstermektir. Bu söz tam da iki tarafın nelerin söylenmediğini fark etmesi sayesinde işler. Sözcüklere olduğu gibi inanma eğiliminde olan yabancılar sık sık şaşkına döner. Bir öneri için \"ilginç\" diyen bir iş arkadaşı aslında onu unutulmaya terk ediyor olabilir; \"bir ara uğra\" davetiyse nadiren gerçek bir çağrı anlamına gelir. Eleştirmenler bütün bunları kaçamak, hatta dürüst olmayan, kimsenin ne düşündüğünü söylemediği karşılıklı bir yanılsama kültürü olarak görür. Savunanlar ise bu geleneğin onuru koruduğunu ve herkesi duygusal gösterinin sıkıcılığından kurtardığını söyler. Benim görüşüm, ikisinin de doğru olduğu ve cazibesinin, sistemin ancak herkes ona hafifçe suç ortağı olduğu sürece işlemesinde yattığı yönünde. Fazla açık biçimde açıklandığında, çoğu şaka gibi, şaka da ortadan kalkar.","rom":"","qs":[{"q":"Yazar ince ifadeyi nasıl tanımlıyor?","o":["Ulusal bir erdemden çok toplumsal bir teknoloji olarak","Doğuştan gelen bir yetenek olarak","Eğitimle kazanılan bir meziyet olarak","Yalnızca yazılı dilde görülen bir üslup olarak"],"a":0},{"q":"Bir iş arkadaşı bir öneri için \"ilginç\" derse ne olabilir?","o":["Öneriyi hemen uygulayacaktır","Öneriyi aslında reddediyor olabilir","Daha fazla bilgi istiyordur","Şaka yapıyordur"],"a":1},{"q":"Yazarın sonuçtaki görüşü nedir?","o":["Gelenek tamamen dürüstsüzlüktür","Gelenek tamamen erdemdir","Gelenek hem kaçamak hem çekicidir ve herkesin kısmen suç ortaklığına dayanır","Gelenek yakında ortadan kalkacaktır"],"a":2}]},{"title":"Arşivci","text":"Miriam had worked in the municipal archive for thirty-one years, and in that time she had developed a peculiar relationship with the dead. She knew their handwriting, their petty debts, the dates of their quarrels over inheritances; she could have told you which of the town's respectable families had once been prosecuted for smuggling. What she had never anticipated was that the archive itself would be threatened with closure. The council, citing budgetary constraints, proposed to digitise the most valuable documents and dispose of the rest. Miriam did not make speeches. Instead, she spent her evenings quietly compiling a catalogue of the objects that would be lost: a child's schoolbook from 1887, a ledger recording the wages of a long-vanished tannery, a letter in which a soldier apologised to his mother for a promise he could not keep. When the councillors finally read it, several admitted afterwards that they had been unable to finish it without a certain discomfort. The vote was postponed, then quietly forgotten, and Miriam returned to her desk as though nothing had happened.","tr":"Miriam belediye arşivinde otuz bir yıldır çalışıyordu ve bu süre içinde ölülerle tuhaf bir ilişki geliştirmişti. Onların el yazılarını, küçük borçlarını, miras kavgalarının tarihlerini biliyordu; kasabanın hangi saygın ailesinin bir zamanlar kaçakçılıktan yargılandığını size söyleyebilirdi. Hiç beklemediği şey, arşivin kendisinin kapanma tehdidi altına girmesiydi. Konsey, bütçe kısıtlarını gerekçe göstererek en değerli belgelerin dijitalleştirilmesini, gerisinin elden çıkarılmasını önerdi. Miriam konuşma yapmadı. Bunun yerine akşamlarını sessizce, kaybolacak nesnelerin bir kataloğunu hazırlayarak geçirdi: 1887'den kalma bir çocuğun okul kitabı, çoktan yok olmuş bir tabakhanenin ücretlerini kaydeden bir defter, bir askerin annesine tutamadığı bir söz için özür dilediği bir mektup. Konsey üyeleri sonunda katalogu okuduğunda, birkaçı sonradan onu belli bir huzursuzluk duymadan bitiremediğini itiraf etti. Oylama ertelendi, sonra sessizce unutuldu ve Miriam hiçbir şey olmamış gibi masasına döndü.","rom":"","qs":[{"q":"Miriam arşivde ne kadar süredir çalışıyordu?","o":["Otuz bir yıl","On üç yıl","Yirmi yıl","Kırk yıl"],"a":0},{"q":"Konsey ne yapmayı önerdi?","o":["Arşivi başka bir binaya taşımayı","En değerli belgeleri dijitalleştirip gerisini elden çıkarmayı","Arşivin bütçesini artırmayı","Bütün belgeleri müzeye vermeyi"],"a":1},{"q":"Miriam duruma nasıl karşılık verdi?","o":["Basına açıklama yaptı","Konseye istifa dilekçesi verdi","Konuşma yapmadan kaybolacak nesnelerin kataloğunu hazırladı","Belgeleri gizlice evine götürdü"],"a":2}]},{"title":"Otantiklik Efsanesi","text":"Travellers routinely lament that the cities they visit have lost their \"authenticity\", by which they generally mean that the streets are crowded with people like themselves. The complaint is not new, but it is curiously self-defeating. Every neighbourhood that is discovered, praised in a magazine and consequently overrun by visitors is, by that very process, altered beyond what the discoverers admired. Locals, meanwhile, rarely share the nostalgia. A baker whose family has sold bread on the same corner for generations may welcome the custom, even if he privately finds the tourists tiresome, since authenticity is a luxury that is easiest to demand of other people's livelihoods. None of this excuses the genuinely damaging consequences of mass tourism: the displacement of residents, the replacement of ordinary shops with souvenir stalls, the strain on infrastructure. But it does suggest that the debate would benefit from more candour about our own part in it. The uncomfortable possibility is that the authentic place we are searching for ceases to exist at the precise moment we arrive.","tr":"Gezginler ziyaret ettikleri şehirlerin \"otantikliğini\" yitirdiğinden düzenli olarak yakınır; bununla genellikle sokakların kendileri gibi insanlarla dolu olduğunu kastederler. Bu şikâyet yeni değil ama tuhaf biçimde kendi kendini baltalıyor. Keşfedilen, bir dergide övülen ve sonuçta ziyaretçilerce istila edilen her mahalle, tam da bu süreç yüzünden, keşfedenlerin beğendiği hâlinden öteye değişir. Yerliler ise bu özlemi nadiren paylaşır. Ailesi nesillerdir aynı köşede ekmek satan bir fırıncı, turistleri içten içe yorucu bulsa bile müşteriyi memnuniyetle karşılayabilir; çünkü otantiklik, en kolay başkalarının geçim kaynağından talep edilen bir lükstür. Bütün bunlar kitle turizminin gerçekten zarar verici sonuçlarını mazur göstermez: sakinlerin yerinden edilmesi, sıradan dükkânların yerini hediyelik eşya tezgâhlarının alması, altyapı üzerindeki baskı. Ancak bu, tartışmanın kendi payımız konusunda daha fazla açık sözlülükten yarar göreceğini düşündürüyor. Rahatsız edici ihtimal şu: aradığımız otantik yer, tam da vardığımız anda var olmaktan çıkıyor.","rom":"","qs":[{"q":"Yazara göre otantiklik şikâyeti neden kendi kendini baltalar?","o":["Turistler hep yanlış yerlere gider","Yerliler turistleri istemez","Şehirler hiç değişmez","Keşfedilen mahalle, keşfedilme süreciyle değişir"],"a":3},{"q":"Yazar fırıncı örneğiyle ne göstermek istiyor?","o":["Fırıncılar turizme karşıdır","Yerliler turist müşterileri çoğu zaman memnuniyetle karşılayabilir","Geleneksel ekmek yok olmaktadır","Turistler pahalı alışveriş yapar"],"a":1},{"q":"Yazarın rahatsız edici ihtimali nedir?","o":["Turizm tamamen yasaklanacaktır","Şehirler tamamen boşalacaktır","Aranan otantik yer, biz vardığımızda var olmaktan çıkar","Otantik yerler hiç bulunamaz"],"a":2}]}]]},"es":{"A1":[{"title":"Tanışma","lessons":[[["Hola, soy Ali.","Merhaba, ben Ali.","Soy (ser fiili) 'ben ...-im' anlamına gelir; İspanyolcada özne zamiri (yo) çoğunlukla atılır.",""],["¿Cómo te llamas?","Adın ne?","İspanyolcada soru cümleleri ters soru işareti (¿) ile başlar; llamarse 'adlandırılmak' fiilidir.",""],["Mucho gusto, Ali.","Tanıştığımıza memnun oldum, Ali.","Mucho gusto tanışmada en yaygın kullanılan samimi ve kibar kalıptır.",""],["Mucho gusto también.","Ben de memnun oldum.","También 'de/da, aynı şekilde' anlamına gelir ve karşılık verirken kullanılır.",""]],[["¿De dónde eres?","Nerelisin?","De 'den/dan' edatıdır; eres 'sen ...-sin' (ser fiilinin tú çekimi) anlamına gelir.",""],["Soy de Turquía, ¿y tú?","Ben Türkiyeliyim, ya sen?","¿y tú? soru yöneltirken 'ya sen?' anlamında kullanılır.",""],["¿Cuántos años tienes?","Kaç yaşındasın?","İspanyolcada yaş tener (sahip olmak) fiiliyle sorulur ve söylenir.",""],["Tengo dieciocho años.","On sekiz yaşındayım.","Tengo 'sahibim' demektir; yaş belirtirken ser değil tener fiili kullanılır.",""]]]},{"title":"Aile ve arkadaşlar","lessons":[[["Esta es mi hermana.","Bu benim kız kardeşim.","Esta dişil işaret sıfatıdır ('bu'); hermana kız kardeş demektir.",""],["Su nombre es Ayşe.","Onun adı Ayşe.","Su üçüncü tekil şahıs iyelik sıfatıdır ('onun').",""],["Ella es estudiante.","O bir öğrencidir.","Mesleklerde ve statülerde ser fiilinden sonra belgisiz tanımlık (un/una) genellikle kullanılmaz.",""],["Ella tiene una familia grande.","Onun büyük bir ailesi var.","Tiene 'o sahiptir' demektir; grande sıfatı isimden sonra gelir.",""]],[["Él es mi mejor amigo.","O benim en iyi arkadaşımdır.","Mejor 'en iyi' anlamına gelir ve amigo'nun önüne gelebilir.",""],["Ellos son mis padres.","Onlar benim ailemdir (ebeveynlerimdir).","Padres hem 'babalar' hem de 'anne-baba (ebeveyn)' anlamında kullanılır.",""],["¿Tienes hermanos?","Hiç kardeşin var mı?","Hermanos hem erkek kardeşler hem de genel olarak 'kardeşler' demektir.",""],["No, pero tengo dos hermanas.","Hayır, ama iki kız kardeşim var.","Pero 'ama/fakat' bağlacıdır; dos 'iki' sayısıdır.",""]]]},{"title":"Kafede ve restoranda","lessons":[[["Hola, una mesa para dos, por favor.","Merhaba, iki kişilik bir masa lütfen.","Para dos 'iki kişi için' demektir; por favor 'lütfen' anlamındadır.",""],["Aquí está el menú.","İşte menü.","Aquí está 'işte burada' anlamına gelen yer gösterme kalıbıdır.",""],["Quisiera un café, por favor.","Bir kahve rica ediyorum lütfen.","Quisiera, querer fiilinin kibar istek bildiren dilek-şart hâlidir.",""],["¿Desea un poco de agua?","Biraz su arzu eder misiniz?","¿Desea...? kibar servis dilinde 'ister misiniz' anlamında kullanılır.",""]],[["Tomaré la sopa de pollo.","Tavuk çorbası alacağım.","Tomar fiili yemek ve içmek anlamında sıkça kullanılır.",""],["¿Viene con arroz?","Pilavla mı geliyor?","Con 'ile' edatıdır; arroz 'pirinç/pilav' anlamına gelir.",""],["La comida está muy buena.","Yemek çok güzel.","Lezzet ve anlık durum için ser yerine estar fiili kullanılır (está buena).",""],["¿Nos trae la cuenta, por favor?","Hesabı alabilir miyiz lütfen?","La cuenta 'hesap' demektir; nos trae 'bize getirir misiniz' kalıbıdır.",""]]]},{"title":"Alışveriş","lessons":[[["¿Cuánto cuesta esta camisa?","Bu gömlek ne kadar?","¿Cuánto cuesta? bir ürünün fiyatını sorarken temel kalıptır.",""],["Cuesta veinte dólares.","Yirmi dolar.","Cuesta, costar fiilinin tekil fiyat bildirme çekimidir.",""],["¿Tiene una talla más pequeña?","Daha küçük bir bedeniniz var mı?","Talla 'giysi bedeni' demektir; más pequeña 'daha küçük' anlamına gelir.",""],["Me la llevo, gracias.","Bunu alıyorum, teşekkürler.","Llevarse bir şeyi satın alıp götürmek anlamında dönüşlü kullanılır.",""]],[["¿Dónde puedo pagar?","Nerede ödeyebilirim?","¿Dónde puedo...? 'Nerede yapabilirim?' izin ve yer sorma kalıbıdır.",""],["¿Aceptan tarjetas de crédito?","Kredi kartı kabul ediyor musunuz?","Tarjeta de crédito 'kredi kartı' tamlamasıdır.",""],["Me temo que solo en efectivo.","Korkarım yalnızca nakit.","En efectivo 'nakit olarak' demektir.",""],["¿Me da una bolsa, por favor?","Bir poşet verir misiniz lütfen?","Bolsa 'poşet / torba' anlamına gelir.",""]]]},{"title":"Yol sorma","lessons":[[["¿Hay una farmacia cerca de aquí?","Buralarda yakın bir eczane var mı?","Hay 'var' demektir; cerca de 'yakınında' anlamına gelir.",""],["Sí, siga recto y gire a la izquierda.","Evet, düz gidin ve sola dönün.","Siga recto 'düz devam edin', gire a la izquierda 'sola dönün' demektir.",""],["Tome la segunda calle a la derecha.","Sağdaki ikinci caddeden girin.","A la derecha 'sağa / sağda' yön ifadesidir.",""],["La farmacia está al lado del banco.","Eczane bankanın yanındadır.","Al lado de 'yanında' anlamına gelen konum zarfıdır.",""]],[["Disculpe, ¿dónde está la estación?","Affedersiniz, istasyon nerede?","Disculpe kibar dikkat çekme ve özür ifadesidir.",""],["¿Está lejos de aquí?","Buradan uzak mı?","Lejos de '...-den uzak' demektir.",""],["No, está a cinco minutos.","Hayır, beş dakika mesafede.","A cinco minutos 'beş dakikalık mesafede' anlamı verir.",""],["Genial, muchas gracias por su ayuda.","Harika, yardımınız için çok teşekkürler.","Muchas gracias por '... için çok teşekkürler' kalıbıdır.",""]]]},{"title":"Günlük rutin","lessons":[[["Me despierto a las siete.","Saat yedide uyanırım.","Despertarse dönüşlü fiildir; me despierto 'uyanırım' demektir.",""],["Desayuno en casa.","Evde kahvaltı yaparım.","Desayunar fiili doğrudan 'kahvaltı yapmak' eylemidir.",""],["Voy a la escuela en autobús.","Okula otobüsle giderim.","En autobús ulaşım vasıtası bildirirken 'otobüsle' demektir.",""],["Llego a casa a las cuatro.","Saat dörtte eve varırım.","Llegar a casa 'eve varmak/dönmek' kalıbıdır.",""]],[["¿A qué hora te acuestas?","Saat kaçta yatarsın?","Acostarse dönüşlü fiildir; ¿A qué hora...? 'Saat kaçta?' demektir.",""],["Normalmente me acuesto a las once.","Genellikle saat on birde yatarım.","Normalmente 'genellikle' anlamında zaman zarfıdır.",""],["Nunca tomo café por la noche.","Geceleri asla kahve içmem.","Nunca 'asla' demektir; por la noche 'gece vakti' anlamındadır.",""],["Los fines de semana duermo hasta las nueve.","Hafta sonları saat dokuza kadar uyurum.","El fin de semana 'hafta sonu', hasta '...-e kadar' demektir.",""]]]}],"A2":[{"title":"Seyahat ve ulaşım","lessons":[[["Quisiera un billete de ida y vuelta a Madrid.","Madrid'e gidiş-dönüş bir bilet rica ediyorum.","Ida y vuelta 'gidiş-dönüş' bilet türüdür.",""],["¿A qué hora sale el próximo tren?","Bir sonraki tren saat kaçta kalkıyor?","Salir fiili taşıtlar için 'hareket etmek/kalkmak' anlamındadır.",""],["El tren sale del andén cuatro.","Tren dört numaralı perondan kalkıyor.","Andén tren istasyonlarındaki 'peron' sözcüğüdür.",""],["Llegaremos al aeropuerto antes del mediodía.","Öğleden önce havalimanına varmış olacağız.","Llegaremos gelecek zaman çekimidir; antes de 'önce' demektir.",""]],[["Perdone, ¿está ocupado este asiento?","Affedersiniz, bu koltuk dolu mu?","Asiento ocupado 'dolu/tutulmuş koltuk' anlamındadır.",""],["Perdí el autobús, así que caminé.","Otobüsü kaçırdım, bu yüzden yürüdüm.","Así que 'bu yüzden, dolayısıyla' sonucunu bağlar.",""],["El metro es más rápido que el autobús.","Metro otobüsten daha hızlıdır.","Más + sıfat + que karşılaştırma (komparatif) yapısıdır.",""],["Prefiero volar porque ahorra tiempo.","Uçmayı tercih ederim çünkü zaman kazandırır.","Ahorrar tiempo 'zaman tasarrufu yapmak' kalıbıdır.",""]]]},{"title":"Otelde","lessons":[[["Tengo una reserva a nombre de Ali.","Ali adına bir rezervasyonum var.","A nombre de '... adına' anlamına gelir.",""],["¿Podría tener una habitación con vistas?","Manzaralı bir oda alabilir miyim?","Habitación con vistas 'manzaralı oda' demektir.",""],["El desayuno está incluido en el precio.","Kahvaltı fiyata dâhildir.","Incluido en el precio 'fiyata dâhil' kalıbıdır.",""],["¿A qué hora es la salida mañana?","Yarın çıkış saat kaçta?","La salida otelde 'check-out / oda boşaltma' demektir.",""]],[["El wifi de mi habitación no funciona.","Odamdaki kablosuz internet çalışmıyor.","No funciona 'çalışmıyor / arızalı' demektir.",""],["¿Podría enviar a alguien a arreglarlo?","Tamir etmesi için birini gönderebilir misiniz?","Arreglar 'tamir etmek, düzeltmek' fiilidir.",""],["La habitación era demasiado ruidosa anoche.","Oda dün gece çok gürültülüydü.","Demasiado ruidosa 'aşırı gürültülü' anlamındadır.",""],["Nos gustaría quedarnos una noche más.","Bir gece daha kalmak isteriz.","Quedarse 'kalmak, konaklamak' dönüşlü fiilidir.",""]]]},{"title":"Sağlık ve doktor","lessons":[[["No me encuentro bien hoy.","Bugün kendimi iyi hissetmiyorum.","Encontrarse bien/mal 'iyi/kötü hissetmek' kalıbıdır.",""],["Tengo dolor de cabeza y fiebre.","Baş ağrım ve ateşim var.","Tener dolor de 'ağrısı olmak' anlamında kullanılır.",""],["¿Cuándo empezó el dolor?","Ağrı ne zaman başladı?","Empezó geçmiş zaman (pretérito indefinido) çekimidir.",""],["Empezó hace dos días.","İki gün önce başladı.","Hace + zaman '... önce' zaman bildirme kalıbıdır.",""]],[["Deberías descansar y beber más agua.","Dinlenmeli ve daha fazla su içmelisin.","Deberías 'yapmalısın' tavsiye kipidir (condicional).",""],["Toma este medicamento dos veces al día.","Bu ilacı günde iki kez al.","Dos veces al día 'günde iki defa' sıklık zarfıdır.",""],["Soy alérgico a la penicilina, tenga cuidado.","Penisiline alerjim var, lütfen dikkat edin.","Ser alérgico a '...-e alerjisi olmak' yapısıdır.",""],["Si empeoras, vuelve mañana.","Daha kötüleşirsen yarın tekrar gel.","Empeorar 'kötüleşmek', volver 'geri gelmek' fiilidir.",""]]]},{"title":"Hava durumu ve mevsimler","lessons":[[["Hoy hace frío y está nublado.","Bugün hava soğuk ve bulutlu.","Hava durumunda hace frío (soğuk) ve está nublado (bulutlu) kullanılır.",""],["¿Qué tiempo hace en invierno?","Kışın hava nasıldır?","¿Qué tiempo hace? 'Hava nasıl?' genel sorusudur.",""],["Suele nevar mucho en enero.","Ocak ayında genellikle çok kar yağar.","Soler fiili 'genellikle yapmak, alışkanlık olmak' demektir.",""],["Me encanta la primavera porque florecen las flores.","İlkbaharı çok severim çünkü çiçekler açar.","Encantar 'çok hoşuna gitmek / bayılmak' anlamındadır.",""]],[["Ayer llovió todo el día.","Dün bütün gün yağmur yağdı.","Llovió, llover (yağmur yağmak) fiilinin geçmiş zamanıdır.",""],["Mañana va a hacer sol.","Yarın hava güneşli olacak.","Ir a + mastar yakın gelecek zaman (hacer sol: güneşli olmak) yapısıdır.",""],["El verano aquí es más caluroso que la primavera.","Burada yaz ilkbahardan daha sıcaktır.","Caluroso 'sıcak (hava için)' sıfatıdır.",""],["Lleva un paraguas o te vas a mojar.","Yanına şemsiye al yoksa ıslanacaksın.","Mojarse 'ıslanmak' dönüşlü fiilidir.",""]]]},{"title":"Geçmişte olanlar","lessons":[[["Fui a la playa el fin de semana pasado.","Geçen hafta sonu sahile gittim.","Fui, ir (gitmek) fiilinin birinci tekil geçmiş zamanıdır.",""],["Nos alojamos en un hotel pequeño.","Küçük bir otelde kaldık / konakladık.","Alojarse 'konaklamak' fiilidir.",""],["Hacía buen tiempo, así que nadamos.","Hava güzeldi, bu yüzden yüzdük.","Hacía geçmişte süreklilik (imperfecto) bildirir.",""],["¿Lo pasaste bien allí?","Orada iyi vakit geçirdin mi?","Pasarlo bien 'iyi vakit geçirmek / eğlenmek' deyimidir.",""]],[["No dormí bien anoche.","Dün gece iyi uyuyamadım.","Dormí, dormir fiilinin geçmiş zaman birinci tekil çekimidir.",""],["Se me rompió el móvil y no pude llamarte.","Telefonum bozuldu ve seni arayamadım.","Pude, poder (yapabilmek) fiilinin geçmiş zamanıdır.",""],["Ella compró un bolso nuevo pero era caro.","Yeni bir çanta aldı ama pahalıydı.","Compró 'satın aldı', era 'idi' geçmiş zamanlarıdır.",""],["¿Qué hiciste después de la clase?","Dersten sonra ne yaptın?","¿Qué hiciste? hacer (yapmak) fiilinin geçmiş zaman soru biçimidir.",""]]]},{"title":"Planlar ve davetler","lessons":[[["¿Estás libre el sábado por la tarde?","Cumartesi akşamı müsait misin?","Estar libre 'müsait / boş olmak' anlamına gelir.",""],["Voy a organizar una fiesta pequeña.","Küçük bir parti düzenleyeceğim.","Voy a organizar 'düzenleyeceğim' gelecek zaman kalıbıdır.",""],["¿Te gustaría venir?","Gelmek ister misin?","¿Te gustaría...? kibar davet kalıbıdır ('ister miydin?').",""],["Me encantaría, pero estoy ocupado.","Çok isterdim ama meşgulüm.","Me encantaría davetlere verilen olumlu istek yanıtıdır.",""]],[["He quedado con mis amigos a las seis.","Saat altıda arkadaşlarımla buluşacağım.","Quedar con 'biriyle sözleşmek / buluşmak' demektir.",""],["Quizás veamos una película más tarde.","Belki daha sonra bir film izleriz.","Quizás 'belki' ihtimal zarfıdır.",""],["Llevaré algo de picar si quieres.","İstersen atıştırmalık bir şeyler getireyim.","Algo de picar 'atıştırmalık yiyecekler' anlamına gelir.",""],["Quedemos delante del cine a las siete.","Saat yedide sinemanın önünde buluşalım.","Delante de 'önünde' konum edatıdır.",""]]]}],"B1":[{"title":"İş görüşmesi ve iş hayatı","lessons":[[["He solicitado el puesto de asistente de ventas en su empresa.","Şirketinizdeki satış asistanı pozisyonuna başvurdum.","Solicitar un puesto 'bir pozisyona başvurmak' resmî iş ifadesidir.",""],["He trabajado en una tienda pequeña durante dos años.","İki yıl boyunca küçük bir mağazada çalıştım.","Durante 'boyunca' zaman süresi belirtir.",""],["Si me contratan, podré empezar el próximo lunes.","Beni işe alırsanız, önümüzdeki pazartesi başlayabilirim.","Contratar 'işe almak / sözleşme yapmak' fiilidir.",""],["Me preguntaron si podía trabajar los fines de semana.","Bana hafta sonları çalışıp çalışamayacağımı sordular.","Me preguntaron si 'bana ... olup olmadığını sordular' aktarma cümlesidir.",""]],[["Espero tener noticias suyas pronto.","En kısa zamanda sizden haber almayı umuyorum.","İş yazışmalarında kullanılan kapanış nezaket cümlesidir.",""],["Mi responsable me dijo que entregara el informe hoy.","Yöneticim raporu bugün teslim etmemi söyledi.","Entregar 'teslim etmek / elden vermek' fiilidir.",""],["Nos hemos quedado sin papel, así que pediré más.","Kağıdımız bitti, bu yüzden biraz daha sipariş edeceğim.","Quedarse sin 'bir şeyin tükenmesi / kalmaması' deyimidir.",""],["Creo que el teletrabajo es mejor que desplazarse a diario.","Evden çalışmanın her gün gidip gelmekten daha iyi olduğunu düşünüyorum.","Teletrabajo 'uzaktan çalışma', desplazarse 'yolculuk etmek' demektir.",""]]]},{"title":"Okul ve eğitim","lessons":[[["Llevo estudiando español desde los doce años.","On iki yaşımdan beri İspanyolca öğreniyorum.","Llevar + gerundio bir eylemin ne kadar süredir yapıldığını anlatır.",""],["Nuestro profesor nos mandó muchos deberes ayer.","Öğretmenimiz dün bize çok ödev verdi.","Mandar deberes 'ödev vermek' kalıbıdır.",""],["Si apruebo el examen, solicitaré plaza en la universidad.","Sınavı geçersem üniversiteye başvuracağım.","Aprobar el examen 'sınavı geçmek/başarmak' demektir.",""],["Dijo que había faltado a clase porque estaba enferma.","Hasta olduğu için derse gelemediğini söyledi.","Faltar a clase 'derse gelmemek / devamsızlık yapmak' ifadesidir.",""]],[["No logro decidir qué curso debería elegir.","Hangi kursu seçmem gerektiğine bir türlü karar veremiyorum.","No lograr decidir 'karar vermeyi başaramamak' anlamındadır.",""],["La clase fue tan aburrida que casi me quedo dormido.","Ders o kadar sıkıcıydı ki neredeyse uyuyakalacaktım.","Quedarse dormido 'uyuyakalmak' deyimidir.",""],["Deberías repasar tus apuntes antes de que empiece el examen.","Sınav başlamadan önce notlarını gözden geçirmelisin.","Repasar apuntes 'notları tekrar etmek/gözden geçirmek'tir.",""],["Ojalá tuviera más tiempo para preparar los exámenes finales.","Keşke final sınavlarına hazırlanmak için daha fazla vaktim olsaydı.","Ojalá + subjuntivo 'keşke ... olsa' dilek yapısıdır.",""]]]},{"title":"Teknoloji ve internet","lessons":[[["Acabo de descargar una nueva aplicación para aprender vocabulario.","Kelime öğrenmek için az önce yeni bir uygulama indirdim.","Acabar de + mastar 'bir eylemi henüz / az önce yapmış olmak' kalıbıdır.",""],["Mi móvil se bloquea constantemente y tengo que reiniciarlo.","Telefonum sürekli donuyor ve yeniden başlatmak zorunda kalıyorum.","Bloquearse 'donmak/kilitlenmek', reiniciar 'yeniden başlatmak'tır.",""],["Si olvidas tu contraseña, haz clic en el enlace de restablecimiento.","Şifreni unutursan, sıfırlama bağlantısına tıkla.","Hacer clic en el enlace 'bağlantıya tıklamak' demektir.",""],["Me dijo que había desactivado todas sus notificaciones.","Bana tüm bildirimlerini kapattığını söyledi.","Desactivar notificaciones 'bildirimleri kapatmak' ifadesidir.",""]],[["¿Alguna vez has comprado algo en una tienda en línea?","Hiç çevrim içi bir mağazadan bir şey satın aldın mı?","¿Alguna vez has...? 'Hiç yaptın mı?' hayat tecrübesi sorusudur.",""],["No confío en los sitios web que piden demasiados datos personales.","Çok fazla kişisel bilgi isteyen web sitelerine güvenmem.","Confiar en 'birine/bir şeye güvenmek' yapısıdır.",""],["Las redes sociales son útiles siempre que se usen con cuidado.","Sosyal medya dikkatli kullanıldığı sürece faydalıdır.","Siempre que + subjuntivo '... olduğu sürece' şart bağlacıdır.",""],["Se fue la luz mientras estaba subiendo un archivo importante.","Önemli bir dosya yüklerken elektrikler kesildi.","Subir un archivo 'dosya yüklemek (upload)' terimidir.",""]]]},{"title":"Fikir bildirme","lessons":[[["Desde mi punto de vista, el transporte público debería ser gratuito.","Benim bakış açıma göre toplu taşıma ücretsiz olmalıdır.","Desde mi punto de vista 'benim bakış açıma göre' fikir girişidir.",""],["No estoy del todo de acuerdo con lo que acabas de decir.","Az önce söylediğin şeye tamamen katılmıyorum.","No estar del todo de acuerdo 'tamamen aynı fikirde olmamak'tır.",""],["Por un lado es práctico, pero por otro es bastante caro.","Bir yandan pratik ama diğer yandan oldukça pahalı.","Por un lado... por otro 'bir yandan... diğer yandan' dengeli ifadedir.",""],["Me parece que la mayoría de la gente prefiere quedarse en casa.","Bana öyle geliyor ki insanların çoğu evde kalmayı tercih ediyor.","Me parece que 'bana öyle geliyor ki' kişisel kanı bildirir.",""]],[["Depende de la situación de cada persona.","Her bireyin kendi durumuna bağlıdır.","Depender de '...-e bağlı olmak' edatlı fiilidir.",""],["Dudo mucho que el problema se resuelva por sí solo.","Sorunun kendi kendine çözüleceğinden çok şüpheliyim.","Dudar que + subjuntivo şüphe bildirdiğinde subjuntivo gerektirir.",""],["Si tuviera que elegir, optaría por la segunda opción.","Seçmek zorunda kalsaydım, ikinci seçeneği tercih ederdim.","Optar por '...-i tercih etmek / seçmek' demektir.",""],["Es innegable que la tecnología ha transformado nuestras vidas.","Teknolojinin hayatlarımızı dönüştürdüğü inkâr edilemez.","Es innegable que 'inkâr edilemez ki' kesinlik vurgusudur.",""]]]},{"title":"Deneyimler ve hatıralar","lessons":[[["Aquel verano en Granada fue el más inolvidable de mi juventud.","Granada'daki o yaz gençliğimin en unutulmaz yazıydı.","Inolvidable 'unutulmaz' sıfatıdır.",""],["Nunca olvidaré la primera vez que vi el mar.","Denizi ilk gördüğüm ânı asla unutmayacağım.","Nunca olvidaré 'asla unutmayacağım' güçlü gelecek zaman ifadesidir.",""],["Solíamos pasar horas conversando en el balcón.","Balkonda saatlerce sohbet ederdik.","Solíamos geçmişteki düzenli alışkanlıkları (imperfecto) ifade eder.",""],["Esa experiencia me enseñó a valorar las cosas sencillas.","O deneyim bana basit şeylerin değerini bilmeyi öğretti.","Valorar 'değer vermek, kıymetini bilmek' fiilidir.",""]],[["Recuerdo con cariño las historias que nos contaba mi abuelo.","Dedemin bize anlattığı hikâyeleri sevgiyle hatırlıyorum.","Recordar con cariño 'sevgi ve özlemle hatırlamak' kalıbıdır.",""],["Fue un momento decisivo que cambió mi perspectiva.","Bakış açımı değiştiren belirleyici bir andı.","Momento decisivo 'dönüm noktası / belirleyici an' tamlamasıdır.",""],["A pesar de las dificultades, logramos salir adelante.","Zorluklara rağmen üstesinden gelmeyi başardık.","A pesar de '...-e rağmen', salir adelante 'başarıyla aşmak'tır.",""],["Mirando atrás, me doy cuenta de lo afortunado que fui.","Geriye dönüp baktığımda ne kadar şanslı olduğumu anlıyorum.","Darse cuenta de 'farkına varmak / anlamak' dönüşlü kalıbıdır.",""]]]}],"B2":[{"title":"Haberler ve toplum","lessons":[[["El gobierno ha anunciado nuevas medidas para frenar la inflación.","Hükümet enflasyonu dizginlemek için yeni tedbirler açıkladı.","Frenar la inflación 'enflasyonu frenlemek/dizginlemek' kalıbıdır.",""],["Las protestas pacíficas se extendieron por las principales ciudades.","Barışçıl protestolar büyük şehirlere yayıldı.","Extenderse 'yayılmak / genişlemek' fiilidir.",""],["Los expertos advierten sobre el impacto de la desinformación.","Uzmanlar dezenformasyonun etkileri konusunda uyarıda bulunuyor.","Advertir sobre 'bir konuda uyarmak' demektir.",""],["La tasa de desempleo ha experimentado una leve disminución este trimestre.","İşsizlik oranı bu çeyrekte hafif bir düşüş kaydetti.","Tasa de desempleo 'işsizlik oranı' ekonomik terimidir.",""]],[["Es fundamental garantizar el acceso universal a la educación.","Eğitime evrensel erişimi güvence altına almak esastır.","Garantizar el acceso 'erişimi garanti etmek' kalıbıdır.",""],["El debate sobre la vivienda pública continúa abierto en el parlamento.","Kamu konutları hakkındaki tartışma parlamentoda açık kalmaya devam ediyor.","Vivienda pública 'sosyal / kamu konutu' demektir.",""],["Las organizaciones sin ánimo de lucro desempeñan un papel crucial.","Kâr amacı gütmeyen kuruluşlar çok önemli bir rol oynuyor.","Desempeñar un papel 'bir rol oynamak/üstlenmek' fiilidir.",""],["Se requiere una cooperación más estrecha entre sectores.","Sektörler arasında daha sıkı bir iş birliği gerekiyor.","Estrecha cooperación 'yakın/sıkı iş birliği' demektir.",""]]]},{"title":"Çevre ve sürdürülebilirlik","lessons":[[["El cambio climático amenaza la biodiversidad de los ecosistemas marinos.","İklim değişikliği deniz ekosistemlerinin biyolojik çeşitliliğini tehdit ediyor.","Biodiversidad 'biyolojik çeşitlilik' terimidir.",""],["Debemos reducir drásticamente el uso de plásticos de un solo uso.","Tek kullanımlık plastik kullanımını kökten azaltmalıyız.","De un solo uso 'tek kullanımlık' anlamına gelir.",""],["La inversión en energías renovables ha aumentado considerablemente.","Yenilenebilir enerji yatırımları kayda değer biçimde arttı.","Energías renovables 'yenilenebilir enerjiler' terimidir.",""],["Proteger los bosques es vital para absorber las emisiones de carbono.","Ormanları korumak karbon emisyonlarını emmek için hayati öneme sahiptir.","Absorber emisiones 'emisyonları emmek/tutmak'tır.",""]],[["Cada ciudadano puede contribuir adoptando hábitos de consumo responsable.","Her vatandaş sorumlu tüketim alışkanlıkları edinerek katkı sağlayabilir.","Consumo responsable 'bilinçli tüketim' demektir.",""],["La escasez de agua potable es uno de los mayores retos del siglo XXI.","İçme suyu kıtlığı 21. yüzyılın en büyük zorluklarından biridir.","Escasez 'kıtlık, azlık' sözcüğüdür.",""],["Las ciudades inteligentes promueven el transporte no contaminante.","Akıllı şehirler kirletici olmayan ulaşımı teşvik ediyor.","Promover 'teşvik etmek, öne çıkarmak' fiilidir.",""],["Preservar el entorno natural es un deber hacia las generaciones futuras.","Doğal çevreyi korumak gelecek nesillere karşı bir borçtur.","Preservar el entorno 'çevreyi korumak' ifadesidir.",""]]]},{"title":"Tartışma ve ikna","lessons":[[["Los datos disponibles respaldan claramente nuestra hipótesis inicial.","Mevcut veriler başlangıçtaki varsayımımızı açıkça destekliyor.","Respaldar 'desteklemek / arkasında durmak' fiilidir.",""],["No se puede ignorar la correlación entre ambos fenómenos.","Her iki olgu arasındaki korelasyon göz ardı edilemez.","Correlación 'karşılıklı ilişki' terimidir.",""],["Aunque comprendo tu postura, considero que pasas por alto un aspecto clave.","Duruşunu anlasam da kilit bir boyutu gözden kaçırdığını düşünüyorum.","Pasar por alto 'gözden kaçırmak / atlamak' deyimidir.",""],["La evidencia presentada hasta el momento resulta poco convincente.","Şu ana kadar sunulan deliller pek ikna edici görünmüyor.","Poco convincente 'yetersiz ikna edicilikte' demektir.",""]],[["Permíteme rebatir ese argumento con un ejemplo concreto.","Somut bir örnekle bu argümanı çürütmeme izin ver.","Rebatir un argumento 'bir savı çürütmek' fiilidir.",""],["Conviene sopesar detenidamente los pros y los contras.","Artıları ve eksileri etraflıca tartmak gerekir.","Sopesar 'tartmak / etraflıca değerlendirmek' demektir.",""],["Llegar a un consenso exigirá concesiones por ambas partes.","Uzlaşmaya varmak her iki tarafın da taviz vermesini gerektirecek.","Exigir concesiones 'tavizler talep etmek' kalıbıdır.",""],["En resumidas cuentas, la propuesta actual ofrece más ventajas que riesgos.","Özetle, mevcut öneri risklerden çok avantaj sunuyor.","En resumidas cuentas 'özetle / neticede' geçiş sözüdür.",""]]]},{"title":"Sağlıklı yaşam ve ruh hâli","lessons":[[["Mantener un equilibrio entre la vida laboral y personal es esencial.","İş ve özel yaşam arasında denge kurmak şarttır.","Equilibrio laboral y personal 'iş-yaşam dengesi'dir.",""],["El ejercicio físico regular reduce significativamente los niveles de estrés.","Düzenli fiziksel egzersiz stres seviyesini belirgin ölçüde düşürür.","Niveles de estrés 'stres seviyeleri' tamlamasıdır.",""],["La falta de sueño reparador afecta negativamente a la concentración.","Dinlendirici uyku eksikliği odaklanmayı olumsuz etkiler.","Sueño reparador 'dinlendirici/onarıcı uyku' demektir.",""],["Practicar la atención plena ayuda a gestionar la ansiedad cotidiana.","Farkındalık (mindfulness) uygulamak günlük kaygıyı yönetmeye yardım eder.","Atención plena 'bilinçli farkındalık' terimidir.",""]],[["Una dieta equilibrada rica en verduras previene enfermedades crónicas.","Sebze bakımından zengin dengeli bir beslenme kronik hastalıkları önler.","Prevenir enfermedades 'hastalıkları önlemek' fiilidir.",""],["Saber desconectar los fines de semana recarga la energía mental.","Hafta sonları bağlantıyı kesebilmek zihinsel enerjiyi tazeler.","Desconectar 'zihnen dinlenmek / işten kopmak'tır.",""],["A menudo subestimamos el impacto de la salud mental en el bienestar físico.","Ruh sağlığının fiziksel sağlık üzerindeki etkisini çoğu zaman azımsarız.","Subestimar 'hafife almak / azımsamak' fiilidir.",""],["Cultivar aficiones creativas contribuye a una mayor satisfacción personal.","Yaratıcı hobiler edinmek daha yüksek kişisel doyuma katkıda bulunur.","Cultivar aficiones 'hobiler geliştirmek/edinmek'tir.",""]]]},{"title":"Kariyer ve toplantılar","lessons":[[["Demos comienzo a la reunión repasando los puntos de la agenda.","Gündem maddelerini gözden geçirerek toplantıya başlayalım.","Puntos de la agenda 'gündem maddeleri' iş terimidir.",""],["Agradezco la oportunidad de presentarles nuestro proyecto estratégico.","Stratejik projemizi sizlere sunma fırsatı için teşekkür ederim.","Proyecto estratégico 'stratejik proje' tamlamasıdır.",""],["Debemos optimizar los flujos de trabajo para cumplir con los plazos.","Teslim tarihlerine uymak için iş akışlarını eniyilemeliyiz.","Cumplir con los plazos 'vadelere riayet etmek' kalıbıdır.",""],["Quedo a su entera disposición para cualquier aclaración posterior.","Daha sonraki sorularınız ve açıklamalar için tamamen emrinizdeyim.","Quedar a disposición 'hizmetinde/emrinde olmak'tır.",""]],[["El liderazgo eficaz consiste en empoderar a los miembros del equipo.","Etkili liderlik ekip üyelerini güçlendirmekten geçer.","Empoderar 'yetkilendirmek / güçlendirmek' fiilidir.",""],["Hemos superado los objetivos trimestrales fijados por la dirección.","Yönetim tarafından belirlenen üç aylık hedefleri aştık.","Superar objetivos 'hedefleri aşmak' ifadesidir.",""],["La capacidad de adaptación es una de las competencias más valoradas.","Uyum sağlama yeteneği en çok değer verilen yetkinliklerden biridir.","Competencias 'mesleki yetkinlikler/beceriler'dir.",""],["Programemos una sesión de seguimiento para evaluar los avances.","Gelişmeleri değerlendirmek üzere bir takip oturumu planlayalım.","Sesión de seguimiento 'takip toplantısı' terimidir.",""]]]}],"C1":[{"title":"Soyut kavramlar ve eleştirel düşünce","lessons":[[["La noción de verdad objetiva se encuentra constantemente cuestionada en la era digital.","Nesnel hakikat kavramı dijital çağda sürekli sorgulanmaktadır.","Noción de verdad objetiva felsefi ve eleştirel bir kavramdır.",""],["Conviene discernir entre la causalidad genuina y la mera coincidencia temporal.","Gerçek nedensellik ile yalnızca zamansal rastlantıyı birbirinden ayırt etmek gerekir.","Discernir entre 'iki şeyi ayırt etmek' yüksek düzey fiildir.",""],["El dilema ético planteado trasciende las fronteras de lo puramente legal.","Ortaya konan ahlaki ikilem salt hukuki sınırların ötesine geçmektedir.","Trascender 'aşmak / ötesine geçmek' entelektüel fiildir.",""],["Cuestionar los propios sesgos cognitivos es el primer paso hacia la lucidez.","Kendi bilişsel önyargılarını sorgulamak berraklığa doğru atılan ilk adımdır.","Sesgos cognitivos 'bilişsel önyargılar' psikoloji terimidir.",""]],[["La ambigüedad inherente al lenguaje poético permite múltiples lecturas simultáneas.","Şiirsel dilin doğasında var olan çok anlamlılık eş zamanlı çoklu okumalara izin verir.","Ambigüedad inherente 'içkin belirsizlik / çokanlamlılık'tır.",""],["Lejos de ser estática, la identidad cultural evolucióne en continuo diálogo con el otro.","Kültürel kimlik durağan olmak şöyle dursun, ötekiyle sürekli diyalog içinde evrilir.","Lejos de ser '... olmaktan uzak / şöyle dursun' kalıbıdır.",""],["El rigor metodológico no debe confundirse con la rigidez dogmática.","Yöntemsel titizlik dogmatik katılıkla karıştırılmamalıdır.","Rigor metodológico 'metodolojik titizlik' akademik terimdir.",""],["Pensar críticamente implica desarmar las premisas comúnmente aceptadas.","Eleştirel düşünmek genel kabul görmüş öncülleri parçalarına ayırmayı gerektirir.","Desarmar premisas 'öncülleri irdeleyip çözmek'tir.",""]]]},{"title":"Akademik ve resmi yazışma","lessons":[[["El presente artículo tiene por objeto examinar las repercusiones socioeconómicas del fenómeno.","Bu makalenin amacı olgunun sosyoekonomik yankılarını incelemektir.","Tiene por objeto 'amacını gütmektedir' resmî girişidir.",""],["A la luz de los hallazgos recientes, se impone una revisión de los paradigmas vigentes.","Son bulguların ışığında, yürürlükteki paradigmaların gözden geçirilmesi zorunlu hâle gelmektedir.","A la luz de '... ışığında' akademik üsluptur.",""],["Los datos recopilados corroboran la validez del modelo teórico propuesto.","Toplanan veriler önerilen kuramsal modelin geçerliliğini doğrulamaktadır.","Corroborar 'teyit etmek / doğrulamak' bilimsel fiildir.",""],["Cabe señalar que las conclusiones no pueden extrapolarse sin reservas.","Sonuçların çekincesiz genellenemeyeceğini belirtmek gerekir.","Cabe señalar que 'belirtmek gerekir ki' resmî kalıptır.",""]],[["En virtud de lo dispuesto en el artículo precedente, se resuelve aprobar la solicitud.","Önceki maddede belirtilen hükümler uyarınca başvurunun onaylanmasına karar verilmiştir.","En virtud de lo dispuesto 'hükümleri uyarınca' hukuk üslubudur.",""],["Queda pendiente la ratificación por parte del comité evaluador competente.","Yetkili değerlendirme komitesi tarafından onaylanması beklenmektedir.","Ratificación 'onaylama / tasdik' resmî terimidir.",""],["El autor rebate con solvencia las objeciones formuladas por sus detractores.","Yazar eleştirmenlerinin öne sürdüğü itirazları yetkinlikle çürütmektedir.","Con solvencia 'yetkinlikle, başarıyla' anlamına gelir.",""],["Agradeciendo de antemano su atención a este asunto, le saluda atentamente.","Bu konuya göstereceğiniz ilgi için şimdiden teşekkür eder, saygılarımı sunarım.","Le saluda atentamente 'saygılarımla' resmî mektup kapanışıdır.",""]]]},{"title":"Kültür, sanat ve medya","lessons":[[["La exposición retrospectiva arroja nueva luz sobre la trayectoria del pintor.","Retrospektif sergi ressamın sanat yolculuğuna yeni bir ışık tutuyor.","Arrojar nueva luz 'yeni bir ışık tutmak' mecazıdır.",""],["La narrativa cinematográfica entrelaza sutilmente memoria colectiva y drama íntimo.","Sinematografik anlatı kolektif bellek ile kişisel dramı ustalıkla birbirine örüyor.","Entrelazar sutilmente 'incelikle harmanlamak/örmek'tir.",""],["El auge de las plataformas digitales ha democratizado la difusión artística.","Dijital platformların yükselişi sanatsal yayılımı demokratikleştirdi.","Auge 'yükseliş / doruk dönemi' sözcüğüdür.",""],["La obra desafía las convenciones estéticas predominantes de su época.","Eser döneminin hâkim estetik kurallarına meydan okuyor.","Desafiar convenciones 'yerleşik kurallara meydan okumak'tır.",""]],[["El patrimonio inmaterial corre el riesgo de desvanecerse sin políticas activas de rescate.","Somut olmayan miras aktif kurtarma politikaları olmaksızın yok olma tehlikesiyle karşı karşıyadır.","Patrimonio inmaterial 'somut olmayan kültürel miras'tır.",""],["El teatro contemporáneo actúa como un espejo implacable de las contradicciones sociales.","Çağdaş tiyatro toplumsal çelişkilerin acımasız bir aynası olarak işlev görür.","Espejo implacable 'tavizsiz/acımasız ayna' mecazıdır.",""],["La crítica elogió unánimemente la madurez estilística de su última novela.","Eleştirmenler son romanının üslup olgunluğunu oybirliğiyle övdü.","Madurez estilística 'üslup yetkinliği/olgunluğu'dur.",""],["Traducir poesía exige recrear no solo el sentido sino también la cadencia interna.","Şiir çevirmek yalnızca anlamı değil iç ahengi de yeniden yaratmayı gerektirir.","Cadencia interna 'iç ritim / ahenk' edebi terimdir.",""]]]},{"title":"Diplomasi ve nezaket","lessons":[[["Las partes contratantes reiteraron su firme compromiso con la resolución pacífica de las disputas.","Akit taraflar uyuşmazlıkların barışçıl çözümüne olan sarsılmaz bağlılıklarını yinelediler.","Partes contratantes 'sözleşmeci taraflar' diplomasi dilidir.",""],["Permítame expresarle mis más sinceras condolencias en nombre de nuestra delegación.","Heyetimiz adına en içten taziyelerimi iletmeme lütfen müsaade ediniz.","Expresar condolencias 'taziyelerini iletmek'tir.",""],["Confiamos en que las negociaciones bilaterales desemboquen en un acuerdo mutuamente ventajoso.","İkili müzakerelerin karşılıklı yarar sağlayan bir anlaşmayla sonuçlanacağına inanıyoruz.","Negociaciones bilaterales 'ikili görüşmeler'dir.",""],["Se apela a la moderación para evitar una escalada innecesaria de las tensiones.","Gerilimin gereksiz yere tırmanmasını önlemek için itidale çağrıda bulunulmaktadır.","Apelar a la moderación 'itidale davet etmek' kalıbıdır.",""]],[["Sería un honor para nosotros contar con su distinguida presencia en la ceremonia inaugural.","Açılış töreninde seçkin varlığınızı aramızda görmek bizim için bir onur olacaktır.","Distinguida presencia 'saygıdeğer katılım/varlık' protokol dilidir.",""],["Huelga decir que cualquier discrepancia se abordará por los cauces diplomáticos establecidos.","Herhangi bir uyuşmazlığın yerleşik diplomatik kanallarla ele alınacağını söylemeye gerek bile yoktur.","Huelga decir que 'söylemeye hacet yok ki' deyimidir.",""],["Agradecemos sobremanera la hospitalidad dispensada a nuestros representantes.","Temsilcilerimize gösterilen konukseverliğe son derece müteşekkiriz.","Dispensar hospitalidad 'misafirperverlik göstermek'tir.",""],["Hacemos votos por la continua prosperidad y fraternidad entre nuestros pueblos.","Halklarımız arasında süregelen refah ve kardeşlik için en iyi dileklerimizi sunarız.","Hacer votos 'iyi dilek ve temennide bulunmak' resmî ifadesidir.",""]]]}],"C2":[{"title":"Deyimler ve mecazlar","lessons":[[["No le busques tres pies al gato cuando la explicación es evidente.","Açıklama apaçık ortadayken öküzün altında buzağı arama.","Buscar tres pies al gato 'olmayacak yerde kusur/karmaşa aramak' deyimidir.",""],["Dio en el clavo con su análisis sobre las causas profundas de la crisis.","Krizin derin nedenlerine ilişkin analiziyle tam hedeften vurdu (taşı gediğine koydu).","Dar en el clavo 'tam isabet kaydetmek / taşı gediğine koymak'tır.",""],["A buenas horas, mangas verdes: la ayuda llegó cuando ya todo estaba perdido.","Geçti Bor'un pazarı: yardım her şey kaybedildikten sonra ulaştı.","A buenas horas, mangas verdes 'iş işten geçtikten sonra gelen yardım' deyimidir.",""],["Se fue por las ramas para eludir una respuesta categórica y comprometedora.","Kesin ve bağlayıcı bir cevaptan kaçınmak için lafı dolandırdı (ipliğe un serdi).","Irse por las ramas 'konudan sapmak / lafı dolandırmak'tır.",""]],[["Costó un ojo de la cara restaurar la casona señorial según las normas patrimoniales.","Tarihi köşkü miras kurallarına göre restore etmek bir servete (ateş pahasına) mal oldu.","Costar un ojo de la cara 'ateş pahası olmak / çok pahalıya patlamak'tır.",""],["Hacer de tripas corazón fue su única alternativa ante la adversidad insalvable.","Aşılmaz güçlük karşısında dişini sıkıp cesaretini toplamak onun tek çaresiydi.","Hacer de tripas corazón 'dişini sıkıp metanet göstermek' deyimidir.",""],["Le dieron gato por liebre al venderle una burda imitación por una pieza original.","Orijinal parça diye kaba bir taklidi satarak ona tereciye tere sattılar (kandırdılar).","Dar gato por liebre 'aldatıp sahtesini vermek' deyimidir.",""],["Su advertencia cayó en saco roto ante la indiferencia generalizada del público.","Onun uyarısı dinleyicilerin yaygın ilgisizliği karşısında güme gitti (havada kaldı).","Caer en saco roto 'kulak ardı edilmek / boşa gitmek'tir.",""]]]},{"title":"İnce anlam farkları","lessons":[[["Existe un matiz sutil pero cardinal entre la prudencia reflexiva y la cobardía pusilánime.","Düşünceli temkin ile korkakça çekingenlik arasında ince ama hayati bir nüans vardır.","Matiz cardinal 'temel/hayati nüans' felsefi ayrımıdır.",""],["No es lo mismo resignarse pasivamente que aceptar con serenidad lo irremediable.","Pasifçe boyun eğmek ile çaresiz olanı sükûnetle kabullenmek aynı şey değildir.","Resignarse ve aceptar arasındaki ince tutum farkıdır.",""],["Apenas esbozó una queja, de ahí que su silencio prolongado resultara tan elocuente.","Neredeyse hiç yakınmadı; bu yüzden uzun süren sessizliği çok şey anlatıyordu.","De ahí que + subjuntivo 'bu yüzdendir ki' bağlacıdır.",""],["Más que airada, se mostraba profundamente defraudada por el desenlace del asunto.","Öfkeli olmaktan ziyade meselenin varış noktasından ötürü derinden hayal kırıklığına uğramıştı.","Más que... '... olmaktan ziyade' hassas niteleme yapar.",""]],[["La oferta entrañaba una generosidad aparente bajo la cual latía una trampa insidiosa.","Teklif görünüşte bir cömertlik taşıyordu ama altında sinsi bir tuzak yatıyordu.","Latir una trampa 'içten içe tuzak barındırmak' metaforudur.",""],["Preferiría con creces que me lo confesaras ahora a que me enterase por terceros más adelante.","Bunu şimdi bana itiraf etmeni sonradan başkalarından öğrenmeye fersah fersah yeğlerim.","Con creces 'katbekat / fazlasıyla' pekiştirmesidir.",""],["Cualesquiera que fuesen sus reparos iniciales, acabó capitulando ante la evidencia.","Başlangıçtaki çekinceleri ne olursa olsun, apaçık kanıtlar karşısında sonunda pes etti.","Cualesquiera que fuesen 'ne olursa olsun' yüksek subjuntivo yapısıdır.",""],["Su ironía no nacía del cinismo, sino de una lucidez dolorosa que rozaba la melancolía.","Onun kinayesi alaycılıktan değil hüzne teğet geçen acı bir berraklıktan doğuyordu.","Rozar 'teğet geçmek / sınırında olmak' fiilidir.",""]]]},{"title":"Edebî ve yüksek üslup","lessons":[[["Por la angosta callejuela se filtraba el tañido de un violín, tenue y desgarrador.","Dar sokaktan bir kemanın ince ve yürek paralayan ezgisi sızıyordu.","Tañido de un violín 'kemanın tınlayışı/sesi' şiirsel ifadesidir.",""],["Poco sospechaba ella que aquella misiva sellada alteraría de raíz el curso de su destino.","O mühürlü mektubun kaderinin akışını kökünden değiştireceğini pek tahmin edemezdi.","Misiva 'mektup / name' yüksek üslup sözcüğüdür.",""],["El mar yacía inmóvil bajo una bóveda celeste del color del estaño envejecido.","Deniz, eskitilmiş kalay rengindeki gök kubbenin altında hareketsiz uzanıyordu.","Bóveda celeste 'gök kubbe' edebî tamlamasıdır.",""],["Tan sobrecogedor era el silencio que el rumor de nuestros pasos semejaba una profanación.","Sessizlik öylesine ürperticiydi ki adımlarımızın uğultusu bir saygısızlık gibi kalıyordu.","Sobrecogedor 'iç titreten / büyüleyici' edebî sıfattır.",""]],[["No son los más fuertes quienes perseveran, sino los dotados de mayor plasticidad adaptativa.","Ayakta kalanlar en güçlüler değil, uyum sağlama esnekliği en yüksek olanlardır.","Perseverar 'sebat etmek / sürdürmek' fiilidir.",""],["Leer pródigamente equivale a vivir mil vidas; escribir, a conferirles inmortalidad.","Bolca okumak bin hayat yaşamaya, yazmak ise onlara ölümsüzlük bahşetmeye denktir.","Conferir inmortalidad 'ölümsüzlük bahşetmek'tir.",""],["Depare lo que depare el porvenir, llevaremos indeleble la impronta de este paraje.","Gelecek ne getirirse getirsin, bu diyârın izini silinmez biçimde taşıyacağız.","Depare lo que depare 'ne getirirse getirsin' kalıbıdır.",""],["No transcurre jornada sin que rememore con nostalgia la aldea que me vio nacer.","Beni doğuran köyü özlemle yâd etmediğim tek bir gün bile geçmiyor.","Rememorar con nostalgia 'özlemle anmak/yâd etmek'tir.",""]]]},{"title":"Ekonomi, hukuk ve bilim dili","lessons":[[["La persistente inflación ha mermado el poder adquisitivo, asfixiando a los hogares vulnerables.","Süregelen enflasyon alım gücünü eriterek kırılgan haneleri nefessiz bıraktı.","Mermar el poder adquisitivo 'alım gücünü aşındırmak/azaltmak'tır.",""],["La demanda inmobiliaria ha desbordado la oferta, disparando las cotizaciones en toda la región.","Konut talebi arzı aşarak bölge genelinde fiyatları fırlattı.","Desbordar la oferta 'arzı aşmak/taşmak' ekonomi terimidir.",""],["Los analistas advierten de que una recesión prolongada dejaría secuelas estructurales en el empleo.","Analistler uzun süreli bir durgunluğun istihdamda yapısal hasarlar bırakacağı konusunda uyarıyor.","Secuelas estructurales 'yapısal kalıcı hasarlar'dır.",""],["De subir el banco emisor los tipos rectores, los costes de financiación escalarían ostensiblemente.","Merkez bankası politika faizini artıracak olursa borçlanma maliyetleri bariz şekilde tırmanır.","Tipos rectores 'politika faiz oranları' finans terimidir.",""]],[["El encausado resultó absuelto por insuficiencia probatoria, susceptible empero de recurso de casación.","Sanık delil yetersizliğinden beraat etti, ancak karar temyize açıktır.","Insuficiencia probatoria 'delil yetersizliği' ceza hukuku kavramıdır.",""],["El contrato devendrá nulo de pleno derecho si cualquiera de las partes contraviene sus cláusulas.","Taraflardan herhangi biri hükümlerini ihlal ederse sözleşme kendiliğinden hükümsüz kalacaktır.","Nulo de pleno derecho 'kendiliğinden kesin olarak hükümsüz'dür.",""],["Si bien la hipótesis resulta verosímil, resta contrastarla bajo condiciones estrictamente controladas.","Varsayım akla yatkın görünse de onu sıkı kontrol koşullarında sınamak henüz gerekmektedir.","Verosímil 'akla yatkın, olası' bilimsel sıfattır.",""],["Los hallazgos, si bien preliminares, arrojan una correlación estadísticamente significativa.","Bulgular öncül nitelikte olsa da istatistiksel olarak anlamlı bir korelasyon ortaya koymaktadır.","Estadísticamente significativa 'istatistiksel olarak anlamlı'dır.",""]]]}],"G":[{"title":"Selamlaşma ve nezaket","lessons":[[["Disculpe, ¿podría ayudarme?","Affedersiniz, bana yardım edebilir misiniz?","¿Podría ayudarme? en yaygın kibar rica kalıbıdır.",""],["Muchas gracias por todo.","Her şey için çok teşekkür ederim.","Muchas gracias por todo günlük hayatta sıkça söylenir.",""],["De nada, un placer.","Rica ederim, bir zevk.","De nada 'rica ederim' demektir.",""],["Lo siento, no entiendo.","Üzgünüm, anlamıyorum.","Lo siento 'üzgünüm/özür dilerim' anlamına gelir.",""]],[["¿Podría hablar más despacio, por favor?","Daha yavaş konuşabilir misiniz lütfen?","Más despacio 'daha yavaş' demektir.",""],["¿Perdón? ¿Podría repetirlo?","Efendim? Tekrar edebilir misiniz?","¿Podría repetirlo? tekrar isteme kalıbıdır.",""],["¿Habla usted inglés?","İngilizce biliyor musunuz?","Usted resmî hitap zamiridir.",""],["¿Cómo está usted hoy?","Bugün nasılsınız?","¿Cómo está usted? resmî hal hatır sormadır.",""]]]},{"title":"Havalimanında","lessons":[[["Su pasaporte, por favor.","Pasaportunuz lütfen.","Su pasaporte 'pasaportunuz' anlamına gelir.",""],["¿Cuál es el motivo de su visita?","Ziyaretinizin sebebi nedir?","Motivo de la visita 'ziyaret amacı' resmî sorudur.",""],["Estoy aquí de vacaciones.","Burada tatildeyim.","De vacaciones 'tatilde' demektir.",""],["¿Cuánto tiempo va a quedarse?","Ne kadar kalacaksınız?","¿Cuánto tiempo...? süre sorma kalıbıdır.",""]],[["¿Prefiere ventanilla o pasillo?","Pencere mi koridor mu tercih edersiniz?","Ventanilla 'pencere kenarı', pasillo 'koridor'dur.",""],["¿Tiene algo que declarar?","Beyan edecek bir şeyiniz var mı?","Declarar gümrükte 'beyan etmek' fiilidir.",""],["¿Dónde está la puerta doce?","On iki numaralı kapı nerede?","Puerta havalimanında uçuş kapısıdır (gate).",""],["¿Dónde puedo recoger mi equipaje?","Bagajımı nereden alabilirim?","Recoger el equipaje 'bagajı teslim almak'tır.",""]]]},{"title":"Taksi ve toplu taşıma","lessons":[[["Al aeropuerto, por favor.","Havalimanına lütfen.","Al '...-e' yönelme kaynaşmasıdır (a + el).",""],["¿Cuánto cuesta la carrera?","Ücret ne kadar tutar?","La carrera taksi mesafesi ve ücreti için kullanılır.",""],["¿Podría poner el taxímetro?","Taksimetreyi açabilir misiniz?","Taxímetro 'taksimetre' cihazıdır.",""],["Quédese con el cambio.","Üstü kalsın.","Quedarse con el cambio bahşiş bırakırken söylenir.",""]],[["Un billete para el centro, por favor.","Şehir merkezine bir bilet lütfen.","Billete 'bilet' demektir.",""],["¿De qué andén sale el tren?","Tren hangi perondan kalkıyor?","¿De qué andén...? peron sorma sorusudur.",""],["¿Este autobús va al centro?","Bu otobüs merkeze gidiyor mu?","Ir al centro 'merkeze gitmek' kalıbıdır.",""],["¿Podría avisarme cuando lleguemos?","Vardığımızda bana haber verebilir misiniz?","Avisar 'haber vermek / uyarmak' fiilidir.",""]]]},{"title":"Otele giriş","lessons":[[["Tengo una reserva hecha.","Yapılmış bir rezervasyonum var.","Una reserva hecha 'yapılmış rezervasyon'dur.",""],["¿A qué nombre está?","Hangi isim adına?","¿A qué nombre está? otel girişinde sorulur.",""],["Aquí tiene su tarjeta llave.","İşte oda kartınız.","Tarjeta llave 'kart anahtar' demektir.",""],["El desayuno se sirve de siete a diez.","Kahvaltı saat yediden ona kadar servis edilir.","Se sirve 'servis edilir' edilgen yapıdır.",""]],[["¿Podría dejar la habitación más tarde?","Odayı daha geç boşaltabilir miyim?","Dejar la habitación 'odadan çıkış yapmak'tır.",""],["El aire acondicionado no funciona.","Klima çalışmıyor.","Aire acondicionado 'klima'dır.",""],["¿Podrían subir toallas limpias?","Temiz havlu gönderebilir misiniz?","Toallas limpias 'temiz havlular'dır.",""],["¿A qué hora es el registro de salida?","Çıkış saati kaçta?","Registro de salida 'check-out' terimidir.",""]]]},{"title":"Restoranda sipariş","lessons":[[["Una mesa para dos, por favor.","İki kişilik bir masa lütfen.","Para dos 'iki kişilik' demektir.",""],["¿Nos permite ver la carta?","Menüyü görebilir miyiz?","La carta restorandaki yemek listesidir.",""],["Para mí, el pescado a la plancha.","Benim için ızgara balık lütfen.","A la plancha 'ızgarada pişirilmiş' demektir.",""],["La cuenta cuando pueda, por favor.","Müsait olduğunuzda hesap lütfen.","La cuenta 'hesap' demektir.",""]],[["¿Están listos para pedir?","Sipariş vermek için hazır mısınız?","Pedir restoranda 'sipariş vermek'tir.",""],["¿Agua mineral con o sin gas?","Madensuyu gazlı mı gazsız mı olsun?","Sin gas 'durgun su', con gas 'gazlı/maden suyu'dur.",""],["¿Lleva algún tipo de carne este plato?","Bu yemekte herhangi bir et var mı?","Llevar yemek içeriklerinde 'içermek' anlamındadır.",""],["Tengo alergia a los frutos secos.","Kuruyemişlere alerjim var.","Frutos secos 'kuruyemişler' demektir.",""]]]},{"title":"Alışveriş ve pazarlık","lessons":[[["¿Cuánto vale esto?","Bunun fiyatı ne kadar?","¿Cuánto vale? fiyat sormada sık kullanılır.",""],["¿Lo tiene en una talla más grande?","Bunun daha büyük bir bedeni var mı?","Talla más grande 'daha büyük beden'dir.",""],["¿Me lo puedo probar?","Bunu deneyebilir miyim?","Probarse 'giysi denemek' dönüşlü fiilidir.",""],["Solo estoy mirando, gracias.","Yalnızca bakıyorum, teşekkürler.","Solo estoy mirando kibar dükkan cevabıdır.",""]],[["Es demasiado caro para mi presupuesto.","Bütçem için çok pahalı.","Demasiado caro 'aşırı pahalı' demektir.",""],["¿Me haría una rebaja?","Bana bir indirim yapar mısınız?","Hacer una rebaja 'indirim yapmak'tır.",""],["¿Es este su precio definitivo?","Son fiyatınız bu mu?","Precio definitivo 'son/nihai fiyat' demektir.",""],["De acuerdo, me lo quedo.","Anlaştık, bunu alıyorum.","Quedarse algo 'bir şeyi satın almaya karar vermek'tir.",""]]]},{"title":"Yol tarifi","lessons":[[["¿Dónde está la parada de autobús más próxima?","En yakın otobüs durağı nerede?","Parada de autobús 'otobüs durağı'dır.",""],["Siga todo recto hacia adelante.","Dosdoğru ileriye gidin.","Todo recto 'dosdoğru' demektir.",""],["Gire a la izquierda en la esquina.","Köşeden sola dönün.","En la esquina 'köşede' demektir.",""],["Le quedará a mano derecha.","Sağ kolunuzda kalacaktır.","A mano derecha 'sağ tarafta' yer ifadesidir.",""]],[["¿Está muy retirado de la estación?","İstasyondan çok uzakta mı?","Retirado 'uzak / sapa' anlamına gelebilir.",""],["Está a unos cinco minutos andando.","Yürüyerek yaklaşık beş dakika mesafededir.","Andando 'yürüyerek' zarf fiilidir.",""],["¿Podría indicármelo en el mapa?","Harita üzerinde gösterebilir misiniz?","En el mapa 'haritada' demektir.",""],["Cruce la calzada en el semáforo.","Trafik ışıklarında karşıya geçin.","Cruzar la calzada 'caddeden karşıya geçmek'tir.",""]]]},{"title":"Para ve ödeme","lessons":[[["¿Se puede pagar con tarjeta?","Kartla ödeme yapılabilir mi?","¿Se puede pagar...? genel izin/olanak sorusudur.",""],["¿Va a pagar en efectivo o con tarjeta?","Nakit mi kartla mı ödeyeceksiniz?","En efectivo o con tarjeta ödeme tercihleridir.",""],["¿Aceptan tarjetas contactless?","Temassız kart kabul ediyor musunuz?","Contactless 'temassız ödeme' teknolojisidir.",""],["Aquí tiene el cambio y su recibo.","İşte para üstünüz ve makbuzunuz.","Recibo 'fiş / makbuz' demektir.",""]],[["¿Dónde hay una casa de cambio?","Nerede bir döviz bürosu var?","Casa de cambio 'döviz bürosu'dur.",""],["¿El servicio viene incluido?","Servis ücreti dâhil mi?","Servicio incluido 'bahşiş/servis dâhil' demektir.",""],["¿Me entrega una factura con IVA?","KDV'li bir fatura verir misiniz?","Factura con IVA 'KDV'li fatura'dır.",""],["Creo que hay un error en la suma.","Sanırım toplamda bir hata var.","Error en la suma 'hesap toplamında hata'dır.",""]]]},{"title":"Sağlık ve eczane","lessons":[[["Me siento bastante indispuesto.","Kendimi oldukça rahatsız hissediyorum.","Indispuesto 'rahatsız/keyifsiz' demektir.",""],["Tengo una jaqueca insoportable.","Dayanılmaz bir baş ağrım var.","Jaqueca 'migren/şiddetli baş ağrısı'dır.",""],["¿Hay alguna farmacia de guardia cerca?","Yakında nöbetçi bir eczane var mı?","Farmacia de guardia 'nöbetçi eczane' demektir.",""],["¿Tiene algo eficaz contra el resfriado?","Soğuk algınlığına karşı etkili bir şeyiniz var mı?","Contra el resfriado 'soğuk algınlığına karşı'dır.",""]],[["Necesito ver a un médico con urgencia.","Acilen bir doktora görünmem gerekiyor.","Con urgencia 'acilen' demektir.",""],["¿En qué parte exactamente le duele?","Tam olarak neresi ağrıyor?","¿Dónde le duele? doktorun ağrı sorma cümlesidir.",""],["Tome un comprimido cada ocho horas.","Her sekiz saatte bir tablet alın.","Cada ocho horas 'sekiz saatte bir'dir.",""],["Tengo fiebre alta y dolor de garganta.","Yüksek ateşim ve boğaz ağrım var.","Dolor de garganta 'boğaz ağrısı'dır.",""]]]},{"title":"Acil durumlar","lessons":[[["¡Por favor, socorro!","Lütfen, yardım edin!","¡Socorro! 'İmdat / yardım!' acil durum nidasıdır.",""],["¡Llamen a una ambulancia de inmediato!","Derhâl bir ambulans çağırın!","Llamen resmî çoğul emir kipidir.",""],["He extraviado mi documentación.","Evraklarımı / kimliğimi kaybettim.","Extraviar 'kaybetmek / yitirmek'tir.",""],["¿Dónde se halla la comisaría de policía?","Polis karakolu nerede bulunuyor?","Comisaría de policía 'polis merkezi'dir.",""]],[["Me han sustraído la cartera.","Cüzdanımı çaldılar.","Sustraer 'çalmak/aşırılmak' resmî tutanak ifadesidir.",""],["¿Podría avisar a las autoridades?","Yetkililere haber verebilir misiniz?","Las autoridades 'güvenlik/resmi yetkililer'dir.",""],["Ha habido una colisión en el cruce.","Kavşakta bir çarpışma/kaza oldu.","Ha habido 'meydana geldi' ifadesidir.",""],["Estoy desorientado, ¿me echa una mano?","Yolumu kaybettim, bana bir el uzatır mısınız?","Echar una mano 'yardım etmek' deyimidir.",""]]]},{"title":"Telefon, internet ve SIM kart","lessons":[[["¿Tienen conexión wifi abierta aquí?","Burada açık kablosuz bağlantı var mı?","Conexión wifi 'kablosuz internet'tir.",""],["¿Me facilita la clave de acceso a la red?","Ağın erişim şifresini verebilir misiniz?","Clave de acceso 'erişim parolası'dır.",""],["Quisiera adquirir una tarjeta SIM prepago.","Ön ödemeli bir SIM kart satın almak istiyorum.","SIM prepago 'ön ödemeli SIM'dir.",""],["¿Venden tarjetas con datos móviles?","Mobil verili kartlar satıyor musunuz?","Datos móviles 'mobil internet/veri'dir.",""]],[["¿Cuántos gigas incluye el plan?","Paket kaç gigabayt içeriyor?","Gigas 'gigabayt' ifadesidir.",""],["¿Tendría la amabilidad de activármela?","Benim için etkinleştirme nezaketini gösterir misiniz?","Tener la amabilidad 'nezaketinde bulunmak'tır.",""],["Mi terminal no capta señal de cobertura.","Cihazım kapsama alanı sinyali almıyor.","Cobertura 'şebeke çekimi' terimidir.",""],["¿Dispone de una toma para cargar el móvil?","Telefon şarj etmek için bir priziniz var mı?","Toma de corriente 'elektrik prizi'dir.",""]]]},{"title":"Gezilecek yerler","lessons":[[["¿A qué hora abre sus puertas el museo?","Müze kapılarını saat kaçta açıyor?","Abrir las puertas 'hizmete girmek/açılmak'tır.",""],["¿Cuánto cuesta el billete de entrada?","Giriş bileti ücreti ne kadardır?","Billete de entrada 'giriş bileti'dir.",""],["¿Aplican descuento para estudiantes?","Öğrencilere indirim uyguluyor musunuz?","Descuento para estudiantes 'öğrenci indirimi'dir.",""],["¿Dónde se pueden adquirir los pases?","Giriş kartları nereden temin edilebilir?","Adquirir pases 'biletleri/kartları almak'tır.",""]],[["¿Sería tan amable de tomarnos una instantánea?","Bir fotoğrafımızı çekme nezaketinde bulunur musunuz?","Tomar una instantánea 'fotoğraf çekmek'tir.",""],["¿Disponen de recorridos guiados en español?","İspanyolca rehberli turlarınız var mı?","Recorridos guiados 'rehberli turlar'dır.",""],["¿Qué itinerario nos aconseja seguir?","Hangi güzergâhı izlememizi önerirsiniz?","Aconsejar un itinerario 'rota önermek'tir.",""],["¿Qué monumentos emblemáticos merece la pena visitar?","Buralarda görülmeye değer hangi simgesel anıtlar var?","Merecer la pena 'değer olmak' deyimidir.",""]]]}],"P":{"A1":[[["Hola","Merhaba",""],["Me llamo …","Benim adım …",""],["¿Cómo te llamas?","Adın ne?",""],["Mucho gusto","Tanıştığıma memnun oldum",""],["¿De dónde eres?","Nerelisin?",""],["Soy de …","…-lıyım",""]],[["Esta es …","Bu … (dişil)",""],["Este es …","Bu … (eril)",""],["Mi familia","Ailem",""],["¿Tienes hermanos?","Kardeşin var mı?",""],["Tengo …","…-m var",""],["No tengo …","…-m yok",""]],[["Una mesa para dos","İki kişilik masa",""],["El menú, por favor","Menü lütfen",""],["Quisiera …","… rica ediyorum",""],["La cuenta, por favor","Hesap lütfen",""],["Está muy bueno","Çok lezzetli",""],["¿Cuánto es?","Ne kadar?",""]],[["¿Cuánto cuesta?","Ne kadar tutuyor?",""],["Es muy caro","Çok pahalı",""],["Una talla más pequeña","Daha küçük beden",""],["Me lo llevo","Bunu alıyorum",""],["¿Dónde puedo pagar?","Nerede ödeyebilirim?",""],["En efectivo","Nakit olarak",""]],[["¿Dónde está …?","… nerede?",""],["Siga recto","Düz gidin",""],["A la izquierda","Sola / solda",""],["A la derecha","Sağa / sağda",""],["Está cerca","Yakında",""],["Está lejos","Uzakta",""]],[["Me despierto a las …","Saat …-de uyanırım",""],["Desayuno","Kahvaltı yaparım",""],["Voy al trabajo","İşe giderim",""],["Vuelvo a casa","Eve dönerim",""],["Me acuesto","Yatarım",""],["El fin de semana","Hafta sonu",""]]]},"R":[[{"title":"La mañana de Carlos","text":"Me llamo Carlos. Tengo veinte años. Vivo en Madrid con mi familia. Cada mañana me despierto a las siete y tomo un café con leche. Luego voy a la universidad en metro. Me gusta mucho estudiar lenguas.","tr":"Benim adım Carlos. Yirmi yaşındayım. Ailemle birlikte Madrid'de yaşıyorum. Her sabah saat yedide uyanırım ve sütlü kahve içerim. Sonra metroyla üniversiteye giderim. Dil öğrenmeyi çok severim."}],[{"title":"Una carta desde Barcelona","text":"¡Hola, amigo! Te escribo desde Barcelona. El clima es maravilloso y el mar está muy cerca. Ayer visité la Sagrada Familia y comí una paella riquísima en la playa. Espero verte pronto por aquí.","tr":"Selam dostum! Sana Barselona'dan yazıyorum. Hava harika ve deniz çok yakın. Dün Sagrada Familia'yı ziyaret ettim ve sahilde çok lezzetli bir paella yedim. Seni yakında buralarda görmeyi umuyorum."}],[{"title":"En bicicleta por la ciudad","text":"Moverse en bicicleta por la ciudad es saludable y económico. Hay muchos carriles reservados y el tráfico no te retrasa. Además, respiras aire fresco y cuidas el medio ambiente cada día.","tr":"Şehirde bisikletle dolaşmak sağlıklı ve ekonomiktir. Çok sayıda ayrılmış bisiklet yolu var ve trafik sizi geciktirmez. Ayrıca her gün temiz hava solur ve çevreyi korursunuz."}],[{"title":"El teletrabajo y la rutina","text":"Trabajar desde casa ofrece una gran flexibilidad horaria, pero exige mucha disciplina. Es importante fijar pausas regulares y separar el espacio de ocio del profesional para evitar el agotamiento.","tr":"Evden çalışmak büyük bir zaman esnekliği sunar, ancak çok fazla disiplin gerektirir. Tükenmişliği önlemek için düzenli molalar belirlemek ve dinlenme alanını çalışma alanından ayırmak önemlidir."}],[{"title":"Memoria y tecnología","text":"Los dispositivos digitales han modificado sustancialmente la forma en que retenemos la información. Al confiar los datos a la nube, ejercitamos menos la memoria inmediata, aunque ganamos acceso a un caudal inagotable de saberes.","tr":"Dijital cihazlar bilgiyi tutma biçimimizi esaslı bir şekilde değiştirdi. Verileri buluta emanet ettiğimizde tükenmez bir bilgi kaynağına erişim kazansak da anlık hafızayı daha az çalıştırmış oluyoruz."}],[{"title":"El arte de la traducción","text":"Traducir una obra literaria no consiste en trasladar vocablos de un idioma a otro, sino en captar la resonancia secreta de un universo cultural y trasplantarla con fidelidad poética a un nuevo horizonte lingüístico.","tr":"Edebi bir eseri çevirmek sözcükleri bir dilden diğerine aktarmaktan ibaret değildir; bir kültürel evrenin gizli tınısını yakalayıp onu yeni bir dilsel ufka şiirsel bir sadakatle yeniden aşılamaktır."}]]},"it":{"A1":[{"title":"Tanışma","lessons":[[["Ciao, sono Ali.","Merhaba, ben Ali.","Sono (essere fiili) 'ben ...-im' demektir; İtalyancada özne zamiri (io) genelde atılır.",""],["Come ti chiami?","Adın ne?","Chiamarsi 'adlandırılmak' dönüşlü fiilidir; samimi hitapta 'Come ti chiami?' denir.",""],["Piacere di conoscerti, Ali.","Tanıştığımıza memnun oldum, Ali.","Piacere di conoscerti, tanışırken söylenen en doğal ve samimi kalıptır.",""],["Piacere mio.","Ben de memnun oldum (o zevk bana ait).","Piacere mio 'memnuniyet bana ait / ben de memnun oldum' kibar karşılığıdır.",""]],[["Di dove sei?","Nerelisin?","Di '...-den/dan' edatıdır; essere ile memleket ve köken sorulur.",""],["Sono della Turchia, e tu?","Ben Türkiyeliyim, ya sen?","'E tu?' karşılık olarak 'ya sen?' sorusudur.",""],["Quanti anni hai?","Kaç yaşındasın?","İtalyancada yaş avere (sahip olmak) fiiliyle sorulur ve söylenir.",""],["Ho diciotto anni.","On sekiz yaşındayım.","Ho 'sahibim' demektir; yaşta essere değil avere fiili kullanılır.",""]]]},{"title":"Aile ve arkadaşlar","lessons":[[["Questa è mia sorella.","Bu benim kız kardeşim.","Questa dişil işaret zamiridir; yakın aile üyelerinde tekil iyelikte artikelsiz (mia sorella) kullanılır.",""],["Il suo nome è Ayşe.","Onun adı Ayşe.","Il suo üçüncü şahıs eril/dişil nesneye göre uyum sağlayan 'onun' iyelik sıfatıdır.",""],["Lei è una studentessa.","O bir (kız) öğrencidir.","Dişil meslek/öğrenci unvanlarında '-essa' eki sıkça kullanılır (studentessa).",""],["Lei ha una famiglia numerosa.","Onun kalabalık bir ailesi var.","Ha 'o sahiptir' demektir; numerosa 'kalabalık / çok üyeli' sıfatıdır.",""]],[["Lui è il mio migliore amico.","O benim en iyi arkadaşımdır.","Migliore amico 'en iyi arkadaş' tamlamasıdır.",""],["Loro sono i miei genitori.","Onlar benim ebeveynlerimdir.","Genitori 'ebeveynler / anne-baba' demektir; eril çoğuldur.",""],["Hai fratelli o sorelle?","Hiç erkek ya da kız kardeşin var mı?","Fratelli erkek kardeşler, sorelle kız kardeşler demektir.",""],["No, ma ho due sorelle.","Hayır, ama iki kız kardeşim var.","Ma 'ama/fakat' bağlacıdır; due 'iki' sayısıdır.",""]]]},{"title":"Kafede ve restoranda","lessons":[[["Salve, un tavolo per due, per favore.","Merhaba, iki kişilik bir masa lütfen.","Per favore 'lütfen' anlamında en yaygın nezaket ifadesidir.",""],["Ecco il menu.","İşte menü.","Ecco 'işte burada / işte' gösterme belirtecidir.",""],["Vorrei un caffè, per favore.","Bir kahve rica ediyorum lütfen.","Vorrei, volere (istemek) fiilinin kibar istek bildiren koşul kipi (condizionale) hâlidir.",""],["Desidera un po' d'acqua?","Biraz su arzu eder misiniz?","Desidera 'arzu eder misiniz' resmi servis sorusudur.",""]],[["Prendo la zuppa di pollo.","Tavuk çorbası alıyorum.","Prendere (almak) fiili sipariş verirken doğrudan 'prendo' olarak kullanılır.",""],["Viene servito con riso?","Pilavla mı servis ediliyor?","Servito con riso 'pilavla servis edilen' tamlamasıdır.",""],["Il cibo è davvero squisito.","Yemek gerçekten enfes / çok lezzetli.","Squisito 'enfes / son derece lezzetli' sıfatıdır.",""],["Possiamo avere il conto, per favore?","Hesabı alabilir miyiz lütfen?","Il conto 'hesap' demektir; avere ile kibarca istenir.",""]]]},{"title":"Alışveriş","lessons":[[["Quanto costa questa camicia?","Bu gömlek ne kadar?","Quanto costa? bir şeyin fiyatını sormak için temel kalıptır.",""],["Costa venti euro.","Yirmi avro.","Costare 'mal olmak / fiyatında olmak' fiilidir.",""],["Ha una taglia più piccola?","Daha küçük bir bedeniniz var mı?","Taglia giysi bedenidir; più piccola 'daha küçük' komparatifidir.",""],["La prendo, grazie.","Bunu alıyorum, teşekkürler.","La dişil doğrudan nesne zamiridir (la camicia yerine geçer).",""]],[["Dove posso pagare?","Nerede ödeyebilirim?","Pagare 'ödemek' fiilidir; posso 'ödeyebilirim' modal fiilidir.",""],["Accettate carte di credito?","Kredi kartı kabul ediyor musunuz?","Carta di credito 'kredi kartı'dır.",""],["Temo solo contanti.","Korkarım yalnızca nakit.","Contanti 'nakit para' demektir.",""],["Posso avere una busta, per favore?","Bir poşet alabilir miyim lütfen?","Busta 'poşet / torba' anlamına gelir.",""]]]},{"title":"Yol sorma","lessons":[[["C'è una farmacia qui vicino?","Buralarda yakın bir eczane var mı?","C'è 'var' (ci è kısaltması), qui vicino 'buralarda yakında' demektir.",""],["Sì, vada sempre dritto e poi giri a sinistra.","Evet, hep düz gidin ve sonra sola dönün.","Vada dritto 'düz gidin', giri a sinistra 'sola dönün' kibar emir kipidir.",""],["Prenda la seconda strada a destra.","Sağdaki ikinci caddeden girin.","A destra 'sağa / sağda' yön ifadesidir.",""],["La farmacia si trova accanto alla banca.","Eczane bankanın yanında bulunmaktadır.","Accanto a 'yanında' anlamına gelen konum edatıdır.",""]],[["Mi scusi, dov'è la stazione?","Affedersiniz, istasyon nerede?","Mi scusi 'affedersiniz' kibar dikkat çekme sözüdür.",""],["È lontano da qui?","Buradan uzak mı?","Lontano da '...-den uzak' demektir.",""],["No, è a cinque minuti a piedi.","Hayır, yürüyerek beş dakika mesafede.","A piedi 'yürüyerek / yaya olarak' demektir.",""],["Benissimo, grazie mille per l'aiuto.","Harika, yardım için binlerce teşekkürler.","Grazie mille 'binlerce teşekkürler / çok teşekkürler'dir.",""]]]},{"title":"Günlük rutin","lessons":[[["Mi sveglio alle sette.","Saat yedide uyanırım.","Svegliarsi dönüşlü fiildir; mi sveglio 'uyanırım' demektir.",""],["Faccio colazione a casa.","Evde kahvaltı yaparım.","Fare colazione 'kahvaltı yapmak' kalıbıdır.",""],["Vado a scuola in autobus.","Okula otobüsle giderim.","In autobus 'otobüsle' vasıta bildiren edatlı yapıdır.",""],["Torno a casa alle quattro.","Saat dörtte eve dönerim.","Tornare a casa 'eve dönmek' kalıbıdır.",""]],[["A che ora vai a letto?","Saat kaçta yatarsın?","Andare a letto 'yatağa gitmek/yatmak'tır.",""],["Di solito vado a letto alle undici.","Genellikle saat on birde yatarım.","Di solito 'genellikle' sıklık zarfıdır.",""],["Non bevo mai caffè la sera.","Akşamları asla kahve içmem.","Non ... mai 'asla / hiçbir zaman' ikili olumsuzluk yapısıdır.",""],["Nel fine settimana dormo fino alle nove.","Hafta sonu saat dokuza kadar uyurum.","Fino a '...-e kadar' sınır edatıdır.",""]]]}],"A2":[{"title":"Seyahat ve ulaşım","lessons":[[["Vorrei un biglietto di andata e ritorno per Roma.","Roma'ya gidiş-dönüş bir bilet rica ediyorum.","Andata e ritorno 'gidiş-dönüş bileti'dir.",""],["A che ora parte il prossimo treno?","Bir sonraki tren saat kaçta kalkıyor?","Partire 'hareket etmek/kalkmak' fiilidir.",""],["Il treno parte dal binario quattro.","Tren dört numaralı perondan kalkıyor.","Binario tren istasyonlarındaki 'peron/ray hattı'dır.",""],["Arriveremo all'aeroporto prima di mezzogiorno.","Öğleden önce havalimanına varmış olacağız.","Arriveremo gelecek zaman çekimidir; mezzogiorno 'öğle vakti'dir.",""]],[["Scusi, è occupato questo posto?","Affedersiniz, bu koltuk dolu mu?","Posto occupato 'dolu/tutulmuş yer' demektir.",""],["Ho perso l'autobus, quindi ho camminato.","Otobüsü kaçırdım, bu yüzden yürüdüm.","Quindi 'bu yüzden, dolayısıyla' bağlacıdır.",""],["La metropolitana è più veloce dell'autobus.","Metro otobüsten daha hızlıdır.","Più veloce di '...-den daha hızlı' komparatifidir.",""],["Preferisco volare perché fa risparmiare tempo.","Uçmayı tercih ederim çünkü zaman kazandırır.","Risparmiare tempo 'zaman tasarrufu yapmak'tır.",""]]]},{"title":"Otelde","lessons":[[["Ho una prenotazione a nome di Ali.","Ali adına bir rezervasyonum var.","A nome di '... adına' otel rezervasyon kalıbıdır.",""],["Potrei avere una camera con vista?","Manzaralı bir oda alabilir miyim?","Camera con vista 'manzaralı oda' tamlamasıdır.",""],["La colazione è inclusa nel prezzo.","Kahvaltı fiyata dâhildir.","Incluso nel prezzo 'fiyata dâhil' kalıbıdır.",""],["A che ora bisogna fare il check-out domani?","Yarın saat kaçta çıkış yapmak gerekiyor?","Bisogna fare 'yapmak gerekir' kalıbıdır.",""]],[["Il Wi-Fi nella mia camera non funziona affatto.","Odamdaki kablosuz internet hiç çalışmıyor.","Non funziona affatto 'kesinlikle çalışmıyor'dur.",""],["Potrebbe mandare qualcuno a ripararlo?","Tamir etmesi için birini gönderebilir misiniz?","Riparare 'tamir etmek, onarmak' fiilidir.",""],["La stanza era troppo rumorosa ieri notte.","Oda dün gece çok gürültülüydü.","Troppo rumorosa 'fazlasıyla gürültülü'dür.",""],["Vorremmo fermarci per un'altra notte.","Bir gece daha kalmak / konaklamak isteriz.","Fermarsi 'duraklamak / konaklamak'tır.",""]]]},{"title":"Sağlık ve doktor","lessons":[[["Non mi sento per niente bene oggi.","Bugün kendimi hiç iyi hissetmiyorum.","Sentirsi bene/male 'iyi/kötü hissetmek' dönüşlü fiilidir.",""],["Ho un forte mal di testa e la febbre.","Şiddetli baş ağrım ve ateşim var.","Mal di testa 'baş ağrısı', febbre 'ateş'tir.",""],["Da quanto tempo avverte questo dolore?","Bu ağrıyı ne zamandan beri hissediyorsunuz?","Da quanto tempo 'ne zamandan beri' soru kalıbıdır.",""],["È iniziato circa due giorni fa.","Yaklaşık iki gün önce başladı.","Due giorni fa 'iki gün önce' zaman belirtecidir.",""]],[["Dovrebbe riposare e bere più liquidi.","Dinlenmeli ve daha fazla sıvı içmelisiniz.","Dovrebbe tavsiye kipi (condizionale) 'yapmalısınız'dır.",""],["Prenda questo medicinale due volte al giorno.","Bu ilacı günde iki kez alınız.","Due volte al giorno 'günde iki kez' sıklık zarfıdır.",""],["Sono allergico alla penicillina, faccia attenzione.","Penisiline alerjim var, lütfen dikkat ediniz.","Allergico a '...-e alerjik olmak'tır.",""],["Se le condizioni peggiorano, torni domani.","Durum kötüleşirse yarın tekrar geliniz.","Peggiorare 'kötüleşmek' fiilidir.",""]]]},{"title":"Hava durumu ve mevsimler","lessons":[[["Oggi fa freddo ed è nuvoloso.","Bugün hava soğuk ve bulutlu.","Fa freddo (soğuktur), è nuvoloso (bulutludur) hava durumu kalıplarıdır.",""],["Com'è il clima di solito durante l'inverno?","Kışın hava / iklim normalde nasıldır?","Com'è il clima? iklim ve hava sorma sorusudur.",""],["A gennaio nevica solitamente molto.","Ocak ayında genellikle çok kar yağar.","Nevicare 'kar yağmak' fiilidir.",""],["Amo la primavera perché i fiori sbocciano.","İlkbaharı severim çünkü çiçekler açar.","Sbocciare 'tomurcuklanmak / çiçek açmak'tır.",""]],[["Ieri è piovuto ininterrottamente per tutto il giorno.","Dün bütün gün durmaksızın yağmur yağdı.","Piovere 'yağmur yağmak' fiilidir.",""],["Domani il tempo sarà splendido e soleggiato.","Yarın hava muhteşem ve güneşli olacak.","Soleggiato 'güneşli' sıfatıdır.",""],["L'estate qui è decisamente più calda della primavera.","Burada yaz ilkbahardan belirgin şekilde daha sıcaktır.","Più calda di '...-den daha sıcak'tır.",""],["Prendi un ombrello, altrimenti ti bagnerai tutto.","Yanına bir şemsiye al, yoksa sırılsıklam ıslanırsın.","Bagnarsi 'ıslanmak' dönüşlü fiilidir.",""]]]},{"title":"Geçmişte olanlar","lessons":[[["Lo scorso fine settimana sono andato al mare.","Geçen hafta sonu denize gittim.","Andare hareket fiili olduğu için passato prossimo 'essere' ile kurulur.",""],["Abbiamo alloggiato in un piccolo albergo.","Küçük bir otelde konakladık.","Alloggiare 'konaklamak' fiilidir.",""],["Il tempo era stupendo, così abbiamo nuotato.","Hava harikaydı, bu yüzden yüzdük.","Nuotare 'yüzmek' fiilidir.",""],["Ti sei divertito laggiù?","Orada eğlendin mi / iyi vakit geçirdin mi?","Divertirsi 'eğlenmek' dönüşlü fiilidir.",""]],[["Non ho chiuso occhio la scorsa notte.","Geçen gece gözümü bile kırpmadım / iyi uyuyamadım.","Non chiudere occhio 'gözünü kırpmamak / uyuyamamak' deyimidir.",""],["Il mio telefono si è rotto e non ho potuto chiamarti.","Telefonum bozuldu ve seni arayamadım.","Potere fiili passato prossimo'da 'ho potuto' olur.",""],["Lei ha comprato una borsa nuova ma costava troppo.","Yeni bir çanta satın aldı ama çok pahalıydı.","Kalıcı durumlar için imperfetto (costava) kullanılır.",""],["Cosa hai fatto esattamente dopo la lezione?","Dersten sonra tam olarak ne yaptın?","Cosa hai fatto? 'Ne yaptın?' geçmiş zaman sorusudur.",""]]]},{"title":"Planlar ve davetler","lessons":[[["Sei libero sabato sera?","Cumartesi akşamı müsait misin / boş musun?","Essere libero 'müsait / serbest olmak'tır.",""],["Sto organizzando una piccola festa tra amici.","Arkadaşlar arasında küçük bir parti düzenliyorum.","Stare + gerundio (sto organizzando) şimdiki zaman kalıbıdır.",""],["Ti andrebbe di venire?","Gelmek ister miydin / sana uyar mı?","Ti andrebbe di...? kibar teklif ve davet deyimidir.",""],["Mi piacerebbe un sacco, ma purtroppo ho un impegno.","Çok isterdim ama maalesef bir işim var.","Un sacco 'çok fazla / son derece' samimi vurgusudur.",""]],[["Incontro i miei compagni alle diciotto.","Saat on sekizde arkadaşlarımla buluşuyorum.","Incontrare 'karşılaşmak / buluşmak' fiilidir.",""],["Magari più tardi guardiamo un bel film.","Belki daha sonra güzel bir film izleriz.","Magari 'belki / keşke' anlamına gelebilir.",""],["Posso portare qualcosa da stuzzicare se ti va.","İstersen atıştırmalık bir şeyler getirebilirim.","Qualcosa da stuzzicare 'atıştırmalık bir şeyler'dir.",""],["Vediamoci davanti al cinema verso le sette.","Saat yediye doğru sinemanın önünde buluşalım.","Verso le sette 'yediye doğru' yaklaşık zaman verir.",""]]]}],"B1":[{"title":"İş görüşmesi ve iş hayatı","lessons":[[["Ho fatto domanda per il posto di assistente vendite presso la vostra azienda.","Şirketinizdeki satış asistanı pozisyonuna başvurdum.","Fare domanda per 'bir pozisyona başvurmak'tır.",""],["Ho lavorato in un piccolo negozio al dettaglio per due anni.","İki yıl boyunca küçük bir perakende mağazasında çalıştım.","Al dettaglio 'perakende' terimidir.",""],["Se decidete di assumermi, potrò iniziare lunedì prossimo.","Beni işe almaya karar verirseniz, önümüzdeki pazartesi başlayabilirim.","Assumere 'işe almak / istihdam etmek'tir.",""],["Mi hanno chiesto esplicitamente se fossi disponibile a lavorare nel weekend.","Bana hafta sonu çalışmaya müsait olup olmadığımı açıkça sordular.","Se fossi congiuntivo dolaylı soru aktarımıdır.",""]],[["Resto in fiduciosa attesa di ricevere vostre notizie.","Sizden haber almayı güvenle ve sabırsızlıkla bekliyorum.","Restare in attesa iş yazışmalarında kapanış nezaketidir.",""],["Il mio responsabile mi ha incaricato di consegnare la relazione entro oggi.","Yöneticim raporu bugün mesai bitimine kadar teslim etmekle beni görevlendirdi.","Consegnare 'teslim etmek' fiilidir.",""],["È finita la carta per la stampante, quindi ne ordino subito dell'altra.","Yazıcı kâğıdı bitti, bu yüzden hemen biraz daha sipariş ediyorum.","'Ne' edatlı zamiri kâğıt miktarının yerini tutar.",""],["Trovo che lavorare da remoto sia preferibile al pendolarismo quotidiano.","Uzaktan çalışmanın her gün işe gidip gelmeye tercih edilir olduğunu düşünüyorum.","Il pendolarismo 'iş-ev arası mekik dokuma yolculuğu'dur.",""]]]},{"title":"Okul ve eğitim","lessons":[[["Studio l'italiano da quando avevo appena dodici anni.","Henüz on iki yaşımda olduğumdan beri İtalyanca öğreniyorum.","Da quando '...-den beri' zaman bağlacıdır.",""],["Il nostro docente ci ha assegnato una quantità enorme di compiti ieri.","Öğretmenimiz dün bize muazzam miktarda ev ödevi verdi.","Assegnare compiti 'ödev tayin etmek/vermek'tir.",""],["Se supero questa sessione d'esami, mi iscriverò all'università.","Bu sınav dönemini başarıyla geçersem üniversiteye kaydolacağım.","Iscriversi a 'kaydolmak' dönüşlü fiilidir.",""],["Ha spiegato di aver saltato la lezione a causa di una forte influenza.","Şiddetli bir grip sebebiyle dersi kaçırdığını izah etti.","A causa di '... sebebiyle / yüzünden'dir.",""]],[["Non riesco proprio a decidere quale piano di studi intraprendere.","Hangi öğrenim planına girişeceğime bir türlü karar veremiyorum.","Intraprendere 'bir yola/işe girişmek'tir.",""],["La conferenza era così soporifera che stavo quasi per addormentarmi.","Konferans öylesine uyku getiriciydi ki neredeyse uyuyakalacaktım.","Soporifero 'uyku verici/sıkıcı' sıfatıdır.",""],["È consigliabile ripassare gli appunti prima che la prova abbia inizio.","Sınav başlamadan önce notları tekrar etmek tavsiye edilir.","Prima che + congiuntivo (abbia) zaman yapısıdır.",""],["Magari avessi avuto più tempo a disposizione per preparare la tesi.","Keşke tezi hazırlamak için elimin altında daha çok vakit olsaydı.","Magari + congiuntivo 'keşke ... olsaydı' dileğidir.",""]]]},{"title":"Teknoloji ve internet","lessons":[[["Ho appena scaricato una splendida applicazione per arricchire il vocabolario.","Kelime dağarcığını zenginleştirmek için az önce harika bir uygulama indirdim.","Scaricare 'indirmek (download)' fiilidir.",""],["Il mio smartphone si blocca continuamente e devo riavviarlo a forza.","Akıllı telefonum durmadan kilitleniyor ve zorla yeniden başlatmak zorunda kalıyorum.","Riavviare 'yeniden başlatmak (restart)'tır.",""],["Se smarrisci la password, clicca sul link di ripristino dell'account.","Şifreni kaybedersen hesabın sıfırlama bağlantısına tıkla.","Link di ripristino 'sıfırlama bağlantısı'dır.",""],["Mi ha confermato di aver disattivato ogni singola notifica.","Tek bir bildirim dahi bırakmadan hepsini kapattığını bana doğruladı.","Disattivare notifiche 'bildirimleri kapatmak'tır.",""]],[["Ti è mai capitato di acquistare qualcosa su un portale di e-commerce?","Hiç bir e-ticaret portalından bir şey satın aldığın oldu mu?","Capitare di 'başına gelmek / vaki olmak'tır.",""],["Diffido dei siti web che richiedono troppi dettagli personali non pertinenti.","Alakasız çok fazla kişisel ayrıntı talep eden web sitelerine güvenmem.","Diffidare di 'bir şeye güvenmemek/kuşku duymak'tır.",""],["Le piattaforme social risultano proficue purché vengano adoperate con giudizio.","Sosyal platformlar sağduyuyla kullanıldığı müddetçe faydalı olur.","Purché + congiuntivo '... olduğu sürece' şartıdır.",""],["È mancata la corrente elettrica proprio mentre caricavo un file cruciale.","Tam hayati bir dosya yüklüyorken elektrik kesildi.","Caricare un file 'dosya yüklemek (upload)'tur.",""]]]},{"title":"Fikir bildirme","lessons":[[["A mio avviso, il trasporto pubblico locale dovrebbe essere reso gratuito.","Benim kanaatime göre yerel toplu taşıma ücretsiz hale getirilmelidir.","A mio avviso 'benim kanaatime göre' fikir girişidir.",""],["Non condivido affatto la tesi che hai appena esposto.","Az önce ortaya koyduğun tezi hiçbir şekilde paylaşmıyorum.","Condividere 'paylaşmak / aynı görüşte olmak'tır.",""],["Da un lato risulta assai pratico, dall'altro comporta costi non indifferenti.","Bir yandan gayet pratik, öte yandan ise azımsanamayacak maliyetler getiriyor.","Non indifferente 'önemli/azımsanmayacak'tır.",""],["Ho l'impressione che la maggior parte dei cittadini preferisca la prudenza.","Vatandaşların çoğunun temkini tercih ettiği izlenimine sahibim.","Avere l'impressione che '... izleniminde olmak'tır.",""]],[["Tutto dipende dalla prospettiva e dal contesto specifico di partenza.","Her şey bakış açısına ve başlangıçtaki özel bağlama bağlıdır.","Dipendere da '...-e bağlı olmak'tır.",""],["Dubito fortemente che l'intricata faccenda possa risolversi da sé.","Çetrefil meselenin kendiliğinden çözülebileceğinden kuvvetle şüphe duyuyorum.","Dubitare che + congiuntivo gerektirir.",""],["Se fossi costretto a optare, privilegerei la seconda alternativa.","Tercih yapmaya mecbur kalsaydım, ikinci alternatife öncelik verirdim.","Privilegiare 'ayrıcalık tanımak / öncelemek'tir.",""],["È innegabile che l'innovazione tecnologica abbia rimodellato la nostra quotidianità.","Teknolojik yeniliğin gündelik hayatımızı yeniden şekillendirdiği inkâr edilemez.","Rimodellare 'yeniden biçimlendirmek'tir.",""]]]},{"title":"Deneyimler ve hatıralar","lessons":[[["Quell'estate trascorsa in Toscana rimane la più memorabile della mia giovinezza.","Toskana'da geçirilen o yaz gençliğimin en unutulmazı olarak kalıyor.","Memorabile 'hatırda kalmaya değer / unutulmaz'dır.",""],["Non cancellerò mai dalla memoria il primo istante in cui scorsi l'oceano.","Okyanusu ilk fark ettiğim / gördüğüm o ilk ânı hafızamdan asla silmeyeceğim.","Scorgere 'uzaktan seçmek / fark etmek' fiilidir.",""],["Eravamo soliti sederci sul terrazzo a chiacchierare fino a tarda notte.","Gece geç saatlere kadar terasta oturup sohbet etmeyi alışkanlık edinmiştik.","Essere solito + mastar 'alışkanlığında olmak'tır.",""],["Quell'intensa esperienza mi ha insegnato ad apprezzare le gioie genuine.","O yoğun deneyim bana sahici sevinçlerin kıymetini bilmeyi öğretti.","Apprezzare 'takdir etmek / değerini bilmek'tir.",""]],[["Custodisco con profondo affetto i racconti favolistici di mio nonno.","Dedemin masalsı anlatılarını derin bir sevgiyle muhafaza ediyorum.","Custodire 'özenle korumak/saklamak' fiilidir.",""],["Quello fu senza dubbio il punto di svolta che ridefinì le mie priorità.","O şüphesiz önceliklerimi yeniden tanımlayan dönüm noktası oldu.","Il punto di svolta 'dönüm noktası' terimidir.",""],["Nonostante gli ostacoli insormontabili, siamo riusciti a superare la prova.","Aşılmaz engellere rağmen sınavın üstesinden gelmeyi başardık.","Riuscire a 'başarmak' fiilidir.",""],["Guardandomi indietro, realizzo appieno quanto io sia stato fortunato allora.","Geriye dönüp baktığımda o vakit ne kadar şanslı olduğumu bütünüyle kavrıyorum.","Guardarsi indietro 'geçmişe bakmak'tır.",""]]]}],"B2":[{"title":"Haberler ve toplum","lessons":[[["Le autorità governative hanno varato misure straordinarie per arginare l'inflazione.","Hükümet makamları enflasyonu dizginlemek için olağanüstü tedbirler yürürlüğe koydu.","Varare misure 'tedbirleri yürürlüğe sokmak'tır.",""],["Le pacifiche manifestazioni popolari si sono propagate in tutti i capoluoghi.","Barışçıl halk gösterileri bütün bölge merkezlerine yayıldı.","Propagarsi 'yayılmak' dönüşlü fiildir.",""],["La comunità scientifica mette in guardia contro i rischi della disinformazione mirata.","Bilim topluluğu hedefe yönelik dezenformasyonun risklerine karşı uyarıda bulunuyor.","Mettere in guardia 'uyarıda bulunmak' deyimidir.",""],["Il tasso di disoccupazione ha registrato un decremento significativo nell'ultimo trimestre.","İşsizlik oranı son çeyrekte kayda değer bir düşüş kaydetti.","Decremento 'azalma / gerileme' terimidir.",""]],[["Garantire un'istruzione pubblica accessibile a tutti costituisce un imperativo categorico.","Herkes için erişilebilir bir kamu eğitimini güvenceye almak kesin bir zorunluluk teşkil eder.","Imperativo categorico 'kesin ahlaki buyruk'tur.",""],["Il dibattito parlamentare sull'edilizia residenziale pubblica rimane quantomai acceso.","Sosyal konut inşası üzerine meclis tartışması son derece hararetli kalmaya devam ediyor.","Edilizia pubblica 'sosyal konutçuluk'tur.",""],["Gli enti del terzo settore svolgono una funzione determinante nella coesione sociale.","Üçüncü sektör kuruluşları toplumsal kaynaşmada belirleyici bir işlev yerine getiriyor.","Terzo settore 'sivil toplum / kâr amacı gütmeyen sektör'dür.",""],["Si rende oltremodo necessaria una convergenza strategica tra industria e università.","Sanayi ile üniversite arasında stratejik bir yakınsama son derece gerekli hale gelmektedir.","Convergenza strategica 'stratejik yakınsama'dır.",""]]]},{"title":"Çevre ve sürdürülebilirlik","lessons":[[["Il surriscaldamento globale mina l'equilibrio biologico dei santuari marini.","Küresel ısınma deniz koruma alanlarının biyolojik dengesini baltalıyor.","Minare 'temelini oymak/baltalamak'tır.",""],["Occorre bandire senza indugio gli articoli in plastica usa e getta.","Tek kullanımlık plastik eşyaları gecikmeksizin yasaklamak gerekir.","Usa e getta 'tek kullanımlık' sıfatıdır.",""],["Gli investimenti nelle filiere rinnovabili hanno subito un'accelerazione encomiabile.","Yenilenebilir enerji kollarındaki yatırımlar övgüye değer bir ivme kazandı.","Accelerazione encomiabile 'övgüye değer hızlanma'dır.",""],["La tutela delle foreste demaniali è essenziale per la cattura dell'anidride carbonica.","Devlet ormanlarının korunması karbondioksit tutulması için vazgeçilmezdir.","La cattura 'tutma/hapsetme' terimidir.",""]],[["La condotta ecologica di ciascun individuo comincia dalla spesa responsabile di ogni giorno.","Her bireyin ekolojik tutumu günlük sorumlu alışverişten başlar.","Spesa responsabile 'bilinçli tüketim alışverişi'dir.",""],["La crescente penuria di risorse idriche dolci si annovera tra le crisi primarie.","Tatlı su kaynaklarının artan kıtlığı birincil krizler arasında sayılmaktadır.","Penuria 'kıtlık / yoksunluk'tur.",""],["La pianificazione urbanistica moderna incoraggia l'adozione della mobilità dolce.","Modern kentsel planlama yavaş/temiz hareketlilik modellerinin benimsenmesini teşvik ediyor.","Mobilità dolce 'yaya/bisiklet odaklı temiz ulaşım'dır.",""],["Salvaguardare gli habitat naturali rappresenta una responsabilità inderogabile verso i posteri.","Doğal yaşam alanlarını korumak gelecek kuşaklara karşı ertelenemez bir sorumluluk teşkil eder.","Inderogabile 'vazgeçilemez / ertelenemez'dir.",""]]]},{"title":"Tartışma ve ikna","lessons":[[["I riscontri statistici avvalorano inequivocabilmente l'assunto teorico formulato.","İstatistiki teyitler ortaya konan kuramsal kabulü tartışmasız biçimde desteklemektedir.","Avvalorare 'güçlendirmek / geçerli kılmak'tır.",""],["Non è lecito trascurare il nesso eziologico che lega i due avvenimenti.","İki olayı birbirine bağlayan nedensellik bağını göz ardı etmek caiz değildir.","Nesso eziologico 'nedensellik bağı' bilimsel terimdir.",""],["Pur comprendendo le tue perplessità, ritengo tu stia tralasciando un dato probante.","Tereddütlerini anlasam da kanıtlayıcı bir veriyi atladığını düşünüyorum.","Dato probante 'ispat edici veri'dir.",""],["Gli elementi probatori addotti finora appaiono alquanto labili a un esame rigoroso.","Şu ana kadar öne sürülen delil unsurları titiz bir incelemede oldukça zayıf görünüyor.","Labile 'zayıf / dayanıksız' sıfatıdır.",""]],[["Consentimi di confutare tale obiezione mediante una dimostrazione lampante.","Apaçık bir kanıtlama vasıtasıyla bu itirazı çürütmeme izin veriniz.","Confutare un'obiezione 'itirazı çürütmek'tir.",""],["Appare opportuno soppesare scrupolosamente sia i vantaggi sia gli svantaggi evidenti.","Görünürdeki hem avantajları hem dezavantajları kılı kırk yararak tartmak yerinde görünmektedir.","Soppesare scrupolosamente 'özenle tartmak'tır.",""],["Per conseguire un'intesa duratura, ambo le parti dovranno accondiscendere a compromessi.","Kalıcı bir mutabakata varmak için her iki taraf da uzlaşmalara rıza göstermek zorunda kalacaktır.","Accondiscendere 'rıza göstermek / boyun eğmek'tir.",""],["Tirando le somme, la prospettiva delineata reca benefici di gran lunga superiori.","Özetleyecek olursak, ana hatları çizilen ufuk fersah fersah üstün faydalar getirmektedir.","Tirando le somme 'özet olarak / hesap çıkarıldığında'dır.",""]]]},{"title":"Sağlıklı yaşam ve ruh hâli","lessons":[[["Preservare una sana armonia tra sfera lavorativa e privata è vitale.","Çalışma alanı ile özel alan arasında sağlıklı bir ahengi muhafaza etmek hayatidir.","Armonia 'ahenk / uyum'dur.",""],["L'esercizio aerobico costante attenua comprovatamente la secrezione degli ormoni dello stress.","Düzenli aerobik egzersiz stres hormonlarının salgılanmasını kanıtlanmış biçimde hafifletir.","Attenuare 'hafifletmek / yatıştırmak'tır.",""],["La carenza cronica di sonno rigenerante intacca le facoltà cognitive e l'umore.","Tazeleyici uyku kronik eksikliği bilişsel yetileri ve duygu durumunu zedeler.","Intaccare 'aşındırmak / zedelemek'tir.",""],["La meditazione consapevole agevola la gestione efficace degli stati d'ansia ricorrenti.","Farkındalık meditasyonu tekrarlayan kaygı hallerinin etkili yönetimini kolaylaştırır.","Agevolare 'kolaylaştırmak' fiilidir.",""]],[["Un regime alimentare sobrio e variegato scherma l'organismo dalle patologie degenerative.","Ölçülü ve çeşitli bir beslenme rejimi organizmayı dejeneratif hastalıklardan korur.","Schermare 'kalkan olmak / korumak'tır.",""],["Saper staccare completamente la spina durante i giorni festivi rinvigorisce la mente.","Tatil günlerinde fişi tamamen çekebilmeyi bilmek zihni dinçleştirir.","Staccare la spina 'fişi çekmek / işten kopup dinlenmek'tir.",""],["Si tende colpevolmente a sminuire la ricaduta del malessere psichico sul corpo.","Ruhsal rahatsızlığın beden üzerindeki yansımasını suçlu bir biçimde küçümseme eğilimi vardır.","Sminuire 'küçümsemek / değerini azaltmak'tır.",""],["Dedicarsi a passioni creative alimenta la stima di sé e infonde serenità duratura.","Yaratıcı tutkulara vakit ayırmak özsaygıyı besler ve kalıcı bir huzur aşılar.","Infondere serenità 'huzur aşılamak'tır.",""]]]},{"title":"Kariyer ve toplantılar","lessons":[[["Diamo avvio alla seduta odierna esaminando i punti all'ordine del giorno.","Gündemdeki maddeleri inceleyerek bugünkü oturumu başlatalım.","L'ordine del giorno 'gündem' terimidir.",""],["Apprezzo sinceramente l'occasione concessami di illustrare la nostra visione aziendale.","Kurumsal vizyonumuzu açıklama konusunda bana tanınan fırsatı içtenlikle takdir ediyorum.","Illustrare la visione 'vizyonu açıklamak'tır.",""],["Dobbiamo snellire le procedure operative per rispettare le scadenze concordate.","Kararlaştırılan vadelere riayet etmek için operasyonel prosedürleri yalınlaştırmalıyız.","Snellire 'hantallıktan kurtarıp yalınlaştırmak'tır.",""],["Rimango a vostra completa disposizione per qualsivoglia delucidazione di merito.","Esasa dair her türlü açıklama için tamamen hizmetinizde kalmaya devam ediyorum.","Delucidazione 'açıklığa kavuşturma / izahat'tır.",""]],[["La dirigenza lungimirante si riconosce dalla capacità di responsabilizzare i collaboratori.","İleri görüşlü yöneticilik çalışma arkadaşlarını sorumluluk sahibi kılabilme yetisinden tanınır.","Lungimirante 'uzak görüşlü / basiretli' sıfatıdır.",""],["Abbiamo oltrepassato gli obiettivi trimestrali prestabiliti dal consiglio di amministrazione.","Yönetim kurulu tarafından önceden belirlenen çeyrek hedeflerini aştık.","Oltrepassare 'ötesine geçmek / aşmak'tır.",""],["La resilienza dinanzi agli imprevisti si configura come una dote irrinunciabile.","Beklenmedik aksilikler karşısında yılmazlık vazgeçilmez bir meziyet olarak tecelli eder.","La resilienza 'psikolojik dayanıklılık / yılmazlık'tır.",""],["Fissiamo un briefing di aggiornamento per monitorare l'avanzamento dei lavori.","İşlerin ilerleyişini izlemek üzere bir bilgilendirme toplantısı kararlaştıralım.","Il briefing 'kısa bilgilendirme oturumu'dur.",""]]]}],"C1":[{"title":"Soyut kavramlar ve eleştirel düşünce","lessons":[[["Il concetto stesso di verità incontrovertibile viene costantemente eroso nel discorso contemporaneo.","Tartışılmaz hakikat kavramının kendisi çağdaş söylemde sürekli aşındırılmaktadır.","Incontrovertibile 'itiraz edilemez/tartışmasız'dır.",""],["Occorre discernere con acume la correlazione casuale dal rigido determinismo causale.","Rastlantısal korelasyonu katı nedensel belirlenimcilikten keskin bir zekâyla ayırt etmek gerekir.","Discernere con acume 'keskin kavrayışla ayırt etmek'tir.",""],["Il dilemma morale sollevato travalica ampiamente i confini angusti della stretta legalità.","Gündeme getirilen ahlaki ikilem dar yasallığın kısıtlı sınırlarını fazlasıyla aşmaktadır.","Travalicare 'sınırları aşmak/taşmak' yüksek fiildir.",""],["Decostruire i propri pregiudizi cognitivi costituisce la premessa per un pensiero scevro da dogmi.","Kişinin kendi bilişsel önyargılarını yapıbozuma uğratması dogmalardan arınmış düşüncenin ön koşuludur.","Scevro da '...-den arınmış / muaf'tır.",""]],[["L'ambivalenza insita nel testo letterario autorizza una pluralità inesausta di ermeneutiche.","Edebi metnin doğasında var olan ikirciklilik tükenmez bir yorumlama çoğulluğuna yetki verir.","Ermeneutica 'yorumbilgisi / hermeneutik'tir.",""],["L'identità collettiva non è affatto un monolite, bensì un costrutto in perenne divenire.","Kolektif kimlik katiyen bir monolit değildir, aksine kesintisiz bir oluşum içindeki bir inşadır.","In perenne divenire 'sürekli oluş hâlinde' felsefi terimdir.",""],["L'inflessibilità metodologica non va scambiata per rigore scientifico inoppugnabile.","Metodolojik esnemezlik çürütülemez bilimsel titizlikle karıştırılmamalıdır.","Inoppugnabile 'karşı çıkılamaz / çürütülemez'dir.",""],["Esercitare il dubbio metodico impone di scardinare le certezze tramandate per consuetudine.","Yöntemli şüpheyi uygulamak gelenek yoluyla aktarılan kesinliklerin kilitlerini sökmeyi zorunlu kılar.","Scardinare 'menteşesinden sökmek/çökertmek'tir.",""]]]},{"title":"Akademik ve resmi yazışma","lessons":[[["Il presente saggio si prefigge di scandagliare le ricadute economiche del fenomeno in rassegna.","Bu bilimsel deneme incelenen olgunun ekonomik yansımalarını derinlemesine araştırmayı amaçlamaktadır.","Scandagliare 'iskandil etmek / derinlemesine yoklamak'tır.",""],["Alla luce delle risultanze emerse, s'impone un ripensamento critico dei postulati tradizionali.","Ortaya çıkan neticelerin ışığında geleneksel ön kabullerin eleştirel biçimde yeniden düşünülmesi kendini dayatmaktadır.","Postulati 'aksiyomlar / ön kabuller'dir.",""],["La messe di dati compendiata convalida in misura tangibile l'attendibilità dell'ipotesi.","Özetlenen veri hasılatı varsayımın güvenilirliğini somut ölçüde doğrulamaktadır.","Convalidare 'onaylamak / geçerli kılmak'tır.",""],["Giova rammentare che le deduzioni finali non possono estendersi indistintamente ad altri contesti.","Son çıkarımların ayırt edilmeksizin başka bağlamlara genişletilemeyeceğini hatırlatmakta fayda vardır.","Giova rammentare 'hatırlatmakta fayda vardır' resmiyetidir.",""]],[["In conformità con il combinato disposto delle norme vigenti, si decreta l'accoglimento dell'istanza.","Yürürlükteki normların birleşik hükümleri gereğince dilekçenin kabul edilmesine hükmedilmiştir.","Il combinato disposto 'hukukta normların birlikte uygulanması'dır.",""],["Resta subordinata al vaglio del collegio arbitrale la liquidazione degli indennizzi previsti.","Öngörülen tazminatların tasfiyesi hakem kurulunun incelemesine bağlı kalmaktadır.","Il vaglio 'elekten geçirme / titiz inceleme'dir.",""],["L'argomentazione dell'oratore smantella punto per punto le rimostranze sollevate dalla controparte.","Hatibin argümantasyonu karşı tarafça öne sürülen itirazları nokta nokta bertaraf etmektedir.","Le rimostranze 'resmi itiraz ve serzenişler'dir.",""],["Ringraziando anticipatamente per il cortese interessamento, porgo distinti e cordiali saluti.","Nazik ilginiz için şimdiden teşekkür eder, seçkin ve samimi saygılarımı sunarım.","Distinti saluti İtalyanca resmi mektup kapanışıdır.",""]]]},{"title":"Kültür, sanat ve medya","lessons":[[["La rassegna antologica getta luce inedita sulla parabola artistica dell'illustre maestro.","Antolojik sergi seçkisi seçkin ustanın sanatsal seyrine daha önce görülmemiş bir ışık tutuyor.","Luce inedita 'daha önce yayımlanmamış/görülmemiş ışık'tır.",""],["La regia intreccia con perizia magistrale memoria storica ed epopea individuale.","Reji tarihi hafıza ile bireysel destanı ustalık gerektiren bir hünerle birbirine dokuyor.","Intrecciare con perizia 'ustalıkla örmek/dokumak'tır.",""],["L'avvento degli ecosistemi digitali ha stravolto i canoni consolidati della fruizione estetica.","Dijital ekosistemlerin gelişi estetik tüketimin yerleşik kurallarını altüst etti.","La fruizione estetica 'estetik tat alma/yararlanma'dır.",""],["L'installazione provocatoria sfida apertamente le convenzioni formali dell'arte figurativa.","Kışkırtıcı enstalasyon figüratif sanatın biçimsel teamüllerine açıkça meydan okuyor.","L'installazione provocatoria 'kışkırtıcı yerleştirme'dir.",""]],[["L'eredità demoetnoantropologica rischia l'oblio senza una mirata salvaguardia istituzionale.","Kültürel miras hedefe yönelik kurumsal bir koruma olmaksızın unutulma riskiyle karşı karşıyadır.","L'oblio 'unutuluş' edebi terimidir.",""],["La drammaturgia contemporanea si erge a spietato tribunale delle ipocrisie sociali.","Çağdaş tiyatro yazarlığı toplumsal iki yüzlülüklerin acımasız bir mahkemesi olarak yükselmektedir.","Ergersi a '... olarak yükselmek/tavır almak'tır.",""],["La critica ha tributato elogi unanimi alla limpidezza stilistica del componimento poetico.","Eleştirmenler şiirsel yapıtın üslup berraklığına oybirliğiyle övgüler sundu.","Tributare elogi 'övgüler yağdırmak'tır.",""],["Volgere in versi una lingua straniera esige di ricreare il palpito cadenzato dell'originale.","Yabancı bir dili mısralara dökmek orijinalin ahenkli nabzını yeniden yaratmayı talep eder.","Il palpito 'kalp atışı / nabız'dır.",""]]]},{"title":"Diplomasi ve nezaket","lessons":[[["I plenipotenziari hanno ribadito la ferma determinazione a promuovere una pace duratura.","Tam yetkili delegeler kalıcı bir barışı teşvik etmeye yönelik sarsılmaz kararlılıklarını yinelediler.","I plenipotenziari 'tam yetkili temsilciler'dir.",""],["Gradisca accogliere le mie più vive felicitazioni a nome dell'intero corpo diplomatico.","Tüm diplomatik heyet adına en canlı tebriklerimi kabul buyurunuz.","Gradisca accogliere en üst protokol hitabıdır.",""],["Confidiamo fermamente che le trattative multilaterali approdino a una convergenza feconda.","Çok taraflı müzakerelerin bereketli bir uzlaşmaya demir atacağına / varacağına kuvvetle güveniyoruz.","Approdate a '... limanına varmak/sonuçlanmak'tır.",""],["Si rinnova il pressante appello alla distensione per sventare una spirale incontrollata.","Kontrolden çıkmış bir sarmalı bertaraf etmek için gerilimi düşürmeye yönelik acil çağrı yenilenmektedir.","Sventare 'bertaraf etmek / boşa çıkarmak'tır.",""]],[["Ci pregiamo di sollecitare la Sua illustre presenza al simposio inaugurale d'autunno.","Güz açılış sempozyumuna zatıalinizin seçkin varlığını rica etmekle onur duyarız.","Ci pregiamo di '... ile şeref duyarız' diplomatik kalıptır.",""],["È superfluo puntualizzare che ogni vertenza troverà composizione per le consuete vie negoziali.","Her uyuşmazlığın alışılagelmiş müzakere yollarıyla çözüme kavuşturulacağını belirtmek gereksizdir.","Trovare composizione 'uzlaşmaya kavuşmak'tır.",""],["Teniamo a esprimere viva gratitudine per la squisita ospitalità riservata ai delegati.","Delegelere gösterilen enfes misafirperverlik için derin minnettarlığımızı ifade etmek isteriz.","Squisita ospitalità 'kusursuz konukseverlik'tir.",""],["Formulo i più fervidi auspici per il benessere perpetuo e l'armonia delle nostre genti.","Halklarımızın ebedi refahı ve ahengi için en ateşli temennilerimi sunarım.","Formulare auspici 'temennilerde bulunmak'tır.",""]]]}],"C2":[{"title":"Deyimler ve mecazlar","lessons":[[["Non cercare il pelo nell'uovo quando la questione di fondo è del tutto trasparente.","Temel mesele tamamen şeffafken yumurtada kıl arama (öküzün altında buzağı arama).","Cercare il pelo nell'uovo 'kılı kırk yarıp kusur aramak' deyimidir.",""],["Con quel giudizio fulminante ha colto perfettamente nel segno senza lasciare repliche.","O şimşek gibi hükmüyle cevap bırakmaksızın tam on ikiden vurdu (taşı gediğine koydu).","Cogliere nel segno 'hedefi tam on ikiden vurmak'tır.",""],["Tutta questa faccenda puzza di bruciato lontano un miglio; faremmo bene a guardarcene.","Bütün bu mesele bir mil öteden yanık kokuyor (işte bit yeniği var); sakınsak iyi ederiz.","Puzzare di bruciato 'işte şüphe ve bit yeniği olmak'tır.",""],["Ha menato il can per l'aia per non assumersi la benché minima responsabilità formale.","En ufak resmi bir sorumluluk üstlenmemek için lafı dolandırıp durdu (ipliğe un serdi).","Menare il can per l'aia 'lafı dolandırmak / oyalamak'tır.",""]],[["Rimettere in sesto quell'antica tenuta nobiliare è costato un occhio della testa.","O tarihi soylu malikânesini ayağa kaldırmak bir gözün başına (ateş pahasına) mal oldu.","Costare un occhio della testa 'ateş pahası olmak'tır.",""],["Fare buon viso a cattivo gioco era l'unica via praticabile in quel frangente critico.","O kritik dönemeçte kötü oyuna iyi yüz göstermek (dişini sıkıp metin olmak) tek çıkar yoldu.","Fare buon viso a cattivo gioco 'hoşnutsuzluğu belli etmeyip katlanmak'tır.",""],["Ha preso un granchio madornale scambiando un calcolo fittizio per un bilancio verificato.","Kurgusal bir hesabı denetlenmiş bütçe sanarak devasa bir çam devirdi (büyük bir gaf yaptı).","Prendere un granchio 'büyük bir yanılgıya düşmek'tir.",""],["I suoi saggi ammonimenti sono caduti desolatamente nel vuoto dinanzi a platee sorde.","Onun bilgece ihtarları sağır topluluklar karşısında keder verici biçimde boşluğa düştü.","Cadere nel vuoto 'boşa gitmek / yankısız kalmak'tır.",""]]]},{"title":"İnce anlam farkları","lessons":[[["Intercorre un discrimine sottile benché sostanziale tra cautela avveduta e vile renitenza.","Basiretli sakınma ile alçakça ayak direme arasında ince ancak esaslı bir ayrım hattı uzanır.","Intercorrere un discrimine 'bir ayrım çizgisi bulunmak'tır.",""],["La mera rassegnazione passiva diverge profondamente dalla nobile accettazione dell'inevitabile.","Kuru pasif kabulleniş kaçınılmaz olanın asilce benimsenmesinden derinden farklılaşır.","Mera rassegnazione 'kuru boyun eğiş'tir.",""],["Non formulò il benché minimo lamento, ragion per cui quel riserbo riusciva oltremodo eloquente.","En ufak bir yakınma dahi dillendirmedi; bu yüzdendir ki o içine kapanış ziyadesiyle manidardı.","Riuscire oltremodo eloquente 'ziyadesiyle çok şey anlatır olmak'tır.",""],["Più che adirato per il torto subito, appariva intimamente mortificato dall'ingratitudine.","Uğradığı haksızlıktan ötürü öfkelenmekten ziyade, nankörlükten içten içe derin üzüntü duymuş görünüyordu.","Mortificato 'küskün / içi kan ağlayan' sıfatıdır.",""]],[["L'offerta recava un'apparenza lusinghiera sotto la quale covava un trabocchetto micidiale.","Teklif altında ölümcül bir tuzağın kuluçkaya yattığı cezbedici bir görünüm taşıyordu.","Il trabocchetto 'tuzak / hile'dir.",""],["Preferirei di gran lunga che tu mi affrontassi a viso aperto anziché covare rancori sordi.","İçten içe sağır kinler beslemektense bana açık alınla dikilmeni fersah fersah yeğlerim.","A viso aperto 'açık alınla / mertçe' deyimidir.",""],["Quali che fossero le sue obiezioni preconcette, capitolò dinanzi alla forza dei fatti.","Peşin hükümlü itirazları her ne olursa olsun olguların gücü karşısında teslim oldu.","Quali che fossero 'her ne olursa olsun' congiuntivo yapısıdır.",""],["La sua arguzia non scaturiva dal cinismo, bensì da una straziante chiarezza d'animo.","Onun nükteciliği kinizmden değil aksine yürek burkan bir ruh berraklığından fışkırıyordu.","Scaturire da '...-den kaynamak / fışkırmak'tır.",""]]]},{"title":"Edebî ve yüksek üslup","lessons":[[["Lungo l'angusto vicolo echeggiava il lamento di un violino, struggente e soave.","Dar sokak boyunca bir kemanın yürek dağlayan ve tatlı feryadı yankılanıyordu.","Struggente e soave 'yürek yakan ve tatlı' edebi nitelemesidir.",""],["Ben poco ella presagiva che quel plico sigillato avrebbe sconvolto il corso della sua esistenza.","O mühürlü zarfın varoluşunun seyrini altüst edeceğini o pek de sezemezdi.","Il plico sigillato 'mühürlü evrak destesi/zarfı'dır.",""],["La distesa marina giaceva immota sotto una cappa plumbea di greve malinconia.","Deniz enginliği ağır bir melankolinin kurşuni örtüsü altında kımıldamadan yatıyordu.","La cappa plumbea 'kurşuni gök örtüsü' mecazıdır.",""],["Tanto solenne era la quiete che persino l'incedere dei nostri passi pareva una profanazione.","Huzur öylesine ulviydi ki adımlarımızın ilerleyişi dahi bir kutsala saygısızlık gibi görünüyordu.","L'incedere 'yürüyüş / adım atış' edebi ismidir.",""]],[["Non già i più vigorosi sopravvivono alle intemperie della storia, bensì i duttili.","Tarihin fırtınalarında sağ kalanlar asla en gürbüzler değil, aksine esnek olanlardır.","I duttili 'bükülgen / uyarlanabilir olanlar'dır.",""],["Leggere ampiamente equivale a vivere mille esistenze; scrivere, a donare loro l'eternità.","Genişçe okumak bin varoluş yaşamaya, yazmak ise onlara ebediyeti bağışlamaya denktir.","Donare l'eternità 'ebediyet bahşetmek'tir.",""],["Qualunque enigma il fato serbi per noi, serberemo intatta l'impronta di questa terra.","Kader bizim için her ne muamma saklarsa saklasın, bu toprağın izini bozulmadan saklayacağız.","L'impronta 'damga / iz'dir.",""],["Non volge giorno ch'io non rievochi con struggimento il borgo natio della mia infanzia.","Çocukluğumun doğup büyüdüğüm köyünü yürek sızısıyla anmadığım tek bir gün bile dönmüyor.","Il borgo natio 'doğulan ata yurdu belde'dir.",""]]]},{"title":"Ekonomi, hukuk ve bilim dili","lessons":[[["La spirale inflazionistica ha eroso il potere d'acquisto, gettando le famiglie nell'indigenza.","Enflasyon sarmalı alım gücünü kemirerek aileleri yoksulluğun içine itti.","La spirale inflazionistica 'enflasyon sarmalı'dır.",""],["La domanda di alloggi ha soverchiato l'offerta, innescando rincari vertiginosi nell'hinterland.","Konut talebi arzı ezdi geçti ve çevre bölgelerde baş döndürücü fiyat artışlarını tetikledi.","Soverchiare 'ezip geçmek / baskın çıkmak'tır.",""],["Gli economisti ammoniscono che una congiuntura sfavorevole lascerebbe stigmi permanenti.","İktisatçılar elverişsiz bir konjonktürün kalıcı yaralar bırakacağı konusunda ihtar ediyorlar.","Ammonire 'ihtarda bulunmak'tır.",""],["Ove l'istituto centrale rialzasse il saggio d'interesse, il costo del debito lieviterebbe vistosamente.","Merkez kuruluşu faiz haddini artıracak olursa borç maliyeti bariz şekilde mayalanıp kabarır.","Il saggio d'interesse 'faiz oranı' iktisat terimidir.",""]],[["Il prevenuto è stato prosciolto per insussistenza del fatto, salvo gravame in sede d'appello.","Sanık fiilin gerçekleşmemesi sebebiyle beraat ettirildi; istinaf yoluna başvurma hakkı saklıdır.","Prosciogliere 'beraat ettirmek' ceza usulüdür.",""],["L'accordo s'intenderà nullo e privo d'effetti qualora un contraente disattenda le obbligazioni.","Akitlerden biri yükümlülükleri hiçe sayarsa anlaşma hükümsüz ve etkisiz addedilecektir.","Disattendere 'hiçe saymak / yerine getirmemek'tir.",""],["Quantunque la congettura appaia plausibile, urge sottoporla a rigoroso riscontro empirico.","Varsayım her ne kadar akla yatkın görünse de onu sıkı ampirik denetimden geçirmek aciliyet taşır.","La congettura 'tahmin / varsayım'dır.",""],["Gli esiti sperimentali, seppur embrionali, attestano una correlazione statisticamente rilevante.","Deneysel sonuçlar henüz embriyonik düzeyde olsalar da istatistiki olarak kayda değer bir korelasyonu tasdik etmektedir.","Statisticamente rilevante 'istatistiki bakımdan mühim'dir.",""]]]}],"G":[{"title":"Selamlaşma ve nezaket","lessons":[[["Mi scusi, potrebbe aiutarmi per favore?","Affedersiniz, bana yardım edebilir misiniz lütfen?","Potrebbe aiutarmi? en yaygın kibar yardım isteme kalıbıdır.",""],["La ringrazio infinitamente per tutto.","Her şey için size sonsuz teşekkür ederim.","La ringrazio 'size teşekkür ederim' resmiyetidir.",""],["Prego, si figuri, è stato un piacere.","Rica ederim, lafı bile olmaz, bir zevkti.","Si figuri 'rica ederim / sözü edilmez'dir.",""],["Mi dispiace davvero tanto, ma non capisco.","Gerçekten çok üzgünüm ama anlamıyorum.","Mi dispiace 'üzgünüm/özür dilerim' kalıbıdır.",""]],[["Potrebbe parlare più lentamente, cortesemente?","Lütfen daha yavaş konuşabilir misiniz?","Più lentamente 'daha yavaş'tır.",""],["Come dice? Potrebbe ripetere?","Nasıl dediniz? Tekrar edebilir misiniz?","Come dice? 'Efendim / nasıl dediniz?' nezaketidir.",""],["Parla inglese per caso?","Acaba tesadüfen İngilizce biliyor musunuz?","Per caso 'tesadüfen / acaba' anlamına gelir.",""],["Come sta oggi?","Bugün nasılsınız?","Come sta? resmi hal hatır sormadır.",""]]]},{"title":"Havalimanında","lessons":[[["Il Suo passaporto, per cortesia.","Pasaportunuz lütfen.","Il Suo passaporto resmi pasaport talebidir.",""],["Qual è lo scopo precipuo del Suo viaggio?","Seyahatinizin başlıca amacı nedir?","Lo scopo del viaggio 'seyahat amacı'dır.",""],["Sono qui esclusivamente per vacanza.","Burada sırf tatil amacıyla bulunuyorum.","Per vacanza 'tatil için'dir.",""],["Quanto tempo intende trattenersi?","Ne kadar süre konaklamayı / kalmayı düşünüyorsunuz?","Trattenersi 'bir yerde konaklamak/kalmak'tır.",""]],[["Preferisce un posto finestrino o corridoio?","Cam kenarı mı koridor mu tercih edersiniz?","Finestrino 'cam kenarı', corridoio 'koridor'dur.",""],["Ha merci soggette a dazio da dichiarare?","Gümrüğe tabi beyan edilecek eşyanız var mı?","Soggetto a dazio 'vergiye/gümrüğe tabi'dir.",""],["Dov'è situato l'uscita d'imbarco dodici?","On iki numaralı biniş kapısı nerede bulunuyor?","Uscita d'imbarco havalimanında biniş kapısıdır (gate).",""],["Dove posso ritirare i bagagli imbarcati?","Uçağa verilen bagajları nereden teslim alabilirim?","Ritirare i bagagli 'bagajları teslim almak'tır.",""]]]},{"title":"Taksi ve toplu taşıma","lessons":[[["All'aeroporto, per favore, il più celermente possibile.","Havalimanına lütfen, olabildiğince seri bir şekilde.","All'aeroporto 'havalimanına' yönelmesidir.",""],["A quanto ammonta orientativamente la corsa?","Yolculuk yaklaşık olarak ne kadar tutar?","La corsa takside yolculuk mesafesi ve ücretidir.",""],["Potrebbe cortesemente azionare il tassametro?","Taksimetreyi nezaket gösterip çalıştırabilir misiniz?","Azionare il tassametro 'taksimetreyi açmak'tır.",""],["Tenga pure il resto, grazie.","Üstü sizde kalsın lütfen, teşekkürler.","Tenere il resto bahşiş bırakırken söylenir.",""]],[["Un biglietto di corsa semplice per il centro, grazie.","Merkeze tek yön bir bilet lütfen, teşekkürler.","Corsa semplice 'tek yön' bilet türüdür.",""],["Da quale binario è prevista la partenza?","Trenin kalkışı hangi perondan öngörülüyor?","La partenza 'hareket / kalkış'tır.",""],["Questa linea di autobus transita dal centro storico?","Bu otobüs hattı tarihi merkezden geçiyor mu?","Il centro storico 'tarihi kent merkezi'dir.",""],["Potrebbe avvisarmi quando giungiamo alla mia fermata?","Durağıma vardığımızda bana haber verebilir misiniz?","La fermata 'durak'tır.",""]]]},{"title":"Otele giriş","lessons":[[["Ho effettuato una prenotazione telematica.","Çevrim içi bir rezervasyon gerçekleştirmiştim.","Effettuare una prenotazione 'rezervasyon yapmak'tır.",""],["Sotto quale cognome risulta registrata?","Hangi soyadı altında kayıtlı görünüyor?","Risultare registrato 'kayıtlı görünmek'tir.",""],["Ecco a Lei la scheda magnetica della camera.","İşte odanızın manyetik kart anahtarı.","Scheda magnetica 'manyetik kart'tır.",""],["La colazione viene servita dalle sette alle dieci.","Kahvaltı saat yediden ona kadar servis edilir.","Dalle sette alle dieci zaman aralığıdır.",""]],[["Sarebbe fattibile posticipare l'orario di rilascio?","Odayı boşaltma saatini ertelemek yapılabilir mi?","Posticipare 'ertelemek/geciktirmek'tir.",""],["L'impianto di climatizzazione non emette aria fredda.","Klima tesisatı soğuk hava vermiyor.","Climatizzazione 'klima/iklimlendirme'dir.",""],["Potreste far recapitare biancheria pulita in stanza?","Odaya temiz çamaşır/havlu ulaştırabilir misiniz?","Recapitare 'teslim etmek/ulaştırmak'tır.",""],["A che ora scade il termine per liberare la camera?","Odayı boşaltmak için son mühlet saat kaçta doluyor?","Liberare la camera 'odayı boşaltmak'tır.",""]]]},{"title":"Restoranda sipariş","lessons":[[["Gradiremmo un tavolo appartato per due persone.","İki kişi için kuytu/sakin bir masa rica ederdik.","Un tavolo appartato 'sakin/kuytu masa'dır.",""],["Ci consentirebbe di consultare la carta delle pietanze?","Yemek listesine bakmamıza izin verir misiniz?","La carta delle pietanze restoranda menüdür.",""],["Per me opterei per il pescato del giorno alla griglia.","Benim için günün ızgara balığını seçerdim.","Il pescato del giorno 'günün taze tutulan balığı'dır.",""],["Ci porterebbe gentilmente il conto al tavolo?","Hesabı masaya getirebilir misiniz lütfen?","Il conto al tavolo 'masaya hesap'tır.",""]],[["Siete pronti per ordinare o desiderate tempo?","Sipariş vermek için hazır mısınız yoksa vakit ister misiniz?","Ordinare 'sipariş etmek'tir.",""],["Acqua naturale a temperatura ambiente o frizzante?","Oda sıcaklığında durgun su mu yoksa gazlı mı?","Acqua naturale (durgun), frizzante (gazlı) sudur.",""],["Questa preparazione contiene tracce di crostacei?","Bu hazırlanan yemek kabuklu deniz hayvanı içerir mi?","Crostacei 'kabuklu deniz ürünleri'dir.",""],["Ho una seria intolleranza alimentare ai latticini.","Süt ürünlerine karşı ciddi bir gıda intoleransım var.","Latticini 'süt ve süt ürünleri'dir.",""]]]},{"title":"Alışveriş ve pazarlık","lessons":[[["Qual è il prezzo di questo capo esposto?","Sergilenen bu giysinin fiyatı nedir?","Capo esposto 'teşhir edilen giysi'dir.",""],["Disponete della misura superiore in magazzino?","Depoda bir üst bedeniniz mevcut mudur?","Disporre di 'elinde bulunmak'tır.",""],["Posso provarlo nel camerino in fondo?","Dipteki soyunma kabininde bunu deneyebilir miyim?","Il camerino 'soyunma kabini'dir.",""],["Sto semplicemente dando uno sguardo, La ringrazio.","Yalnızca göz gezdiriyorum, teşekkür ederim.","Dare uno sguardo 'göz gezdirmek'tir.",""]],[["Eccede purtroppo la soglia di spesa che mi ero prefisso.","Kendi kendime belirlediğim harcama eşiğini maalesef aşıyor.","La soglia di spesa 'harcama eşiği/bütçesi'dir.",""],["Ci sarebbe margine per un ritocco al ribasso?","Aşağı yönde bir fiyat düzeltmesi için pay var mıdır?","Ritocco al ribasso 'indirim/aşağı çekme'dir.",""],["È questa la Sua ultima proposta insuperabile?","Aşılamaz son teklifiniz bu mudur?","La proposta insuperabile 'son kesin teklif'tir.",""],["D'accordo, affare fatto, prendo questo articolo.","Anlaştık, pazarlık tamam, bu ürünü alıyorum.","Affare fatto 'iş bitti / anlaştık' deyimidir.",""]]]},{"title":"Yol tarifi","lessons":[[["Ove si colloca la più vicina pensilina del bus?","En yakın otobüs bekleme durağı nerede yer alır?","La pensilina 'otobüs durağı saçaklığı'dır.",""],["Prosegua imperterrito diritto senza svoltare.","Hiç sapmadan dosdoğru ilerleyiniz.","Proseguire diritto 'düz devam etmek'tir.",""],["Svolti a mancina esattamente all'incrocio.","Tam kavşaktan sola sapınız.","A mancina edebi dilde 'sola' demektir.",""],["Troverà l'edificio alla Sua immediata destra.","Binayı hemen sağınızda bulacaksınız.","Alla Sua destra 'sağınızda' yer tarifidir.",""]],[["Dista parecchio dall'area ferroviaria centrale?","Merkezi tren bölgesinden epey uzakta mıdır?","Distare 'mesafede olmak' fiilidir.",""],["Si tratta di dieci minuti di passeggiata tranquilla.","On dakikalık sakin bir yürüyüş meselesidir.","Passeggiata tranquilla 'rahat yürüyüş'tür.",""],["Saprebbe tracciarmi l'itinerario sulla piantina?","Şehir haritasında güzergâhı benim için çizebilir miydiniz?","La piantina 'şehir/semt haritası'dır.",""],["Attraversi la carreggiata in corrispondenza del semaforo.","Trafik lambasının denk geldiği yerden taşıt yolunu geçiniz.","Attraversare la carreggiata 'yolu karşıdan karşıya geçmek'tir.",""]]]},{"title":"Para ve ödeme","lessons":[[["È contemplato il saldo a mezzo circuito elettronico?","Elektronik devre aracılığıyla hesap kapatma öngörülmüş müdür?","Il saldo 'bakiye kapatma / ödeme'dir.",""],["Intende saldare in banconote o tramite transazione?","Kâğıt parayla mı yoksa kart işlemiyle mi kapatmak istersiniz?","Le banconote 'kâğıt paralar'dır.",""],["La vostra cassa gestisce pagamenti contactless?","Kasanız temassız ödemeleri yönetiyor mu?","La cassa 'ödeme kasası'dır.",""],["Ecco il resto dovuto unitamente allo scontrino fiscale.","İşte ödenmesi gereken para üstü ve mali kasa fişiniz.","Lo scontrino fiscale 'resmi kasa fişi'dir.",""]],[["Dove potrei rinvenire uno sportello di cambio valute?","Nerede bir döviz değişim gişesi bulabilirim?","Cambio valute 'döviz değişimi'dir.",""],["Il coperto risulta conteggiato nel totale finale?","Kuver ücreti nihai toplama dahil edilmiş midir?","Il coperto İtalyan restoranlarında kuver ücretidir.",""],["Potrebbe rilasciarmi fattura commerciale intestata?","Adıma düzenlenmiş ticari fatura tanzim edebilir misiniz?","La fattura 'fatura' belgesidir.",""],["Temo si sia insinuata una svista nel conteggio.","Korkarım hesapta bir gözden kaçma / hata sızmış.","Una svista 'gözden kaçırma / küçük hata'dır.",""]]]},{"title":"Sağlık ve eczane","lessons":[[["Verso in uno stato di spossatezza preoccupante.","Endişe verici bir bitkinlik hali içindeyim.","La spossatezza 'aşırı bitkinlik/tükenmişlik'tir.",""],["Mi tormenta una cefalea pulsante e continua.","Zonklayıcı ve kesintisiz bir baş ağrısı bana eziyet ediyor.","La cefalea 'tıbbi baş ağrısı'dır.",""],["Quale presidio farmaceutico garantisce il turno notturno?","Hangi eczane birimi bu gece nöbet görevini temin ediyor?","Il turno notturno 'gece nöbeti'dir.",""],["Dispone di un rimedio efficace contro i sintomi influenzali?","Grip belirtilerine karşı etkili bir ilacınız var mı?","Sintomi influenzali 'grip semptomları'dır.",""]],[["Ritengo indispensabile consultarmi con un sanitario.","Bir sağlık görevlisine danışmayı zorunlu buluyorum.","Un sanitario 'sağlık personeli/doktor'dur.",""],["Mi indichi il punto focale da cui si dirama l'acuzie.","Şiddetli ağrının yayıldığı odak noktasını bana gösteriniz.","L'acuzie 'ağrının şiddeti' tıbbi terimdir.",""],["Assuma una pastiglia a stomaco pieno ogni otto ore.","Her sekiz saatte bir tok karnına bir hap yutunuz.","A stomaco pieno 'tok karnına'dır.",""],["Accuso febbre elevata e forte bruciore alla gola.","Yüksek ateş ve boğazda kuvvetli yanma hissediyorum.","Bruciore alla gola 'boğaz yanması'dır.",""]]]},{"title":"Acil durumlar","lessons":[[["Aiuto, vi prego, soccorretemi tempestivamente!","İmdat, yalvarırım, vaktinde imdadıma yetişin!","Soccorrere 'imdadına yetişmek / yardım etmek'tir.",""],["Chiamate un'autoambulanza a sirene spiegate!","Acilen sirenler açık bir ambulans çağırın!","A sirene spiegate 'sirenleri çalarak'tır.",""],["Ho smarrito il passaporto con i visti d'ingresso.","Giriş vizelerinin bulunduğu pasaportumu kaybettim.","Smarrire 'yitirmek/kaybetmek'tir.",""],["Saprebbe indicarmi la caserma dei Carabinieri?","Bana Jandarma karakolunu gösterebilir miydiniz?","I Carabinieri İtalyan askeri polis gücüdür.",""]],[["Sono stato vittima di un borseggio sul tram.","Tramvayda yankesicilik mağduru oldum.","Il borseggio 'yankesicilik' suçudur.",""],["Allerti immediatamente le forze dell'ordine!","Derhâl güvenlik güçlerini alarma geçiriniz!","Le forze dell'ordine 'emniyet güçleri'dir.",""],["Si è verificato un sinistro stradale all'incrocio.","Kavşakta bir trafik kazası meydana geldi.","Il sinistro stradale 'trafik hasarı/kazası'dır.",""],["Ho perso ogni punto d'orientamento, mi scorti.","Bütün yön bulma noktalarımı kaybettim, bana eşlik ediniz.","Scortare 'eşlik etmek/yol göstermek'tir.",""]]]},{"title":"Telefon, internet ve SIM kart","lessons":[[["È fruibile una connessione senza fili a titolo gratuito?","Ücretsiz olarak kablosuz bağlantıdan yararlanılabilir mi?","Fruibile 'yararlanılabilir' sıfatıdır.",""],["Mi potrebbe comunicare le credenziali d'accesso protette?","Korumalı erişim giriş bilgilerini bildirebilir miydiniz?","Le credenziali 'giriş bilgileri / şifre'dir.",""],["Vorrei stipulare una scheda SIM ricaricabile per turisti.","Turistler için doldurulabilir bir SIM kart sözleşmesi yapmak isterim.","Stipulare 'sözleşme akdetmek'tir.",""],["Commercializzate pacchetti con traffico dati illimitato?","Sınırsız veri trafiği içeren paketler satıyor musunuz?","Traffico dati 'veri/internet trafiği'dir.",""]],[["Qual è la franchigia di gigabyte compresa nell'offerta?","Teklife dâhil gigabayt kotası nedir?","La franchigia 'muafiyet / dâhil kota'dır.",""],["Avrebbe la compiacenza di procedere alla configurazione?","Ayarları yapma lütfunda bulunur muydunuz?","La configurazione 'kurulum/yapılandırma'dır.",""],["Il mio apparato non aggancia alcuna cella telefonica.","Cihazım hiçbir baz istasyonuna bağlanamıyor.","Agganciare la cella 'şebekeye bağlanmak'tır.",""],["Avrebbe una presa a muro a cui allacciare il caricatore?","Şarj cihazını bağlayabileceğim bir duvar priziniz var mıydı?","La presa a muro 'duvar prizi'dir.",""]]]},{"title":"Gezilecek yerler","lessons":[[["A che ora è fissata l'apertura delle sale espositive?","Sergi salonlarının açılışı saat kaça belirlenmiştir?","Le sale espositive 'sergi salonları'dır.",""],["Qual è l'ammontare della tariffa d'ingresso standard?","Standart giriş tarifesi tutarı ne kadardır?","La tariffa d'ingresso 'giriş ücreti'dir.",""],["Sono contemplate riduzioni per comitive o studenti?","Gruplar veya öğrenciler için indirimler öngörülmüş müdür?","Le riduzioni 'indirimler'dir.",""],["Ove è possibile munirsi dei titoli d'accesso?","Giriş biletlerini nereden edinmek mümkündür?","I titoli d'accesso resmi dilde 'giriş biletleri'dir.",""]],[["Avrebbe la squisita gentilezza di immortalarci in una foto?","Bizi bir fotoğrafta ölümsüzleştirme nezaketini gösterir miydiniz?","Immortalare in una foto 'fotoğraf çekmek'tir.",""],["Vengono effettuate visite guidate con commento in italiano?","İtalyanca anlatımlı rehberli geziler düzenleniyor mu?","Le visite guidate 'rehberli turlar'dır.",""],["Quale itinerario archeologico suggerisce di prediligere?","Hangi arkeolojik güzergâhı öncelememizi önerirsiniz?","Prediligere 'tercih edip öne almak'tır.",""],["Quali vestigia storiche meritano senz'altro una sosta?","Hangi tarihi kalıntılar kesinlikle bir duraklamayı hak ediyor?","Le vestigia 'tarihi kalıntılar/izler'dir.",""]]]}],"P":{"A1":[[["Ciao","Merhaba",""],["Mi chiamo …","Benim adım …",""],["Come ti chiami?","Adın ne?",""],["Piacere","Memnun oldum",""],["Di dove sei?","Nerelisin?",""],["Sono di …","…-lıyım",""]],[["Questa è …","Bu … (dişil)",""],["Questo è …","Bu … (eril)",""],["La mia famiglia","Ailem",""],["Hai fratelli?","Kardeşin var mı?",""],["Ho …","Benim … var",""],["Non ho …","…-m yok",""]],[["Un tavolo per due","İki kişilik masa",""],["Il menu, per favore","Menü lütfen",""],["Vorrei …","… rica ediyorum",""],["Il conto, per favore","Hesap lütfen",""],["È delizioso","Çok lezzetli",""],["Quanto viene?","Ne kadar tutuyor?",""]],[["Quanto costa?","Ne kadar?",""],["È troppo caro","Çok pahalı",""],["Una taglia più piccola","Daha küçük beden",""],["Lo prendo","Bunu alıyorum",""],["Dove si paga?","Nerede ödenir?",""],["In contanti","Nakit olarak",""]],[["Dov'è …?","… nerede?",""],["Sempre dritto","Hep düz",""],["A sinistra","Sola",""],["A destra","Sağa",""],["È vicino","Yakında",""],["È lontano","Uzakta",""]],[["Mi alzo alle …","Saat …-de kalkarım",""],["Faccio colazione","Kahvaltı yaparım",""],["Vado al lavoro","İşe giderim",""],["Torno a casa","Eve dönerim",""],["Vado a letto","Yatarım",""],["Nel fine settimana","Hafta sonu",""]]]},"R":[[{"title":"Una giornata a Roma","text":"Mi chiamo Marco. Ho ventun anni e vivo a Roma da sempre. Ogni mattina prendo la metropolitana per andare all'università. Roma è una città straordinaria, colma di storia e capolavori artistici. Adoro passeggiare per il centro antico e studiare le lingue straniere.","tr":"Benim adım Marco. Yirmi bir yaşındayım ve kendimi bildim bileli Roma'da yaşıyorum. Her sabah üniversiteye gitmek için metroya biniyorum. Roma olağanüstü, tarih ve sanat şaheserleriyle dolu bir şehirdir. Eski merkezde yürüyüş yapmayı ve yabancı diller öğrenmeyi çok severim."}],[{"title":"Saluti da Firenze","text":"Ciao carissimo! Ti scrivo dalle sponde dell'Arno a Firenze. Il paesaggio è poetico e l'aria è fresca. Ieri ho ammirato la Cupola del Brunelleschi e ho gustato un autentico gelato artigianale. Spero vivamente che verrai presto a trovarmi.","tr":"Selam en sevgili dostum! Sana Floransa'daki Arno nehrinin kıyısından yazıyorum. Manzara şiirsel ve hava tertemiz. Dün Brunelleschi'nin Kubbesi'ne hayran kaldım ve otantik el yapımı dondurma yedim. Yakında beni ziyarete geleceğini yürekten umuyorum."}],[{"title":"La mobilità sostenibile","text":"Pedalare lungo le piste ciclabili delle nostre città è un toccasana per la salute e riduce l'inquinamento atmosferico. Sempre più lavoratori abbandonano l'automobile per riscoprire il piacere del movimento all'aria aperta.","tr":"Şehirlerimizin bisiklet yolları boyunca pedal çevirmek sağlık için tam bir şifadır ve hava kirliliğini azaltır. Gittikçe daha fazla çalışan açık havada hareket etmenin zevkini yeniden keşfetmek için otomobili terk ediyor."}],[{"title":"La rivoluzione dello smart working","text":"La diffusione del lavoro agile ha mutato radicalmente i ritmi quotidiani. Pur offrendo una preziosa autonomia nell'organizzazione delle mansioni, richiede rigore metodico per preservare il confine inviolabile del tempo libero.","tr":"Esnek çalışmanın yaygınlaşması gündelik ritimleri kökten değiştirdi. Görevlerin düzenlenmesinde değerli bir özerklik sunsa da boş zamanın dokunulmaz sınırını korumak için yöntemli bir titizlik gerektirir."}],[{"title":"Sapere e memoria nell'era digitale","text":"Nell'epoca dei motori di ricerca istantanei, immagazzinare nozioni a memoria perde rilevanza rispetto alla facoltà di filtrare criticamente l'attendibilità dei flussi informativi che ci investono quotidianamente.","tr":"Anlık arama motorları çağında bilgileri hafızada depolamak, her gün üzerimize akan bilgi akışlarının güvenilirliğini eleştirel biçimde süzme yetisine kıyasla önemini yitiriyor."}],[{"title":"L'essenza della traduzione","text":"Tradurre un classico della letteratura non si riduce a un'equivalenza lessicale; significa trasporre con suprema fedeltà spirituale l'intimo respiro dell'autore entro le fibre foniche e concettuali di un'altra lingua.","tr":"Klasik bir edebiyat yapıtını çevirmek sözcüksel bir denkliğe indirgenemez; yazarın mahrem soluğunu yüce bir manevi sadakatle bir başka dilin ses ve kavram lifleri içine aktarmak demektir."}]]},"pt":{"A1":[{"title":"Tanışma","lessons":[[["Olá, eu sou o Ali.","Merhaba, ben Ali.","Sou (ser fiili) 'ben ...-im' demektir; Portekizcede erkek isimlerinin önüne 'o' artikeli gelebilir.",""],["Como você se chama?","Adın ne?","Chamar-se 'adlandırılmak' dönüşlü fiilidir; 'Como você se chama?' yaygın hitaptır.",""],["Prazer em conhecê-lo, Ali.","Tanıştığımıza memnun oldum, Ali.","Prazer em conhecê-lo (erkek için) tanışmada kullanılan kibar ve nazik kalıptır.",""],["O prazer é todo meu.","O zevk tamamen bana ait (ben de memnun oldum).","O prazer é meu 'ben de memnun oldum' karşılığıdır.",""]],[["De onde você é?","Nerelisin?","De onde 'nereden' soru kalıbıdır; ser fiili ile memleket sorulur.",""],["Eu sou da Turquia, e você?","Ben Türkiye'denim, ya sen?","'E você?' karşılıklı soru sorarken 'ya sen/siz?' demektir.",""],["Quantos anos você tem?","Kaç yaşındasın?","Portekizcede yaş ter (sahip olmak) fiiliyle sorulur ve söylenir.",""],["Eu tenho dezoito anos.","On sekiz yaşındayım.","Tenho 'sahibim' demektir; yaşta ser değil ter fiili kullanılır.",""]]]},{"title":"Aile ve arkadaşlar","lessons":[[["Esta é a minha irmã.","Bu benim kız kardeşim.","Esta dişil işaret zamiridir; minha irmã 'kız kardeşim' tamlamasıdır.",""],["O nome dela é Ayşe.","Onun adı Ayşe.","Dela (de + ela) dişil üçüncü şahıs için 'onun' tamlamasıdır.",""],["Ela é estudante.","O bir öğrencidir.","Mesleklerde ve statülerde ser fiilinden sonra belgisiz tanımlık (uma) çoğunlukla gerekmez.",""],["Ela tem uma família grande.","Onun büyük bir ailesi var.","Tem 'o sahiptir' demektir; grande sıfatı isimden sonra gelir.",""]],[["Ele é o meu melhor amigo.","O benim en iyi arkadaşımdır.","Melhor amigo 'en iyi arkadaş' tamlamasıdır.",""],["Eles são os meus pais.","Onlar benim ebeveynlerimdir.","Pais 'anne-baba / ebeveyn' anlamına gelen eril çoğul sözcüktür.",""],["Você tem irmãos?","Hiç kardeşin var mı?","Irmãos hem erkek kardeşleri hem genel 'kardeşler'i ifade eder.",""],["Não, mas tenho duas irmãs.","Hayır, ama iki kız kardeşim var.","Mas 'ama/fakat' bağlacıdır; duas 'iki' sayısının dişilidir.",""]]]},{"title":"Kafede ve restoranda","lessons":[[["Olá, uma mesa para dois, por favor.","Merhaba, iki kişilik bir masa lütfen.","Para dois 'iki kişilik' demektir; por favor 'lütfen' anlamındadır.",""],["Aqui está o cardápio.","İşte menü.","Aqui está 'işte burada' yer gösterme kalıbıdır; cardápio 'menü'dür.",""],["Eu gostaria de um café, por favor.","Bir kahve rica ediyorum lütfen.","Gostaria de kibar istek bildiren 'isterdim / rica ediyorum' kalıbıdır.",""],["Deseja um pouco de água?","Biraz su arzu eder misiniz?","Deseja 'arzu eder misiniz' kibar servis sorusudur.",""]],[["Eu vou querer a canja de galinha.","Tavuk çorbası isteyeceğim / alacağım.","Vou querer sipariş verirken yaygın kibar bir gelecek zaman tercihidir.",""],["Vem acompanhado de arroz?","Yanında pilavla mı geliyor?","Acompanhado de '... eşliğinde / ile' demektir.",""],["A comida está uma delícia.","Yemek enfes / son derece lezzetli.","Estar uma delícia 'çok lezzetli olmak' deyimidir.",""],["Pode nos trazer a conta, por favor?","Hesabı bize getirebilir misiniz lütfen?","A conta 'hesap' demektir; trazer 'getirmek' fiilidir.",""]]]},{"title":"Alışveriş","lessons":[[["Quanto custa esta camisa?","Bu gömlek ne kadar?","Quanto custa? bir şeyin fiyatını sormak için temel sorudur.",""],["Custa vinte euros.","Yirmi avro.","Custar 'mal olmak / fiyatında olmak' fiilidir.",""],["Você tem um tamanho menor?","Daha küçük bir bedeniniz var mı?","Tamanho 'beden/boyut', menor 'daha küçük' demektir.",""],["Eu vou levar, obrigado.","Bunu alıyorum, teşekkürler.","Levar satın alırken 'almak/götürmek' anlamında kullanılır.",""]],[["Onde posso pagar?","Nerede ödeyebilirim?","Pagar 'ödemek' fiilidir; posso 'yapabilirim' modal fiilidir.",""],["Vocês aceitam cartão de crédito?","Kredi kartı kabul ediyor musunuz?","Cartão de crédito 'kredi kartı'dır.",""],["Receio que apenas em dinheiro vivo.","Korkarım yalnızca peşin nakit.","Dinheiro vivo 'nakit para' tamlamasıdır.",""],["Pode me dar uma sacola, por favor?","Bana bir poşet verir misiniz lütfen?","Sacola 'alışveriş poşeti' anlamına gelir.",""]]]},{"title":"Yol sorma","lessons":[[["Tem uma farmácia aqui perto?","Buralarda yakın bir eczane var mı?","Tem konuşma dilinde há (var) yerine sıkça kullanılır; aqui perto 'yakında'dır.",""],["Sim, vá em frente e vire à esquerda.","Evet, düz gidin ve sola dönün.","Em frente 'düz', virar à esquerda 'sola dönmek'tir.",""],["Pegue a segunda rua à direita.","Sağdaki ikinci caddeden girin.","Pegar 'almak / caddeden girmek' fiilidir.",""],["A farmácia fica ao lado do banco.","Eczane bankanın yanında yer alır.","Ficar yer bildirimlerinde 'bulunmak/yer almak' anlamındadır.",""]],[["Com licença, onde fica a estação?","Affedersiniz, istasyon nerede?","Com licença 'affedersiniz / müsaadenizle' nezaket sözüdür.",""],["É longe daqui?","Buradan uzak mı?","Longe de '...-den uzak' demektir.",""],["Não, fica a cinco minutos a pé.","Hayır, yürüyerek beş dakika mesafededir.","A pé 'yürüyerek / yaya olarak' demektir.",""],["Ótimo, muito obrigado pela ajuda.","Harika, yardım için çok teşekkür ederim.","Muito obrigado pela ayuda 'yardım için çok teşekkürler'dir.",""]]]},{"title":"Günlük rutin","lessons":[[["Eu acordo às sete horas.","Saat yedide uyanırım.","Acordar 'uyanmak' fiilidir; às sete 'saat yedide' zaman bildirir.",""],["Tomo o café da manhã em casa.","Evde kahvaltı yaparım.","Tomar o café da manhã 'kahvaltı yapmak' kalıbıdır.",""],["Vou para a faculdade de ônibus.","Üniversiteye otobüsle giderim.","De ônibus 'otobüsle' ulaşım vasıtası bildirir.",""],["Chego em casa às quatro da tarde.","Öğleden sonra saat dörtte eve gelirim.","Chegar em casa 'eve varmak/dönmek'tir.",""]],[["A que horas você vai dormir?","Saat kaçta uyumaya gidersin?","Ir dormir 'uyumaya gitmek/yatmak'tır.",""],["Geralmente vou para a cama às onze.","Genellikle saat on birde yatağa giderim.","Geralmente 'genellikle' zaman zarfıdır.",""],["Nunca bebo café durante a noite.","Geceleyin asla kahve içmem.","Nunca 'asla/hiçbir zaman' olumsuzluk zarfıdır.",""],["Nos fins de semana durmo até às nove.","Hafta sonları saat dokuza kadar uyurum.","Até '...-e kadar' sınır edatıdır.",""]]]}],"A2":[{"title":"Seyahat ve ulaşım","lessons":[[["Queria uma passagem de ida e volta para Lisboa.","Lizbon'a gidiş-dönüş bir bilet rica ediyordum / istiyorum.","Passagem de ida e volta 'gidiş-dönüş bileti'dir.",""],["A que horas parte o próximo comboio?","Bir sonraki tren saat kaçta kalkıyor?","Comboio (veya trem) 'tren', partir 'kalkmak'tır.",""],["O comboio sai da plataforma quatro.","Tren dört numaralı perondan kalkıyor.","Plataforma 'tren peronu'dur.",""],["Chegaremos ao aeroporto antes do meio-dia.","Öğleden önce havalimanına varmış olacağız.","Meio-dia 'öğle vakti' anlamına gelir.",""]],[["Desculpe, este lugar está ocupado?","Affedersiniz, bu yer dolu mu?","Lugar ocupado 'tutulmuş/dolu yer' demektir.",""],["Perdi o autocarro, por isso fui a pé.","Otobüsü kaçırdım, bu yüzden yaya gittim.","Por isso 'bu yüzden / dolayısıyla' bağlacıdır.",""],["O metro é bem mais rápido que o autocarro.","Metro otobüsten çok daha hızlıdır.","Bem mais rápido 'çok daha hızlı' pekiştirmesidir.",""],["Prefiro viajar de avião porque poupa tempo.","Uçakla seyahat etmeyi tercih ederim çünkü zaman kazandırır.","Poupar tempo 'zaman tasarruf etmek'tir.",""]]]},{"title":"Otelde","lessons":[[["Tenho uma reserva em nome de Ali.","Ali adına bir rezervasyonum var.","Em nome de '... adına' rezervasyon kalıbıdır.",""],["Poderia ter um quarto com vista panorâmica?","Panoramik manzaralı bir oda alabilir miyim?","Quarto com vista 'manzaralı oda'dır.",""],["O pequeno-almoço está incluído no preço.","Kahvaltı fiyata dâhildir.","Pequeno-almoço (veya café da manhã) 'kahvaltı'dır.",""],["A que horas é o check-out amanhã?","Yarın odadan çıkış saat kaçta?","O check-out 'otelden ayrılış' terimidir.",""]],[["A internet sem fio do quarto não está a funcionar.","Odadaki kablosuz internet çalışmıyor.","Estar a funcionar (PT) / estar funcionando (BR) 'çalışıyor olmak'tır.",""],["Poderia enviar alguém para consertar o problema?","Sorunu onarması için birini gönderebilir misiniz?","Consertar 'onarmak, tamir etmek' fiilidir.",""],["O quarto estava barulhento demais ontem à noite.","Oda dün gece fazlasıyla gürültülüydü.","Barulhento 'gürültülü' sıfatıdır.",""],["Gostaríamos de ficar mais uma noite adicional.","Ek olarak bir gece daha kalmak isteriz.","Mais uma noite 'bir gece daha' demektir.",""]]]},{"title":"Sağlık ve doktor","lessons":[[["Não me sinto nada bem no dia de hoje.","Bugün kendimi hiç iyi hissetmiyorum.","Sentir-se bem/mal 'iyi/kötü hissetmek' dönüşlü fiilidir.",""],["Estou com dor de cabeça forte e febre.","Şiddetli baş ağrım ve ateşim var.","Estar com dor de 'ağrısı olmak' kalıbıdır.",""],["Desde quando você sente essas dores?","Bu ağrıları ne zamandan beri hissediyorsunuz?","Desde quando 'ne zamandan beri' soru kalıbıdır.",""],["Começou há cerca de dois dias.","Yaklaşık iki gün önce başladı.","Há cerca de 'yaklaşık ... önce' zaman ifadesidir.",""]],[["Você deve descansar bastante e beber água.","Bolca dinlenmeli ve su içmelisiniz.","Descansar 'dinlenmek' fiilidir.",""],["Tome este remédio duas vezes ao dia.","Bu ilacı günde iki kez alınız.","Remédio 'ilaç', duas vezes ao dia 'günde iki kez'dir.",""],["Sou alérgico a penicilina, tenha cautela.","Penisiline alerjim var, lütfen tedbirli olun.","Ter cautela 'tedbirli/dikkatli olmak'tır.",""],["Se os sintomas piorarem, volte amanhã cedo.","Belirtiler kötüleşirse yarın erkenden tekrar gelin.","Piorar 'kötüleşmek' fiilidir.",""]]]},{"title":"Hava durumu ve mevsimler","lessons":[[["Hoje está frio e bastante nublado lá fora.","Bugün dışarısı soğuk ve oldukça bulutlu.","Nublado 'bulutlu', frio 'soğuk' hava durumu sıfatlarıdır.",""],["Como costuma ser o tempo no inverno?","Kışın hava genellikle nasıl olur?","Costumar 'alışkanlığında olmak / genellikle olmak'tır.",""],["Costuma nevar imenso durante o mês de janeiro.","Ocak ayı boyunca genellikle muazzam kar yağar.","Nevar 'kar yağmak' fiilidir.",""],["Adoro a primavera porque as flores desabrocham.","İlkbaharı çok severim çünkü çiçekler tomurcuklanır / açar.","Desabrochar 'çiçek açmak'tır.",""]],[["Choveu torrencialmente o dia inteiro ontem.","Dün gün boyunca bardaktan boşanırcasına yağmur yağdı.","Chover 'yağmur yağmak' fiilidir.",""],["A previsão indica dia ensolarado amanhã.","Hava tahmini yarın güneşli bir gün gösteriyor.","Ensolarado 'güneşli' sıfatıdır.",""],["O verão por aqui é bem mais quente do que a primavera.","Burada yaz ilkbahardan çok daha sıcaktır.","Mais quente do que '...-den daha sıcak'tır.",""],["Leve um guarda-chuva para não se molhar.","Islanmamak için yanına bir şemsiye al.","Guarda-chuva 'şemsiye' demektir.",""]]]},{"title":"Geçmişte olanlar","lessons":[[["Fui à praia no último fim de semana.","Geçen hafta sonu sahile gittim.","Ir à praia 'sahile gitmek' yönelme tamlamasıdır.",""],["Ficamos hospedados numa pousada acolhedora.","Sıcak/sevimli bir pansiyonda konakladık.","Hospedado 'konaklamış/misafir olmuş' sıfatıdır.",""],["O tempo esteve maravilhoso, então nadamos bastante.","Hava harikaydı, bu yüzden bolca yüzdük.","Nadar 'yüzmek' fiilidir.",""],["Você se divertiu por lá?","Orada eğlendin mi / iyi vakit geçirdin mi?","Divertir-se 'eğlenmek' dönüşlü fiilidir.",""]],[["Não consegui dormir nada bem a noite passada.","Geçen gece hiç iyi uyumayı başaramadım.","Conseguir 'başarmak/yapabilmek' fiilidir.",""],["Meu celular quebrou, logo não pude te telefonar.","Telefonum bozuldu, dolayısıyla sana telefon edemedim.","Quebrar 'kırılmak / bozulmak'tır.",""],["Ela adquiriu uma bolsa nova, mas custou caro.","Yeni bir çanta edindi/satın aldı ama pahalıya mal oldu.","Custar caro 'pahalıya patlamak'tır.",""],["O que você fez de bom após a aula?","Dersten sonra güzel ne yaptın?","O que você fez? 'Ne yaptın?' geçmiş zaman sorusudur.",""]]]},{"title":"Planlar ve davetler","lessons":[[["Você está livre no sábado à noite?","Cumartesi akşamı müsait misin / boş musun?","Estar livre 'müsait/boş olmak'tır.",""],["Vou fazer uma comemoração simples em casa.","Evde sade bir kutlama yapacağım.","Fazer uma comemoração 'kutlama yapmak'tır.",""],["Você gostaria de aparecer por lá?","Oraya uğramak ister miydin?","Aparecer por lá 'oraya uğramak / gelmek'tir.",""],["Adoraria aceitar, mas já tenho compromisso marcado.","Kabul etmeye bayılırdım ama önceden kararlaştırılmış bir işim var.","Ter compromisso 'işi/bağlayıcı randevusu olmak'tır.",""]],[["Vou me encontrar com meus colegas às dezoito.","Saat on sekizde meslektaşlarımla/arkadaşlarımla buluşacağım.","Encontrar-se com 'biriyle buluşmak'tır.",""],["Talvez assistamos a um filme interessante depois.","Belki sonrasında ilginç bir film izleriz.","Assistir a um filme 'film izlemek'tir.",""],["Posso levar uns petiscos apetitosos se quiser.","İstersen iştah açıcı birkaç atıştırmalık getirebilirim.","Petiscos 'atıştırmalık mezeler'dir.",""],["Combinamos de nos ver em frente ao cinema às sete.","Saat yedide sinemanın önünde görüşmek üzere sözleştik.","Combinar 'sözleşmek / kararlaştırmak'tır.",""]]]}],"B1":[{"title":"İş görüşmesi ve iş hayatı","lessons":[[["Candidatei-me à vaga de assistente comercial na sua firma.","Şirketinizdeki ticari asistanlık pozisyonuna aday oldum / başvurdum.","Candidatar-se a 'bir işe aday olmak/başvurmak'tır.",""],["Exerci funções numa pequena loja durante dois anos inteiros.","Tam iki yıl boyunca küçük bir dükkânda görev icra ettim.","Exercer funções 'görev yürütmek'tir.",""],["Caso me contratem, estarei pronto para começar na segunda-feira.","Beni işe alırlarsa, pazartesi günü başlamaya hazır olacağım.","Contratar 'işe almak / sözleşme yapmak'tır.",""],["Perguntaram-me se eu teria disponibilidade para trabalhar aos sábados.","Bana cumartesi günleri çalışma uygunluğum olup olmadığını sordular.","Disponibilidade 'uygunluk / müsaitlik'tir.",""]],[["Fico no aguardo de notícias suas em breve.","En kısa zamanda sizden haber alma bekleyişindeyim.","Ficar no aguardo iş yazışmalarında kapanış nezaketidir.",""],["Meu supervisor solicitou que eu entregasse o relatório ainda hoje.","Süpervizörüm raporu henüz bugün teslim etmemi rica etti.","Entregar o relatório 'raporu teslim etmek'tir.",""],["O papel acabou, de modo que farei um novo pedido.","Kâğıt bitti, bu yüzden yeni bir sipariş oluşturacağım.","Acabar 'tükenmek / bitmek' fiilidir.",""],["Considero o teletrabalho bem mais vantajoso que o deslocamento diário.","Uzaktan çalışmayı günlük yolculuktan çok daha avantajlı sayıyorum.","O deslocamento 'yol katetme / ulaşım'dır.",""]]]},{"title":"Okul ve eğitim","lessons":[[["Estudo a língua portuguesa desde os doze anos de idade.","On iki yaşından beri Portekizce öğreniyorum.","Desde os doze anos 'on iki yaşından beri'dir.",""],["Nosso professor passou uma quantia enorme de lição ontem.","Öğretmenimiz dün muazzam miktarda ödev verdi.","Passar lição 'ödev vermek'tir.",""],["Se eu obtiver aprovação no exame, entrarei na universidade.","Sınavda başarı elde edersem üniversiteye gireceğim.","Obter aprovação 'onay/geçer not almak'tır.",""],["Ela comunicou que faltou à aula em virtude de problemas de saúde.","Sağlık sorunları sebebiyle derse gelemediğini bildirdi.","Em virtude de '... sebebiyle' resmî ifadesidir.",""]],[["Não consigo definir qual carreira acadêmica devo seguir.","Hangi akademik kariyeri takip etmem gerektiğini belirleyemiyorum.","Definir 'belirlemek/tanımlamak'tır.",""],["A palestra foi tão monótona que quase caí no sono profundo.","Konferans öylesine tekdüzeydi ki neredeyse derin bir uykuya dalacaktım.","Cair no sono 'uykuya dalmak' deyimidir.",""],["Convém revisar os apontamentos antes do início da avaliação formal.","Resmi değerlendirme başlamadan önce notları gözden geçirmek gerekir.","Apontamentos 'tutulan ders notları'dır.",""],["Quem me dera dispor de mais tempo para estudar para as provas finais.","Keşke final sınavlarına çalışmak için elimin altında daha çok vakit olsaydı.","Quem me dera 'keşke / ne olurdu' dileğidir.",""]]]},{"title":"Teknoloji ve internet","lessons":[[["Acabei de baixar um aplicativo inovador para memorizar vocabulário.","Kelime ezberlemek için az önce yenilikçi bir uygulama indirdim.","Baixar um aplicativo 'uygulama indirmek'tir.",""],["Meu aparelho trava sem parar e preciso reiniciá-lo à força.","Cihazım durmadan kilitleniyor ve zorla yeniden başlatmak durumunda kalıyorum.","Travar 'donmak/kilitlenmek' fiilidir.",""],["Em caso de esquecimento da senha, acesse o link de recuperação.","Şifrenin unutulması durumunda kurtarma bağlantısına erişiniz.","O link de recuperação 'kurtarma bağlantısı'dır.",""],["Ele me assegurou que havia desativado todos os avisos sonoros.","Bütün sesli uyarıları kapattığını bana temin etti.","Desativar avisos 'uyarıları kapatmak'tır.",""]],[["Você já efetuou compras através de plataformas de comércio virtual?","Hiç sanal ticaret platformları aracılığıyla alışveriş yaptınız mı?","Comércio virtual 'elektronik ticaret'tir.",""],["Desconfio de portais que demandam dados confidenciais em excesso.","Aşırı derecede gizli veri talep eden portallardan kuşkulanırım.","Desconfiar de 'bir şeyden kuşkulanmak'tır.",""],["As redes sociais são benéficas desde que utilizadas com moderação.","Sosyal ağlar ölçülü kullanıldığı müddetçe faydalıdır.","Desde que + conjuntivo '... olduğu sürece' şartıdır.",""],["A energia elétrica caiu justamente quando eu transmitia um documento vital.","Tam hayati bir belgeyi aktarıyorken elektrik enerjisi kesildi.","Transmitir 'aktarmak/iletmek'tir.",""]]]},{"title":"Fikir bildirme","lessons":[[["Sob a minha ótica, a rede de transportes urbanos deveria ser gratuita.","Benim bakış açıma göre kentsel ulaşım ağı ücretsiz olmalıdır.","Sob a minha ótica 'benim bakış açıma göre' fikir girişidir.",""],["Não subscrevo integralmente a opinião que você acabou de manifestar.","Az önce dile getirdiğin fikre bütünüyle imza atmıyorum / katılmıyorum.","Subscrever 'onaylayıp katılmak'tır.",""],["Por um lado demonstra praticidade, por outro gera custos expressivos.","Bir yandan pratiklik gösteriyor, diğer yandan belirgin maliyetler doğuruyor.","Custos expressivos 'belirgin maliyetler'dir.",""],["Fico com a impressão de que a maioria opta por permanecer resguardada.","Çoğunluğun korunakta / evde kalmayı tercih ettiği izlenimini ediniyorum.","Permanecer resguardado 'korunmuş kalmak'tır.",""]],[["Isso depende intrinsecamente do panorama singular de cada indivíduo.","Bu esasen her bireyin kendine özgü genel görünümüne bağlıdır.","Intrinsecamente 'özü itibarıyla' zarfıdır.",""],["Duvido categoricamente de que a questão se desfeche por vontade própria.","Meselenin kendi kendine sonuca bağlanacağından kesinlikle şüphe ederim.","Desfechar-se 'sonuca bağlanmak'tır.",""],["Tivesse eu de me pronunciar, inclinaria a preferência pela segunda alternativa.","Bir görüş belirtmek durumunda kalsaydım, tercihi ikinci alternatife kaydırırdım.","Inclinar a preferência 'tercihini kaydırmak'tır.",""],["É incontestável que o avanço tecnológico reconfigurou os costumes sociais.","Teknolojik ilerlemenin toplumsal alışkanlıkları yeniden yapılandırdığı tartışmasızdır.","Incontestável 'itiraz edilemez/tartışmasız'dır.",""]]]},{"title":"Deneyimler ve hatıralar","lessons":[[["Aquele verão vivido em Coimbra foi o período mais marcante da juventude.","Coimbra'da yaşanan o yaz gençliğin en iz bırakan dönemi oldu.","Marcante 'iz bırakan / unutulmaz' sıfatıdır.",""],["Jamais se apagará da lembrança o instante em que contemplei as ondas.","Dalgaları seyrettiğim o an hatıradan asla silinmeyecektir.","Contemplar 'hayranlıkla seyretmek'tir.",""],["Costumávamos permanecer na varanda a prosear sem pressa de encerrar.","Balkonda bitirme telaşı olmaksızın sohbet edip durmayı alışkanlık edinmiştik.","Prosear 'tatlı tatlı sohbet etmek'tir.",""],["Essa vivência formativa ensinou-me a dar apreço à simplicidade rotineira.","Bu eğitici hayat deneyimi bana rutin sadeliğe değer vermeyi öğretti.","Dar apreço 'değer vermek/takdir etmek'tir.",""]],[["Guardo com terna saudade as crônicas que o meu avô costumava narrar.","Dedemin anlatmayı alışkanlık edindiği hikâyeleri şefkatli bir hasretle saklıyorum.","Saudade Portekizcede 'hasret ve özlem'in eşsiz sözcüğüdür.",""],["Aquele evento representou o divisor de águas na formulação das metas.","O hadise hedeflerin belirlenmesinde bir dönüm noktasını temsil etti.","O divisor de águas 'dönüm noktası' deyimidir.",""],["A despeito das adversidades severas, logramos superar os reveses.","Ağır tersliklere rağmen aksiliklerin üstesinden gelmeyi başardık.","A despeito de '...-e rağmen' edatıdır.",""],["Olhando retrospectivamente, constato a magnitude da sorte que desfrutei.","Geriye dönük baktığımda, sahip olduğum / tadını çıkardığım şansın büyüklüğünü tespit ediyorum.","Desfrutar de 'tadını çıkarmak / faydalanmak'tır.",""]]]}],"B2":[{"title":"Haberler ve toplum","lessons":[[["O poder executivo promulgou medidas enérgicas com o fito de conter a inflação.","Yürütme erki enflasyonu dizginleme amacıyla enerjik tedbirler yayımladı.","Com o fito de 'amacıyla' yüksek resmî ifadedir.",""],["As passeatas cívicas pacíficas alastraram-se pelas capitais estaduais.","Barışçıl sivil yürüyüşler eyalet başkentlerine yayıldı.","Alastrar-se 'hızla yayılmak' dönüşlü fiilidir.",""],["Pesquisadores renomados alertam sobre os perigos da desinformação massiva.","Tanınmış araştırmacılar kitlesel dezenformasyonun tehlikeleri konusunda uyarıyor.","Renomado 'tanınmış / saygın' sıfatıdır.",""],["O índice de desocupação apresentou retração sensível no levantamento trimestral.","İşsizlik endeksi üç aylık araştırmada hissedilir bir gerileme sergiledi.","Retração 'daralma / gerileme' iktisat terimidir.",""]],[["Assegurar equidade no acesso ao saber formal erige-se como obrigação basilar.","Örgün bilgiye erişimde hakkaniyeti güvenceye almak temel bir yükümlülük olarak yükselir.","Obrigação basilar 'temel yükümlülük'tür.",""],["A controvérsia em torno da habitação popular prossegue vívida no parlamento.","Halk konutları etrafındaki tartışma parlamentoda canlı şekilde sürmektedir.","Habitação popular 'sosyal halk konutu'dur.",""],["Entidades do voluntariado cumprem incumbência fulcral no fortalecimento comunitário.","Gönüllülük kuruluşları toplumsal güçlenmede can alıcı bir vazife yerine getiriyor.","Incumbência fulcral 'merkezi / can alıcı vazife'dir.",""],["Torna-se imperativo estreitar laços colaborativos entre academia e corporações.","Akademi ile şirketler arasındaki iş birliği bağlarını sıkılaştırmak zorunlu hâle geliyor.","Estreitar laços 'bağları sıkılaştırmak'tır.",""]]]},{"title":"Çevre ve sürdürülebilirlik","lessons":[[["A crise climática antrópica compromete a resiliência dos biomas marítimos.","İnsan kaynaklı iklim krizi deniz biyomlarının dayanıklılığını tehlikeye atıyor.","Comprometer 'tehlikeye atmak'tır.",""],["Urge erradicar o uso desmedido de descartáveis plásticos na cadeia produtiva.","Üretim zincirinde tek kullanımlık plastiklerin ölçüsüz kullanımını kökünden kazımak acildir.","Erradicar 'kökünü kazımak' fiilidir.",""],["O aporte financeiro direcionado a matrizes limpas expandiu-se expressivamente.","Temiz enerji kaynaklarına yönlendirilen mali katkı belirgin biçimde genişledi.","Matrizes limpas 'temiz enerji kaynakları'dır.",""],["Reter áreas florestais preservadas é indispensável para a fixação de carbono.","Korunan orman alanlarını muhafaza etmek karbonun tutulması için vazgeçilmezdir.","Fixação de carbono 'karbon tutumu'dur.",""]],[["A consciência ecológica reflete-se primordialmente nas escolhas de compra cotidianas.","Ekolojik bilinç öncelikle gündelik satın alma tercihlerinde yansır.","Primordialmente 'her şeyden önce / öncelikle'dir.",""],["A escassez hídrica emerge como um dos maiores entraves deste século.","Su kıtlığı bu yüzyılın en büyük engellerinden biri olarak belirmektedir.","O entrave 'ayak bağı / engel'dir.",""],["Metrópoles pioneiras priorizam frotas de transporte público descarbonizado.","Öncü metropoller karbonsuzlaştırılmış toplu taşıma filolarına öncelik tanıyor.","Descarbonizado 'karbonsuzlaştırılmış'tır.",""],["Zelar pela integridade da biosfera traduz-se num compromisso com a posteridade.","Biyosferin bütünlüğüne göz kulak olmak gelecek nesillere yönelik bir taahhüt anlamına gelir.","Zelar por 'göz kulak olmak/korumak'tır.",""]]]},{"title":"Tartışma ve ikna","lessons":[[["Os indicativos coligidos sustentam robustamente o postulado epistemológico inicial.","Derlenen göstergeler başlangıçtaki epistemolojik kabulü sağlam biçimde desteklemektedir.","Sustentar robustamente 'sağlamca desteklemek'tir.",""],["Não se pode menosprezar a correlação direta manifestada entre ambas as variáveis.","Her iki değişken arasında kendini gösteren doğrudan korelasyon küçümsenemez.","Menosprezar 'hafife almak/küçümsemek'tir.",""],["Conquanto entenda a sua tese, pondero que você negligencia uma variável fulcral.","Tezini anlamakla birlikte, can alıcı bir değişkeni ihmal ettiğini düşünüyorum.","Conquanto + conjuntivo 'her ne kadar ...-se de' bağlacıdır.",""],["Os testemunhos arrolados no processo soam tênues perante uma análise desapaixonada.","Süreçte kayda geçirilen tanıklıklar tarafsız bir analiz karşısında zayıf kalmaktadır.","Desapaixonado 'tarafsız / serinkanlı'dır.",""]],[["Permita-me refutar essa premissa por meio de um caso empírico elucidativo.","Açıklayıcı ampirik bir vaka yoluyla bu öncülü çürütmeme izin veriniz.","Refutar uma premissa 'öncülü çürütmek'tir.",""],["Cabe sopesar detidamente as repercussões favoráveis e os desdobramentos adversos.","Lehteki yankıları ve aleyhteki gelişmeleri etraflıca tartmak gerekir.","Desdobramentos 'ardıl gelişmeler'dir.",""],["Obter uma concordância sólida demandará concessões mútuas de parte a parte.","Sağlam bir uzlaşı elde etmek taraflarca karşılıklı tavizler talep edecektir.","Concessões mútuas 'karşılıklı tavizler'dir.",""],["Em última análise, a iniciativa vislumbrada supera com folga os riscos implícitos.","Son tahlilde, tasavvur edilen girişim örtük riskleri rahatlıkla aşmaktadır.","Em última análise 'son tahlilde / neticede'dir.",""]]]},{"title":"Sağlıklı yaşam ve ruh hâli","lessons":[[["Preservar a sintonia equilibrada entre obrigações de ofício e lazer é capital.","İş yükümlülükleri ile serbest zaman arasındaki dengeli uyumu korumak hayati derecede mühimdir.","De ofício 'mesleki / işe dair'dir.",""],["A atividade cardiovascular contínua mitiga a incidência de picos de cortisol.","Sürekli kardiyovasküler aktivite kortizol zirvelerinin ortaya çıkışını hafifletir.","Mitigar 'hafifletmek / dindirmek'tir.",""],["A privação intermitente de repouso restaurador corrói a lucidez e a estabilidade emocional.","Onarıcı dinlenmenin aralıklı yoksunluğu berraklığı ve duygusal dengeyi kemirir.","Privação 'yoksunluk'tur.",""],["Técnicas de presença atenta auxiliam eficazmente no abrandamento de crises agudas.","Bilinçli mevcudiyet teknikleri akut krizlerin yumuşatılmasında etkili şekilde yardım eder.","Abrandamento 'yumuşatma/hafifletme'dir.",""]],[["O aporte nutricional diversificado resguarda os tecidos contra desgastes prematuros.","Çeşitlendirilmiş besinsel katkı dokuları erken yıpranmalara karşı korur.","Resguardar 'korumak/kollamak'tır.",""],["Desconectar-se categoricamente nas folgas revigora o tônus mental enfraquecido.","İzin günlerinde kesin biçimde bağları koparmak zayıflamış zihinsel tonusu canlandırır.","Revigorar 'canlandırmak' fiilidir.",""],["Subestimar as repercussões somáticas decorrentes da aflição psicológica é um equívoco.","Psikolojik sıkıntıdan kaynaklanan bedensel yankıları hafife almak bir yanılgıdır.","O equívoco 'yanılgı / hata'dır.",""],["Dedicar-se a manifestações de arte engendra autoeficácia e plenitude perene.","Sanat ifadelerine vakit ayırmak öz yeterlilik ve kalıcı bir doyum doğurur.","Engendrar 'doğurmak / meydana getirmek'tir.",""]]]},{"title":"Kariyer ve toplantılar","lessons":[[["Iniciemos os trabalhos da sessão perpassando a pauta previamente delineada.","Önceden ana hatları çizilen gündemi gözden geçirerek oturumun çalışmalarına başlayalım.","A pauta toplantılarda 'gündem listesi'dir.",""],["Agradeço o ensejo de submeter à vossa apreciação nosso plano de modernização.","Modernizasyon planımızı takdirlerinize sunma fırsatı için teşekkür ederim.","O ensejo 'uygun fırsat / vesile'dir.",""],["Precisamos aprimorar os trâmites vigentes para atender aos prazos estipulados.","Belirlenen teslim sürelerine yanıt vermek için yürürlükteki formaliteleri yetkinleştirmeliyiz.","Os trâmites 'resmî usuller/formaliteler'dir.",""],["Permaneço à inteira disposição para prestar quaisquer esclarecimentos suplementares.","Her türlü ek açıklamayı sunmak üzere tamamen hizmetinizde kalıyorum.","Prestar esclarecimentos 'açıklamalar sunmak'tır.",""]],[["A liderança autêntica consubstancia-se no incentivo irrestrito ao talento coletivo.","Sahici liderlik kolektif yeteneğe sınırsız teşvikte somutlaşır.","Consubstanciar-se 'somutlaşmak / vücut bulmak'tır.",""],["Suplantamos com êxito os balizadores operacionais estipulados pela administração.","Yönetim tarafından belirlenen operasyonel kıstasları başarıyla geride bıraktık.","Suplantar 'aşmak / geride bırakmak'tır.",""],["A flexibilidade diante de contingências adversas traduz-se em diferencial competitivo.","Ters rastlantılar karşısında esneklik rekabetçi bir fark yaratmaya dönüşür.","Diferencial competitivo 'rekabet avantajı'dır.",""],["Convoquemos um alinhamento pontual com a finalidade de mapear os ganhos parciais.","Kısmi kazanımların haritasını çıkarmak amacıyla dakik bir uyum toplantısı düzenleyelim.","O alinhamento 'eşgüdüm / uyum toplantısı'dır.",""]]]}],"C1":[{"title":"Soyut kavramlar ve eleştirel düşünce","lessons":[[["O postulado da verdade inequívoca encontra-se sob constante crivo na contemporaneidade.","Tartışmasız hakikat kabulü çağdaş dönemde sürekli elekten geçirilme altındadır.","Estar sob o crivo 'elekten geçirilmek / sıkıca sınanmak'tır.",""],["Cumpre destrinçar a causalidade genuína da mera sincronicidade acidental.","Gerçek nedenselliği kuru tesadüfi eşzamanlılıktan ayıklayıp çözmek gerekir.","Destrinçar 'didikleyip ayıklamak / çözmek'tir.",""],["A complexidade ética desvelada extrapola os limites estritos da hermenêutica jurídica.","Açığa çıkarılan ahlaki karmaşıklık hukuki yorumbilgisinin dar sınırlarını aşar.","Desvelar 'örtüsünü kaldırmak / açığa çıkarmak'tır.",""],["Desconstruir os vieses enraizados é prerrequisito para alcançar a emancipação intelectual.","Kök salmış önyargıları yapıbozuma uğratmak entelektüel özgürleşmeye erişmek için ön koşuldur.","A emancipação 'özgürleşme' terimidir.",""]],[["A polissemia constitutiva da metáfora poética fomenta horizontes plurais de sentido.","Şiirsel metaforun kurucu çokanlamlılığı çoğul anlam ufuklarını besler.","A polissemia 'çokanlamlılık' dilbilim terimidir.",""],["A tessitura identitária recusa o estatismo, tecendo-se no atrito constante com a alteridade.","Kimlik dokusu durağanlığı reddeder, ötekilik ile kesintisiz sürtüşmede dokunur.","A alteridade felsefede 'ötekilik' kavramıdır.",""],["A probidade investigativa não deve ser confundida com a adesão cega a cânones pétreos.","Araştırmacı dürüstlüğü taşlaşmış kurallara körü körüne bağlılıkla karıştırılmamalıdır.","A probidade 'şüphe götürmez dürüstlük'tür.",""],["Pensar criticamente postula o desmantelamento audaz de axiomas sacramentados pelo hábito.","Eleştirel düşünmek alışkanlıkla kutsanmış aksiyomların cesaretle parçalanmasını varsayar.","Sacramentado 'kutsanmış/dokunulmaz kılınmış'tır.",""]]]},{"title":"Akademik ve resmi yazışma","lessons":[[["O presente ensaio persegue o desígnio de esmiuçar as inflexões socioeconômicas em pauta.","Bu deneme gündemdeki sosyoekonomik bükülmeleri kılcal damarlarına kadar inceleme niyetini güder.","Esmiuçar 'en ince ayrıntısına kadar incelemek'tir.",""],["Sob o prisma dos dados apurados, impõe-se a reavaliação dos dogmas doutrinários vigentes.","Ortaya çıkarılan veriler prizmasından bakıldığında, yürürlükteki doktrinel dogmaların yeniden değerlendirilmesi zorunlu hâle gelir.","Sob o prisma de '... prizmasından'dır.",""],["O acervo estatístico catalogado corrobora a consistência lógica da modelagem proposta.","Kataloglanan istatistiki külliyat önerilen modellemenin mantıksal tutarlılığını doğrular.","Corroborar 'teyit edip güçlendirmek'tir.",""],["Ressalve-se que as inferências não comportam extrapolação irrestrita a outros cenários.","Çıkarımların başka senaryolara sınırsızca genelleme kaldırmadığı özellikle belirtilmelidir.","Ressalvar 'çekince koymak / şerh düşmek'tir.",""]],[["Em consonância com as prescrições regimentais, defere-se o pleito outrora submetido.","Tüzük hükümleri doğrultusunda, daha önce sunulmuş olan talep onaylanmıştır / kabul edilmiştir.","Deferir 'dilekçeyi/talebi kabul etmek'tir.",""],["Permanece pendente de chancela pelo colegiado deliberativo o ressarcimento pleiteado.","Talep edilen tazminatın ödenmesi karar verici kurul tarafından mühürlenmeye/onaylanmaya muhtaç kalmaktadır.","A chancela 'resmî mühür/onay'dır.",""],["O articulista rebate com maestria singular as ilações ventiladas pelos contestadores.","Yazar itirazcılar tarafından ortaya atılan çıkarımları eşsiz bir ustalıkla çürütmektedir.","Ventilar 'ortaya atmak / havalandırmak'tır.",""],["Aproveito a oportunidade para renovar a Vossa Excelência meus protestos de elevada estima.","Ekselanslarına yüksek saygılarımın teminatını yenilemek için bu fırsattan istifade ederim.","Protestos de elevada estima yüksek diplomatik veda kalıbıdır.",""]]]},{"title":"Kültür, sanat ve medya","lessons":[[["A mostra retrospectiva descortina ângulos insuspeitados da trajetória do criador.","Retrospektif sergi yaratıcının sanat güzergâhının umulmadık açılarını gözler önüne seriyor.","Descortinar 'perdesini açıp gözler önüne sermek'tir.",""],["A cinematografia justapõe com maestria a crônica social crua e o lirismo contemplativo.","Sinematografi çiğ toplumsal vakanüvislik ile tefekküre dayalı lirizmi ustalıkla yan yana koyuyor.","Justapor 'yan yana getirmek'tir.",""],["A proliferação dos canais virtuais reconfigurou a circulação das manifestações artísticas.","Sanal kanalların çoğalması sanatsal tezahürlerin dolaşımını yeniden biçimlendirdi.","Proliferação 'hızlı çoğalma/yayılma'dır.",""],["A intervenção estética confronta deliberadamente o conformismo dominante de seu meio.","Estetik müdahale kendi çevresinin hâkim konformizmine kasten karşı çıkmaktadır.","O conformismo 'uyumculuk/kurallara boyun eğiş'tir.",""]],[["O legado etnográfico arrisca dissipar-se caso não haja salvaguarda patrimonial vigorosa.","Güçlü bir koruma olmaksızın etnografik mirasın dağılıp yok olma riski mevcuttur.","Dissipar-se 'dağılıp yok olmak'tır.",""],["A dramaturgia de vanguarda ergue-se como libelo implacável contra o torpor burguês.","Öncü oyun yazarlığı burjuva uyuşukluğuna karşı amansız bir iddianame olarak yükselir.","O libelo 'iddianame / yeren metin'dir.",""],["A crítica especializada consagrou a inventividade rítmica da obra em prosa poética.","Uzman eleştirmenler şiirsel düzyazı eserindeki ritmik yaratıcılığı övgüyle taçlandırdı.","Consagrar 'taçlandırmak/kutsamak'tır.",""],["Transpor versos de idioma alheio exige captar a cadência secreta que subjaz ao texto.","Yabancı dilin dizelerini aktarmak metnin altında yatan gizli ahengi yakalamayı zorunlu kılar.","Subjazer 'altında yatmak/gizlenmek'tir.",""]]]},{"title":"Diplomasi ve nezaket","lessons":[[["As nações signatárias reafirmaram o voto inabalável pela conciliação harmônica dos litígios.","İmza sahibi uluslar uyuşmazlıkların ahenkli uzlaşması yönündeki sarsılmaz ahitlerini yinelediler.","Conciliação dos litígios 'ihtilafların sulhu'dur.",""],["Digne-se aceitar as condolências mais profundas em nome do corpo representativo.","Temsilci heyet adına en derin taziyeleri lütfedip kabul buyurunuz.","Digne-se aceitar 'kabul buyurunuz' protokol dilidir.",""],["Nutrimos o firme prognóstico de que as tratativas culminem num tratado equânime.","Görüşmelerin hakkaniyetli bir antlaşmayla zirveye ulaşacağına dair sağlam bir öngörü besliyoruz.","Tratado equânime 'hakkaniyetli antlaşma'dır.",""],["Reitera-se a conclamação à serenidade para esconjurar a deflagração de hostilidades.","Düşmanlıkların patlak vermesini defetmek için sükûnete yapılan çağrı yinelenmektedir.","Esconjurar 'büyüyü bozar gibi defetmek'tir.",""]],[["Seria um privilégio inestimável contarmos com vossa nobre deferência no simpósio.","Sempozyumda asil nezaketinizle aramızda bulunmanız bizim için paha biçilmez bir ayrıcalık olurdu.","Vossa nobre deferência yüksek saygı ifadesidir.",""],["É ocioso sublinhar que todo dissenso será dirimido pelos canais protocolares habituais.","Bütün görüş ayrılıklarının mutat protokol kanallarıyla çözüme kavuşturulacağını vurgulamak beyhudedir.","Dirimir dissensos 'uyuşmazlıkları gidermek'tir.",""],["Queremos consignar sincera homenagem pela fidalguia com que fomos acolhidos.","Ağırlandığımız centilmenlik ve asalet için samimi saygımızı kayda geçirmek istiyoruz.","A fidalguia 'asil misafirperverlik'tir.",""],["Formulamos votos solenes de continuada fraternidade e ventura para vosso povo.","Halkınız için süregelen kardeşlik ve kutlu talih yönünde resmî dileklerde bulunuyoruz.","A ventura 'kutlu talih / saadet'tir.",""]]]}],"C2":[{"title":"Deyimler ve mecazlar","lessons":[[["Não procure chifre em cabeça de cavalo quando a evidência dos fatos é límpida.","Olguların kanıtı berrakken atta boynuz arama (öküzün altında buzağı arama).","Procurar chifre em cabeça de cavalo 'olmayacak yerde kusur/zorluk aramak' deyimidir.",""],["Acertou na mosca com seu prognóstico certeiro acerca dos desdobramentos da crise.","Krizin ardıl gelişmelerine ilişkin isabetli öngörüsüyle tam sinekten vurdu (tam on ikiden vurdu).","Acertar na mosca 'tam isabet kaydetmek'tir.",""],["Há caroço nesse angu; a facilidade excessiva do trato suscita legítima suspeição.","Bu mısır lapasında çekirdek var (bu işte bit yeniği var); anlaşmanın aşırı kolaylığı haklı şüphe uyandırıyor.","Ter caroço nesse angu 'işte bir hile/bit yeniği olmak'tır.",""],["Ficou dourando a pílula para mascarar a gravidade da decisão que nos afetaria a todos.","Hepimizi etkileyecek olan kararın ciddiyetini maskelemek için hapı yaldızlayıp durdu (kötü haberi süsledi).","Dourar a pílula 'kötü durumu süsleyerek sunmak'tır.",""]],[["A restauração integral do palacete histórico custou os olhos da cara aos herdeiros.","Tarihi köşkün baştan sona restorasyonu mirasçılara yüzün gözlerine (ateş pahasına) mal oldu.","Custar os olhos da cara 'ateş pahası olmak'tır.",""],["Engolir sapos tornou-se o preço inevitável para salvaguardar a estabilidade institucional.","Kurumsal istikrarı korumak için kurbağaları yutmak (aşağılanmalara katlanmak) kaçınılmaz bedel oldu.","Engolir sapos 'ağır sözlere/haksızlıklara dişini sıkıp katlanmak'tır.",""],["Levaram gato por lebre ao aceitarem uma cópia grosseira no lugar do original autêntico.","Otantik orijinalin yerine kaba bir kopyayı kabul ederek tavşan yerine kedi aldılar (aldatıldılar).","Comprar gato por lebre 'aldatılıp taklidini almak'tır.",""],["Seus veementes clamores caíram no deserto da indiferença dos mandatários.","Onun hararetli haykırışları yetkililerin ilgisizlik çölüne düştü (havada kaldı).","Cair no deserto 'yankısız kalmak / kulak ardı edilmek'tir.",""]]]},{"title":"İnce anlam farkları","lessons":[[["Vigora um abismo ténue entre a circunspecção sensata e a cobardia pusilânime.","Sağduyulu temkinlilik ile tabansız korkaklık arasında ince bir uçurum hüküm sürer.","A circunspecção 'ihtiyat / etraflıca düşünme'dir.",""],["A resignação letárgica em nada se assemelha à aceitação lúcida das contingências.","Uyuşuk boyun eğiş rastlantıların berrak kabulüne hiçbir bakımdan benzemez.","A resignação letárgica 'uyuşuk teslimiyet'tir.",""],["Não emitiu queixa audível, donde decorre que o seu mutismo soou por demais expressivo.","Duyulur bir yakınma çıkarmadı, bundan ötürüdür ki suskunluğu fazlasıyla manidar çınladı.","O mutismo 'suskunluk / dilini tutma'dır.",""],["Mais compungido do que encolerizado, ele testemunhou o desenlace da desavença.","Öfkelenmiş olmaktan ziyade vicdan azabı duymuş olarak anlaşmazlığın sonlanışına tanıklık etti.","Compungido 'içi burkulmuş / üzüntülü' sıfatıdır.",""]],[["A benesse ostensiva ocultava ardilosamente um laço concebido para enredar os incautos.","Görünürdeki lütuf safdilleri tuzağa düşürmek için tasarlanmış bir kemendi kurnazca gizliyordu.","A benesse 'bağış/lütuf', ardiloso 'kurnaz'dır.",""],["Preferiria mil vezes que me desiludisses de chofre a manteres-me em vã incerteza.","Beni nafile bir belirsizlikte tutmandansa beni aniden hayal kırıklığına uğratmanı bin kez yeğlerdim.","De chofre 'ansızın / palas pandıras' zarfıdır.",""],["Fossem quais fossem as reservas cogitadas, capitulou diante da evidência cristalina.","Akla getirilen çekinceler her ne olursa olsun, billur gibi kanıt karşısında teslim oldu.","Fossem quais fossem 'her ne olursa olsun' conjuntivo yapısıdır.",""],["A cáustica ironia que manejava brotava de uma clarividência melancólica irreprimível.","Kullandığı iğneleyici kinaye bastırılamaz melankolik bir basiretten fışkırıyordu.","A clarividência 'durugörü / açık basiret'tir.",""]]]},{"title":"Edebî ve yüksek üslup","lessons":[[["Pelo beco penumbroso esvaía-se o gemido dum violino, plangente e lancinante.","Yarı aydınlık dar sokaktan bir kemanın iniltisi süzülüyordu, hüzünle çınlayan ve yürek delen.","Plangente 'hüzünlü çınlayan' edebi sıfattır.",""],["Mal divisava ela que aquela epístola lacrada transtornaria o rumo de seus passos.","O mühürlü mektubun adımlarının rotasını altüst edeceğini o pek de seçemiyordu.","A epístola 'mektup / risale' yüksek sözcüğüdür.",""],["O pélago jazia imperturbável sob uma abóbada cor de chumbo oxidado.","Uçsuz deniz oksitlenmiş kurşun rengi kubbenin altında sarsılmazca yatıyordu.","O pélago 'açık deniz / enginlik' edebi ismidir.",""],["Tão imponente era o silêncio que o roçar dos nossos passos parecia profanação sacrílega.","Sessizlik öylesine heybetliydi ki adımlarımızın sürtünüşü günahkâr bir kutsala saygısızlık gibi görünüyordu.","O roçar 'sürtünüş/hışırtı'dır.",""]],[["Não são os possuidores de força hercúlea que perduram, mas os dotados de maleabilidade.","Kalıcı olanlar Herkülvari güce sahip olanlar değil, biçimlenebilirlik bağışlanmış olanlardır.","Força hercúlea 'muazzam güç' mecazıdır.",""],["Sorver copiosamente as letras é trilhar miríades de vidas; grafar, eternizá-las no éter.","Harfleri bolca yudumlamak sayısız hayatı arşınlamaktır; yazmak ise onları esirde ölümsüzleştirmektir.","Trilhar 'yol tepmek / arşınlamak'tır.",""],["Traga o porvir as borrascas que trouxer, ostentaremos incólume a marca deste chão.","Gelecek hangi fırtınaları getirirse getirsin bu toprağın damgasını hasarsızca sergileyeceğiz.","Incólume 'yara almamış / salim' sıfatıdır.",""],["Não transcorre poente sem que rememore compenetrado a aldeia onde abri os olhos.","Gözlerimi açtığım köyü tefekküre dalarak anmadığım tek bir gün batımı bile akıp geçmiyor.","Compenetrado 'kendini bütünüyle vererek'tir.",""]]]},{"title":"Ekonomi, hukuk ve bilim dili","lessons":[[["A corrosão inflacionária depauperou o poder de compra, empurrando famílias para o limiar.","Enflasyon aşınması alım gücünü fakirleştirerek aileleri eşiğe doğru itti.","Depauperar 'fakirleştirmek/tüketmek' iktisat terimidir.",""],["A procura por imóveis sobrepujou a oferta, inflacionando as avaliações no perímetro.","Mülk talebi arzı aşıp geçti ve çevre hattındaki değerlemeleri şişirdi.","Sobrepujar 'aşmak / üstün gelmek'tir.",""],["Especialistas asseveram que uma retração prolongada infligirá danos estruturais ao mercado.","Uzmanlar uzun süreli bir daralmanın piyasaya yapısal hasarlar vuracağını kuvvetle iddia ediyorlar.","Asseverar 'kesinlikle iddia etmek'tir.",""],["Se a autoridade monetária majorar os juros básicos, a captação de recursos encarecerá.","Parasal otorite gösterge faizleri artıracak olursa kaynak temini pahalılaşacaktır.","Majorar 'fiyat/faiz artırmak' terimidir.",""]],[["O indiciado restou absolvido por carência probatória, cabendo todavia apelação em grau superior.","Şüpheli delil yoksunluğu sebebiyle beraat etti; bununla birlikte bir üst derecede istinaf kabildir.","Carência probatória 'delil yokluğu' ceza usulüdür.",""],["O instrumento pactuado reputar-se-á eivado de nulidade se qualquer parte descurar de suas cláusulas.","Herhangi bir taraf maddelerini savsaklarsa kararlaştırılan senet hükümsüzlükle sakatlanmış sayılacaktır.","Eivado de nulidade 'hükümsüzlükle sakat'tır.",""],["Malgrado a premissa soe plausível, carece ainda de escrutínio rigoroso em meio empírico.","Varsayım akla yatkın tınlasa da ampirik ortamda henüz sıkı bir incelemeye muhtaçtır.","Carecer de '...-e muhtaç olmak'tır.",""],["As evidências tabuladas evidenciam correlação com significância que justifica aprofundamento.","Tablolaştırılan deliller derinleştirmeyi haklı kılan anlamlılıkta bir korelasyonu kanıtlamaktadır.","Com significância 'istatistiki anlamlılıkta'dır.",""]]]}],"G":[{"title":"Selamlaşma ve nezaket","lessons":[[["Com licença, o senhor poderia me prestar auxílio?","Affedersiniz efendim, bana yardım lütfedebilir misiniz?","Prestar auxílio 'yardım etmek' nazik ifadesidir.",""],["Agradeço imensamente por todo o apoio prestado.","Gösterilen tüm destek için son derece teşekkür ederim.","Agradeço imensamente 'sonsuz teşekkürlerimi sunarım'dır.",""],["Não há de quê, disponha sempre que precisar.","Rica ederim, ne zaman gerekirse buyurunuz.","Não há de quê 'rica ederim' demektir.",""],["Peço imensas desculpas, mas não compreendo.","Çok özür dilerim ama anlamıyorum.","Peço desculpas 'özür diliyorum'dur.",""]],[["Poderia pronunciar com mais calma, por obséquio?","Lütfen daha sakin / yavaş telaffuz edebilir misiniz?","Por obséquio 'lütfen / rica etsem' yüksek nezaketidir.",""],["Como disse? Teria a bondade de repetir?","Nasıl dediniz? Tekrar etme iyiliğinde bulunur muydunuz?","Teria a bondade de '... iyiliğinde bulunur muydunuz'dur.",""],["O senhor domina o idioma inglês, por casualidade?","Acaba tesadüfen İngilizce diline hâkim misiniz?","Por casualidade 'tesadüfen' demektir.",""],["Como tem passado os seus dias ultimamente?","Son zamanlarda günleriniz nasıl geçiyor / nasılsınız?","Como tem passado? 'Nasıl geçiyor / nasılsınız?' sorusudur.",""]]]},{"title":"Havalimanında","lessons":[[["Apresente o seu passaporte válido, por gentileza.","Geçerli pasaportunuzu gösteriniz lütfen.","Por gentileza 'lütfen / nezaketle' kibar sözüdür.",""],["Qual a finalidade primordial da sua estada?","Kalışınızın birincil gayesi nedir?","A finalidade 'gaye / amaç'tır.",""],["Venho exclusivamente a passeio turístico.","Buraya sırf turistik gezi amacıyla geliyorum.","A passeio 'gezi/tatil amacıyla'dır.",""],["Por quanto tempo planeja permanecer no território?","Ülkede ne kadar süre kalmayı planlıyorsunuz?","Permanecer 'ikamet etmek / kalmak'tır.",""]],[["Prefere assento junto à janela ou no corredor?","Pencere kenarında mı koridorda mı koltuk tercih edersiniz?","Junto à janela 'pencere kenarında'dır.",""],["Traz consigo artigos tributáveis a declarar à alfândega?","Gümrüğe beyan edilecek vergiye tabi eşya taşıyor musunuz?","Tributável 'vergilendirilebilir'dir.",""],["Onde se localiza o portão de embarque número doze?","On iki numaralı biniş kapısı nerede yer almaktadır?","O portão de embarque havalimanı biniş kapısıdır (gate).",""],["Onde se procede à retirada das malas despachadas?","Uçağa verilen valizlerin teslim alınması nerede gerçekleşiyor?","A retirada das malas 'bavulları alma'dır.",""]]]},{"title":"Taksi ve toplu taşıma","lessons":[[["Para o aeroporto internacional, com celeridade.","Uluslararası havalimanına lütfen, seri bir şekilde.","Com celeridade 'çabuklukla / süratle'dir.",""],["Qual o valor estimado para este trajeto?","Bu güzergâh için tahmini bedel nedir?","O trajeto 'güzergâh/yol'dur.",""],["Poderia acionar o taxímetro oficial, por favor?","Resmî taksimetreyi çalıştırabilir misiniz lütfen?","Acionar o taxímetro 'taksimetreyi açmak'tır.",""],["Pode guardar o troco consigo, muito obrigado.","Para üstü sizde kalabilir, çok teşekkürler.","O troco 'para üstü' demektir.",""]],[["Um bilhete simples com destino ao centro urbano, por favor.","Kent merkezine tek yön bir bilet lütfen.","Com destino a '... istikametine'dir.",""],["De qual cais tem partida o comboio pretendido?","İstenen tren hangi perondan kalkış yapmaktadır?","O cais peron/rıhtımdır.",""],["Este coletivo atende aos bairros da zona histórica?","Bu belediye otobüsü tarihi bölgenin mahallelerine gidiyor mu?","O coletivo 'toplu taşıma otobüsü'dür.",""],["Teria o préstimo de me avisar na minha paragem?","Durağımda bana haber verme lütfunu gösterir miydiniz?","A paragem 'durak'tır.",""]]]},{"title":"Otele giriş","lessons":[[["Consta em sistema uma reserva sob o meu registo.","Sistemde kaydım altında bir rezervasyon görünmektedir.","Constar 'kayıtlı bulunmak'tır.",""],["Em nome de que titular fora lavrada a estada?","Konaklama hangi hak sahibi adına tescil edilmişti?","O titular 'hak sahibi / isim'dir.",""],["Aqui entrego o seu cartão de acesso aos aposentos.","İşte odalarınıza giriş erişim kartınızı teslim ediyorum.","Os aposentos otelde 'oda/daire'dir.",""],["A primeira refeição do dia é servida das sete às dez.","Günün ilk öğünü (kahvaltı) saat yediden ona kadar servis edilir.","A refeição 'öğün' demektir.",""]],[["Haveria viabilidade para um prolongamento de saída?","Çıkışın uzatılması için bir imkân olur muydu?","O prolongamento 'uzatma'dır.",""],["O climatizador do aposento não gera refrigeração.","Odanın kliması soğutma üretmiyor.","Refrigeração 'soğutma'dır.",""],["Seria possível fornecer jogos suplementares de toalhas?","Ek havlu takımları temin etmek mümkün olur muydu?","Jogos de toalhas 'havlu takımları'dır.",""],["Qual o limite horário para a liberação definitiva do quarto?","Odanın kesin boşaltılması için son saat sınırı nedir?","A liberação do quarto 'odanın boşaltılması'dır.",""]]]},{"title":"Restoranda sipariş","lessons":[[["Apreciaríamos uma mesa sossegada para dois comensais.","İki yemek yiyen kişi için sakin bir masa takdir ederdik / rica ederdik.","Comensal 'sofrada yemek yiyen kimse'dir.",""],["Seria concedido examinar o elenco de opções gastronômicas?","Gastronomik seçenekler listesini incelemeye izin verilir miydi?","O elenco de opções 'seçenekler listesi'dir.",""],["Minha escolha recairá sobre o peixe fresco grelhado.","Seçimim taze ızgara balığın üzerine düşecek / onu seçeceğim.","Peixe grelhado 'ızgara balık'tır.",""],["Poderia providenciar o encerramento da despesa?","Hesabın kapatılmasını sağlayabilir misiniz?","A despesa 'harcama / hesap'tır.",""]],[["Os distintos clientes estão aptos a transmitir os pedidos?","Değerli müşteriler siparişleri iletmeye hazır mıdırlar?","Apto 'hazır / yetkin' sıfatıdır.",""],["Preferem água sem gás filtrada ou mineral gasosa?","Filtre edilmiş gazsız su mu yoksa madensuyu mu tercih edersiniz?","Água sem gás 'durgun su'dur.",""],["Esta preparação culinária contempla derivados de nozes?","Bu mutfak hazırlığı ceviz türevleri içerir mi?","Derivados de nozes 'kuruyemiş türevleri'dir.",""],["Possuo hipersensibilidade alimentar severa a castanhas.","Kestanelere / kabuklu yemişlere karşı şiddetli gıda aşırı duyarlılığım var.","Hipersensibilidade 'aşırı duyarlılık/alerji'dir.",""]]]},{"title":"Alışveriş ve pazarlık","lessons":[[["Por quanto sai esta mercadoria na vitrine?","Vitrindeki bu mal kaça geliyor / fiyatı nedir?","Sair por bir ürünün fiyatı kaça geldiğidir.",""],["Haveria em estoque exemplar de numeração mais folgada?","Stokta daha dökümlü / büyük numaralı bir örnek bulunur muydu?","Numeração folgada 'büyük numara/beden'dir.",""],["É autorizada a experimentação na cabine própria?","Özel kabinde denemeye izin verilmiş midir?","A experimentação 'deneme'dir.",""],["Apenas aprecio os mostruários sem compromisso, grato.","Yalnızca bağlayıcılık olmaksızın numuneleri seyrediyorum, minnettarım.","O mostruário 'teşhir vitrini'dir.",""]],[["O montante ultrapassa com folga a verba estipulada.","Miktar belirlenen tahsisatı rahatlıkla aşıyor.","A verba estipulada 'belirlenen bütçe'dir.",""],["Teria espaço para uma bonificação pecuniária amigável?","Dostane bir parasal indirim / prim için alan var mıydı?","Bonificação pecuniária 'fiyat indirimi'dir.",""],["Este representa o vosso patamar mínimo inegociável?","Bu sizin müzakere edilemez asgari seviyenizi mi temsil ediyor?","O patamar inegociável 'pazarlıksız taban'dır.",""],["Concordo plenamente com os termos, fico com o produto.","Şartlara tamamen katılıyorum, ürünü alıyorum.","Ficar com o produto 'ürünü satın almaya karar vermek'tir.",""]]]},{"title":"Yol tarifi","lessons":[[["Onde se assenta o ponto de embarque mais próximo?","En yakın biniş durağı nerede konumlanmıştır?","O ponto de embarque 'toplu taşıma biniş durağı'dır.",""],["Siga sempre sem desvio na orientação frontal.","Ön istikamette hiç sapmaksızın daima ilerleyiniz.","Orientação frontal 'dosdoğru ileri'dir.",""],["Efetue conversão à esquerda no cruzamento adiante.","İlerideki kavşaktan sola dönüş gerçekleştiriniz.","A conversão trafikte 'dönüş yapma'dır.",""],["O prédio almejado figurará à vossa destra.","Ulaşılmak istenen bina sağınızda belirecektir.","À destra edebi dilde 'sağda' demektir.",""]],[["Guarda distância vultosa em relação ao terminal?","Ana terminale kıyasla yüklü / büyük bir mesafe mi tutar?","Distância vultosa 'büyük mesafe'dir.",""],["Configura meros dez minutos de caminhada despretensiosa.","Yalnızca on dakikalık sade ve telaşsız bir yürüyüş teşkil eder.","Caminhada 'yürüyüş'tür.",""],["Poderia delinear o percurso correspondente no mapa?","Haritada ilgili güzergâhı çizebilir miydiniz?","O percurso 'güzergâh'tır.",""],["Transponha a pista de rodagem junto à sinalização.","Trafik işaretinin yanında araç yolunu aşınız / geçiniz.","Transpor a pista 'yolu karşıdan karşıya geçmek'tir.",""]]]},{"title":"Para ve ödeme","lessons":[[["Viabiliza-se a liquidação mediante transação com chip?","Çipli işlem vasıtasıyla hesap tasfiyesi mümkün müdür?","Liquidação 'hesabı kapatma/tasfiye'dir.",""],["Pretende adimplir em espécie fiduciária ou por terminal?","Nakit para cinsinden mi yoksa pos terminaliyle mi ifa etmek istersiniz?","Em espécie 'nakit para olarak'tır.",""],["O leitor magnético processa a tecnologia de aproximação?","Manyetik okuyucu yaklaştırma (temassız) teknolojisini işliyor mu?","Por aproximação 'temassız'dır.",""],["Aqui repousa o vosso troco acompanhado da nota fiscal.","İşte faturanızla birlikte para üstünüz burada duruyor.","A nota fiscal 'resmî mali fatura'dır.",""]],[["Onde lograria êxito em achar uma agência de câmbio?","Nerede bir döviz bürosu bulmakta başarı sağlardım?","Agência de câmbio 'döviz bürosu'dur.",""],["A taxa de serviço fora incorporada ao cômputo global?","Servis ücreti genel hesaba dâhil edilmiş miydi?","O cômputo global 'genel hesap toplamı'dır.",""],["Seria facultado emitir comprovativo formal de quitação?","Resmî borç ödeme makbuzu düzenlemek mümkün kılınır mıydı?","Comprovativo de quitação 'ödendi belgesi'dir.",""],["Detecto uma discrepância evidente nos valores somados.","Toplanan değerlerde apaçık bir tutarsızlık tespit ediyorum.","A discrepância 'tutarsızlık/farklılık'tır.",""]]]},{"title":"Sağlık ve eczane","lessons":[[["Acomete-me uma indisposição de intensidade atípica.","Alışılmadık şiddette bir rahatsızlık bana musallat oluyor / fenalaşıyorum.","Acometer 'hastalığın hücum etmesi'dir.",""],["aflige-me uma enxaqueca latejante e persistente.","Zonklayıcı ve inatçı bir migren bana eziyet veriyor.","Latejante 'zonklayıcı' sıfatıdır.",""],["Qual drogaria atua em regime de plantão no circuito?","Bölgede hangi eczane nöbet düzeninde faaliyet gösteriyor?","Regime de plantão 'nöbetçi eczane düzeni'dir.",""],["Teria substância eficaz para mitigar o quadro viral?","Viral tabloyu hafifletmek için etkili bir maddeniz var mıydı?","O quadro viral 'viral hastalık tablosu'dur.",""]],[["Julgo imperativo me submeter a escuta médica especializada.","Uzman bir doktor dinlemesine / muayenesine tabi olmayı zorunlu buluyorum.","Submeter-se a 'tabi olmak'tır.",""],["Onde se circunscreve o foco primordial da algia?","Ağrının birincil odağı nerede sınır çekiyor / nerede yer alıyor?","A algia tıpta 'ağrı' terimidir.",""],["Ingira uma drágea a cada intervalo de oito horas.","Her sekiz saatlik aralıkta bir draje yutunuz.","A drágea 'kaplı hap/draje'dir.",""],["Manifesto temperatura corporal febril e irritação na faringe.","Ateşli vücut sıcaklığı ve yutakta tahriş sergiliyorum.","A faringe tıpta 'yutak' bölgesidir.",""]]]},{"title":"Acil durumlar","lessons":[[["Valha-me Deus, acudam com máxima brevidade!","Allah aşkına, azami çabuklukla imdada yetişin!","Acudir 'yardıma koşmak/yetişmek'tir.",""],["Requisitem um veículo de socorro com prioridade!","Öncelikli olarak bir acil yardım aracı talep ediniz!","Veículo de socorro 'ambulans/kurtarma aracı'dır.",""],["Extraviei irremediavelmente os meus documentos consulares.","Konsolosluk belgelerimi telafisiz biçimde kaybettim.","Extraviar 'kaybetmek/yitirmek'tir.",""],["Onde se situa o posto policial da circunscrição?","Bölgenin polis karakolu nerede bulunmaktadır?","A circunscrição 'bölge/mıntıka'dır.",""]],[["Subtraíram sorrateiramente a minha carteira de valores.","Değerli cüzdanımı sinsice ve gizlice aşırdılar / çaldılar.","Sorrateiramente 'gizlice/çaktırmadan' zarfıdır.",""],["Poderia acionar imediatamente a autoridade competente?","Yetkili makamı derhâl harekete geçirebilir misiniz?","Acionar a autoridade 'makamı harekete geçirmek'tir.",""],["Ocorreu uma colisão veicular violenta no cruzamento.","Kavşakta şiddetli bir araç çarpışması meydana geldi.","A colisão veicular 'araç çarpışması/kaza'dır.",""],["Estou totalmente desprovido de rumo, guie-me por favor.","Tamamen rotadan yoksun kaldım, lütfen bana kılavuzluk ediniz.","Desprovido de rumo 'yönünü kaybetmiş'tir.",""]]]},{"title":"Telefon, internet ve SIM kart","lessons":[[["Franqueia-se acesso a sinal telemático sem ônus aqui?","Burada külfetsiz / bedelsiz olarak uzaktan internet sinyaline erişim tanınıyor mu?","Sem ônus 'ücretsiz/külfetsiz'dir.",""],["Poderia partilhar o código criptográfico de autenticação?","Doğrulama kriptografik şifresini paylaşabilir miydiniz?","Código de autenticação 'erişim/güvenlik parolası'dır.",""],["Tenciono adquirir um chip telefônico pré-pago avulso.","Müstakil bir ön ödemeli telefon çipi (SIM kart) edinmek niyetindeyim.","Tencionar 'niyetinde olmak'tır.",""],["Comercializam planos com tráfego irrestrito de dados?","Sınırsız veri trafiğine sahip tarifeler satıyor musunuz?","Tráfego irrestrito 'sınırsız trafik'tir.",""]],[["Que cota de conectividade ultrarrápida está contemplada?","Hangi ultra hızlı bağlanabilirlik kotası öngörülmüştür?","A conectividade 'bağlanabilirlik'tir.",""],["Assumiria a benevolência de processar a habilitação?","Etkinleştirmeyi işleme koyma cömertliğini üstlenir miydiniz?","A habilitação 'etkinleştirme/aktivasyon'dur.",""],["O terminal receptáculo não capta emissão de rede.","Alıcı cihaz hiçbir şebeke yayını yakalayamıyor.","O terminal 'cihaz/telefon alıcısı'dır.",""],["Existe tomada elétrica disponível para reabastecer a bateria?","Bataryayı ikmal etmek / şarj etmek için boş elektrik prizi var mıdır?","A tomada elétrica 'elektrik prizi'dir.",""]]]},{"title":"Gezilecek yerler","lessons":[[["A que hora o memorial franqueia as portas ao público?","Anıt müze kapılarını halka saat kaçta açıyor?","Franquear as portas 'kapılarını açmak'tır.",""],["Qual a cifra estipulada para o ingresso regular?","Normal giriş bileti için belirlenen meblağ nedir?","A cifra estipulada 'belirlenen meblağ/fiyat'tır.",""],["Vigoram abatimentos para a comunidade discente?","Öğrenci camiası için indirimler yürürlükte midir?","A comunidade discente 'öğrenci topluluğu'dur.",""],["Onde se franqueia a aquisição das entradas oficiais?","Resmî giriş biletlerinin temini nereden sağlanmaktadır?","A aquisição de entradas 'biletlerin satın alımı'dır.",""]],[["Prestaria a fineza de eternizar nossa passagem em foto?","Geçişimizi bir fotoğrafla ebedileştirme inceliğini sunar mıydınız?","Prestar a fineza 'inceliğini göstermek'tir.",""],["Realizam-se visitas mediadas por guia em português?","Portekizce rehber eşliğinde arabuluculu geziler düzenleniyor mu?","Visita mediada 'rehberli ziyaret'tir.",""],["Qual roteiro memorialístico nos sugere com veemência?","Hangi anıtsal gezi güzergâhını bize hararetle önerirsiniz?","O roteiro 'gezi rotası/güzergâhı'dır.",""],["Quais marcos patrimoniais justificam incondicionalmente a ida?","Hangi miras simgeleri oraya gidişi kayıtsız şartsız haklı çıkarır?","O marco patrimonial 'kültür mirası simgesi'dir.",""]]]}],"P":{"A1":[[["Olá","Merhaba",""],["Chamo-me …","Benim adım …",""],["Como se chama?","Adınız ne?",""],["Muito prazer","Çok memnun oldum",""],["De onde é?","Nerelisiniz?",""],["Sou de …","…-lıyım",""]],[["Esta é …","Bu … (dişil)",""],["Este é …","Bu … (eril)",""],["A minha família","Ailem",""],["Tem irmãos?","Kardeşiniz var mı?",""],["Tenho …","…-m var",""],["Não tenho …","…-m yok",""]],[["Uma mesa para dois","İki kişilik masa",""],["O cardápio, por favor","Menü lütfen",""],["Gostaria de …","… rica ediyorum",""],["A conta, por favor","Hesap lütfen",""],["Muito saboroso","Çok lezzetli",""],["Quanto é?","Ne kadar tutuyor?",""]],[["Quanto custa?","Ne kadar?",""],["É muito caro","Çok pahalı",""],["Um tamanho menor","Daha küçük beden",""],["Fico com este","Bunu alıyorum",""],["Onde pago?","Nerede ödüyorum?",""],["Em dinheiro","Nakit olarak",""]],[["Onde fica …?","… nerede?",""],["Em frente","Düz",""],["À esquerda","Sola",""],["À direita","Sağa",""],["Fica perto","Yakında",""],["Fica longe","Uzakta",""]],[["Acordo às …","Saat …-de uyanırım",""],["Tomo o pequeno-almoço","Kahvaltı yaparım",""],["Vou trabalhar","İşe giderim",""],["Volto para casa","Eve dönerim",""],["Vou dormir","Uyumaya giderim",""],["No fim de semana","Hafta sonu",""]]]},"R":[[{"title":"Um dia em Lisboa","text":"Chamo-me Tiago. Tenho vinte anos e moro em Lisboa. Todas as manhãs apanho o elétrico para ir para a universidade. Lisboa é uma cidade cheia de luz, com miradouros deslumbrantes sobre o rio Tejo. Adoro passear pelos bairros antigos e aprender idiomas.","tr":"Benim adım Tiago. Yirmi yaşındayım ve Lizbon'da yaşıyorum. Her sabah üniversiteye gitmek için tramvaya biniyorum. Lizbon Tejo nehri üzerinde göz alıcı seyir teraslarıyla dolu ışıl ışıl bir şehirdir. Eski mahallelerde gezinmeyi ve diller öğrenmeyi çok severim."}],[{"title":"Lembranças do Porto","text":"Olá meu caro! Escrevo-te a partir das margens do Douro, na cidade do Porto. A brisa atlântica é revigorante e a gastronomia local é formidável. Ontem atravessei a ponte D. Luís e provei as famosas iguarias nortenhas. Mal posso esperar pela tua visita.","tr":"Merhaba sevgili dostum! Sana Porto şehrinde Douro kıyılarından yazıyorum. Atlantik esintisi canlandırıcı ve yerel gastronomi muazzam. Dün D. Luís köprüsünü geçtim ve meşhur kuzey lezzetlerini tattım. Senin ziyaretini sabırsızlıkla bekliyorum."}],[{"title":"A mobilidade suave","text":"Pedalar pelas ciclovias urbanas tem-se tornado uma prática cada vez mais habitual. Economiza-se no combustível, evita-se o tráfego caótico e contribui-se para um ambiente mais saudável e silencioso.","tr":"Kentsel bisiklet yollarında pedal çevirmek gittikçe daha alışılagelmiş bir pratik haline geldi. Yakıttan tasarruf ediliyor, kaotik trafikten kaçınılıyor ve daha sağlıklı, sessiz bir çevreye katkıda bulunuluyor."}],[{"title":"O novo mundo do trabalho","text":"A consolidação do trabalho à distância trouxe uma flexibilidade sem precedentes aos profissionais. Torna-se, todavia, fulcral saber traçar uma fronteira nítida entre as obrigações profissionais e o repouso familiar.","tr":"Uzaktan çalışmanın sağlamlaşması çalışanlara emsalsiz bir esneklik getirdi. Ancak mesleki yükümlülükler ile aile içi dinlenme arasında net bir sınır çizmeyi bilmek can alıcı hâle gelmektedir."}],[{"title":"Memória e era digital","text":"A facilidade de acesso instantâneo aos repositórios de dados na internet alterou a nossa relação com a memória. Em vez de reter pormenores exaustivos, a competência crítica reside em distinguir o fidedigno do enganoso.","tr":"İnternetteki veri havuzlarına anlık erişim kolaylığı hafızayla olan ilişkimizi değiştirdi. Kapsamlı ayrıntıları akılda tutmak yerine, eleştirel yetkinlik güvenilir olanı yanıltıcı olandan ayırt etmekte yatıyor."}],[{"title":"A arte de traduzir","text":"A tradução literária genuína é um exercício de recriação poética. Não basta transferir léxico; é imperioso transplantar a alma, o ritmo e o timbre peculiar da obra de partida para a nova matriz linguística.","tr":"Sahici edebi çeviri şiirsel bir yeniden yaratım egzersizidir. Yalnızca sözlük aktarmak yetmez; kaynak eserin ruhunu, ritmini ve kendine has tınısını yeni dilsel matrise aşılamak zorunludur."}]]},"ru":{"A1":[{"title":"Tanışma","lessons":[[["Привет, меня зовут Али.","Merhaba, benim adım Ali.","Меня зовут: 'beni çağırırlar', yani adım demektir.","Privet, menya zovut Ali."],["Как тебя зовут?","Senin adın ne?","Ты ile konuşurken тебя, вы ile konuşurken вас kullanılır.","Kak tebya zovut?"],["Меня зовут Айше. Очень приятно!","Adım Ayşe. Çok memnun oldum!","Очень приятно, tanışma sonrası söylenen çekimsiz bir kalıptır.","Menya zovut Ayshe. Ochen priyatno!"],["Я из Турции, а ты?","Ben Türkiye'denim, sen?","из + genitif: Турции, Турция sözcüğünün genitif hâlidir.","Ya iz Turtsii, a ty?"]],[["Вы говорите по-русски?","Rusça konuşuyor musunuz?","Вы nazik hitaptır; говорите ikinci çoğul şahıs çekimidir.","Vy govorite po-russki?"],["Да, я немного говорю по-русски.","Evet, biraz Rusça konuşuyorum.","Я говорю: говорить fiili я ile говорю şeklini alır.","Da, ya nemnogo govoryu po-russki."],["Я не понимаю. Повторите, пожалуйста.","Anlamıyorum. Lütfen tekrar edin.","Не fiilin önüne gelir; Повторите nazik emir kipidir.","Ya ne ponimayu. Povtorite, pozhaluysta."],["Приятно познакомиться, до встречи!","Tanıştığımıza memnun oldum, görüşmek üzere!","Приятно познакомиться, mastarla kurulan tanışma kalıbıdır.","Priyatno poznakomitsya, do vstrechi!"]]]},{"title":"Aile ve arkadaşlar","lessons":[[["Это моя семья.","Bu benim ailem.","Семья dişil olduğu için моя kullanılır.","Eto moya semya."],["Это мой брат Иван.","Bu erkek kardeşim Ivan.","Мой eril, моя dişil isimle kullanılır.","Eto moy brat Ivan."],["У меня есть сестра.","Bir kız kardeşim var.","У меня есть: 'bende var'; sahiplik bu kalıpla anlatılır.","U menya yest sestra."],["У Анны двое детей.","Anna'nın iki çocuğu var.","У + genitif sahipliği gösterir; есть günlük dilde atlanabilir.","U Anny dvoye detey."]],[["Это мой друг Али.","Bu arkadaşım Ali.","Друг eril olduğu için мой gelir; kız arkadaş подруга olur.","Eto moy drug Ali."],["Он живёт в Стамбуле.","O İstanbul'da yaşıyor.","В + prepozisyonel: в Стамбуле, bulunulan yeri gösterir.","On zhivyot v Stambule."],["Моя подруга работает в школе.","Kız arkadaşım okulda çalışıyor.","В школе: dişil isim prepozisyonelde -е eki alır.","Moya podruga rabotayet v shkole."],["Мы с друзьями гуляем в парке.","Arkadaşlarımla parkta yürüyoruz.","С друзьями: с + enstrümental, 'ile' anlamı verir.","My s druzyami gulyayem v parke."]]]},{"title":"Kafede ve restoranda","lessons":[[["Можно меню, пожалуйста?","Menüyü alabilir miyim, lütfen?","Можно + isim: bir şey isterken kullanılan nazik kalıptır.","Mozhno menyu, pozhaluysta?"],["Я хочу кофе с молоком.","Sütlü kahve istiyorum.","С + enstrümental: с молоком, 'sütle' anlamına gelir.","Ya khochu kofe s molokom."],["Мне чай и пирожок, пожалуйста.","Bana bir çay ve börek, lütfen.","Мне dativdir; sipariş verirken 'bana' anlamıyla kullanılır.","Mne chay i pirozhok, pozhaluysta."],["Принесите счёт, пожалуйста.","Hesabı getirin, lütfen.","Принесите nazik emir kipidir; garsona вы ile hitap edilir.","Prinesite schyot, pozhaluysta."]],[["У вас есть столик на двоих?","İki kişilik masanız var mı?","У вас есть: 'sizde var mı'; на двоих: iki kişilik.","U vas yest stolik na dvoikh?"],["Я возьму суп и салат.","Çorba ve salata alacağım.","Возьму: tamamlanmış fiilin şimdiki çekimi gelecek anlamı verir.","Ya vozmu sup i salat."],["Это очень вкусно, спасибо!","Bu çok lezzetli, teşekkürler!","Вкусно durum bildiren bir zarftır; çekim almaz.","Eto ochen vkusno, spasibo!"],["Я не ем мясо, я вегетарианец.","Et yemiyorum, vejetaryenim.","Не ем: olumsuzluk не fiilin hemen önüne gelir.","Ya ne yem myaso, ya vegetariyanets."]]]},{"title":"Alışveriş","lessons":[[["Сколько это стоит?","Bu ne kadar?","Сколько стоит: fiyat sorma kalıbıdır; стоит tekil kalır.","Skolko eto stoit?"],["Это слишком дорого.","Bu çok pahalı.","Слишком 'fazla, aşırı' demektir ve olumsuz bir ton taşır.","Eto slishkom dorogo."],["Есть размер поменьше?","Daha küçük beden var mı?","Поменьше: меньше sözcüğünün 'biraz daha küçük' anlamlı hâlidir.","Yest razmer pomenshe?"],["Хорошо, я беру эту куртку.","Tamam, bu montu alıyorum.","Куртку akuzatiftir; dişil -а sonu akuzatifte -у olur.","Khorosho, ya beru etu kurtku."]],[["Мне нужен хлеб.","Ekmeğe ihtiyacım var.","Мне нужен eril isimle gelir; dişil için нужна, çoğul için нужны.","Mne nuzhen khleb."],["Дайте, пожалуйста, два яблока.","Lütfen iki elma verin.","Два sonrası tekil genitif gelir: яблока.","Dayte, pozhaluysta, dva yabloka."],["Можно платить картой?","Kartla ödeyebilir miyim?","Картой enstrümental hâlde olup araç anlamı verir.","Mozhno platit kartoy?"],["Мне нужна сумка, а не пакет.","Poşet değil, çanta lazım.","Нужна dişil сумка ile uyumludur; а не 'değil' anlamında karşıtlık kurar.","Mne nuzhna sumka, a ne paket."]]]},{"title":"Yol sorma","lessons":[[["Извините, где здесь аптека?","Affedersiniz, burada eczane nerede?","Где ile yer sorulur; Извините вы ile nazik dikkat çekme kalıbıdır.","Izvinite, gde zdes apteka?"],["Идите прямо, потом налево.","Düz gidin, sonra sola.","Идите вы'ye verilen emirdir; прямо ve налево yön zarflarıdır.","Idite pryamo, potom nalevo."],["Это далеко отсюда?","Buradan uzak mı?","Отсюда 'buradan' demektir ve hareketin başlangıcını gösterir.","Eto daleko otsyuda?"],["Нет, пять минут пешком.","Hayır, yürüyerek beş dakika.","Пять sonrası genitif çoğul gelir: минут; пешком 'yürüyerek' demektir.","Net, pyat minut peshkom."]],[["Как дойти до вокзала?","Gara nasıl gidilir?","До + genitif: вокзала, 'e kadar' anlamı verir.","Kak doyti do vokzala?"],["Вокзал находится рядом с парком.","Gar parkın yanında.","Рядом с + enstrümental: парком, 'yanında' anlamı verir.","Vokzal nakhoditsya ryadom s parkom."],["Сначала перейдите улицу, потом поверните направо.","Önce caddeyi geçin, sonra sağa dönün.","Улицу akuzatiftir; перейти geçişli fiil olduğundan akuzatif ister.","Snachala pereydite ulitsu, potom povernite napravo."],["Спасибо большое за помощь!","Yardımınız için çok teşekkürler!","За + akuzatif: за помощь, teşekkürün sebebini bildirir.","Spasibo bolshoye za pomoshch!"]]]},{"title":"Günlük rutin","lessons":[[["Я встаю в семь часов.","Saat yedide kalkarım.","Saat belirtirken в + akuzatif kullanılır: в семь часов.","Ya vstayu v sem chasov."],["Потом я пью кофе.","Sonra kahve içerim.","Пью: пить fiilinin я çekimidir ve düzensizdir.","Potom ya pyu kofe."],["Я еду на работу на автобусе.","İşe otobüsle giderim.","На автобусе: araç belirtmek için на + prepozisyonel kullanılır.","Ya yedu na rabotu na avtobuse."],["Вечером я обычно читаю дома.","Akşamları genelde evde okurum.","Вечером enstrümental zarftır; дома 'evde' demektir.","Vecherom ya obychno chitayu doma."]],[["Во сколько ты обедаешь?","Saat kaçta öğle yemeği yersin?","Во сколько 'saat kaçta' demektir; обедаешь ты çekimidir.","Vo skolko ty obedayesh?"],["Я обедаю в час.","Saat birde öğle yemeği yerim.","Saat bir için один denmez; sadece в час denir.","Ya obedayu v chas."],["После работы я иду в спортзал.","İşten sonra spor salonuna giderim.","После + genitif: работы; иду yürüyerek gitmeyi bildirir.","Posle raboty ya idu v sportzal."],["Ночью я ложусь спать в одиннадцать.","Geceleri saat on birde yatarım.","Ложусь спать: -ся eki fiile dönüşlü anlam katar.","Nochyu ya lozhus spat v odinnadtsat."]]]},{"title":"Giysiler ve renkler","lessons":[[["На мне синяя куртка.","Üzerimde mavi bir ceket var.","На мне 'üzerimde' demektir; куртка dişil olduğu için синяя de dişil biçimdedir.","Na mne sinyaya kurtka."],["У тебя красивое платье.","Güzel bir elbisen var.","Платье nötr bir isimdir, bu yüzden sıfat da красивое nötr biçimde gelir.","U tebya krasivoye platye."],["Я ношу чёрные джинсы.","Siyah kot pantolon giyiyorum.","Джинсы hep çoğuldur; bu yüzden sıfat чёрные de çoğul biçimdedir.","Ya noshu chyornyye dzhinsy."],["Эта шапка тёплая.","Bu bere sıcak tutuyor.","Эта dişil isimlerle kullanılan 'bu'dur; erkek için этот, nötr için это gelir.","Eta shapka tyoplaya."]],[["Какого цвета твоя сумка?","Çantanın rengi ne?","Какого цвета 'hangi renkte' demektir; цвета genitif hâlindedir.","Kakovo tsveta tvoya sumka?"],["Мне нравится зелёный шарф.","Yeşil atkıyı beğeniyorum.","Нравиться ile beğenen kişi datifte (мне), beğenilen şey ise özne olur.","Mne nravitsya zelyonyy sharf."],["Белые кроссовки стоят дорого.","Beyaz spor ayakkabılar pahalı.","Кроссовки çoğul olduğu için fiil de çoğul çekilir: стоят.","Belyye krossovki stoyat dorogo."],["Сегодня холодно, надень шапку и перчатки.","Bugün hava soğuk, bere ve eldiven tak.","Надень ты için emir kipidir; giysi için надеть fiili kullanılır.","Segodnya kholodno, naden shapku i perchatki."]]]},{"title":"Ev ve odalar","lessons":[[["Это наша квартира.","Bu bizim daire.","Наш iyelik sıfatı cinse göre değişir: наш, наша, наше, наши.","Eto nasha kvartira."],["В квартире три комнаты.","Dairede üç oda var.","İki, üç, dört'ten sonra isim tekil genitif alır: комнаты.","V kvartire tri komnaty."],["Кухня маленькая, но светлая.","Mutfak küçük ama aydınlık.","Но 'ama' demektir ve her zaman virgülden sonra gelir.","Kukhnya malenkaya, no svetlaya."],["Ванная там, слева.","Banyo şurada, solda.","Слева 'solda' demektir; hareket için налево 'sola' kullanılır.","Vannaya tam, sleva."]],[["В моей комнате есть кровать и стол.","Odamda bir yatak ve bir masa var.","Rusçada 'var' demek için есть kullanılır; в моей комнате prepozisyonel hâldedir.","V moyey komnate yest krovat i stol."],["Диван стоит у окна.","Kanepe pencerenin yanında duruyor.","У + genitif 'yanında' anlamı verir: окна, окно sözcüğünün genitifidir.","Divan stoit u okna."],["Кошка спит на диване.","Kedi kanepede uyuyor.","На + prepozisyonel yer bildirir: на диване 'kanepenin üstünde'.","Koshka spit na divane."],["Мы смотрим телевизор в гостиной.","Oturma odasında televizyon izliyoruz.","Гостиная sıfat gibi çekimlenen bir isimdir; в гостиной dişil prepozisyonel biçimidir.","My smotrim televizor v gostinoy."]]]}],"A2":[{"title":"Seyahat ve ulaşım","lessons":[[["Вчера мы ездили в Анкару на поезде.","Dün Ankara'ya trenle gittik.","Ездили gidip dönmeyi bildirir; в + akuzatif yönü gösterir.","Vchera my yezdili v Ankaru na poyezde."],["Поезд отправляется в девять утра.","Tren sabah dokuzda kalkıyor.","Отправляется dönüşlü fiildir; в + akuzatif saati belirtir.","Poyezd otpravlyayetsya v devyat utra."],["Мне нужен билет до Измира на завтра.","İzmir'e yarın için bir bilet lazım.","До + genitif: Измира; на завтра 'yarın için' demektir.","Mne nuzhen bilet do Izmira na zavtra."],["Я купил билет, потому что поезд быстрее автобуса.","Bileti aldım, çünkü tren otobüsten hızlı.","Karşılaştırmada genitif kullanılır: быстрее автобуса, 'otobüsten'.","Ya kupil bilet, potomu chto poyezd bystreye avtobusa."]],[["Извините, этот автобус идёт в центр?","Affedersiniz, bu otobüs merkeze gidiyor mu?","Toplu taşıma için идти kullanılır; в + akuzatif yönü bildirir.","Izvinite, etot avtobus idyot v tsentr?"],["Нет, вам нужно ехать на втором автобусе.","Hayır, ikinci otobüsle gitmeniz gerekiyor.","Вам нужно + mastar: 'sizin ...meniz gerekir' anlamı verir.","Net, vam nuzhno yekhat na vtorom avtobuse."],["Сколько времени ехать до аэропорта?","Havalimanına gitmek ne kadar sürer?","Сколько времени 'ne kadar süre' demektir; ехать araçla gitmeyi bildirir.","Skolko vremeni yekhat do aeroporta?"],["Вчера я опоздал на автобус, поэтому пришёл поздно.","Dün otobüsü kaçırdım, bu yüzden geç geldim.","Поэтому 'bu yüzden' sonucu bildirir; опоздать на + akuzatif ister.","Vchera ya opozdal na avtobus, poetomu prishyol pozdno."]]]},{"title":"Otelde","lessons":[[["Я забронировал номер на две ночи.","İki gecelik oda ayırtmıştım.","На + akuzatif süreyi bildirir; две dişil ночи ile uyumludur.","Ya zabroniroval nomer na dve nochi."],["Ваш номер на третьем этаже.","Odanız üçüncü katta.","На третьем этаже: на + prepozisyonel kat bildirir.","Vash nomer na tretyem etazhe."],["Скажите, пожалуйста, во сколько завтрак?","Lütfen söyler misiniz, kahvaltı saat kaçta?","Во сколько saati sorar; Скажите nazik rica kalıbıdır.","Skazhite, pozhaluysta, vo skolko zavtrak?"],["В номере нет горячей воды, можно другой номер?","Odada sıcak su yok, başka bir oda olur mu?","Нет + genitif: горячей воды, varlığın yokluğunda genitif gelir.","V nomere net goryachey vody, mozhno drugoy nomer?"]],[["Можно оставить чемодан до вечера?","Bavulu akşama kadar bırakabilir miyim?","До + genitif: вечера, 'e kadar' anlamı verir.","Mozhno ostavit chemodan do vechera?"],["Мой ключ не работает, помогите мне.","Anahtarım çalışmıyor, bana yardım edin.","Помогите fiili dativ ister: мне, 'bana'.","Moy klyuch ne rabotayet, pomogite mne."],["Вчера в номере было холодно, но тихо.","Dün odada soğuktu ama sessizdi.","Было, durum bildiren cümlelerde geçmiş zamanı orta cinsle kurar.","Vchera v nomere bylo kholodno, no tikho."],["Мы будем жить здесь три дня.","Burada üç gün kalacağız.","Буду + mastar gelecek zamanı kurar; три sonrası дня gelir.","My budem zhit zdes tri dnya."]]]},{"title":"Sağlık ve doktor","lessons":[[["У меня болит голова.","Başım ağrıyor.","У меня болит + isim: 'başım ağrıyor' anlamı verir.","U menya bolit golova."],["Вчера у меня была температура.","Dün ateşim vardı.","Была dişil geçmiştir, çünkü температура dişil bir isimdir.","Vchera u menya byla temperatura."],["Мне нужно записаться к врачу.","Doktora randevu almam gerekiyor.","К + dativ: врачу, bir kişiye doğru gitmeyi bildirir.","Mne nuzhno zapisatsya k vrachu."],["Я не мог пойти на работу, поэтому остался дома.","İşe gidemedim, bu yüzden evde kaldım.","Не мог: geçmişte 'yapamadım'; поэтому sonucu bildirir.","Ya ne mog poyti na rabotu, poetomu ostalsya doma."]],[["Доктор, у меня болит горло.","Doktor, boğazım ağrıyor.","Горло orta cinstir ama болит tekil olarak aynı kalır.","Doktor, u menya bolit gorlo."],["Как давно вы себя плохо чувствуете?","Ne zamandır kendinizi kötü hissediyorsunuz?","Себя dönüşlü zamirdir; вы чувствуете 'siz hissediyorsunuz'.","Kak davno vy sebya plokho chuvstvuyete?"],["Вам нужно пить тёплый чай и отдыхать.","Sıcak çay içip dinlenmeniz gerekiyor.","Вам нужно + mastar; вам dativdir ve 'sizin için' anlamı verir.","Vam nuzhno pit tyoplyy chay i otdykhat."],["Я выпью лекарство после еды и лягу спать.","İlacı yemekten sonra içip yatacağım.","После + genitif: еды; выпью ve лягу tamamlanmış fiil gelecektir.","Ya vypyu lekarstvo posle yedy i lyagu spat."]]]},{"title":"Hava durumu ve mevsimler","lessons":[[["Сегодня тепло, но идёт дождь.","Bugün hava ılık ama yağmur yağıyor.","Идёт дождь: yağmur için идти fiili kullanılır.","Segodnya teplo, no idyot dozhd."],["Зимой в Москве очень холодно.","Kışın Moskova'da hava çok soğuk.","Зимой enstrümental zarftır ve mevsimi bildirir.","Zimoy v Moskve ochen kholodno."],["Летом я люблю плавать в море.","Yazın denizde yüzmeyi severim.","Любить + mastar: 'yapmayı sevmek'; в море prepozisyoneldir.","Letom ya lyublyu plavat v more."],["Весной погода лучше, чем зимой.","Baharda hava kışa göre daha iyi.","Лучше, чем: karşılaştırma kalıbıdır; чем sonrası aynı hâl gelir.","Vesnoy pogoda luchshe, chem zimoy."]],[["Какая завтра будет погода?","Yarın hava nasıl olacak?","Будет gelecek zamanı bildirir; какая погода dişil uyumludur.","Kakaya zavtra budet pogoda?"],["Завтра будет холодно и пойдёт снег.","Yarın hava soğuk olacak ve kar yağacak.","Пойдёт: идти fiilinin gelecek zamanı, 'yağmaya başlayacak'.","Zavtra budet kholodno i poydyot sneg."],["Вчера было солнечно, поэтому мы гуляли весь день.","Dün güneşliydi, bu yüzden bütün gün yürüdük.","Гуляли çoğul geçmiştir; весь день akuzatif süre bildirir.","Vchera bylo solnechno, poetomu my gulyali ves den."],["Осенью в Стамбуле часто дует сильный ветер.","Sonbaharda İstanbul'da sık sık kuvvetli rüzgâr eser.","Осенью mevsim bildiren enstrümental; в Стамбуле prepozisyonel.","Osenyu v Stambule chasto duyet silnyy veter."]]]},{"title":"Geçmişte olanlar","lessons":[[["Вчера я был дома весь день.","Dün bütün gün evdeydim.","Был eril geçmiştir; kadın konuşursa была denir.","Vchera ya byl doma ves den."],["Утром я читал книгу и слушал музыку.","Sabah kitap okudum ve müzik dinledim.","Читал ve слушал: eril geçmiş fiile -л eki gelerek kurulur.","Utrom ya chital knigu i slushal muzyku."],["Потом ко мне пришла подруга.","Sonra bana bir arkadaşım geldi.","Пришла dişil geçmiştir, çünkü подруга dişil bir isimdir.","Potom ko mne prishla podruga."],["Мы вместе готовили ужин и смотрели фильм.","Birlikte akşam yemeği hazırladık ve film izledik.","Готовили ve смотрели çoğul geçmiştir: fiile -ли eki gelir.","My vmeste gotovili uzhin i smotreli film."]],[["Где ты был в прошлые выходные?","Geçen hafta sonu neredeydin?","Где ты был: ты kadınsa была denir; в + akuzatif zaman bildirir.","Gde ty byl v proshlyye vykhodnyye?"],["Я ездил к родителям в Бурсу.","Ailemin yanına Bursa'ya gittim.","К + dativ: к родителям, bir kişinin yanına gitmeyi bildirir.","Ya yezdil k roditelyam v Bursu."],["Там мы много гуляли и ели вкусную еду.","Orada çok yürüdük ve lezzetli yemekler yedik.","Вкусную akuzatif dişil sıfattır ve -ую ile biter.","Tam my mnogo gulyali i yeli vkusnuyu yedu."],["Мне очень понравилось, хочу поехать ещё раз.","Çok hoşuma gitti, bir daha gitmek istiyorum.","Мне понравилось: 'bana hoş geldi', dativ ile kurulan yapıdır.","Mne ochen ponravilos, khochu poyekhat yeshchyo raz."]]]},{"title":"Planlar ve davetler","lessons":[[["Что ты делаешь в субботу?","Cumartesi ne yapıyorsun?","В + akuzatif: в субботу, günü belirtir.","Chto ty delayesh v subbotu?"],["Я хочу пригласить тебя в кино.","Seni sinemaya davet etmek istiyorum.","Тебя akuzatiftir; в кино yönü bildirir, 'sinemaya'.","Ya khochu priglasit tebya v kino."],["С удовольствием, но я буду занята до шести.","Memnuniyetle, ama altıya kadar meşgul olacağım.","Буду занята: kadın konuşur; erkek занят der.","S udovolstviyem, no ya budu zanyata do shesti."],["Тогда давай встретимся в семь у входа.","O zaman yedide girişte buluşalım.","Давай + мы-geleceği 'hadi ...elim' anlamı verir; у + genitif.","Togda davay vstretimsya v sem u vkhoda."]],[["Приходи к нам в гости в воскресенье!","Pazar günü bize misafirliğe gel!","К + dativ: к нам, 'bize'; приходи ты'ya verilen emirdir.","Prikhodi k nam v gosti v voskresenye!"],["Что мне принести с собой?","Yanımda ne getireyim?","Что мне принести: dativ + mastar 'ne getireyim' anlamı verir.","Chto mne prinesti s soboy?"],["Ничего не нужно, просто приходи с друзьями.","Hiçbir şey gerekmez, sadece arkadaşlarınla gel.","Ничего не нужно: Rusçada çifte olumsuzluk doğrudur.","Nichevo ne nuzhno, prosto prikhodi s druzyami."],["Если будет хорошая погода, мы будем играть в саду.","Hava güzel olursa bahçede oyun oynayacağız.","Если + будет koşul kurar; в саду özel prepozisyonel hâlidir.","Yesli budet khoroshaya pogoda, my budem igrat v sadu."]]]},{"title":"Hobiler ve spor","lessons":[[["В свободное время я люблю читать и гулять.","Boş zamanımda okumayı ve gezmeyi severim.","В свободное время 'boş zamanda' demektir; любить + mastar 'yapmayı sevmek'.","V svobodnoye vremya ya lyublyu chitat i gulyat."],["Раньше я играл в футбол, а теперь хожу в бассейн.","Eskiden futbol oynardım, şimdi yüzme havuzuna gidiyorum.","Играть в + akuzatif spor ve oyunlar için kullanılır; раньше ile теперь karşıtlık kurar.","Ranshe ya igral v futbol, a teper khozhu v basseyn."],["Моя сестра занимается танцами уже два года.","Kız kardeşim iki yıldır dans ediyor.","Заниматься + enstrümental: танцами; уже два года süregelen bir durumu belirtir.","Moya sestra zanimayetsya tantsami uzhe dva goda."],["Хочешь пойти со мной на концерт в субботу?","Cumartesi benimle konsere gitmek ister misin?","Со мной 'benimle' demektir; gün adı için в + akuzatif kullanılır: в субботу.","Khochesh poyti so mnoy na kontsert v subbotu?"]],[["Мой брат коллекционирует старые монеты.","Erkek kardeşim eski paralar biriktiriyor.","Монеты çoğul akuzatiftir; cansız isimlerde akuzatif yalın hâlle aynıdır.","Moy brat kollektsioniruyet staryye monety."],["Мне интересно рисовать, но у меня плохо получается.","Resim yapmak ilgimi çekiyor ama pek becermiyorum.","У меня получается 'başarıyorum' demektir; beceri kişisi у меня ile gösterilir.","Mne interesno risovat, no u menya plokho poluchayetsya."],["Вчера мы катались на велосипедах в парке.","Dün parkta bisiklete bindik.","Кататься на + prepozisyonel: araçla keyif için gezmek anlamına gelir.","Vchera my katalis na velosipedakh v parke."],["Если завтра будет хорошая погода, поедем на рыбалку.","Yarın hava güzel olursa balığa gideriz.","Rusçada koşul cümlesinde de gelecek zaman kullanılır: если будет.","Yesli zavtra budet khoroshaya pogoda, poyedem na rybalku."]]]},{"title":"Postane ve banka","lessons":[[["Мне нужно отправить посылку в Стамбул.","İstanbul'a bir koli göndermem gerekiyor.","Отправить tamamlanmış görünüştür; в + akuzatif yön bildirir.","Mne nuzhno otpravit posylku v Stambul."],["Сколько стоит отправить это письмо за границу?","Bu mektubu yurt dışına göndermek ne kadar?","За границу 'yurt dışına' (yön), за границей 'yurt dışında' (yer) demektir.","Skolko stoit otpravit eto pismo za granitsu?"],["Заполните бланк и напишите адрес здесь.","Formu doldurun ve adresi buraya yazın.","Заполните ve напишите вы için tamamlanmış görünüşte emir kipidir.","Zapolnite blank i napishite adres zdes."],["Посылка придёт через пять дней.","Koli beş gün sonra gelir.","Через + akuzatif 'şu andan itibaren ... sonra' anlamı verir.","Posylka pridyot cherez pyat dney."]],[["Я хочу открыть счёт в банке.","Bankada hesap açmak istiyorum.","Хотеть + mastar; в банке 'bankada' prepozisyonel hâldedir.","Ya khochu otkryt schyot v banke."],["Банкомат не принимает мою карту.","Bankamatik kartımı kabul etmiyor.","Dişil akuzatifte -а sonu -у olur: моя карта, мою карту.","Bankomat ne prinimayet moyu kartu."],["Можно обменять евро на рубли?","Avroyu rubleye çevirebilir miyim?","Обменять X на Y 'X'i Y ile değiştirmek' demektir; на + akuzatif.","Mozhno obmenyat yevro na rubli?"],["Я потерял карту и хочу её заблокировать.","Kartımı kaybettim ve bloke ettirmek istiyorum.","Её dişil 'onu'dur; потерял erkek konuşurken kullanılan geçmiş biçimdir.","Ya poteryal kartu i khochu yeyo zablokirovat."]]]}],"B1":[{"title":"İş görüşmesi ve iş hayatı","lessons":[[["Я хочу работать в вашей компании.","Sizin şirketinizde çalışmak istiyorum.","В вашей компании: в + prepozisyonel hâli (предложный), sonek -и.","Ya khochu rabotat' v vashey kompanii."],["Вчера я отправил резюме и ждал ответа.","Dün özgeçmişimi gönderdim ve cevap bekledim.","Отправил tamamlanmış, ждал süreç bildiren bitmemiş görünüştür.","Vchera ya otpravil rezyume i zhdal otveta."],["Когда меня пригласили на собеседование, я очень обрадовался.","Beni görüşmeye çağırdıklarında çok sevindim.","Когда ile zaman yan cümlesi kurulur; на + akuzatif yönü gösterir.","Kogda menya priglasili na sobesedovaniye, ya ochen' obradovalsya."],["Если вы возьмёте меня на работу, я буду стараться каждый день.","Beni işe alırsanız her gün çabalayacağım.","Если + gelecek zaman; ana cümlede буду + bitmemiş mastar gelir.","Yesli vy voz'myote menya na rabotu, ya budu starat'sya kazhdyy den'."]],[["Мой начальник просит меня прийти пораньше.","Müdürüm benden biraz erken gelmemi istiyor.","Просить + akuzatif + mastar; прийти ön ekli hareket fiilidir.","Moy nachal'nik prosit menya priyti poran'she."],["Я работаю в офисе, но иногда работаю дома.","Ofiste çalışıyorum ama ara sıra evde çalışıyorum.","В офисе: prepozisyonel hâli (предложный) -е eki ile kurulur.","Ya rabotayu v ofise, no inogda rabotayu doma."],["Мне нужно закончить отчёт до того, как придёт клиент.","Müşteri gelmeden önce raporu bitirmem gerekiyor.","До того как + tamamlanmış gelecek, Türkçedeki -meden önce gibidir.","Mne nuzhno zakonchit' otchyot do togo, kak pridyot kliyent."],["Зарплата у меня небольшая, зато коллеги очень дружные.","Maaşım yüksek değil ama iş arkadaşlarım çok dostane.","Зато, olumsuzluğu dengeleyen artı için kullanılan bağlaçtır.","Zarplata u menya nebol'shaya, zato kollegi ochen' druzhnyye."]]]},{"title":"Okul ve eğitim","lessons":[[["Я учусь в университете на втором курсе.","Üniversitede ikinci sınıfta okuyorum.","Учусь -ся'li fiildir; в университете, на курсе prepozisyonel hâlindedir.","Ya uchus' v universitete na vtorom kurse."],["В прошлом году я сдал экзамен по математике.","Geçen yıl matematik sınavını verdim.","Сдать экзамен başarıyla geçmek demektir; по + prepozisyonel hâli.","V proshlom godu ya sdal ekzamen po matematike."],["Чтобы поступить в университет, нужно хорошо подготовиться.","Üniversiteye girmek için iyi hazırlanmak gerekir.","Чтобы + mastar amaç bildirir; поступить в + akuzatif.","Shtoby postupit' v universitet, nuzhno khorosho podgotovit'sya."],["Учительница так понятно показала решение, что все сразу поняли.","Öğretmen çözümü o kadar anlaşılır gösterdi ki herkes hemen anladı.","Так..., что yapısı sonuç bildirir: o kadar ki.","Uchitel'nitsa tak ponyatno pokazala resheniye, shto vse srazu ponyali."]],[["Сегодня я должен сделать домашнее задание.","Bugün ödevimi yapmam gerekiyor.","Сделать tamamlanmış görünüştür; işin bitirilmesini vurgular.","Sevodnya ya dolzhen sdelat' domashneye zadaniye."],["Мы с одноклассниками часто готовимся к экзаменам вместе.","Sınıf arkadaşlarımla sık sık sınavlara birlikte hazırlanırız.","С + araç hâli (с одноклассниками), к + datif (к экзаменам).","My s odnoklassnikami chasto gotovimsya k ekzamenam vmeste."],["Если я не пойму правило, я спрошу у преподавателя.","Kuralı anlamazsam öğretmene sorarım.","Спросить у + genitif: у преподавателя.","Yesli ya ne poymu pravilo, ya sproshu u prepodavatelya."],["Когда я закончу школу, я хочу поехать учиться за границу.","Okulu bitirdiğimde yurt dışına okumaya gitmek istiyorum.","Когда + tamamlanmış gelecek; за границу yön bildirir.","Kogda ya zakonchu shkolu, ya khochu poyekhat' uchit'sya za granitsu."]]]},{"title":"Teknoloji ve internet","lessons":[[["Я каждый день пользуюсь телефоном и интернетом.","Her gün telefon ve internet kullanıyorum.","Пользоваться + araç hâli: телефоном, интернетом.","Ya kazhdyy den' pol'zuyus' telefonom i internetom."],["Вчера у меня сломался компьютер, и я не мог работать.","Dün bilgisayarım bozuldu ve çalışamadım.","Сломался -ся ile kendiliğinden bozulmayı anlatır; у меня sahiplik.","Vchera u menya slomalsya komp'yuter, i ya ne mog rabotat'."],["Я скачал новое приложение, чтобы учить слова быстрее.","Kelimeleri daha hızlı öğrenmek için yeni bir uygulama indirdim.","Чтобы + mastar amaç bildirir; скачал tamamlanmış görünüştür.","Ya skachal novoye prilozheniye, shtoby uchit' slova bystreye."],["Не говори никому пароль, иначе кто-нибудь войдёт в твой аккаунт.","Şifreni kimseye söyleme, yoksa biri hesabına girer.","Olumsuz emirde (не говори) bitmemiş görünüş kullanılır.","Ne govori nikomu parol', inache kto-nibud' voydyot v tvoy akkaunt."]],[["Мне нравится смотреть видео в интернете.","İnternette video izlemeyi seviyorum.","Мне нравится + mastar: kişi datif hâlinde (мне) söylenir.","Mne nravitsya smotret' video v internete."],["Мой друг показал мне, как пользоваться этой программой.","Arkadaşım bana bu programı nasıl kullanacağımı gösterdi.","Этой программой: dişil araç hâli, sonek -ой.","Moy drug pokazal mne, kak pol'zovat'sya etoy programmoy."],["Я думаю, что искусственный интеллект скоро изменит многие профессии.","Bence yapay zekâ yakında birçok mesleği değiştirecek.","Изменит tamamlanmış gelecek; что ile yan cümle bağlanır.","Ya dumayu, shto iskusstvennyy intellekt skoro izmenit mnogiye professii."],["Хотя технологии помогают нам, нельзя проводить весь день перед экраном.","Teknoloji bize yardım etse de bütün günü ekran karşısında geçirmemek gerekir.","Нельзя + bitmemiş mastar yasak bildirir; перед + araç hâli.","Khotya tekhnologii pomogayut nam, nel'zya provodit' ves' den' pered ekranom."]]]},{"title":"Fikir bildirme","lessons":[[["По-моему, этот фильм очень интересный.","Bence bu film çok ilginç.","По-моему sabit bir kalıptır, bence anlamına gelir; hâl eki almaz.","Po-moyemu, etot fil'm ochen' interesnyy."],["Я считаю, что каждый человек должен уметь плавать.","Bence herkes yüzmeyi bilmeli.","Должен + mastar zorunluluk bildirir; считаю, что fikir açar.","Ya schitayu, shto kazhdyy chelovek dolzhen umet' plavat'."],["Я не согласен с тобой, потому что это слишком дорого.","Seninle aynı fikirde değilim, çünkü bu çok pahalı.","Согласен с + araç hâli (с тобой); потому что nedeni bildirir.","Ya ne soglasen s toboy, potomu shto eto slishkom dorogo."],["Мне кажется, лучше поехать туда на поезде, чем на автобусе.","Bence oraya otobüsle değil trenle gitmek daha iyi.","Чем karşılaştırmada -den anlamı verir; на + prepozisyonel hâli araç için.","Mne kazhetsya, luchshe poyekhat' tuda na poyezde, chem na avtobuse."]],[["Что ты думаешь об этой идее?","Bu fikir hakkında ne düşünüyorsun?","Думать о + prepozisyonel hâli; ünlüden önce об kullanılır.","Shto ty dumayesh' ob etoy ideye?"],["Я бы хотел обсудить это с вами подробнее.","Bunu sizinle daha ayrıntılı konuşmak isterim.","Я бы хотел nazik bir istek kalıbıdır; с вами araç hâlidir.","Ya by khotel obsudit' eto s vami podrobneye."],["Если честно, я никогда не любил зиму.","Dürüst olmak gerekirse kışı hiç sevmedim.","Никогда не birlikte kullanılır; Rusçada çift olumsuz doğrudur.","Yesli chestno, ya nikogda ne lyubil zimu."],["Мой брат уверен, что учиться никогда не поздно.","Kardeşim öğrenmenin hiçbir zaman geç olmadığından emin.","Уверен, что kalıbı eminlik bildirir; уверен kısa sıfattır.","Moy brat uveren, shto uchit'sya nikogda ne pozdno."]]]},{"title":"Deneyimler ve hatıralar","lessons":[[["Летом я ездил к бабушке в деревню.","Yazın büyükannemin yanına köye gittim.","Ездил çok yönlü fiildir, gidip gelmeyi anlatır; в деревню yöndür.","Letom ya yezdil k babushke v derevnyu."],["Когда я был маленьким, мы каждое лето ходили на море.","Küçükken her yaz denize giderdik.","Был маленьким: araç hâli; ходили tekrarlanan eylemi anlatır.","Kogda ya byl malen'kim, my kazhdoye leto khodili na more."],["Я никогда не забуду, как мы впервые поехали в горы.","İlk kez dağlara gittiğimizi hiç unutmayacağım.","Забуду tamamlanmış gelecektir; никогда не çift olumsuz yapar.","Ya nikogda ne zabudu, kak my vpervyye poyekhali v gory."],["Пока мы шли по лесу, начался дождь, и нам пришлось вернуться.","Ormanda yürürken yağmur başladı ve geri dönmek zorunda kaldık.","Пока + bitmemiş fiil süreci verir; нам пришлось zorunluluk bildirir.","Poka my shli po lesu, nachalsya dozhd', i nam prishlos' vernut'sya."]],[["В детстве я мечтал стать врачом.","Çocukken doktor olmayı hayal ederdim.","Стать + araç hâli: стать врачом, doktor olmak demektir.","V detstve ya mechtal stat' vrachom."],["Недавно я случайно встретил старого друга на улице.","Geçenlerde sokakta tesadüfen eski bir arkadaşımla karşılaştım.","Canlı varlıkta akuzatif, genitif gibidir: старого друга.","Nedavno ya sluchayno vstretil starovo druga na ulitse."],["Я до сих пор помню свой первый день в школе.","Okuldaki ilk günümü hâlâ hatırlıyorum.","До сих пор hâlâ anlamında kalıp bir ifadedir; свой sahibi belirtir.","Ya do sikh por pomnyu svoy pervyy den' v shkole."],["Благодаря этой поездке я понял, как много значит семья.","Bu yolculuk sayesinde ailenin ne kadar önemli olduğunu anladım.","Благодаря + datif sayesinde anlamını verir: этой поездке.","Blagodarya etoy poyezdke ya ponyal, kak mnogo znachit sem'ya."]]]},{"title":"Ev kiralama ve komşuluk","lessons":[[["Я ищу квартиру, которую можно снять на год.","Bir yıllığına kiralayabileceğim bir daire arıyorum.","Которую dişil akuzatiftir, çünkü квартиру ile cins ve hâl bakımından uyuşur.","Ya ishchu kvartiru, kotoruyu mozhno snyat na god."],["В договоре сказано, что коммунальные услуги оплачивает арендатор.","Sözleşmede aidat ve faturaları kiracının ödediği yazıyor.","Сказано nötr kısa edilgen sıfat-fiildir; 'yazılmış, denilmiş' anlamına gelir.","V dogovore skazano, chto kommunal'nyye uslugi oplachivayet arendator."],["Залог вернут, если мы не повредим мебель.","Mobilyalara zarar vermezsek depozito iade edilir.","Вернут öznesi belirsiz üçüncü çoğul şahıstır ve Türkçedeki edilgen anlamı verir.","Zalog vernut, yesli my ne povredim mebel'."],["Хозяин пообещал починить кран до конца недели.","Ev sahibi musluğu hafta sonuna kadar tamir edeceğine söz verdi.","До + genitif 'e kadar' demektir: до конца недели.","Khozyain poobeshchal pochinit' kran do kontsa nedeli."]],[["Соседи сверху шумят по ночам, и я не могу уснуть.","Üst komşular geceleri gürültü yapıyor, uyuyamıyorum.","По ночам: по + çoğul datif tekrarlanan zamanı bildirir, 'geceleri'.","Sosedi sverkhu shumyat po nocham, i ya ne mogu usnut'."],["Не могли бы вы сделать музыку потише?","Müziği biraz kısar mısınız?","Не могли бы вы çok nazik bir rica kalıbıdır; потише 'biraz daha sessiz'.","Ne mogli by vy sdelat' muzyku potishe?"],["Мы познакомились с соседкой, когда она принесла нам пирог.","Komşumuzla, bize turta getirdiğinde tanıştık.","Познакомиться с + enstrümental: с соседкой, yani 'komşuyla tanışmak'.","My poznakomilis' s sosedkoy, kogda ona prinesla nam pirog."],["Хорошо, что в нашем доме есть лифт, ведь мы живём на девятом этаже.","Evimizde asansör olması iyi, çünkü dokuzuncu katta oturuyoruz.","Sıra sayıları sıfat gibi çekilir: на девятом этаже prepozisyonel hâldedir.","Khorosho, chto v nashem dome yest' lift, ved' my zhivyom na devyatom etazhe."]]]},{"title":"Şikâyet ve iade","lessons":[[["Я купил этот чайник на прошлой неделе, но он уже не работает.","Bu çaydanlığı geçen hafta aldım ama artık çalışmıyor.","На прошлой неделе: zaman bildiren на + prepozisyonel, 'geçen hafta'.","Ya kupil etot chaynik na proshloy nedele, no on uzhe ne rabotayet."],["Можно ли вернуть товар, если он мне не подошёл?","Ürün bana uymadıysa iade edebilir miyim?","Можно ли 'mümkün mü' demenin biraz daha resmî bir yoludur; подошёл 'uydu, yaradı'.","Mozhno li vernut' tovar, yesli on mne ne podoshyol?"],["Сохраните чек: без него деньги вам не вернут.","Fişi saklayın, onsuz paranız iade edilmez.","Edat sonrası zamirin başına н- gelir: без него (без + genitif).","Sokhranite chek: bez nego den'gi vam ne vernut."],["К сожалению, на этот товар гарантия не распространяется.","Maalesef bu ürünü garanti kapsamıyor.","Распространяться на + akuzatif 'kapsamak' demektir; Türkçeden farklı olarak ürün akuzatiftedir.","K sozhaleniyu, na etot tovar garantiya ne rasprostranyayetsya."]],[["Я хотел бы подать жалобу на качество обслуживания.","Hizmet kalitesi hakkında şikâyette bulunmak istiyorum.","Хотел бы şart kipiyle nazik bir istektir; жалоба на + akuzatif 'şikâyet'.","Ya khotel by podat' zhalobu na kachestvo obsluzhivaniya."],["Вместо заказанной пиццы нам принесли совсем другую.","Sipariş ettiğimiz pizza yerine bize tamamen başka bir pizza getirdiler.","Вместо + genitif 'yerine'; заказанной edilgen sıfat-fiildir, 'sipariş edilmiş'.","Vmesto zakazannoy pitstsy nam prinesli sovsem druguyu."],["Менеджер извинился и предложил скидку на следующий заказ.","Müdür özür diledi ve bir sonraki siparişte indirim önerdi.","Извиниться her zaman -ся ile kullanılır ve 'özür dilemek' anlamına gelir.","Menedzher izvinilsya i predlozhil skidku na sleduyushchiy zakaz."],["Если проблему не решат, я обращусь в службу защиты прав потребителей.","Sorun çözülmezse tüketici hakları koruma servisine başvuracağım.","Обратиться в + akuzatif 'bir kuruma başvurmak'; не решат belirsiz özneli üçüncü çoğuldur.","Yesli problemu ne reshat, ya obrashchus' v sluzhbu zashchity prav potrebiteley."]]]},{"title":"Kitap, film ve müzik","lessons":[[["Недавно я прочитал роман, который невозможно было отложить.","Geçenlerde elimden bırakamadığım bir roman okudum.","Невозможно было + mastar geçmişte 'imkânsızdı' demektir; отложить 'kenara koymak'.","Nedavno ya prochital roman, kotoryy nevozmozhno bylo otlozhit'."],["Фильм оказался интереснее, чем я ожидал.","Film beklediğimden daha ilginç çıktı.","Оказаться 'ortaya çıkmak' demektir; чем я ожидал 'beklediğimden' karşılaştırmasını kurar.","Fil'm okazalsya interesneye, chem ya ozhidal."],["Мне больше нравятся книги, по которым потом снимают фильмы.","Daha çok, sonradan filme çekilen kitapları severim.","Снимать фильм по книге 'kitaba dayanarak film çekmek' demektir; по + datif.","Mne bol'she nravyatsya knigi, po kotorym potom snimayut fil'my."],["Я не любитель классики, зато обожаю джаз.","Klasik müzik meraklısı değilim ama caza bayılırım.","Зато 'ama karşılığında' demektir; bir eksikliği başka bir artıyla dengeler.","Ya ne lyubitel' klassiki, zato obozhayu dzhaz."]],[["Билеты на концерт раскупили за один день.","Konser biletleri bir günde tükendi.","За + akuzatif 'içinde' anlamı verir; раскупили öznesi belirsiz çoğul şahıstır.","Bilety na kontsert raskupili za odin den'."],["Этот певец популярен не только в России, но и за рубежом.","Bu şarkıcı yalnızca Rusya'da değil yurt dışında da popüler.","Не только ..., но и ... 'yalnızca ... değil, ... da' kalıbıdır; популярен kısa sıfattır.","Etot pevets populyaren ne tol'ko v Rossii, no i za rubezhom."],["Пока я слушал музыку, я совсем забыл о времени.","Müzik dinlerken zamanı tamamen unuttum.","Забыть о + prepozisyonel 'bir şeyi unutmak'; пока eşzamanlı eylemi bildirir.","Poka ya slushal muzyku, ya sovsem zabyl o vremeni."],["Посоветуйте что-нибудь почитать на русском языке для начинающих.","Rusça başlangıç seviyesi için okunacak bir şey önerir misiniz?","-нибудь 'herhangi' anlamı katar; почитать 'biraz okumak'.","Posovetuyte chto-nibud' pochitat' na russkom yazyke dlya nachinayushchikh."]]]}],"B2":[{"title":"Haberler ve toplum","lessons":[[["В городе построили новую линию метро, которая соединяет центр с окраиной.","Şehirde merkezi banliyöyle birleştiren yeni bir metro hattı yapıldı.","Которая dişil, линия ile uyuşur; построили belirsiz özneli edilgendir.","V gorode postroili novuyu liniyu metro, kotoraya soyedinyayet tsentr s okrainoy."],["Поскольку число жителей растёт, городские службы планируют расширить сеть автобусных маршрутов.","Nüfus arttığı için şehir hizmetleri otobüs hatları ağını genişletmeyi planlıyor.","Поскольку nedensel söylem bağlacıdır; число жителей: genitif.","Poskol'ku chislo zhiteley rastyot, gorodskiye sluzhby planiruyut rasshirit' set' avtobusnykh marshrutov."],["Многие пассажиры, пользующиеся общественным транспортом, жалуются на долгое ожидание.","Toplu taşıma kullanan birçok yolcu uzun bekleme süresinden şikâyet ediyor.","Пользующиеся şimdiki zaman sıfat-fiilidir (причастие), kullanan demektir.","Mnogiye passazhiry, pol'zuyushchiyesya obshchestvennym transportom, zhaluyutsya na dolgoye ozhidaniye."],["Если бы на дорогах было меньше машин, люди добирались бы до работы гораздо быстрее.","Yollarda daha az araba olsaydı insanlar işe çok daha hızlı ulaşırdı.","Если бы ... бы: gerçek dışı koşul, her iki yanda geçmiş biçim kullanılır.","Yesli by na dorogakh bylo men'she mashin, lyudi dobiralis' by do raboty gorazdo bystreye."]],[["Всё больше молодых людей участвует в волонтёрских проектах в своих городах.","Gençlerin giderek daha fazlası kendi şehirlerindeki gönüllülük projelerine katılıyor.","Всё больше + genitif çoğul (молодых людей); fiil tekil gelir.","Vsyo bol'she molodykh lyudey uchastvuyet v volontyorskikh proyektakh v svoikh gorodakh."],["Организаторы, которые не получают за это зарплату, работают ради пользы всего общества.","Bunun için maaş almayan organizatörler tüm toplumun yararı için çalışıyor.","Которые ile ilgi cümlesi kurulur; ради + genitif uğruna demektir.","Organizatory, kotoryye ne poluchayut za eto zarplatu, rabotayut radi pol'zy vsevo obshchestva."],["Благодаря волонтёрам, помогающим пожилым людям, многие из них перестали чувствовать себя одинокими.","Yaşlılara yardım eden gönüllüler sayesinde onların çoğu kendini yalnız hissetmeyi bıraktı.","Перестать + bitmemiş mastar; помогающим şimdiki zaman sıfat-fiilidir.","Blagodarya volontyoram, pomogayushchim pozhilym lyudyam, mnogiye iz nikh perestali chuvstvovat' sebya odinokimi."],["Несмотря на то что времени у всех мало, такая помощь делает город добрее.","Herkesin zamanı kısıtlı olsa da bu tür yardım şehri daha sıcak bir yer yapar.","Несмотря на то что: karşıtlık bağlacı, Türkçede -e rağmen karşılığıdır.","Nesmotrya na to, shto vremeni u vsekh malo, takaya pomoshch' delayet gorod dobreye."]]]},{"title":"Çevre ve sürdürülebilirlik","lessons":[[["В нашем городе пластик, который собирают отдельно, отправляют на переработку.","Şehrimizde ayrı toplanan plastik geri dönüşüme gönderiliyor.","Belirsiz özneli 3. çoğul fiil (собирают) Türkçe edilgen anlam verir.","V nashem gorode plastik, kotoryy sobirayut otdel'no, otpravlyayut na pererabotku."],["Бумага и стекло перерабатываются так же легко, как и металл.","Kâğıt ve cam, metal kadar kolay geri dönüştürülür.","Перерабатываются: -ся ile edilgen yapı, -ılır eki gibidir.","Bumaga i steklo pererabatyvayutsya tak zhe legko, kak i metall."],["Если бы все сортировали мусор дома, свалки росли бы гораздо медленнее.","Herkes çöpü evde ayrıştırsaydı çöplükler çok daha yavaş büyürdü.","Если бы ile gerçek dışı koşul; бы yan cümlede ve ana cümlede gelir.","Yesli by vse sortirovali musor doma, svalki rosli by gorazdo medlenneye."],["Покупая продукты без упаковки, мы не только экономим деньги, но и сокращаем отходы.","Ürünleri ambalajsız alarak yalnızca tasarruf etmekle kalmaz, atıkları da azaltırız.","Покупая zarf-fiildir (деепричастие), Türkçedeki -erek gibi; без + genitif.","Pokupaya produkty bez upakovki, my ne tol'ko ekonomim den'gi, no i sokrashchayem otkhody."]],[["Сегодня всё чаще говорят о том, что энергию нужно беречь.","Bugün enerjiyi korumak gerektiği giderek daha sık dile getiriliyor.","Говорят belirsiz özne; о том, что cümleyi isim gibi bağlar.","Sevodnya vsyo chashche govoryat o tom, shto energiyu nuzhno berech'."],["Солнечные панели, установленные на крышах домов, уже снижают счета за электричество.","Evlerin çatılarına kurulmuş güneş panelleri elektrik faturalarını şimdiden düşürüyor.","Установленные edilgen geçmiş sıfat-fiilidir; kurulmuş anlamı verir.","Solnechnyye paneli, ustanovlennyye na kryshakh domov, uzhe snizhayut scheta za elektrichestvo."],["Города, в которых много зелени, летом заметно прохладнее, чем те, что застроены бетоном.","Yeşilliğin bol olduğu şehirler yazın betonla kaplı şehirlerden belirgin biçimde daha serindir.","В которых: ilgi zamiri prepozisyonel hâlinde; много + genitif (зелени).","Goroda, v kotorykh mnogo zeleni, letom zametno prokhladneye, chem te, shto zastroyeny betonom."],["Хотя изменить климат одному человеку не под силу, каждое маленькое решение имеет значение.","İklimi değiştirmek tek bir insanın gücünü aşsa da her küçük karar önem taşır.","Одному человеку не под силу: datifli yapı, birinin gücü yetmez demektir.","Khotya izmenit' klimat odnomu cheloveku ne pod silu, kazhdoye malen'koye resheniye imeyet znacheniye."]]]},{"title":"Tartışma ve ikna","lessons":[[["Я понимаю вашу точку зрения, однако не могу с ней полностью согласиться.","Bakış açınızı anlıyorum, ancak ona tamamen katılamıyorum.","Однако ancak anlamında söylem bağlacıdır; с ней: н eklenir.","Ya ponimayu vashu tochku zreniya, odnako ne mogu s ney polnost'yu soglasit'sya."],["Прежде чем спорить, давайте выясним, о чём именно идёт речь.","Tartışmadan önce tam olarak ne hakkında konuştuğumuzu açıklığa kavuşturalım.","Прежде чем + mastar: meden önce; идёт речь о + prepozisyonel hâli.","Prezhde chem sporit', davayte vyyasnim, o chyom imenno idyot rech'."],["Если бы вы привели больше фактов, нам было бы проще принять это решение.","Daha fazla olgu sunsaydınız bu kararı almamız daha kolay olurdu.","Нам было бы проще: datifli yapı ve бы ile varsayım kurulur.","Yesli by vy priveli bol'she faktov, nam bylo by proshche prinyat' eto resheniye."],["Поскольку аргументы, приведённые обеими сторонами, звучат убедительно, решить спор оказалось непросто.","Her iki tarafın getirdiği deliller ikna edici göründüğü için anlaşmazlığı çözmek kolay olmadı.","Приведённые edilgen sıfat-fiildir; обеими сторонами araç hâlindedir.","Poskol'ku argumenty, privedyonnyye obeimi storonami, zvuchat ubeditel'no, reshit' spor okazalos' neprosto."]],[["Мне кажется, что вы недооцениваете риски, о которых мы только что говорили.","Bana öyle geliyor ki az önce konuştuğumuz riskleri hafife alıyorsunuz.","О которых: ilgi zamiri, ön ek + prepozisyonel hâli (çoğul).","Mne kazhetsya, shto vy nedootsenivayete riski, o kotorykh my tol'ko shto govorili."],["Чтобы убедить собеседника, важно не только говорить правду, но и уметь слушать.","Karşındakini ikna etmek için yalnızca doğruyu söylemek değil dinlemeyi de bilmek önemlidir.","Чтобы + mastar amaç bildirir; не только ..., но и: yalnızca ... değil.","Shtoby ubedit' sobesednika, vazhno ne tol'ko govorit' pravdu, no i umet' slushat'."],["Человек, которого вам удалось убедить, редко меняет мнение без новых причин.","İkna etmeyi başardığınız kişi yeni bir neden olmadan nadiren fikrini değiştirir.","Которого: canlı eril, akuzatif genitif ile aynı biçimdedir; вам удалось datifli.","Chelovek, kotorovo vam udalos' ubedit', redko menyayet mneniye bez novykh prichin."],["Споры не заканчиваются ничем хорошим, если каждый пытается доказать, что именно он прав.","Herkes tam da kendisinin haklı olduğunu kanıtlamaya çalışırsa tartışmalar iyi bir sonuçla bitmez.","Заканчиваются: -ся fiili kendiliğinden bitmeyi anlatır; ничем: araç hâli.","Spory ne zakanchivayutsya nichem khoroshim, yesli kazhdyy pytayetsya dokazat', shto imenno on prav."]]]},{"title":"Sağlıklı yaşam ve ruh hâli","lessons":[[["Врачи советуют спать не меньше семи часов, чтобы организм успевал восстанавливаться.","Doktorlar vücudun toparlanabilmesi için en az yedi saat uyumayı öneriyor.","Чтобы + geçmiş biçim, öznesi farklı olunca kullanılır; семи часов: genitif.","Vrachi sovetuyut spat' ne men'she semi chasov, shtoby organizm uspeval vosstanavlivat'sya."],["Люди, которые регулярно занимаются спортом, реже сталкиваются со стрессом и усталостью.","Düzenli spor yapan insanlar stres ve yorgunlukla daha az karşılaşır.","Заниматься спортом, сталкиваться со стрессом: fiiller araç hâli ister.","Lyudi, kotoryye regulyarno zanimayutsya sportom, rezhe stalkivayutsya so stressom i ustalost'yu."],["Прогулка, длящаяся хотя бы полчаса, помогает отвлечься от тревожных мыслей и улучшает настроение.","En az yarım saat süren bir yürüyüş kaygılı düşüncelerden uzaklaşmaya yardım eder ve ruh hâlini düzeltir.","Длящаяся: şimdiki zaman sıfat-fiili, süren demektir; от + genitif.","Progulka, dlyashchayasya khotya by polchasa, pomogayet otvlech'sya ot trevozhnykh mysley i uluchshayet nastroyeniye."],["Несмотря на занятость, я стараюсь не брать работу домой, поскольку отдых тоже важен.","Yoğun olmama rağmen işi eve götürmemeye çalışıyorum, çünkü dinlenmek de önemli.","Несмотря на + akuzatif; не + bitmemiş mastar (брать) vazgeçmeyi gösterir.","Nesmotrya na zanyatost', ya starayus' ne brat' rabotu domoy, poskol'ku otdykh tozhe vazhen."]],[["Когда меня охватывает тревога, я глубоко дышу и считаю до десяти.","Kaygı beni sardığında derin nefes alıp ona kadar sayarım.","Охватывает bitmemiş görünüşte tekrarlanan durumu anlatır; до + genitif.","Kogda menya okhvatyvayet trevoga, ya gluboko dyshu i schitayu do desyati."],["Книга, прочитанная перед сном, помогает мне быстрее расслабиться и забыть о проблемах.","Uyumadan önce okunan kitap, rahatlamama ve sorunları unutmama yardım eder.","Прочитанная edilgen geçmiş sıfat-fiildir; перед сном: araç hâli.","Kniga, prochitannaya pered snom, pomogayet mne bystreye rasslabit'sya i zabyt' o problemakh."],["Чем больше я общаюсь с близкими, тем спокойнее чувствую себя в трудные дни.","Yakınlarımla ne kadar çok vakit geçirirsem zor günlerde kendimi o kadar huzurlu hissederim.","Чем ..., тем + karşılaştırma yapısı: ne kadar ... o kadar.","Chem bol'she ya obshchayus' s blizkimi, tem spokoyneye chuvstvuyu sebya v trudnyye dni."],["Психологи считают, что эмоции, которые мы подавляем, рано или поздно дают о себе знать.","Psikologlara göre bastırdığımız duygular er ya da geç kendini belli eder.","Давать о себе знать: kendini hissettirmek deyimi; который ile ilgi cümlesi.","Psikhologi schitayut, shto emotsii, kotoryye my podavlyayem, rano ili pozdno dayut o sebe znat'."]]]},{"title":"Kariyer ve toplantılar","lessons":[[["Завтра в десять утра состоится встреча, на которой мы обсудим итоги квартала.","Yarın sabah onda, çeyrek dönemin sonuçlarını konuşacağımız bir toplantı yapılacak.","На которой: dişil ilgi zamiri prepozisyonel hâlinde; состоится -ся'li gelecek.","Zavtra v desyat' utra sostoitsya vstrecha, na kotoroy my obsudim itogi kvartala."],["Прошу всех заранее прочитать презентацию, чтобы не тратить время на пояснения.","Açıklamalara zaman harcamamak için herkesten sunumu önceden okumasını rica ederim.","Чтобы не + bitmemiş mastar; прочитать baştan sona okumayı anlatır.","Proshu vsekh zaraneye prochitat' prezentatsiyu, shtoby ne tratit' vremya na poyasneniya."],["Если дедлайн перенесут, нам придётся пересмотреть план и заново распределить задачи.","Son teslim tarihi ertelenirse planı gözden geçirip görevleri yeniden dağıtmak zorunda kalacağız.","Перенесут belirsiz özneli, edilgen anlamlıdır; нам придётся: zorunda kalmak.","Yesli dedlayn perenesut, nam pridyotsya peresmotret' plan i zanovo raspredelit' zadachi."],["Коллега, выступавший на встрече, предложил решение, которое устроило всех, хотя сначала возникли споры.","Toplantıda konuşan iş arkadaşı, başta tartışmalar çıksa da herkesi memnun eden bir çözüm önerdi.","Выступавший geçmiş zaman sıfat-fiilidir (-вший); который ilgi cümlesi kurar.","Kollega, vystupavshiy na vstreche, predlozhil resheniye, kotoroye ustroilo vsekh, khotya snachala voznikli spory."]],[["Я хочу перейти в отдел маркетинга, потому что мне интересна работа с клиентами.","Müşterilerle çalışmak ilgimi çektiği için pazarlama departmanına geçmek istiyorum.","Перейти в + akuzatif: ön ekli hareket fiili; мне интересна: datifli yapı.","Ya khochu pereyti v otdel marketinga, potomu shto mne interesna rabota s kliyentami."],["Мне предложили должность руководителя группы, но я ещё не решил, соглашаться ли.","Bana grup lideri pozisyonu teklif ettiler ama kabul edip etmeyeceğime henüz karar vermedim.","Ли dolaylı soru parçacığıdır; предложили belirsiz özneli edilgen anlamlıdır.","Mne predlozhili dolzhnost' rukovoditelya gruppy, no ya yeshchyo ne reshil, soglashat'sya li."],["Опыт, который вы получили на прежней работе, пригодится вам и на новом месте.","Önceki işinizde edindiğiniz deneyim yeni yerde de işinize yarayacak.","Пригодиться + datif: вам пригодится, işine yarar anlamındadır.","Opyt, kotoryy vy poluchili na prezhney rabote, prigoditsya vam i na novom meste."],["Хотя карьера, построенная за несколько лет, кажется стабильной, многие всё равно решаются на перемены.","Birkaç yılda kurulan kariyer istikrarlı görünse de birçok kişi yine de değişime karar veriyor.","Построенная edilgen sıfat-fiildir; решаться на + akuzatif: göze almak.","Khotya kar'yera, postroyennaya za neskol'ko let, kazhetsya stabil'noy, mnogiye vsyo ravno reshayutsya na peremeny."]]]},{"title":"Medya ve sosyal medya","lessons":[[["Социальные сети превратились в основной источник новостей для молодёжи.","Sosyal ağlar gençler için başlıca haber kaynağına dönüştü.","Превратиться в + akuzatif 'dönüşmek' demektir; fiil -ся ile biter.","Sotsial'nyye seti prevratilis' v osnovnoy istochnik novostey dlya molodyozhi."],["Алгоритмы подбирают контент так, что мы редко видим мнения, отличные от наших.","Algoritmalar içeriği öyle seçiyor ki bizimkinden farklı görüşleri nadiren görüyoruz.","Отличные от + genitif 'şundan farklı' demektir; так, что 'öyle ki' sonucu bağlar.","Algoritmy podbirayut kontent tak, chto my redko vidim mneniya, otlichnyye ot nashikh."],["Прежде чем делиться сенсационной новостью, следует проверить, не фейк ли это.","Sansasyonel bir haberi paylaşmadan önce sahte olup olmadığını kontrol etmek gerekir.","Не ... ли 'acaba ... değil mi' diye dolaylı soru kurar; следует + mastar 'gerekir'.","Prezhde chem delit'sya sensatsionnoy novost'yu, sleduyet proverit', ne feyk li eto."],["Журналисты вынуждены гнаться за кликами, из-за чего страдает качество материалов.","Gazeteciler tıklanma peşinde koşmak zorunda kalıyor, bu yüzden içeriklerin kalitesi düşüyor.","Из-за чего 'bu yüzden' önceki cümlenin tamamına gönderme yapar.","Zhurnalisty vynuzhdeny gnat'sya za klikami, iz-za chego stradayet kachestvo materialov."]],[["Нельзя безоговорочно доверять информации, у которой нет указанного источника.","Kaynağı belirtilmemiş bilgiye koşulsuz güvenilmez.","Доверять + datif ister: информации; у которой нет 'ki ... yok' anlamındadır.","Nel'zya bezogovorochno doveryat' informatsii, u kotoroy net ukazannovo istochnika."],["Блогеры, у которых миллионы подписчиков, фактически формируют общественное мнение.","Milyonlarca takipçisi olan blog yazarları fiilen kamuoyunu şekillendiriyor.","У которых 'ki onların ... var' demektir ve sahiplik bildiren ilgi cümlesi kurar.","Blogery, u kotorykh milliony podpischikov, fakticheski formiruyut obshchestvennoye mneniye."],["Не успел вспыхнуть скандал, как о нём уже писали все издания.","Skandal patlak verir vermez bütün yayınlar bunu yazmaya başlamıştı bile.","Не успел ..., как ... 'henüz ... olmuştu ki' kalıbıdır; о нём prepozisyonel zamirdir.","Ne uspel vspykhnut' skandal, kak o nyom uzhe pisali vse izdaniya."],["Хотя реклама и кажется безобидной, она незаметно влияет на наши решения.","Reklam zararsız görünse de kararlarımızı fark ettirmeden etkiler.","Влиять на + akuzatif 'etkilemek' demektir; хотя 'her ne kadar' anlamındadır.","Khotya reklama i kazhetsya bezobidnoy, ona nezametno vliyayet na nashi resheniya."]]]},{"title":"Kişisel finans ve yatırım","lessons":[[["Эксперты советуют откладывать не менее десяти процентов от дохода.","Uzmanlar gelirin en az yüzde onunu kenara koymayı öneriyor.","Советовать + mastar; genel öğütte bitmemiş görünüş (откладывать) tercih edilir.","Eksperty sovetuyut otkladyvat' ne meneye desyati protsentov ot dokhoda."],["Из-за инфляции сбережения, лежащие на счёте, постепенно обесцениваются.","Enflasyon yüzünden hesapta duran birikimler giderek değer kaybediyor.","Лежащие şimdiki zaman sıfat-fiilidir; 'duran' anlamında isme bağlanır.","Iz-za inflyatsii sberezheniya, lezhashchiye na schyote, postepenno obestsenivayutsya."],["Брать кредит имеет смысл только тогда, когда вы уверены, что сможете его погасить.","Kredi çekmenin anlamı ancak geri ödeyebileceğinizden emin olduğunuzda vardır.","Иметь смысл + mastar 'anlamlı olmak'; только тогда, когда 'ancak ... zaman'.","Brat' kredit imeyet smysl tol'ko togda, kogda vy uvereny, chto smozhete yego pogasit'."],["Диверсификация портфеля помогает снизить риски, не жертвуя доходностью.","Portföy çeşitlendirmesi getiriden fedakârlık etmeden riski azaltmaya yardım eder.","Жертвуя zarf-fiildir; жертвовать + enstrümental 'bir şeyden fedakârlık etmek'.","Diversifikatsiya portfelya pomogayet snizit' riski, ne zhertvuya dokhodnost'yu."]],[["Если бы я начал копить раньше, сейчас у меня была бы подушка безопасности.","Daha erken birikim yapmaya başlasaydım şimdi bir güvencem olurdu.","Подушка безопасности mecazen 'mali güvence, acil durum fonu' anlamına gelir.","Yesli by ya nachal kopit' ran'she, seychas u menya byla by podushka bezopasnosti."],["Цены на жильё выросли настолько, что многим молодым семьям ипотека недоступна.","Konut fiyatları o kadar arttı ki birçok genç aile için mortgage erişilemez hâle geldi.","Kişi datiftedir (многим семьям); недоступна kısa sıfat olarak ipoteka ile uyuşur.","Tseny na zhil'yo vyrosli nastol'ko, chto mnogim molodym sem'yam ipoteka nedostupna."],["Налоговый вычет позволяет вернуть часть денег, потраченных на лечение или учёбу.","Vergi indirimi, tedaviye ya da eğitime harcanan paranın bir kısmını geri almaya olanak tanır.","Потраченных geçmiş edilgen sıfat-fiildir; денег çoğul genitif olduğu için bu biçimde gelir.","Nalogovyy vychet pozvolyayet vernut' chast' deneg, potrachennykh na lecheniye ili uchyobu."],["Прежде чем вкладывать деньги, нужно понимать, за счёт чего обещана высокая доходность.","Para yatırmadan önce yüksek getirinin neye dayanarak vaat edildiğini anlamak gerekir.","За счёт + genitif 'sayesinde, ... karşılığında' demektir; обещана kısa edilgen biçimdir.","Prezhde chem vkladyvat' den'gi, nuzhno ponimat', za schyot chego obeshchana vysokaya dokhodnost'."]]]},{"title":"Kültürler arası iletişim","lessons":[[["То, что в одной стране считается вежливым, в другой может показаться грубым.","Bir ülkede nazik sayılan şey bir başkasında kaba görünebilir.","То, что 'şey ki' demektir ve cümleyi özne yapar; считаться + enstrümental 'sayılmak'.","To, chto v odnoy strane schitayetsya vezhlivym, v drugoy mozhet pokazat'sya grubym."],["Переехав в другую страну, я столкнулся с языковым барьером и непривычными обычаями.","Başka bir ülkeye taşınınca dil bariyeri ve alışılmadık âdetlerle karşılaştım.","Переехав zarf-fiildir; столкнуться с + enstrümental 'ile karşılaşmak' demektir.","Pereyekhav v druguyu stranu, ya stolknulsya s yazykovym bar'yerom i neprivychnymi obychayami."],["Дело не только в словах: жесты и интонация нередко говорят больше.","Mesele yalnızca sözcüklerde değil: jestler ve tonlama çoğu zaman daha fazlasını söyler.","Дело в + prepozisyonel 'mesele şudur ki' anlamında kullanılır.","Delo ne tol'ko v slovakh: zhesty i intonatsiya neredko govoryat bol'she."],["Чтобы избежать недоразумений, полезно заранее узнать, как принято вести себя в гостях.","Yanlış anlamalardan kaçınmak için misafirlikte nasıl davranıldığını önceden öğrenmek yararlıdır.","Принято 'âdet olan, uygun görülen' demektir ve toplumsal normu anlatır.","Chtoby izbezhat' nedorazumeniy, polezno zaraneye uznat', kak prinyato vesti sebya v gostyakh."]],[["Многие русские считают, что приходить в гости с пустыми руками неприлично.","Birçok Rus, misafirliğe eli boş gitmeyi ayıp sayar.","С пустыми руками 'eli boş' demektir; неприлично kişisiz yüklemdir.","Mnogiye russkiye schitayut, chto prikhodit' v gosti s pustymi rukami neprilichno."],["Прямота в общении ценится здесь выше, чем умение уклоняться от острых тем.","Burada iletişimde açık sözlülük, hassas konulardan sıyrılma becerisinden daha çok değer görür.","Ценится -ся ile edilgen anlam verir; выше, чем 'daha yüksek ... -den'.","Pryamota v obshchenii tsenitsya zdes' vyshe, chem umeniye uklonyat'sya ot ostrykh tem."],["Я привык к тому, что соседи здороваются даже с незнакомыми людьми.","Komşuların tanımadıkları insanlara bile selam vermesine alıştım.","Привыкнуть к тому, что ... 'şuna alışmak' için к + datif kullanılır.","Ya privyk k tomu, chto sosedi zdorovayutsya dazhe s neznakomymi lyud'mi."],["Какими бы разными мы ни были, нас объединяет желание понять друг друга.","Ne kadar farklı olursak olalım, bizi birbirimizi anlama isteği birleştirir.","Какими бы ... ни 'ne kadar ... olursa olsun' demektir; ни kelimesi olumsuzluk değildir.","Kakimi by raznymi my ni byli, nas obyedinyayet zhelaniye ponyat' drug druga."]]]}],"C1":[{"title":"Soyut kavramlar ve eleştirel düşünce","lessons":[[["Любое утверждение необходимо подвергать критическому анализу, прежде чем принимать его на веру.","Her iddiayı, körü körüne kabul etmeden önce eleştirel bir analizden geçirmek gerekir.","Подвергать анализу sabit bir eşdizimdir; 'analize tabi tutmak' demektir.","Lyuboye utverzhdeniye neobkhodimo podvergat' kriticheskomu analizu, prezhde chem prinimat' yego na veru."],["Спор, основанный на фактах, продуктивнее дискуссии, построенной на эмоциях.","Gerçeklere dayanan bir tartışma, duygulara kurulu bir tartışmadan daha verimlidir.","Sıfat-fiil (основанный, построенной) ismin ardından virgülle ayrılıp yan cümle işi görür.","Spor, osnovannyy na faktakh, produktivneye diskussii, postroyennoy na emotsiyakh."],["Рассуждая о свободе, нельзя забывать об ответственности, которую она налагает.","Özgürlük üzerine düşünürken, onun yüklediği sorumluluğu unutmamak gerekir.","Рассуждая bir zarf-fiildir; ana cümlenin öznesiyle aynı kişiyi anlatır.","Rassuzhdaya o svobode, nel'zya zabyvat' ob otvetstvennosti, kotoruyu ona nalagayet."],["Чем глубже мы вникаем в проблему, тем очевиднее становится её многогранность.","Soruna ne kadar derinlemesine girersek, çok yönlülüğü o kadar belirginleşir.","Чем... тем + karşılaştırma yapısı 'ne kadar... o kadar' anlamı verir.","Chem glubzhe my vnikayem v problemu, tem ochevidneye stanovitsya yeyo mnogogrannost'."]],[["Причинно-следственные связи далеко не всегда лежат на поверхности.","Neden-sonuç ilişkileri hiç de her zaman yüzeyde durmaz.","Далеко не всегда, 'hiç de her zaman değil' diyerek olumsuzu güçlendirir.","Prichinno-sledstvennyye svyazi daleko ne vsegda lezhat na poverkhnosti."],["Прежде чем делать выводы, стоит убедиться в достоверности источников информации.","Sonuç çıkarmadan önce bilgi kaynaklarının güvenilirliğinden emin olmakta fayda var.","Стоит + mastar, 'yapmaya değer, yapmalı' demenin nazik bir yoludur.","Prezhde chem delat' vyvody, stoit ubedit'sya v dostovernosti istochnikov informatsii."],["Обобщение, сделанное на основе единичного случая, неизбежно оказывается поверхностным.","Tek bir olaya dayanarak yapılan genelleme kaçınılmaz olarak yüzeysel kalır.","Оказываться + araç hâli, 'sonunda öyle çıkmak' anlamını verir.","Obobshcheniye, sdelannoye na osnove yedinichnovo sluchaya, neizbezhno okazyvayetsya poverkhnostnym."],["Истина, как правило, лежит где-то посередине, и умение сомневаться ценится выше уверенности.","Hakikat genellikle bir yerlerde ortadadır ve şüphe edebilmek, kesin inançtan daha değerlidir.","Как правило 'genellikle' demektir; araya girerek virgüllerle ayrılır.","Istina, kak pravilo, lezhit gde-to poseredine, i umeniye somnevat'sya tsenitsya vyshe uverennosti."]]]},{"title":"Akademik ve resmi yazışma","lessons":[[["Уважаемая Анна Сергеевна, обращаюсь к Вам с просьбой о консультации по теме диссертации.","Sayın Anna Sergeyevna, tez konusu hakkında danışmanlık talebiyle size başvuruyorum.","Resmî yazıda Вам büyük harfle yazılır; обращаться с просьбой kalıp ifadedir.","Uvazhayemaya Anna Sergeyevna, obrashchayus' k Vam s pros'boy o konsul'tatsii po teme dissertatsii."],["Прошу Вас уделить мне время в удобный для Вас день на следующей неделе.","Gelecek hafta size uygun bir günde bana vakit ayırmanızı rica ederim.","Просить + yönelme hâli + mastar; уделить время 'vakit ayırmak' demektir.","Proshu Vas udelit' mne vremya v udobnyy dlya Vas den' na sleduyushchey nedele."],["К письму прилагаю план исследования, составленный в соответствии с Вашими рекомендациями.","Mektuba, tavsiyelerinize uygun hazırlanmış araştırma planını ekliyorum.","В соответствии с + araç hâli, resmî dilde 'uyarınca' anlamındadır.","K pis'mu prilagayu plan issledovaniya, sostavlennyy v sootvetstvii s Vashimi rekomendatsiyami."],["Заранее благодарен за внимание и надеюсь на дальнейшее плодотворное сотрудничество.","İlginiz için şimdiden teşekkür eder, verimli işbirliğimizin süreceğini umarım.","Resmî mektubu kapatan kalıp; заранее 'önceden' anlamında kullanılır.","Zaraneye blagodaren za vnimaniye i nadeyus' na dal'neysheye plodotvornoye sotrudnichestvo."]],[["В данной статье рассматриваются причины, повлиявшие на снижение интереса к чтению.","Bu makalede okumaya olan ilginin azalmasını etkileyen nedenler ele alınmaktadır.","Данный akademik dilde этот yerine kullanılır; -ся'lı fiil edilgen anlam taşır.","V dannoy stat'ye rassmatrivayutsya prichiny, povliyavshiye na snizheniye interesa k chteniyu."],["Результаты опроса, проведённого среди студентов, свидетельствуют о растущей роли цифровых источников.","Öğrenciler arasında yapılan anketin sonuçları, dijital kaynakların artan rolüne işaret ediyor.","Свидетельствовать о + prepozisyonel hâli; 'göstermek, kanıtlamak' anlamında akademik fiildir.","Rezul'taty oprosa, provedyonnovo sredi studentov, svidetel'stvuyut o rastushchey roli tsifrovykh istochnikov."],["Автор приходит к выводу, что традиционные методы обучения нуждаются в пересмотре.","Yazar, geleneksel öğretim yöntemlerinin yeniden gözden geçirilmesi gerektiği sonucuna varır.","Приходить к выводу 'sonuca varmak'; нуждаться в + bulunma hâli.","Avtor prikhodit k vyvodu, shto traditsionnyye metody obucheniya nuzhdayutsya v peresmotre."],["Дальнейшее изучение данного вопроса представляется целесообразным в рамках междисциплинарного подхода.","Bu konunun daha ileri incelenmesi, disiplinlerarası bir yaklaşım çerçevesinde yerinde görünmektedir.","Sözel isimler (изучение) ve в рамках kalıbı akademik üslubun göstergesidir.","Dal'neysheye izucheniye dannovo voprosa predstavlyayetsya tselesoobraznym v ramkakh mezhdistsiplinarnovo podkhoda."]]]},{"title":"Kültür, sanat ve medya","lessons":[[["Выставка, открывшаяся на прошлой неделе, привлекла внимание не только критиков, но и публики.","Geçen hafta açılan sergi yalnızca eleştirmenlerin değil, halkın da ilgisini çekti.","Не только... но и 'yalnızca... değil, aynı zamanda' anlamında tamamlayıcı bir bağlaçtır.","Vystavka, otkryvshayasya na proshloy nedele, privlekla vnimaniye ne tol'ko kritikov, no i publiki."],["Режиссёр, получивший признание за дебютную картину, на этот раз обратился к документальному жанру.","İlk filmiyle ün kazanan yönetmen bu kez belgesel türüne yöneldi.","Обратиться к + yönelme hâli; 'bir alana yönelmek' anlamında kullanılır.","Rezhissyor, poluchivshiy priznaniye za debyutnuyu kartinu, na etot raz obratilsya k dokumental'nomu zhanru."],["Фильм оставляет двойственное впечатление: безупречная операторская работа не спасает слабый сценарий.","Film çelişkili bir izlenim bırakıyor: kusursuz görüntü yönetimi zayıf senaryoyu kurtarmıyor.","Eleştiri dilinde оставлять впечатление sık kullanılan bir eşdizimdir.","Fil'm ostavlyayet dvoystvennoye vpechatleniye: bezuprechnaya operatorskaya rabota ne spasayet slabyy stsenariy."],["Несмотря на сдержанные отзывы, спектакль неизменно собирает полные залы.","Temkinli eleştirilere rağmen oyun her seferinde salonları dolduruyor.","Несмотря на + akuzatif 'rağmen'; неизменно 'her seferinde, değişmeden' demektir.","Nesmotrya na sderzhannyye otzyvy, spektakl' neizmenno sobirayet polnyye zaly."]],[["Современные медиа формируют общественное мнение значительно быстрее, чем это удавалось газетам.","Modern medya, kamuoyunu gazetelerin başarabildiğinden çok daha hızlı biçimlendiriyor.","Значительно + karşılaştırma, farkı vurgular; удаваться + yönelme hâli 'başarmak'.","Sovremennyye media formiruyut obshchestvennoye mneniye znachitel'no bystreye, chem eto udavalos' gazetam."],["Заголовок, рассчитанный на мгновенный отклик, нередко искажает суть самой публикации.","Anında tepki çekmek için tasarlanan başlık, çoğu zaman yazının özünü çarpıtır.","Нередко 'sık sık' demektir; olumsuz görünümlü ama olumlu anlamlıdır.","Zagolovok, rasschitannyy na mgnovennyy otklik, neredko iskazhayet sut' samoy publikatsii."],["Перед тем как делиться новостью, полезно проверить, кто стоит за её публикацией.","Bir haberi paylaşmadan önce, yayının arkasında kimin olduğunu kontrol etmek faydalıdır.","Перед тем как + fiil, 'önce' anlamlı zaman yan cümlesi kurar.","Pered tem kak delit'sya novost'yu, polezno proverit', kto stoit za yeyo publikatsiyey."],["Хорошая рецензия не пересказывает сюжет, а помогает читателю увидеть произведение по-новому.","İyi bir eleştiri konuyu anlatmaz, okurun eseri yeni bir gözle görmesine yardım eder.","Не..., а... karşıtlığı vurgulu kurulur; по-новому 'yeni bir biçimde' demektir.","Khoroshaya retsenziya ne pereskazyvayet syuzhet, a pomogayet chitatelyu uvidet' proizvedeniye po-novomu."]]]},{"title":"Diplomasi ve nezaket","lessons":[[["Позвольте поблагодарить вас за тёплый приём и выразить надежду на плодотворные переговоры.","Sıcak karşılama için teşekkür etmeme ve verimli müzakerelere dair umudumu dile getirmeme izin verin.","Позвольте + mastar, resmî konuşmalarda söze başlamanın kibar kalıbıdır.","Pozvol'te poblagodarit' vas za tyoplyy priyom i vyrazit' nadezhdu na plodotvornyye peregovory."],["Мы были бы признательны, если бы вы направили нам проект соглашения заблаговременно.","Anlaşma taslağını bize önceden göndermeniz hâlinde minnettar oluruz.","Если бы + бы'li geçmiş zaman, çok kibar bir istek kipi (koşul) oluşturur.","My byli by priznatel'ny, yesli by vy napravili nam proyekt soglasheniya zablagovremenno."],["К сожалению, предложенные сроки нам представляются несколько сжатыми, и мы просим их уточнить.","Maalesef önerilen süreler bize biraz kısıtlı görünüyor ve netleştirilmesini rica ediyoruz.","Нам представляются, 'bize öyle geliyor' diyerek itirazı yumuşatır; несколько 'biraz'.","K sozhaleniyu, predlozhennyye sroki nam predstavlyayutsya neskol'ko szhatymi, i my prosim ikh utochnit'."],["Надеемся, что наше сотрудничество будет взаимовыгодным и укрепит доверие между компаниями.","İşbirliğimizin karşılıklı yarar sağlayacağını ve şirketler arası güveni güçlendireceğini umuyoruz.","Взаимовыгодный, iş dünyasında sık geçen bileşik sıfattır; 'karşılıklı kazançlı'.","Nadeyemsya, shto nashe sotrudnichestvo budet vzaimovygodnym i ukrepit doveriye mezhdu kompaniyami."]],[["Международное сотрудничество в области науки позволяет объединять ресурсы и избегать дублирования исследований.","Bilim alanındaki uluslararası işbirliği kaynakların birleştirilmesine ve araştırmaların tekrarlanmamasına olanak verir.","Избегать + tamlayan hâli; дублирование bir sözel isimdir.","Mezhdunarodnoye sotrudnichestvo v oblasti nauki pozvolyayet obyedinyat' resursy i izbegat' dublirovaniya issledovaniy."],["Делегация выразила готовность продолжить диалог в рамках предстоящей конференции.","Heyet, yaklaşan konferans çerçevesinde diyaloğu sürdürmeye hazır olduğunu belirtti.","Выразить готовность 'hazır olduğunu belirtmek'; diplomatik haberlerde sık geçer.","Delegatsiya vyrazila gotovnost' prodolzhit' dialog v ramkakh predstoyashchey konferentsii."],["Стороны договорились создать рабочую группу, которой предстоит выработать общие стандарты.","Taraflar, ortak standartlar geliştirmesi gereken bir çalışma grubu kurmak üzerinde anlaştı.","Предстоит + yönelme hâli + mastar, 'önünde şu görev var' anlamı verir.","Storony dogovorilis' sozdat' rabochuyu gruppu, kotoroy predstoit vyrabotat' obshchiye standarty."],["Благодарю за конструктивный подход и готовность идти на взаимные уступки ради общего результата.","Yapıcı yaklaşım ve ortak sonuç için karşılıklı taviz vermeye hazır olduğunuz için teşekkür ederim.","Идти на уступки 'taviz vermek' demektir; müzakerede övgü kalıbıdır.","Blagodaryu za konstruktivnyy podkhod i gotovnost' idti na vzaimnyye ustupki radi obshchevo rezul'tata."]]]},{"title":"Felsefe ve etik ikilemler","lessons":[[["Нравственный выбор редко сводится к противостоянию добра и зла; чаще приходится выбирать из двух зол.","Ahlaki seçim nadiren iyi ile kötünün çatışmasına indirgenir; çoğu zaman iki kötüden birini seçmek gerekir.","Сводиться к + datif 'indirgenmek'; приходится + mastar zorunluluk bildirir.","Nravstvennyy vybor redko svoditsya k protivostoyaniyu dobra i zla; chashche prikhoditsya vybirat' iz dvukh zol."],["Если цель оправдывает средства, то где проходит граница, за которой начинается произвол?","Amaç araçları meşrulaştırıyorsa keyfîliğin başladığı sınır nerede?","За которой: за + enstrümental 'ötesinde'; граница dişil olduğu için которой dişildir.","Yesli tsel' opravdyvayet sredstva, to gde prokhodit granitsa, za kotoroy nachinayetsya proizvol?"],["Нельзя требовать от человека добродетели, не создав условий, в которых она возможна.","Erdemin mümkün olduğu koşulları yaratmadan insandan erdem beklenemez.","Не создав olumsuz zarf-fiildir; требовать от + genitif 'birinden talep etmek'.","Nel'zya trebovat' ot cheloveka dobrodeteli, ne sozdav usloviy, v kotorykh ona vozmozhna."],["Свобода воли — это иллюзия или то, без чего ответственность теряет смысл?","İrade özgürlüğü bir yanılsama mı, yoksa onsuz sorumluluğun anlamını yitirdiği bir şey mi?","То, без чего 'onsuz olmayan şey' demektir; без + genitif, что genitifte чего olur.","Svoboda voli — eto illyuziya ili to, bez chego otvetstvennost' teryayet smysl?"]],[["Моральная позиция, не подкреплённая поступками, остаётся лишь красивой декларацией.","Eylemlerle desteklenmeyen ahlaki tutum, güzel bir beyandan öteye geçmez.","Не подкреплённая olumsuz edilgen sıfat-fiildir; остаётся + enstrümental 'olarak kalır'.","Moral'naya pozitsiya, ne podkreplyonnaya postupkami, ostayotsya lish' krasivoy deklaratsiyey."],["Ссылаясь на обстоятельства, мы нередко снимаем с себя ответственность за собственный выбор.","Koşullara başvurarak çoğu zaman kendi seçimimizin sorumluluğunu üzerimizden atarız.","Снимать с себя ответственность 'sorumluluğu üzerinden atmak' sabit bir kalıptır.","Ssylayas' na obstoyatel'stva, my neredko snimayem s sebya otvetstvennost' za sobstvennyy vybor."],["Даже самый убедительный довод не освобождает нас от обязанности проверить его допущения.","En ikna edici argüman bile bizi varsayımlarını sınama yükümlülüğünden kurtarmaz.","Освобождать от + genitif 'bir yükümlülükten kurtarmak' demektir: от обязанности.","Dazhe samyy ubeditel'nyy dovod ne osvobozhdayet nas ot obyazannosti proverit' yego dopushcheniya."],["Этика начинается там, где заканчивается удобство.","Etik, rahatlığın bittiği yerde başlar.","Там, где 'tam olarak şu yerde' diyen ilgi yapısı, aforizmalarda sık kullanılır.","Etika nachinayetsya tam, gde zakanchivayetsya udobstvo."]]]},{"title":"Resmî ve gündelik üslup","lessons":[[["В разговорной речи мы скажем «давай на ты», а в официальной обстановке сохраняем обращение на «вы».","Konuşma dilinde \"senli benli olalım\" deriz, resmî ortamda ise \"siz\" hitabını koruruz.","Давай на «ты» 'senli benli olalım' demektir; обращение на «вы» 'siz diye hitap'.","V razgovornoy rechi my skazhem \"davay na ty\", a v ofitsial'noy obstanovke sokhranyayem obrashcheniye na \"vy\"."],["Вместо разговорного «чё» в деловом письме уместно написать «что», а вместо «короче» — «таким образом».","Gündelik \"чё\" yerine iş yazışmasında \"что\", \"короче\" yerine ise \"таким образом\" yazmak yerindedir.","Уместно 'yerinde, uygun' anlamında kişisiz bir yüklemdir; вместо + genitif 'yerine'.","Vmesto razgovornovo \"chyo\" v delovom pis'me umestno napisat' \"chto\", a vmesto \"koroche\" — \"takim obrazom\"."],["Фраза «я вынужден отказаться» звучит сдержаннее и весомее, чем простое «не хочу».","\"Reddetmek zorundayım\" ifadesi sade \"istemiyorum\"dan daha ölçülü ve ağır durur.","Вынужден 'mecbur kalmış' demektir; erkek konuşur, kadın için вынуждена denir.","Fraza \"ya vynuzhden otkazat'sya\" zvuchit sderzhanneye i vesomeye, chem prostoye \"ne khochu\"."],["Канцеляризмы вроде «в целях осуществления» утяжеляют текст, и хороший редактор их безжалостно вычёркивает.","\"В целях осуществления\" gibi bürokratik kalıplar metni ağırlaştırır; iyi bir editör bunları acımasızca çizer.","Канцеляризм resmî yazışma dilinin kalıplaşmış ifadesidir; их akuzatif çoğul 'onları'.","Kantselyarizmy vrode \"v tselyakh osushchestvleniya\" utyazhelyayut tekst, i khoroshiy redaktor ikh bezzhalostno vycherkivayet."]],[["Обращение «товарищ» сегодня воспринимается либо как ирония, либо как дань истории.","\"Товарищ\" hitabı bugün ya ironi ya da tarihe bir saygı olarak algılanır.","Либо ... либо ... 'ya ... ya da' demektir; воспринимается как 'olarak algılanır'.","Obrashcheniye \"tovarishch\" segodnya vosprinimayetsya libo kak ironiya, libo kak dan' istorii."],["К старшим по возрасту принято обращаться по имени и отчеству, даже если вы давно знакомы.","Yaşça büyüklere, uzun zamandır tanışsanız bile ad ve baba adıyla hitap etmek âdettir.","Отчество baba adından türeyen ara addır; по + datif 'ile' anlamıyla hitap biçimini gösterir.","K starshim po vozrastu prinyato obrashchat'sya po imeni i otchestvu, dazhe yesli vy davno znakomy."],["В электронном письме коллеге допустим непринуждённый тон, но начальству лучше писать строже.","Meslektaşa yazılan e-postada rahat bir ton kabul edilebilir, ama üstlere daha ciddi yazmak daha iyidir.","Допустим 'kabul edilebilir' anlamında kısa sıfattır; коллеге ve начальству alıcıyı datifle gösterir.","V elektronnom pis'me kollege dopustim neprinuzhdyonnyy ton, no nachal'stvu luchshe pisat' strozhe."],["Сленг молодёжи быстро устаревает: слово, ещё вчера казавшееся модным, сегодня вызывает улыбку.","Gençlerin argosu çabuk eskir: daha dün moda görünen sözcük bugün gülümseme uyandırıyor.","Казавшееся geçmiş zaman sıfat-fiilidir; 'görünmüş olan' anlamıyla slovo ile uyuşur.","Sleng molodyozhi bystro ustarevayet: slovo, yeshchyo vchera kazavsheyesya modnym, segodnya vyzyvayet ulybku."]]]}],"C2":[{"title":"Deyimler ve mecazlar","lessons":[[["Он решил поставить вопрос ребром и больше не ходить вокруг да около.","Konuyu açıkça ortaya koymaya ve artık lafı dolandırmamaya karar verdi.","Поставить вопрос ребром 'meseleyi kesin bir dille koymak'; вокруг да около 'lafı dolandırmak'.","On reshil postavit' vopros rebrom i bol'she ne khodit' vokrug da okolo."],["Когда сроки горят, лишние разговоры только вставляют палки в колёса.","Süreler daralmışken gereksiz konuşmalar yalnızca çomak sokar.","Вставлять палки в колёса 'çomak sokmak'; сроки горят 'süre daralıyor' demektir.","Kogda sroki goryat, lishniye razgovory tol'ko vstavlyayut palki v kolyosa."],["Она за словом в карман не лезет, поэтому с ней лучше не спорить.","Ağzının payını verir, bu yüzden onunla tartışmamak daha iyi.","За словом в карман не лезть 'lafı esirgememek, cevabı hazır olmak' anlamında deyimdir.","Ona za slovom v karman ne lezet, poetomu s ney luchshe ne sporit'."],["Давай не будем делить шкуру неубитого медведя и подождём результатов.","Daha vurulmamış ayının postunu paylaşmayalım, sonuçları bekleyelim.","Делить шкуру неубитого медведя 'daha işin sonu gelmeden hesap yapmak' demektir.","Davay ne budem delit' shkuru neubitovo medvedya i podozhdyom rezul'tatov."]],[["Новость свалилась как снег на голову, и никто не знал, что ответить.","Haber başımıza yıldırım gibi düştü ve kimse ne diyeceğini bilemedi.","Как снег на голову 'beklenmedik biçimde' anlamında; Türkçede 'başa yıldırım gibi' denk gelir.","Novost' svalilas' kak sneg na golovu, i nikto ne znal, shto otvetit'."],["Проект висел на волоске, но команда не стала опускать руки.","Proje kıl payı kalmıştı ama ekip pes etmedi.","Висеть на волоске 'ucu ucuna olmak'; опускать руки 'pes etmek, ümidi kesmek'.","Proyekt visel na voloske, no komanda ne stala opuskat' ruki."],["Говорить с ним всё равно что биться головой о стену.","Onunla konuşmak, kafayı duvara vurmaktan farksız.","Всё равно что 'tıpkı... gibi'; биться головой о стену boşuna uğraşmayı anlatan deyimdir.","Govorit' s nim vsyo ravno shto bit'sya golovoy o stenu."],["Не торопись с выводами: поспешишь, людей насмешишь, а потом придётся всё переделывать.","Sonuca varmakta acele etme: acele işe şeytan karışır, sonra her şeyi baştan yaparsın.","Поспешишь, людей насмешишь kafiyeli bir atasözüdür; bütün fiiller ikinci tekil kişidedir.","Ne toropis' s vyvodami: pospeshish', lyudey nasmeshish', a potom pridyotsya vsyo peredelyvat'."]]]},{"title":"İnce anlam farkları","lessons":[[["Мы долго разговаривали, но так и не сказали друг другу главного.","Uzun uzun konuştuk ama birbirimize asıl meseleyi bir türlü söyleyemedik.","Разговаривать süreci, сказать sonucu anlatır; так и не 'bir türlü yapamadı' demektir.","My dolgo razgovarivali, no tak i ne skazali drug drugu glavnovo."],["Я не опоздал, а задержался: на дороге случилась авария.","Geç kalmadım, oyalandım: yolda bir kaza oldu.","Задержаться, kendi suçu olmayan gecikmeyi anlatır; опоздать ise yalın bir gecikmedir.","Ya ne opozdal, a zaderzhalsya: na doroge sluchilas' avariya."],["Он не просто устал, а вымотался до предела после этой командировки.","O yalnızca yorulmadı, bu görevden sonra son raddeye kadar bitkin düştü.","Вымотаться, устать'tan çok daha güçlüdür; derece farkını gösterir.","On ne prosto ustal, a vymotalsya do predela posle etoy komandirovki."],["Он не просто купил квартиру, а выгодно приобрёл её на этапе строительства.","Daireyi sadece satın almadı, inşaat aşamasında kârlı bir şekilde edindi.","Приобрести, купить'e göre daha resmî ve planlı bir edinmeyi anlatır.","On ne prosto kupil kvartiru, a vygodno priobryol yeyo na etape stroitel'stva."]],[["Ну надо же, она всё-таки приехала, а мы уже и не ждали!","Vay canına, sonunda geldi, oysa biz artık beklemiyorduk!","Всё-таки 'yine de'; и не ждали, beklemeyi tamamen bıraktığımızı vurgular.","Nu nado zhe, ona vsyo-taki priyekhala, a my uzhe i ne zhdali!"],["Он читал письмо полчаса, но так и не прочитал его до конца.","Mektubu yarım saat okudu ama sonuna kadar bir türlü okuyamadı.","Читать süreci, прочитать tamamlanmayı anlatır; bu fark görünüşle kurulur.","On chital pis'mo polchasa, no tak i ne prochital yego do kontsa."],["Не ругай его, он же не нарочно, он просто не понял.","Onu azarlama, kasten yapmadı ki, sadece anlamadı.","Же cümleye 'bunu zaten biliyorsun' tonu katan vurgu parçacığıdır.","Ne rugay yego, on zhe ne narochno, on prosto ne ponyal."],["Вряд ли он согласится на эти условия, хотя попробовать всё же стоит.","Bu şartları kabul edeceğini sanmam, yine de denemeye değer.","Вряд ли 'pek olası değil'; всё же ise karşıt bir yine de anlamı katar.","Vryad li on soglasitsya na eti usloviya, khotya poprobovat' vsyo zhe stoit."]]]},{"title":"Edebî ve yüksek üslup","lessons":[[["Над городом медленно сгущались сумерки, и в окнах один за другим загорались огни.","Şehrin üzerine alacakaranlık yavaşça çöküyordu ve pencerelerde ışıklar birer birer yanıyordu.","Eksik görünüşlü fiiller (сгущались, загорались) süregelen bir tablo çizer.","Nad gorodom medlenno sgushchalis' sumerki, i v oknakh odin za drugim zagoralis' ogni."],["Тишина, наступившая после грозы, казалась почти осязаемой, как будто сам воздух затаил дыхание.","Fırtınadan sonra çöken sessizlik neredeyse elle tutulur gibiydi, sanki havanın kendisi nefesini tutmuştu.","Как будто ile kişileştirme (воздух затаил дыхание) edebî bir mecaz yaratır.","Tishina, nastupivshaya posle grozy, kazalas' pochti osyazayemoy, kak budto sam vozdukh zatail dykhaniye."],["Воспоминания детства, словно старые фотографии, с годами теряют резкость, но не теряют тепла.","Çocukluk anıları eski fotoğraflar gibi yıllar içinde netliğini yitirir ama sıcaklığını yitirmez.","Словно ile benzetme yapılır; art arda tekrarlanan теряют ritmi güçlendirir.","Vospominaniya detstva, slovno staryye fotografii, s godami teryayut rezkost', no ne teryayut tepla."],["Не то чтобы ему было грустно, скорее на душе лежала светлая, беспричинная тяжесть.","Üzgün olduğu söylenemezdi, daha çok gönlünde aydınlık, nedensiz bir ağırlık vardı.","Не то чтобы 'öyle de değil' diyerek duyguyu ince bir biçimde düzeltir.","Ne to shtoby yemu bylo grustno, skoreye na dushe lezhala svetlaya, besprichinnaya tyazhest'."]],[["Кто не знает, как хрупко счастье и как трудно его удержать?","Mutluluğun ne kadar kırılgan, onu tutmanın ne kadar zor olduğunu kim bilmez?","Retorik soru, cevabı herkesin bildiği bir gerçeği vurgulamak için sorulur.","Kto ne znayet, kak khrupko schast'ye i kak trudno yego uderzhat'?"],["Книги учат нас не только знаниям, но и умению молчать, слушать и думать.","Kitaplar bize yalnızca bilgiyi değil, susmayı, dinlemeyi ve düşünmeyi de öğretir.","Üçlü sıralama (молчать, слушать, думать) retorikte etkiyi artırır.","Knigi uchat nas ne tol'ko znaniyam, no i umeniyu molchat', slushat' i dumat'."],["Сколько людей прошло по этой улице, сколько судеб она видела и сколько тайн хранит!","Bu sokaktan kaç insan geçti, kaç kaderi gördü ve kaç sır saklıyor!","Сколько tekrarı (анафора) ile ünlem tonu verilir; vurgu bir yığılmayla kurulur.","Skol'ko lyudey proshlo po etoy ulitse, skol'ko sudeb ona videla i skol'ko tayn khranit!"],["Пусть годы идут, пусть стираются имена и даты, лишь бы память о добре оставалась.","Yıllar geçsin, isimler ve tarihler silinsin, yeter ki iyiliğin anısı kalsın.","Пусть + fiil, 'olsun, geçsin' isteği; лишь бы 'yeter ki' koşulunu bildirir.","Pust' gody idut, pust' stirayutsya imena i daty, lish' by pamyat' o dobre ostavalas'."]]]},{"title":"Ekonomi, hukuk ve bilim dili","lessons":[[["Рост инфляции неизбежно приводит к снижению покупательной способности населения.","Enflasyondaki artış kaçınılmaz olarak halkın satın alma gücünün düşmesine yol açar.","Приводить к + yönelme hâli 'yol açmak'; sözel isimlerle ekonomi dili kurulur.","Rost inflyatsii neizbezhno privodit k snizheniyu pokupatel'noy sposobnosti naseleniya."],["Компании, стремящиеся сократить издержки, всё чаще переводят часть процессов на удалённый формат.","Giderleri azaltmak isteyen şirketler, süreçlerinin bir kısmını giderek daha sık uzaktan çalışmaya taşıyor.","Всё чаще 'giderek daha sık'; sıfat-fiil стремящиеся şirketleri tanımlar.","Kompanii, stremyashchiyesya sokratit' izderzhki, vsyo chashche perevodyat chast' protsessov na udalyonnyy format."],["Стабильный спрос на рынке недвижимости объясняется не столько ростом доходов, сколько дефицитом предложения.","Gayrimenkul piyasasındaki istikrarlı talep, gelir artışından çok arz yetersizliğiyle açıklanır.","Не столько... сколько... 'daha çok... olarak' diyerek nedenleri kıyaslar.","Stabil'nyy spros na rynke nedvizhimosti obyasnyayetsya ne stol'ko rostom dokhodov, skol'ko defitsitom predlozheniya."],["Инвесторы, как правило, оценивают не только текущую прибыль, но и долгосрочные риски бизнеса.","Yatırımcılar genellikle yalnızca mevcut kârı değil, işin uzun vadeli risklerini de değerlendirir.","Долгосрочный 'uzun vadeli'; iş dünyasında bileşik sıfatlar çok yaygındır.","Investory, kak pravilo, otsenivayut ne tol'ko tekushchuyu pribyl', no i dolgosrochnyye riski biznesa."]],[["Договор вступает в силу с момента его подписания обеими сторонами.","Sözleşme, her iki tarafça imzalandığı andan itibaren yürürlüğe girer.","Вступать в силу 'yürürlüğe girmek'; hukuk metinlerinin temel kalıbıdır.","Dogovor vstupayet v silu s momenta yego podpisaniya obeimi storonami."],["Нарушение условий договора влечёт за собой ответственность, предусмотренную действующим законодательством.","Sözleşme şartlarının ihlali, yürürlükteki mevzuatın öngördüğü sorumluluğu doğurur.","Влечь за собой 'beraberinde getirmek, doğurmak'; hukuk dilinde sık geçer.","Narusheniye usloviy dogovora vlechyot za soboy otvetstvennost', predusmotrennuyu deystvuyushchim zakonodatel'stvom."],["Гипотеза считается подтверждённой лишь в том случае, если эксперимент удаётся воспроизвести.","Bir hipotez, yalnızca deney yeniden yapılabildiği takdirde doğrulanmış sayılır.","Лишь в том случае, если 'yalnızca şu durumda ki' koşulu sınırlandırır.","Gipoteza schitayetsya podtverzhdyonnoy lish' v tom sluchaye, yesli eksperiment udayotsya vosproizvesti."],["Выявленная корреляция сама по себе ещё не доказывает наличия причинной связи между явлениями.","Tespit edilen korelasyon tek başına olgular arasında nedensel bağ olduğunu kanıtlamaz.","Сама по себе 'tek başına'; bilim dilinde доказывать наличия sözel kalıbı sık geçer.","Vyyavlennaya korrelyatsiya sama po sebe yeshchyo ne dokazyvayet nalichiya prichinnoy svyazi mezhdu yavleniyami."]]]},{"title":"Retorik ve polemik","lessons":[[["Риторический вопрос не требует ответа: он придаёт утверждению вид сомнения и тем самым лишает оппонента возможности возразить.","Retorik soru cevap istemez; ifadeye şüphe görünümü verir ve böylece karşı tarafın itiraz etme imkânını elinden alır.","Лишать + akuzatif + genitif 'birini bir şeyden yoksun bırakmak'; тем самым 'bununla'.","Ritoricheskiy vopros ne trebuyet otveta: on pridayot utverzhdeniyu vid somneniya i tem samym lishayet opponenta vozmozhnosti vozrazit'."],["Умелый полемист переформулирует довод противника так, чтобы тот стал заведомо уязвимым.","Usta bir polemikçi, rakibin argümanını baştan savunmasız kalacak biçimde yeniden ifade eder.","Так, чтобы + geçmiş biçim (стал) 'öyle ki ... olsun' diye amaç ve sonuç bildirir.","Umelyy polemist pereformuliruyet dovod protivnika tak, chtoby tot stal zavedomo uyazvimym."],["Апелляция к авторитету подменяет аргумент: «так считает профессор» ещё не означает «так оно и есть».","Otoriteye başvurmak argümanın yerini alır: \"profesör öyle düşünüyor\" henüz \"gerçekten de öyle\" demek değildir.","Так оно и есть 'gerçekten de öyle' demektir; оно burada vurgu için konmuştur.","Apellyatsiya k avtoritetu podmenyayet argument: \"tak schitayet professor\" yeshchyo ne oznachayet \"tak ono i yest'\"."],["Ирония — оружие обоюдоострое: слушатель, не уловивший подтекста, принимает насмешку за похвалу.","İroni iki ucu keskin bir silahtır: alt metni yakalayamayan dinleyici alayı övgü sanır.","Принимать X за Y 'X'i Y sanmak' demektir; не уловивший olumsuz sıfat-fiildir.","Ironiya — oruzhiye oboyudoostroye: slushatel', ne ulovivshiy podteksta, prinimayet nasmeshku za pokhvalu."]],[["Намеренный повтор, к которому прибегает оратор, служит средством нарастающего напряжения.","Hatibin başvurduğu kasıtlı tekrar, artan gerilimin aracı olarak işler.","Прибегать к + datif 'başvurmak' demektir; к которому повтор ile uyuşur.","Namerennyy povtor, k kotoromu pribegayet orator, sluzhit sredstvom narastayushchevo napryazheniya."],["Давление на жалость — приём старый, но всё ещё безотказный: он обезоруживает прежде, чем успеваешь возразить.","Acımaya oynamak eski ama hâlâ işe yarayan bir hamledir: daha itiraz edemeden insanı silahsızlandırır.","Успеваешь ikinci tekil şahıstır ama genel kişiyi anlatır; обезоруживать 'silahsızlandırmak'.","Davleniye na zhalost' — priyom staryy, no vsyo yeshchyo bezotkaznyy: on obezoruzhivayet prezhde, chem uspevayesh' vozrazit'."],["Сказав «при всём уважении», оратор обычно собирается сказать нечто совершенно неуважительное.","\"Bütün saygımla\" diyen hatip genellikle son derece saygısız bir şey söylemeye hazırlanır.","Нечто 'bir şey' demektir ve yüksek üsluba aittir; собираться + mastar 'niyetlenmek'.","Skazav \"pri vsyom uvazhenii\", orator obychno sobirayetsya skazat' nechto sovershenno neuvazhitel'noye."],["Подлинное красноречие измеряется не обилием слов, а умением вовремя замолчать.","Gerçek belagat sözcük bolluğuyla değil, zamanında susabilme becerisiyle ölçülür.","Измеряется + enstrümental: 'ile ölçülür'; не ..., а ... karşıtlık kurar.","Podlinnoye krasnorechiye izmeryayetsya ne obiliyem slov, a umeniyem vovremya zamolchat'."]]]},{"title":"İma ve örtük anlam","lessons":[[["«Ну, это интересный выбор», — сказал он, и по тону было ясно, что выбор ему не понравился.","\"Eh, ilginç bir seçim\" dedi; tondan seçimi beğenmediği belliydi.","Интересный burada nezaket kılıfında bir eleştiridir; не понравился: ему datifle kişiyi gösterir.","\"Nu, eto interesnyy vybor\", — skazal on, i po tonu bylo yasno, chto vybor yemu ne ponravilsya."],["Фраза «мы вам перезвоним» в устах работодателя нередко означает вежливый отказ.","İşverenin ağzından \"size geri döneriz\" çoğu zaman kibar bir ret anlamına gelir.","В устах + genitif 'ağzından' demektir ve yüksek üsluba ait bir kalıptır.","Fraza \"my vam perezvonim\" v ustakh rabotodatelya neredko oznachayet vezhlivyy otkaz."],["Одно и то же «ладно» может прозвучать как согласие, смирение или скрытый упрёк.","Aynı \"ладно\" sözcüğü kabul, boyun eğme ya da gizli bir sitem gibi duyulabilir.","Одно и то же 'aynı şey' demektir; прозвучать tamamlanmış görünüşle 'tınlamak' anlamındadır.","Odno i to zhe \"ladno\" mozhet prozvuchat' kak soglasiye, smireniye ili skrytyy upryok."],["Ему не отказали прямо, но в сухом «рассмотрим вашу заявку» слышалось нежелание продолжать разговор.","Ona doğrudan ret verilmedi, ama \"başvurunuzu değerlendireceğiz\" gibi kuru bir cümlede konuşmayı sürdürme isteksizliği seziliyordu.","Отказать кому 'birine ret vermek' datif ister; слышалось kişisiz geçmiş zamandır.","Yemu ne otkazali pryamo, no v sukhom \"rassmotrim vashu zayavku\" slyshalos' nezhelaniye prodolzhat' razgovor."]],[["Умолчание порой красноречивее признания: то, о чём не сказано, читатель достраивает сам.","Söylememek bazen itiraftan daha çok şey anlatır: söylenmeyeni okur kendisi tamamlar.","То, о чём 'söz edilmeyen şey' demektir; красноречивее karşılaştırma biçimidir.","Umolchaniye poroy krasnorechiveye priznaniya: to, o chyom ne skazano, chitatel' dostraivayet sam."],["Между «упрямый» и «настойчивый» разница не в фактах, а в том, симпатизируем ли мы человеку.","\"İnatçı\" ile \"azimli\" arasındaki fark olgularda değil, o kişiye sempati duyup duymadığımızdadır.","Разница в + prepozisyonel 'fark ...'dedir; ли dolaylı soruda 'olup olmadığı' anlamı verir.","Mezhdu \"upryamyy\" i \"nastoychivyy\" raznitsa ne v faktakh, a v tom, simpatiziruyem li my cheloveku."],["Говорящий, назвавший провал «непростым опытом», явно надеется смягчить удар и сохранить лицо.","Başarısızlığa \"kolay olmayan bir deneyim\" diyen konuşmacı, açıkça darbeyi yumuşatmayı ve yüzünü korumayı umuyor.","Сохранить лицо 'itibarını korumak' sabit bir kalıptır; назвавший 'adlandırmış olan' demektir.","Govoryashchiy, nazvavshiy proval \"neprostym opytom\", yavno nadeyetsya smyagchit' udar i sokhranit' litso."],["Недомолвки, паузы и многозначительные взгляды часто говорят собеседнику больше, чем самая подробная речь.","Yarım bırakılan sözler, duraksamalar ve anlamlı bakışlar çoğu zaman en ayrıntılı konuşmadan daha fazlasını anlatır.","Недомолвка 'yarım bırakılmış, ima edilen söz' demektir; больше, чем 'olduğundan fazla' karşılaştırır.","Nedomolvki, pauzy i mnogoznachitel'nyye vzglyady chasto govoryat sobesedniku bol'she, chem samaya podrobnaya rech'."]]]}],"G":[{"title":"Selamlaşma ve nezaket","lessons":[[["Здравствуйте, как у вас дела?","Merhaba, nasılsınız?","Здравствуйте resmi selamdır; ilk в okunmaz: zdrastvuyte.","Zdrastvuyte, kak u vas dela?"],["Спасибо, у меня всё хорошо.","Teşekkürler, ben iyiyim.","“всё” ё ile yazılır ve vsyo okunur.","Spasibo, u menya vsyo khorosho."],["Извините, вы говорите по-английски?","Affedersiniz, İngilizce konuşuyor musunuz?","Yabancıya “вы” denir; “ты” sadece yakınlara.","Izvinite, vy govorite po-angliyski?"],["Я не понимаю по-русски.","Rusça anlamıyorum.","“не понимаю” = anlamıyorum; çok işine yarayacak bir kalıp.","Ya ne ponimayu po-russki."]],[["Очень приятно познакомиться.","Tanıştığımıza memnun oldum.","“Очень приятно” kısaca memnun oldum demektir.","Ochen' priyatno poznakomit'sya."],["Откуда вы приехали?","Nereden geldiniz?","“Откуда” = nereden; yanıtı “Я из ...” ile verilir.","Otkuda vy priyekhali?"],["Я из Турции.","Ben Türkiye'denim.","“из” sonrası tamlayan hâli: Турция → Турции.","Ya iz Turtsii."],["Спасибо, всего доброго!","Teşekkürler, iyi günler!","“Всего доброго” ayrılırken söylenen nazik kalıptır; г = v okunur.","Spasibo, vsevo dobrovo!"]]]},{"title":"Havalimanında","lessons":[[["Ваш паспорт, пожалуйста.","Pasaportunuz lütfen.","“Ваш” = sizin; “вы” zamirinin sahiplik hâli.","Vash pasport, pozhaluysta."],["Какова цель вашего визита?","Ziyaretinizin amacı nedir?","“Цель” = amaç; sınır kapısında sık sorulur.","Kakova tsel' vashevo vizita?"],["Я приехал в отпуск.","Tatil için geldim.","Kadın konuşuyorsa “приехала” der.","Ya priyekhal v otpusk."],["Я остановлюсь в отеле.","Otelde kalacağım.","“в” + yerlik hâl: отель → в отеле.","Ya ostanovlyus' v otele."]],[["Где можно получить багаж?","Bagajı nereden alabilirim?","“Можно” = mümkün/izin var; soru kalıplarında çok geçer.","Gde mozhno poluchit' bagazh?"],["Мой чемодан не пришёл.","Bavulum gelmedi.","“пришёл” ё ile yazılır; okunuşu prishyol.","Moy chemodan ne prishyol."],["Где выход на посадку?","Biniş kapısı nerede?","“Выход” = çıkış, “посадка” = biniş.","Gde vykhod na posadku?"],["Ваш рейс задерживается на час.","Uçuşunuz bir saat gecikiyor.","“Рейс” = uçuş; “на час” = bir saatlik.","Vash reys zaderzhivayetsya na chas."]]]},{"title":"Taksi ve toplu taşıma","lessons":[[["Такси свободно?","Taksi boş mu?","“Свободно” = boş, müsait.","Taksi svobodno?"],["Отвезите меня в гостиницу, пожалуйста.","Beni otele götürün lütfen.","“в” + hâl: гостиница → в гостиницу (yön bildirir, akuzatif).","Otvezite menya v gostinitsu, pozhaluysta."],["Сколько это будет стоить?","Bu ne kadar tutar?","“Сколько” = ne kadar; fiyat sormanın anahtarı.","Skol'ko eto budet stoit'?"],["Остановите здесь, пожалуйста.","Burada durun lütfen.","“Здесь” = burada; inerken söylenir.","Ostanovite zdes', pozhaluysta."]],[["Где ближайшая станция метро?","En yakın metro istasyonu nerede?","“Ближайшая” = en yakın; станция gibi dişil.","Gde blizhayshaya stantsiya metro?"],["Один билет до центра, пожалуйста.","Merkeze bir bilet lütfen.","“до” + tamlayan: до центра = merkeze kadar.","Odin bilet do tsentra, pozhaluysta."],["Этот автобус идёт до вокзала?","Bu otobüs gara gidiyor mu?","“идёт” ё ile yazılır; okunuşu idyot.","Etot avtobus idyot do vokzala?"],["Вы выходите на следующей остановке?","Bir sonraki durakta iniyor musunuz?","Kalabalıkta geçmek için sorulur; “выходить” = inmek.","Vy vykhodite na sleduyushchey ostanovke?"]]]},{"title":"Otele giriş","lessons":[[["У меня забронирован номер.","Benim için bir oda rezerve edilmiş.","“Забронирован” = rezerve edilmiş; номер = oda.","U menya zabronirovan nomer."],["Как ваша фамилия?","Soyadınız nedir?","“Фамилия” = soyadı, “имя” = ad.","Kak vasha familiya?"],["Заполните, пожалуйста, эту анкету.","Lütfen bu formu doldurun.","“Анкета” = form; “заполните” = doldurun.","Zapolnite, pozhaluysta, etu anketu."],["Вот ваш ключ.","İşte anahtarınız.","“Вот” = işte; bir şey uzatırken söylenir.","Vot vash klyuch."]],[["Во сколько завтрак?","Kahvaltı saat kaçta?","“Во сколько” = saat kaçta.","Vo skol'ko zavtrak?"],["Завтрак с семи до десяти.","Kahvaltı yediden ona kadar.","“с ... до ...” = ...den ...e kadar.","Zavtrak s semi do desyati."],["В номере не работает кондиционер.","Odada klima çalışmıyor.","“Не работает” = çalışmıyor; arıza bildirirken kullanılır.","V nomere ne rabotayet konditsioner."],["Во сколько нужно освободить номер?","Odayı saat kaçta boşaltmam gerekiyor?","“Во сколько” = saat kaçta.","Vo skol'ko nuzhno osvobodit' nomer?"]]]},{"title":"Restoranda sipariş","lessons":[[["Столик на двоих, пожалуйста.","İki kişilik masa lütfen.","“на двоих” = iki kişilik.","Stolik na dvoikh, pozhaluysta."],["Покажите, пожалуйста, меню.","Menüyü gösterir misiniz lütfen?","“Покажите” = gösterin; nazik bir rica.","Pokazhite, pozhaluysta, menyu."],["Что вы будете пить?","Ne içersiniz?","Garson sorusu; “пить” = içmek, “что” shto okunur.","Shto vy budete pit'?"],["Я буду суп и чай.","Ben çorba ve çay alacağım.","“Я буду” = sipariş kalıbı (ben alacağım).","Ya budu sup i chay."]],[["Что вы мне посоветуете?","Bana ne önerirsiniz?","“Посоветовать” = önermek; “что” shto okunur.","Shto vy mne posovetuyete?"],["У меня аллергия на орехи.","Kuruyemişe alerjim var.","“аллергия на” + hâl; “орехи” = kuruyemiş.","U menya allergiya na orekhi."],["Можно получить счёт?","Hesabı alabilir miyim?","“Получить” = almak, elde etmek.","Mozhno poluchit' schyot?"],["Всё было очень вкусно, спасибо.","Her şey çok lezzetliydi, teşekkürler.","“Вкусно” = lezzetli; iltifat için.","Vsyo bylo ochen' vkusno, spasibo."]]]},{"title":"Alışveriş ve pazarlık","lessons":[[["Почём это?","Bu kaça?","“Почём” günlük konuşmada fiyat sorar.","Pochyom eto?"],["Дороговато для меня.","Benim için biraz pahalı.","“-оват” eki: biraz, hafifçe anlamı katar.","Dorogovato dlya menya."],["Можно скидку?","İndirim yapabilir misiniz?","“Скидка” = indirim; istekte skidku olur.","Mozhno skidku?"],["Хорошо, я беру.","Tamam, alıyorum.","“Беру” = alıyorum; kararını söylemenin kalıbı.","Khorosho, ya beru."]],[["Покажите, пожалуйста, вот это.","Şunu gösterir misiniz lütfen?","“Вот это” = şu; eşyayı işaret ederek söylenir.","Pokazhite, pozhaluysta, vot eto."],["Есть другой размер?","Başka beden var mı?","“Есть” = var mı; “размер” = beden.","Yest' drugoy razmer?"],["Можно примерить?","Deneyebilir miyim?","“Примерить” = giysiyi denemek.","Mozhno primerit'?"],["Вам нужен пакет?","Poşet ister misiniz?","Kasiyerin sorusu; “нужен” = gerekli.","Vam nuzhen paket?"]]]},{"title":"Yol tarifi","lessons":[[["Извините, где находится вокзал?","Affedersiniz, gar nerede?","“Где находится” = nerede bulunuyor.","Izvinite, gde nakhoditsya vokzal?"],["Идите прямо до светофора.","Işıklara kadar düz gidin.","“До” + tamlayan hâli (genitif): …e kadar.","Idite pryamo do svetofora."],["Это близко отсюда?","Buradan yakın mı?","“Близко” = yakın; “далеко” = uzak.","Eto blizko otsyuda?"],["Нет, это пять минут пешком.","Hayır, yürüyerek beş dakika.","“Пешком” = yürüyerek.","Net, eto pyat' minut peshkom."]],[["Вы не подскажете, как пройти в музей?","Müzeye nasıl gidilir söyler misiniz?","“Как пройти в” = ...e nasıl gidilir.","Vy ne podskazhete, kak proyti v muzey?"],["Перейдите дорогу и поверните направо.","Karşıya geçip sağa dönün.","“Повернуть” = dönmek.","Pereydite dorogu i povernite napravo."],["Музей будет справа от банка.","Müze bankanın sağında olacak.","“справа от” + tamlayan: от банка.","Muzey budet sprava ot banka."],["Покажите мне на карте, пожалуйста.","Bana haritada gösterin lütfen.","“на карте” = haritada (yerlik hâl).","Pokazhite mne na karte, pozhaluysta."]]]},{"title":"Para ve ödeme","lessons":[[["Где здесь банкомат?","Buralarda ATM nerede?","“Банкомат” = ATM.","Gde zdes' bankomat?"],["Вы принимаете карты?","Kart kabul ediyor musunuz?","“Принимать” = kabul etmek.","Vy prinimayete karty?"],["Оплата картой или наличными?","Ödeme kartla mı nakit mi?","“картой / наличными” araç hâlidir (-ой, -ыми).","Oplata kartoy ili nalichnymi?"],["Картой, пожалуйста.","Kartla lütfen.","“Картой” = kartla (araç hâli).","Kartoy, pozhaluysta."]],[["Где можно обменять деньги?","Parayı nerede bozdurabilirim?","“Обменять” = bozdurmak; “деньги” = para.","Gde mozhno obmenyat' den'gi?"],["Какой сегодня курс доллара?","Bugün dolar kuru kaç?","“Курс” = kur; “сегодня” sevodnya okunur.","Kakoy sevodnya kurs dollara?"],["Дайте, пожалуйста, чек.","Fiş verin lütfen.","“Чек” = fiş; “дайте” = verin.","Dayte, pozhaluysta, chek."],["Вы дали мне неправильную сдачу.","Bana yanlış para üstü verdiniz.","“Сдача” = para üstü.","Vy dali mne nepravil'nuyu sdachu."]]]},{"title":"Sağlık ve eczane","lessons":[[["Мне плохо.","Kendimi kötü hissediyorum.","“Мне плохо” = bana kötü; kişi için hâl bildirir.","Mne plokho."],["У меня болит живот.","Karnım ağrıyor.","“Болит” tekil kalır; ağrıyan yer değişir.","U menya bolit zhivot."],["Где ближайшая аптека?","En yakın eczane nerede?","“Аптека” = eczane.","Gde blizhayshaya apteka?"],["Дайте, пожалуйста, что-нибудь от головной боли.","Baş ağrısı için bir şey verin lütfen.","“от” + tamlayan = ...e karşı; “что” shto okunur.","Dayte, pozhaluysta, shto-nibud' ot golovnoy boli."]],[["Мне нужен врач.","Doktora ihtiyacım var.","“Мне нужен” = ihtiyacım var.","Mne nuzhen vrach."],["У меня температура и кашель.","Ateşim ve öksürüğüm var.","“Температура” = ateş.","U menya temperatura i kashel'."],["Принимайте это лекарство три раза в день.","Bu ilacı günde üç kez alın.","“три раза в день” = günde üç kez.","Prinimayte eto lekarstvo tri raza v den'."],["У вас есть аллергия на лекарства?","İlaçlara alerjiniz var mı?","“У вас есть” = sizde var mı.","U vas yest' allergiya na lekarstva?"]]]},{"title":"Acil durumlar","lessons":[[["Помогите мне, пожалуйста!","Bana yardım edin lütfen!","“Помогите” = yardım edin; acil durumun ilk kelimesi.","Pomogite mne, pozhaluysta!"],["Вызовите скорую помощь!","Ambulans çağırın!","“Скорая помощь” = ambulans; telefon 103.","Vyzovite skoruyu pomoshch'!"],["Вызовите полицию, пожалуйста.","Polisi çağırın lütfen.","Nesne durumu: полиция → полицию.","Vyzovite politsiyu, pozhaluysta."],["Мне нужна помощь!","Yardıma ihtiyacım var!","“Нужна” dişil “помощь” ile uyumludur.","Mne nuzhna pomoshch'!"]],[["У меня украли сумку.","Çantam çalındı.","“Украли” = çalındı; kimin çaldığı belirtilmez.","U menya ukrali sumku."],["Я потерял паспорт.","Pasaportumu kaybettim.","Kadın konuşuyorsa “потеряла” der.","Ya poteryal pasport."],["Где находится посольство Турции?","Türkiye büyükelçiliği nerede?","“Посольство” = büyükelçilik; “Турции” tamlayan.","Gde nakhoditsya posol'stvo Turtsii?"],["Я хочу написать заявление.","Bir ihbar dilekçesi yazmak istiyorum.","“Заявление” = resmi başvuru/ihbar; polise söylenir.","Ya khochu napisat' zayavleniye."]]]},{"title":"Telefon, internet ve SIM kart","lessons":[[["Где здесь можно купить сим-карту?","Buradan SIM kartı nereden alabilirim?","“Сим-карта” = SIM kart; nesne hâli: сим-карту.","Gde zdes' mozhno kupit' sim-kartu?"],["Мне нужна сим-карта с интернетом.","İnternetli bir SIM karta ihtiyacım var.","“с” + araç hâli: с интернетом = internetli.","Mne nuzhna sim-karta s internetom."],["Сколько стоит десять гигабайт?","On gigabayt ne kadar?","“Гигабайт” sayıdan sonra tamlayan çoğul kalır.","Skol'ko stoit desyat' gigabayt?"],["Для регистрации нужен паспорт.","Kayıt için pasaport gerekli.","“Для” + tamlayan = için: для регистрации.","Dlya registratsii nuzhen pasport."]],[["Какой здесь пароль от вайфая?","Buranın Wi-Fi şifresi nedir?","“Пароль от” = ...in şifresi.","Kakoy zdes' parol' ot vayfaya?"],["Не могу подключиться к сети.","Ağa bağlanamıyorum.","“Не могу” = yapamıyorum; “к” + yönelme hâli.","Ne mogu podklyuchit'sya k seti."],["Можно позвонить с вашего телефона?","Telefonunuzdan arayabilir miyim?","“Позвонить” = aramak; “с” + tamlayan = ...den.","Mozhno pozvonit' s vashevo telefona?"],["Алло, вас плохо слышно.","Alo, sizi kötü duyuyorum.","“Слышно” = duyuluyor; kopuk hatlarda söylenir.","Allo, vas plokho slyshno."]]]},{"title":"Gezilecek yerler","lessons":[[["Что здесь стоит посмотреть?","Burada neler görmeye değer?","“Стоит посмотреть” = görmeye değer; “что” shto okunur.","Shto zdes' stoit posmotret'?"],["Где купить билеты в музей?","Müze biletlerini nereden alabilirim?","“Билеты” çoğul; “в” + yönelme: в музей.","Gde kupit' bilety v muzey?"],["Сколько стоит входной билет?","Giriş bileti ne kadar?","“Входной” = giriş (bileti).","Skol'ko stoit vkhodnoy bilet?"],["Во сколько музей открывается?","Müze saat kaçta açılıyor?","“Открывается” = açılıyor; ется = yetsya okunur.","Vo skol'ko muzey otkryvayetsya?"]],[["Можно здесь фотографировать?","Burada fotoğraf çekmek serbest mi?","“Можно” + mastar; yasak sorusunda da kullanılır.","Mozhno zdes' fotografirovat'?"],["Сфотографируйте нас, пожалуйста.","Bizim fotoğrafımızı çeker misiniz lütfen?","“Нас” = bizi (nesne hâli).","Sfotografiruyte nas, pozhaluysta."],["Есть ли экскурсия на английском языке?","İngilizce rehberli tur var mı?","“на английском” = İngilizce (yerlik hâl).","Yest' li ekskursiya na angliyskom yazyke?"],["Это очень красивое место!","Burası çok güzel bir yer!","“Красивое” nötr; “место” ile uyumludur.","Eto ochen' krasivoye mesto!"]]]}],"P":{"A1":[[["Привет","Merhaba","Privet"],["Меня зовут …","Benim adım …","Menya zovut …"],["Как тебя зовут?","Senin adın ne?","Kak tebya zovut?"],["Очень приятно","Çok memnun oldum","Ochen priyatno"],["Я из …","Ben …'denim","Ya iz …"],["Вы говорите по-русски?","Rusça konuşuyor musunuz?","Vy govorite po-russki?"],["Я не понимаю","Anlamıyorum","Ya ne ponimayu"],["Повторите, пожалуйста","Lütfen tekrar edin","Povtorite, pozhaluysta"]],[["Это моя семья","Bu benim ailem","Eto moya semya"],["Это мой …","Bu benim … (erkek)","Eto moy …"],["У меня есть …","Benim … var","U menya yest …"],["Он живёт в …","O …'de yaşıyor","On zhivyot v …"],["Моя подруга","Kız arkadaşım","Moya podruga"],["Мы с друзьями","Arkadaşlarımla birlikte biz","My s druzyami"]],[["Можно меню, пожалуйста?","Menüyü alabilir miyim, lütfen?","Mozhno menyu, pozhaluysta?"],["Я хочу …","… istiyorum","Ya khochu …"],["Мне …, пожалуйста","Bana …, lütfen","Mne …, pozhaluysta"],["Принесите счёт","Hesabı getirin","Prinesite schyot"],["У вас есть столик на двоих?","İki kişilik masanız var mı?","U vas yest stolik na dvoikh?"],["Я возьму …","… alacağım","Ya vozmu …"],["Это очень вкусно","Bu çok lezzetli","Eto ochen vkusno"]],[["Сколько это стоит?","Bu ne kadar?","Skolko eto stoit?"],["Это слишком дорого","Bu çok pahalı","Eto slishkom dorogo"],["Есть размер поменьше?","Daha küçük beden var mı?","Yest razmer pomenshe?"],["Я беру …","… alıyorum","Ya beru …"],["Можно платить картой?","Kartla ödeyebilir miyim?","Mozhno platit kartoy?"],["Мне нужен …","Bana … lazım (eril)","Mne nuzhen …"],["Дайте, пожалуйста, …","Lütfen … verin","Dayte, pozhaluysta, …"]],[["Где здесь аптека?","Burada eczane nerede?","Gde zdes apteka?"],["Идите прямо","Düz gidin","Idite pryamo"],["налево","sola","nalevo"],["направо","sağa","napravo"],["Это далеко отсюда?","Buradan uzak mı?","Eto daleko otsyuda?"],["рядом с …","…'nin yanında","ryadom s …"],["пять минут пешком","yürüyerek beş dakika","pyat minut peshkom"],["Как дойти до …?","…'e nasıl gidilir?","Kak doyti do …?"]],[["Я встаю в … часов","Saat …'de kalkarım","Ya vstayu v … chasov"],["Потом я пью кофе","Sonra kahve içerim","Potom ya pyu kofe"],["на автобусе","otobüsle","na avtobuse"],["Во сколько ты …?","Saat kaçta …?","Vo skolko ty …?"],["Вечером","Akşamları","Vecherom"],["обычно","genellikle","obychno"],["Я ложусь спать","Yatarım (uyumaya)","Ya lozhus spat"]]]},"R":[[{"title":"Tanışma","text":"Привет! Меня зовут Али. Мне двадцать лет. Я живу в Стамбуле. Это моя сестра Айше. Она студентка. Она любит читать книги. Мы живём в маленькой квартире. У нас есть кот.","tr":"Merhaba! Benim adım Ali. Yirmi yaşındayım. İstanbul'da yaşıyorum. Bu benim kız kardeşim Ayşe. O bir öğrenci. Kitap okumayı seviyor. Küçük bir dairede yaşıyoruz. Bir kedimiz var.","qs":[{"q":"Ali nerede yaşıyor?","o":["İstanbul'da","Moskova'da","Ankara'da","Kazan'da"],"a":0},{"q":"Ayşe, Ali'nin nesi?","o":["Annesi","Arkadaşı","Kız kardeşi","Eşi"],"a":2},{"q":"Ali'nin evinde ne var?","o":["Bir köpek","Bir kedi","Bir kuş","Bir balık"],"a":1}],"rom":"Privet! Menya zovut Ali. Mne dvadtsat let. Ya zhivu v Stambule. Eto moya sestra Ayshe. Ona studentka. Ona lyubit chitat knigi. My zhivyom v malenkoy kvartire. U nas yest kot."},{"title":"Kafede","text":"Анна в кафе. Она хочет чай и пирог. Официант спрашивает: «Что вы хотите?» Анна отвечает: «Чай и пирог, пожалуйста». Чай стоит сто рублей. Пирог стоит двести рублей. Анна платит триста рублей. Она говорит: «Спасибо!»","tr":"Anna kafede. Çay ve turta istiyor. Garson soruyor: “Ne istersiniz?” Anna cevap veriyor: “Çay ve turta, lütfen.” Çay yüz ruble. Turta iki yüz ruble. Anna üç yüz ruble ödüyor. “Teşekkürler!” diyor.","qs":[{"q":"Anna ne istiyor?","o":["Kahve ve turta","Çay ve ekmek","Süt ve turta","Çay ve turta"],"a":3},{"q":"Anna toplam ne kadar ödüyor?","o":["100 ruble","200 ruble","500 ruble","300 ruble"],"a":3},{"q":"Çayın fiyatı ne kadar?","o":["200 ruble","100 ruble","300 ruble","50 ruble"],"a":1}],"rom":"Anna v kafe. Ona khochet chay i pirog. Ofitsiant sprashivayet: \"Chto vy khotite?\" Anna otvechayet: \"Chay i pirog, pozhaluysta\". Chay stoit sto rubley. Pirog stoit dvesti rubley. Anna platit trista rubley. Ona govorit: \"Spasibo!\""},{"title":"Ivan'ın günü","text":"Иван встаёт в семь часов. Он пьёт кофе и идёт на работу. Он работает в школе. Он учитель. Вечером он дома. Он читает газету и смотрит телевизор. В субботу он идёт в парк с друзьями.","tr":"Ivan saat yedide kalkıyor. Kahve içiyor ve işe gidiyor. Okulda çalışıyor. O bir öğretmen. Akşamları evde. Gazete okuyor ve televizyon izliyor. Cumartesi günü arkadaşlarıyla parka gidiyor.","qs":[{"q":"Ivan saat kaçta kalkıyor?","o":["Yedide","Altıda","Sekizde","Dokuzda"],"a":0},{"q":"Ivan'ın mesleği nedir?","o":["Doktor","Garson","Öğretmen","Şoför"],"a":2},{"q":"Cumartesi günü Ivan nereye gidiyor?","o":["Okula","Kafeye","Parka","Müzeye"],"a":2}],"rom":"Ivan vstayot v sem chasov. On pyot kofe i idyot na rabotu. On rabotayet v shkole. On uchitel. Vecherom on doma. On chitayet gazetu i smotrit televizor. V subbotu on idyot v park s druzyami."}],[{"title":"Anna'dan mesaj","text":"Привет, Айше! Как дела? Я сейчас в Москве. Здесь очень холодно, но город красивый. Вчера мы гуляли по Красной площади и ели блины в маленьком кафе. Завтра я поеду в Санкт-Петербург на поезде. Там я хочу посмотреть музей Эрмитаж. Ты не хочешь приехать в гости летом? Напиши мне! Твоя Анна.","tr":"Merhaba Ayşe! Nasılsın? Şu an Moskova'dayım. Burada çok soğuk ama şehir güzel. Dün Kızıl Meydan'da gezdik ve küçük bir kafede krep yedik. Yarın trenle Sankt-Peterburg'a gideceğim. Orada Ermitaj Müzesi'ni görmek istiyorum. Yazın misafirliğe gelmek ister misin? Bana yaz! Senin Anna'n.","qs":[{"q":"Anna şu an nerede?","o":["Moskova'da","Sankt-Peterburg'da","Kazan'da","İstanbul'da"],"a":0},{"q":"Anna dün ne yedi?","o":["Çorba","Pasta","Pilav","Krep"],"a":3},{"q":"Anna yarın ne yapacak?","o":["Müzeye uçakla gidecek","Trenle Sankt-Peterburg'a gidecek","Evine dönecek","Kızıl Meydan'da gezecek"],"a":1}],"rom":"Privet, Ayshe! Kak dela? Ya seychas v Moskve. Zdes ochen kholodno, no gorod krasivyy. Vchera my gulyali po Krasnoy ploshchadi i yeli bliny v malenkom kafe. Zavtra ya poyedu v Sankt-Peterburg na poyezde. Tam ya khochu posmotret muzey Ermitazh. Ty ne khochesh priyekhat v gosti letom? Napishi mne! Tvoya Anna."},{"title":"Duyuru","text":"Объявление. Уважаемые жильцы! В субботу, 12 мая, с девяти утра до шести вечера в нашем доме не будет горячей воды. Рабочие будут менять трубы. Если у вас есть вопросы, звоните в управляющую компанию по телефону, который написан внизу. Просим вас заранее набрать воду и не оставлять машины около подъезда. Спасибо за понимание.","tr":"Duyuru. Sayın sakinler! 12 Mayıs Cumartesi günü sabah dokuzdan akşam altıya kadar binamızda sıcak su olmayacak. İşçiler boruları değiştirecek. Sorularınız varsa, aşağıda yazılı telefondan yönetim şirketini arayın. Önceden su biriktirmenizi ve arabaları bina girişinin yakınında bırakmamanızı rica ederiz. Anlayışınız için teşekkür ederiz.","qs":[{"q":"Sıcak su ne zaman kesilecek?","o":["Pazar günü bütün gün","Cumartesi günü sabahtan akşama kadar","Cuma akşamı","Cumartesi gece boyunca"],"a":1},{"q":"Su neden kesilecek?","o":["Bina boyanacak","Kazan bozulmuş","Para ödenmemiş","İşçiler boruları değiştirecek"],"a":3},{"q":"Sakinlerden ne isteniyor?","o":["Evden çıkmamaları","Yönetime para ödemeleri","Önceden su biriktirmeleri","Pencereleri kapatmaları"],"a":2}],"rom":"Obyavleniye. Uvazhayemyye zhiltsy! V subbotu, 12 maya, s devyati utra do shesti vechera v nashem dome ne budet goryachey vody. Rabochiye budut menyat truby. Yesli u vas yest voprosy, zvonite v upravlyayushchuyu kompaniyu po telefonu, kotoryy napisan vnizu. Prosim vas zaraneye nabrat vodu i ne ostavlyat mashiny okolo podyezda. Spasibo za ponimaniye."},{"title":"Kazan'da bir hafta","text":"В прошлом году Али ездил в Россию на неделю. Он жил в русской семье в Казани. Хозяйка, Ольга, очень вкусно готовила. Каждое утро она давала ему кашу и чай. Али хорошо понимал её, потому что учил русский язык два года. Вечером они вместе смотрели фильмы. Он хочет поехать в Казань ещё раз.","tr":"Geçen yıl Ali bir haftalığına Rusya'ya gitti. Kazan'da bir Rus ailesinin yanında kaldı. Ev sahibesi Olga çok lezzetli yemek yapıyordu. Her sabah ona yulaf lapası ve çay veriyordu. Ali onu iyi anlıyordu, çünkü iki yıl Rusça öğrenmişti. Akşamları birlikte film izliyorlardı. Kazan'a bir kez daha gitmek istiyor.","qs":[{"q":"Ali Rusya'da ne kadar kaldı?","o":["Bir hafta","Bir ay","İki yıl","Üç gün"],"a":0},{"q":"Yemekleri kim yapıyordu?","o":["Olga","Ali","Anna","Ayşe"],"a":0},{"q":"Ali ev sahibesini neden iyi anlıyordu?","o":["Annesi Rus'tu","Rusya'da doğmuştu","İki yıldır Rusça öğreniyordu","Tercüman vardı"],"a":2}],"rom":"V proshlom godu Ali yezdil v Rossiyu na nedelyu. On zhil v russkoy semye v Kazani. Khozyayka, Olga, ochen vkusno gotovila. Kazhdoye utro ona davala yemu kashu i chay. Ali khorosho ponimal yeyo, potomu chto uchil russkiy yazyk dva goda. Vecherom oni vmeste smotreli filmy. On khochet poyekhat v Kazan yeshchyo raz."}],[{"title":"Evden çalışmak","text":"Многие люди сегодня работают из дома, и я думаю, что это удобно. Во-первых, не нужно каждое утро тратить час на дорогу. Во-вторых, можно самому планировать день и чаще обедать с семьёй. Но у такой работы есть и минусы. Мне, например, иногда не хватает общения с коллегами. Дома трудно отдыхать, потому что компьютер всегда рядом. Поэтому я решил работать из дома только три дня в неделю, а два дня ходить в офис. Мне кажется, это лучший вариант.","tr":"Bugün birçok insan evden çalışıyor ve bence bu rahat bir şey. Birincisi, her sabah yola bir saat harcamak gerekmiyor. İkincisi, günü kendin planlayabiliyorsun ve ailenle daha sık öğle yemeği yiyebiliyorsun. Ama böyle bir işin eksileri de var. Örneğin ben bazen iş arkadaşlarımla sohbeti özlüyorum. Evde dinlenmek zor, çünkü bilgisayar hep yanında. Bu yüzden haftada sadece üç gün evden çalışmaya, iki gün de ofise gitmeye karar verdim. Bence en iyi seçenek bu.","qs":[{"q":"Yazar haftada kaç gün evden çalışıyor?","o":["İki gün","Üç gün","Beş gün","Dört gün"],"a":1},{"q":"Yazarın belirttiği bir olumsuz yön hangisi?","o":["Maaş düşüyor","İnternet yavaş","Evde gürültü var","İş arkadaşlarıyla sohbet azalıyor"],"a":3},{"q":"Evden çalışmanın avantajı olarak ne söyleniyor?","o":["Daha çok para kazanılıyor","Daha az çalışılıyor","Yemek bedava","Yolda zaman kaybedilmiyor"],"a":3}],"rom":"Mnogiye lyudi segodnya rabotayut iz doma, i ya dumayu, chto eto udobno. Vo-pervykh, ne nuzhno kazhdoye utro tratit chas na dorogu. Vo-vtorykh, mozhno samomu planirovat den i chashche obedat s semyoy. No u takoy raboty yest i minusy. Mne, naprimer, inogda ne khvatayet obshcheniya s kollegami. Doma trudno otdykhat, potomu chto kompyuter vsegda ryadom. Poetomu ya reshil rabotat iz doma tolko tri dnya v nedelyu, a dva dnya khodit v ofis. Mne kazhetsya, eto luchshiy variant."},{"title":"Kaçırılan tren","text":"Вчера мы с Айше опоздали на поезд. Мы приехали на вокзал за десять минут до отправления, но не могли найти нужную платформу. Когда мы наконец нашли её, поезд уже уехал. Нам было очень досадно. В кассе нам сказали, что следующий поезд будет только через три часа. Мы купили новые билеты, взяли горячий чай и сели ждать в зале. Айше сказала, что в следующий раз мы приедем заранее и будем внимательнее смотреть на табло.","tr":"Dün Ayşe'yle trene yetişemedik. Gara kalkıştan on dakika önce varmamıza rağmen doğru peronu bulamadık. Sonunda bulduğumuzda tren çoktan gitmişti. Çok canımız sıkıldı. Gişede bize bir sonraki trenin ancak üç saat sonra olacağını söylediler. Yeni biletler aldık, sıcak çay alıp salonda beklemeye oturduk. Ayşe, bir dahaki sefere erkenden geleceğimizi ve tabelaya daha dikkatli bakacağımızı söyledi.","qs":[{"q":"Tren neden kaçırıldı?","o":["Bilet alınmadı","Doğru peron bulunamadı","Garda geç kalındı","Tren erken kalktı"],"a":1},{"q":"Bir sonraki tren ne zaman?","o":["Üç saat sonra","Bir saat sonra","Ertesi gün","On dakika sonra"],"a":0},{"q":"Ayşe bir dahaki sefere ne yapacaklarını söylüyor?","o":["Arabayla gidecekler","Bilet almayacaklar","Erken gelip tabelaya dikkat edecekler","Başka bir şehre gidecekler"],"a":2}],"rom":"Vchera my s Ayshe opozdali na poyezd. My priyekhali na vokzal za desyat minut do otpravleniya, no ne mogli nayti nuzhnuyu platformu. Kogda my nakonets nashli yeyo, poyezd uzhe uyekhal. Nam bylo ochen dosadno. V kasse nam skazali, chto sleduyushchiy poyezd budet tolko cherez tri chasa. My kupili novyye bilety, vzyali goryachiy chay i seli zhdat v zale. Ayshe skazala, chto v sleduyushchiy raz my priyedem zaraneye i budem vnimatelneye smotret na tablo."},{"title":"Yeni kütüphane","text":"В нашем городе открылась новая библиотека. Она находится в центре, рядом с парком. Здание старое, но внутри всё современное: есть удобные кресла, бесплатный интернет и даже комната для детей. Библиотека работает каждый день с десяти утра до девяти вечера. Чтобы получить читательский билет, нужно только показать паспорт. Директор библиотеки говорит, что в будущем здесь будут проходить встречи с писателями и уроки иностранных языков. Жители города уже записались на первые занятия.","tr":"Şehrimizde yeni bir kütüphane açıldı. Merkezde, parkın yanında bulunuyor. Bina eski ama içi tamamen modern: rahat koltuklar, ücretsiz internet ve hatta bir çocuk odası var. Kütüphane her gün sabah ondan akşam dokuza kadar açık. Okur kartı almak için yalnızca pasaportunuzu göstermeniz yeterli. Kütüphane müdürü, gelecekte burada yazarlarla buluşmalar ve yabancı dil dersleri yapılacağını söylüyor. Şehir sakinleri ilk derslere şimdiden kaydoldu.","qs":[{"q":"Kütüphane nerede?","o":["Okulun yanında","Şehir dışında","Merkezde, parkın yanında","Gara yakın"],"a":2},{"q":"Okur kartı için ne gerekli?","o":["Pasaport göstermek","Ücret ödemek","Başvuru dilekçesi","Referans mektubu"],"a":0},{"q":"Gelecekte kütüphanede neler olacak?","o":["Konserler ve filmler","Spor kursları","Kitap satışı","Yazarlarla buluşmalar ve dil dersleri"],"a":3}],"rom":"V nashem gorode otkrylas novaya biblioteka. Ona nakhoditsya v tsentre, ryadom s parkom. Zdaniye staroye, no vnutri vsyo sovremennoye: yest udobnyye kresla, besplatnyy internet i dazhe komnata dlya detey. Biblioteka rabotayet kazhdyy den s desyati utra do devyati vechera. Chtoby poluchit chitatelskiy bilet, nuzhno tolko pokazat pasport. Direktor biblioteki govorit, chto v budushchem zdes budut prokhodit vstrechi s pisatelyami i uroki inostrannykh yazykov. Zhiteli goroda uzhe zapisalis na pervyye zanyatiya."}],[{"title":"Sosyal medya ve gençler","text":"Недавно я прочитала статью о том, как социальные сети влияют на молодёжь, и она заставила меня задуматься. Автор утверждает, что подростки проводят в телефонах в среднем пять часов в день, причём большую часть времени они просто листают ленту, а не общаются с друзьями. Многие признаются, что после этого чувствуют усталость и тревогу. Конечно, нельзя сказать, что интернет приносит только вред: благодаря ему люди учатся, находят работу и поддерживают связь с родными, живущими в других странах. Однако, по мнению психологов, важно не запрещать, а учить детей пользоваться технологиями разумно. Я согласна с этим. Если родители сами не расстаются с телефоном за ужином, им трудно требовать другого от своих детей.","tr":"Geçenlerde sosyal medyanın gençleri nasıl etkilediği üzerine bir makale okudum ve bu beni düşündürdü. Yazar, gençlerin telefonda günde ortalama beş saat geçirdiğini, üstelik zamanlarının çoğunda arkadaşlarıyla konuşmak yerine sadece akışı kaydırdıklarını iddia ediyor. Çoğu bundan sonra yorgunluk ve kaygı hissettiğini itiraf ediyor. Elbette internetin yalnızca zarar getirdiği söylenemez: sayesinde insanlar öğreniyor, iş buluyor ve başka ülkelerde yaşayan yakınlarıyla bağlantıda kalıyor. Ancak psikologlara göre önemli olan yasaklamak değil, çocuklara teknolojiyi akılcı kullanmayı öğretmek. Ben buna katılıyorum. Ebeveynler akşam yemeğinde bile telefonu bırakmıyorsa, çocuklarından başka bir şey beklemeleri zor.","qs":[{"q":"Makaleye göre gençler günde ortalama kaç saat telefonda geçiriyor?","o":["İki saat","Beş saat","Üç saat","Sekiz saat"],"a":1},{"q":"Psikologlar ne öneriyor?","o":["Telefonu tamamen yasaklamayı","Çocuklara teknolojiyi akılcı kullanmayı öğretmeyi","İnterneti kısıtlamayı","Sosyal medyayı kapatmayı"],"a":1},{"q":"Yazar ebeveynler hakkında ne düşünüyor?","o":["Çocuklarını yeterince denetlemiyorlar","Telefon almamalılar","Teknolojiyi hiç bilmiyorlar","Kendileri telefonu bırakmazsa çocuklarından beklemeleri zor"],"a":3}],"rom":"Nedavno ya prochitala statyu o tom, kak sotsialnyye seti vliyayut na molodyozh, i ona zastavila menya zadumatsya. Avtor utverzhdayet, chto podrostki provodyat v telefonakh v srednem pyat chasov v den, prichyom bolshuyu chast vremeni oni prosto listayut lentu, a ne obshchayutsya s druzyami. Mnogiye priznayutsya, chto posle etogo chuvstvuyut ustalost i trevogu. Konechno, nelzya skazat, chto internet prinosit tolko vred: blagodarya yemu lyudi uchatsya, nakhodyat rabotu i podderzhivayut svyaz s rodnymi, zhivushchimi v drugikh stranakh. Odnako, po mneniyu psikhologov, vazhno ne zapreshchat, a uchit detey polzovatsya tekhnologiyami razumno. Ya soglasna s etim. Yesli roditeli sami ne rasstayutsya s telefonom za uzhinom, im trudno trebovat drugogo ot svoikh detey."},{"title":"Yeni komşu","text":"Когда Иван переехал в новый город, он почти никого там не знал. Первые недели он возвращался с работы и сидел один в пустой квартире. Однажды сосед по лестнице, пожилой мужчина по имени Пётр Сергеевич, пригласил его на чай. Иван сначала хотел отказаться, потому что очень устал, но потом всё-таки согласился. Оказалось, что Пётр Сергеевич двадцать лет преподавал историю и знает невероятное количество интересных историй о городе. Они проговорили до полуночи, хотя Иван обычно ложился спать рано. С тех пор Иван стал заходить к соседу каждую пятницу. Теперь он говорит, что именно этот разговор помог ему почувствовать себя дома, а не просто жильцом в чужом городе.","tr":"Ivan yeni bir şehre taşındığında orada neredeyse kimseyi tanımıyordu. İlk haftalar işten dönüp boş dairede tek başına oturuyordu. Bir gün merdiven komşusu, Pyotr Sergeyeviç adında yaşlı bir adam onu çaya davet etti. Ivan önce çok yorgun olduğu için reddetmek istedi, ama sonunda kabul etti. Pyotr Sergeyeviç'in yirmi yıl tarih öğretmenliği yaptığı ve şehir hakkında inanılmaz sayıda ilginç hikâye bildiği ortaya çıktı. Ivan genelde erken yatmasına rağmen gece yarısına kadar konuştular. O zamandan beri Ivan her cuma komşusuna uğramaya başladı. Şimdi, kendisini yabancı bir şehirde sadece bir kiracı değil, evinde hissettiren şeyin tam da bu sohbet olduğunu söylüyor.","qs":[{"q":"Pyotr Sergeyeviç eskiden ne işle uğraşmış?","o":["Doktorluk yapmış","Kütüphanecilik yapmış","Yirmi yıl tarih öğretmenliği yapmış","Şoförlük yapmış"],"a":2},{"q":"Sohbet ne zamana kadar sürdü?","o":["Gece yarısına kadar","Akşam yemeğine kadar","Sabaha kadar","Bir saat kadar"],"a":0},{"q":"Ivan şimdi bu sohbet hakkında ne düşünüyor?","o":["Kendini evinde hissetmesine yardımcı oldu","Vakit kaybıydı","Şehirden taşınmasına yol açtı","Yeni bir iş buldurdu"],"a":0}],"rom":"Kogda Ivan pereyekhal v novyy gorod, on pochti nikogo tam ne znal. Pervyye nedeli on vozvrashchalsya s raboty i sidel odin v pustoy kvartire. Odnazhdy sosed po lestnitse, pozhiloy muzhchina po imeni Pyotr Sergeyevich, priglasil yego na chay. Ivan snachala khotel otkazatsya, potomu chto ochen ustal, no potom vsyo-taki soglasilsya. Okazalos, chto Pyotr Sergeyevich dvadtsat let prepodaval istoriyu i znayet neveroyatnoye kolichestvo interesnykh istoriy o gorode. Oni progovorili do polunochi, khotya Ivan obychno lozhilsya spat rano. S tekh por Ivan stal zakhodit k sosedu kazhduyu pyatnitsu. Teper on govorit, chto imenno etot razgovor pomog yemu pochuvstvovat sebya doma, a ne prosto zhiltsom v chuzhom gorode."},{"title":"Bisiklet yolları","text":"Городской совет объявил о новом проекте: в следующем году в центре города появится сеть велодорожек. Сейчас велосипедисты вынуждены ездить по проезжей части или по тротуарам, что опасно как для них, так и для пешеходов. По плану, строительство начнётся весной и займёт около восьми месяцев. Стоимость проекта оценивается в пятьдесят миллионов рублей, часть которых выделит областной бюджет. Некоторые автомобилисты уже выразили недовольство, потому что в центре станет меньше парковочных мест. Представители совета, однако, уверяют, что общественный транспорт и новые дорожки помогут сократить пробки. Кроме того, они напоминают, что подобные проекты уже успешно реализованы в других российских городах. Окончательное решение будет принято после публичных слушаний, которые состоятся в конце месяца.","tr":"Belediye meclisi yeni bir proje açıkladı: gelecek yıl şehir merkezinde bir bisiklet yolu ağı kurulacak. Şu anda bisikletliler araç yolunda ya da kaldırımlarda gitmek zorunda kalıyor; bu hem kendileri hem de yayalar için tehlikeli. Plana göre inşaat baharda başlayacak ve yaklaşık sekiz ay sürecek. Projenin maliyetinin elli milyon ruble olduğu tahmin ediliyor ve bir kısmını bölge bütçesi karşılayacak. Bazı sürücüler merkezde otopark yerleri azalacağı için şimdiden memnuniyetsizliklerini dile getirdi. Ancak meclis temsilcileri, toplu taşımanın ve yeni yolların trafik sıkışıklığını azaltmaya yardım edeceğini söylüyor. Ayrıca bu tür projelerin Rusya'nın diğer şehirlerinde zaten başarıyla uygulandığını hatırlatıyorlar. Nihai karar, ay sonunda yapılacak halk dinleme toplantılarından sonra verilecek.","qs":[{"q":"İnşaatın ne kadar süreceği söyleniyor?","o":["Yaklaşık iki yıl","Yaklaşık üç ay","Yaklaşık sekiz ay","Yaklaşık bir hafta"],"a":2},{"q":"Sürücüler neden memnun değil?","o":["Yollar kapatılacak","Merkezde otopark yerleri azalacak","Benzin pahalanacak","Ücretli geçiş olacak"],"a":1},{"q":"Nihai karar ne zaman verilecek?","o":["İnşaat bittikten sonra","Seçimlerden önce","Baharda hemen","Halk dinleme toplantılarından sonra"],"a":3}],"rom":"Gorodskoy sovet obyavil o novom proyekte: v sleduyushchem godu v tsentre goroda poyavitsya set velodorozhek. Seychas velosipedisty vynuzhdeny yezdit po proyezzhey chasti ili po trotuaram, chto opasno kak dlya nikh, tak i dlya peshekhodov. Po planu, stroitelstvo nachnyotsya vesnoy i zaymyot okolo vosmi mesyatsev. Stoimost proyekta otsenivayetsya v pyatdesyat millionov rubley, chast kotorykh vydelit oblastnoy byudzhet. Nekotoryye avtomobilisty uzhe vyrazili nedovolstvo, potomu chto v tsentre stanet menshe parkovochnykh mest. Predstaviteli soveta, odnako, uveryayut, chto obshchestvennyy transport i novyye dorozhki pomogut sokratit probki. Krome togo, oni napominayut, chto podobnyye proyekty uzhe uspeshno realizovany v drugikh rossiyskikh gorodakh. Okonchatelnoye resheniye budet prinyato posle publichnykh slushaniy, kotoryye sostoyatsya v kontse mesyatsa."}],[{"title":"Yetişkinlikte dil öğrenmek","text":"Принято считать, что выучить иностранный язык во взрослом возрасте почти невозможно. Между тем исследования последних лет показывают, что дело не столько в возрасте, сколько в способе обучения. Дети усваивают язык, потому что ежедневно погружены в него и не боятся ошибок, тогда как взрослые, как правило, стремятся к безупречности и потому молчат. При этом именно разговорная практика, пусть даже несовершенная, позволяет мозгу закрепить новые конструкции. Не стоит недооценивать и роль мотивации: тот, кому язык действительно нужен для работы, переезда или любимых книг, занимается регулярнее и добивается результатов быстрее. Немалую пользу приносят также чтение и аудирование: чем чаще человек встречает слова в живом контексте, тем прочнее они запоминаются. Разумеется, взрослому труднее избавиться от акцента, однако полноценному общению это не мешает. Таким образом, главным препятствием оказывается не возраст, а привычка откладывать начало и бояться показаться смешным. Тот, кто преодолеет этот страх, вскоре с удивлением обнаружит, что язык, казавшийся неприступным, постепенно становится частью его собственной жизни.","tr":"Yetişkinlikte yabancı dil öğrenmenin neredeyse imkânsız olduğu düşünülür. Oysa son yıllardaki araştırmalar, meselenin yaştan çok öğrenme yönteminde olduğunu gösteriyor. Çocuklar dili her gün içine gömüldükleri ve hatadan korkmadıkları için edinirler; yetişkinler ise genellikle kusursuzluğa ulaşmak ister ve bu yüzden susar. Oysa beynin yeni yapıları pekiştirmesini sağlayan tam da konuşma pratiğidir, kusurlu olsa bile. Motivasyonun rolünü de küçümsememek gerekir: dile iş, taşınma ya da sevdiği kitaplar için gerçekten ihtiyaç duyan kişi daha düzenli çalışır ve daha hızlı sonuç alır. Okuma ve dinleme de hatırı sayılır fayda sağlar: insan kelimelerle canlı bağlamda ne kadar sık karşılaşırsa, onlar o kadar kalıcı olarak hatırlanır. Elbette yetişkinin aksandan kurtulması daha zordur, ancak bu, tam anlamıyla iletişim kurmaya engel değildir. Dolayısıyla asıl engel yaş değil, başlamayı ertelemek ve gülünç görünmekten korkmaktır. Bu korkuyu aşan kişi, ulaşılmaz görünen dilin yavaş yavaş kendi hayatının bir parçası olduğunu şaşkınlıkla fark edecektir.","qs":[{"q":"Metnin ana fikri nedir?","o":["Yetişkinler dil öğrenemez","Çocuklar her zaman daha başarılıdır","Dil öğrenmek için yurt dışına taşınmak şarttır","Asıl engel yaş değil, öğrenme yöntemi ve korkudur"],"a":3},{"q":"Yetişkinler neden sık sık konuşmaktan kaçınır?","o":["Kelime bilmedikleri için","Kusursuz olmak istedikleri için","Zamanları olmadığı için","Dil sevmedikleri için"],"a":1},{"q":"Metne göre yetişkinler için hangi zorluk gerçekten kalıyor?","o":["Aksandan kurtulmak","Dilbilgisini anlamak","Kelime ezberlemek","Motivasyon bulmak"],"a":0}],"rom":"Prinyato schitat, chto vyuchit inostrannyy yazyk vo vzroslom vozraste pochti nevozmozhno. Mezhdu tem issledovaniya poslednikh let pokazyvayut, chto delo ne stolko v vozraste, skolko v sposobe obucheniya. Deti usvaivayut yazyk, potomu chto yezhednevno pogruzheny v nego i ne boyatsya oshibok, togda kak vzroslyye, kak pravilo, stremyatsya k bezuprechnosti i potomu molchat. Pri etom imenno razgovornaya praktika, pust dazhe nesovershennaya, pozvolyayet mozgu zakrepit novyye konstruktsii. Ne stoit nedootsenivat i rol motivatsii: tot, komu yazyk deystvitelno nuzhen dlya raboty, pereyezda ili lyubimykh knig, zanimayetsya regulyarneye i dobivayetsya rezultatov bystreye. Nemaluyu polzu prinosyat takzhe chteniye i audirovaniye: chem chashche chelovek vstrechayet slova v zhivom kontekste, tem prochneye oni zapominayutsya. Razumeyetsya, vzroslomu trudneye izbavitsya ot aktsenta, odnako polnotsennomu obshcheniyu eto ne meshayet. Takim obrazom, glavnym prepyatstviyem okazyvayetsya ne vozrast, a privychka otkladyvat nachalo i boyatsya pokazatsya smeshnym. Tot, kto preodoleyet etot strakh, vskore s udivleniyem obnaruzhit, chto yazyk, kazavshiysya nepristupnym, postepenno stanovitsya chastyu yego sobstvennoy zhizni."},{"title":"İstasyonda","text":"Станция была пуста. Дождь, начавшийся ещё днём, превратил платформу в сплошное зеркало, в котором дрожали огни далёкого семафора. Анна, не успевшая взять зонт, стояла под козырьком и в который раз перечитывала письмо, полученное утром. Каждая строчка была написана аккуратно и сдержанно, как будто отец долго выбирал слова и всё равно остался недоволен результатом. Отец, с которым она не разговаривала почти восемь лет, просил её приехать: дом в деревне нужно было продавать, и он хотел, чтобы последнее лето там они провели вместе. Она долго не решалась ответить. Телефон лежал в кармане, но пальцы не слушались. Обида, казавшаяся давно остывшей, поднялась снова, стоило ей увидеть знакомый почерк. И всё же, когда из тумана показались огни поезда, Анна, сама не понимая почему, шагнула не к вагону, идущему в город, а к тому, который уходил на север. Билет она купила уже в дороге, не желая оставлять себе времени передумать.","tr":"İstasyon bomboştu. Öğleden beri yağan yağmur peronu koskoca bir aynaya çevirmişti; aynada uzaktaki semaforun ışıkları titriyordu. Şemsiyesini almaya fırsat bulamayan Anna sundurmanın altında durmuş, sabah aldığı mektubu kaçıncı kez okuyordu. Her satır özenle ve ölçülü yazılmıştı; sanki babası sözcükleri uzun uzun seçmiş ve yine de sonuçtan memnun kalmamıştı. Yaklaşık sekiz yıldır konuşmadığı babası onu gelmeye çağırıyordu: köydeki evin satılması gerekiyordu ve son yazı orada birlikte geçirmek istiyordu. Cevap vermeye uzun süre cesaret edemedi. Telefon cebindeydi ama parmakları söz dinlemiyordu. Çoktan sönmüş sandığı kırgınlık, tanıdık el yazısını görür görmez yeniden yükseldi. Yine de sisin içinden trenin ışıkları göründüğünde Anna, nedenini kendisi de anlamadan, şehre giden vagona değil kuzeye giden vagona doğru yürüdü. Bileti yolda aldı; vazgeçmek için kendine zaman bırakmak istemiyordu.","qs":[{"q":"Anna'nın babası ondan ne istiyor?","o":["Kendisini şehre götürmesini","Para göndermesini","Köydeki evde son yazı birlikte geçirmeyi","Evi hemen satmasını"],"a":2},{"q":"Anna sonunda ne yapıyor?","o":["Şehre dönüyor","İstasyonda kalıyor","Kuzeye giden trene biniyor","Babasına telefon ediyor"],"a":2},{"q":"Anna'nın bileti yolda alması neyi gösteriyor?","o":["Fikrini değiştirmesine fırsat vermek istemediğini","Parasının olmadığını","Gara geç kaldığını","Biletin ucuz olduğunu"],"a":0}],"rom":"Stantsiya byla pusta. Dozhd, nachavshiysya yeshchyo dnyom, prevratil platformu v sploshnoye zerkalo, v kotorom drozhali ogni dalyokogo semafora. Anna, ne uspevshaya vzyat zont, stoyala pod kozyrkom i v kotoryy raz perechityvala pismo, poluchennoye utrom. Kazhdaya strochka byla napisana akkuratno i sderzhanno, kak budto otets dolgo vybiral slova i vsyo ravno ostalsya nedovolen rezultatom. Otets, s kotorym ona ne razgovarivala pochti vosem let, prosil yeyo priyekhat: dom v derevne nuzhno bylo prodavat, i on khotel, chtoby posledneye leto tam oni proveli vmeste. Ona dolgo ne reshalas otvetit. Telefon lezhal v karmane, no paltsy ne slushalis. Obida, kazavshayasya davno ostyvshey, podnyalas snova, stoilo yey uvidet znakomyy pocherk. I vsyo zhe, kogda iz tumana pokazalis ogni poyezda, Anna, sama ne ponimaya pochemu, shagnula ne k vagonu, idushchemu v gorod, a k tomu, kotoryy ukhodil na sever. Bilet ona kupila uzhe v doroge, ne zhelaya ostavlyat sebe vremeni peredumat."},{"title":"Arabasız kent yaşamı","text":"В последние годы всё больше городских жителей отказываются от личного автомобиля, и этому есть несколько причин. Прежде всего, содержание машины обходится дорого: бензин, страховка, парковка и ремонт нередко съедают значительную часть семейного бюджета. Кроме того, в крупных городах передвигаться на автомобиле зачастую медленнее, чем на метро или велосипеде, поскольку пробки стали неотъемлемой частью повседневности. Не последнюю роль играет и растущая экологическая сознательность: многие готовы пожертвовать комфортом ради чистого воздуха. Показательно, что даже владельцы машин всё чаще признают: по будням они пользуются ею лишь для поездок, которые можно было бы совершить иначе. Тем не менее отказ от машины возможен лишь там, где хорошо развит общественный транспорт. В небольших городах и сельской местности, где автобусы ходят раз в несколько часов, автомобиль остаётся не роскошью, а необходимостью. Поэтому, на мой взгляд, призывы пересесть на велосипед имеют смысл только тогда, когда власти заранее создают для этого условия.","tr":"Son yıllarda şehirlerde yaşayan giderek daha fazla insan özel araçtan vazgeçiyor ve bunun birkaç nedeni var. Her şeyden önce araba bakımı pahalıya geliyor: benzin, sigorta, otopark ve onarım, aile bütçesinin önemli bir kısmını çoğu zaman yutuyor. Ayrıca büyük şehirlerde arabayla gitmek çoğu zaman metroya ya da bisiklete göre daha yavaş, çünkü trafik sıkışıklığı gündelik hayatın ayrılmaz bir parçası oldu. Artan çevre bilinci de az rol oynamıyor: birçok kişi temiz hava uğruna konfordan fedakârlık etmeye hazır. Dikkat çekici olan, araba sahiplerinin bile giderek daha sık, hafta içi arabayı yalnızca başka türlü de yapılabilecek yolculuklar için kullandıklarını kabul etmesi. Yine de arabadan vazgeçmek ancak toplu taşımanın iyi geliştiği yerlerde mümkün. Otobüslerin birkaç saatte bir kalktığı küçük şehirlerde ve kırsalda araba lüks değil, zorunluluk olmaya devam ediyor. Bu yüzden bence bisiklete geçme çağrıları ancak yetkililer bunun için önceden koşulları hazırladığında anlam taşır.","qs":[{"q":"Metinde arabadan vazgeçmenin ilk nedeni olarak ne sayılıyor?","o":["Çevre kirliliği yasası","Yeni metro hatları","Sürücü belgesi bulmanın zorluğu","Araba bakımının pahalı olması"],"a":3},{"q":"Hangi yerlerde araba hâlâ zorunluluk?","o":["Büyük şehir merkezlerinde","Toplu taşımanın seyrek olduğu küçük şehirlerde ve kırsalda","Metro olan her yerde","Sadece tatil bölgelerinde"],"a":1},{"q":"Yazarın sonuçtaki görüşü nedir?","o":["Arabalar tamamen yasaklanmalı","Bisiklet çağrıları ancak yetkililer koşulları hazırlarsa anlamlıdır","Bisiklet herkes için en iyisidir","Toplu taşıma gereksizdir"],"a":1}],"rom":"V posledniye gody vsyo bolshe gorodskikh zhiteley otkazyvayutsya ot lichnogo avtomobilya, i etomu yest neskolko prichin. Prezhde vsego, soderzhaniye mashiny obkhoditsya dorogo: benzin, strakhovka, parkovka i remont neredko syedayut znachitelnuyu chast semeynogo byudzheta. Krome togo, v krupnykh gorodakh peredvigatsya na avtomobile zachastuyu medlenneye, chem na metro ili velosipede, poskolku probki stali neotyemlemoy chastyu povsednevnosti. Ne poslednyuyu rol igrayet i rastushchaya ekologicheskaya soznatelnost: mnogiye gotovy pozhertvovat komfortom radi chistogo vozdukha. Pokazatelno, chto dazhe vladeltsy mashin vsyo chashche priznayut: po budnyam oni polzuyutsya yeyu lish dlya poyezdok, kotoryye mozhno bylo by sovershit inache. Tem ne meneye otkaz ot mashiny vozmozhen lish tam, gde khorosho razvit obshchestvennyy transport. V nebolshikh gorodakh i selskoy mestnosti, gde avtobusy khodyat raz v neskolko chasov, avtomobil ostayotsya ne roskoshyu, a neobkhodimostyu. Poetomu, na moy vzglyad, prizyvy peresest na velosiped imeyut smysl tolko togda, kogda vlasti zaraneye sozdayut dlya etogo usloviya."}],[{"title":"Toska","text":"Набоков в комментариях к «Евгению Онегину» заметил, что ни одно английское слово не способно передать всех оттенков русской тоски. Он писал о том, что в самой тяжёлой своей форме она означает мучительную душевную боль, лишённую видимой причины, а в более лёгкой — смутное беспокойство, ноющую грусть, томление по чему-то неопределённому. Любопытно, что русские сами редко пытаются это чувство определить: оно для них скорее обстоятельство жизни, нежели недуг, требующий лечения. Недаром литература, от Чехова до Бродского, так охотно обращается к нему, видя в нём не слабость, а особую форму внимания к миру. Тот, кто тоскует, как будто острее, чем другие, ощущает несоответствие между тем, что есть, и тем, чего ему недостаёт. Разумеется, подобное объяснение не исчерпывает предмета, и переводчики по-прежнему вынуждены выбирать между «печалью», «хандрой» и «томлением», заранее зная, что любой выбор окажется приблизительным. Быть может, именно в этой невозможности точного перевода и заключается главная тайна слова. Ведь слово, которое можно перевести без остатка, обычно перестаёт быть тайной и превращается в простой термин, а тоска, судя по всему, к терминам не относится.","tr":"Nabokov, “Yevgeni Onegin” şerhlerinde hiçbir İngilizce sözcüğün Rus “toska”sının tüm tonlarını aktaramadığını belirtmişti. En ağır biçiminde bunun görünür bir nedeni olmayan, kıvrandırıcı bir ruhsal acı, daha hafif biçiminde ise belirsiz bir huzursuzluk, sızlayan bir hüzün, tam olarak tanımlanamayan bir şeye duyulan özlem anlamına geldiğini yazmıştı. İlginçtir, Ruslar bu duyguyu kendileri nadiren tanımlamaya çalışır: onlar için bu, tedavi gerektiren bir hastalıktan çok bir yaşam durumudur. Çehov'dan Brodski'ye kadar edebiyatın ona bu kadar istekle yönelmesi boşuna değil; onda bir zayıflık değil, dünyaya gösterilen özel bir dikkat biçimi görür. Toska çeken kişi, olanla eksik olan arasındaki uyumsuzluğu sanki başkalarından daha keskin hisseder. Elbette böyle bir açıklama konuyu tüketmez ve çevirmenler, her seçimin yaklaşık kalacağını önceden bilerek hâlâ “keder”, “melankoli” ve “özlem” arasında seçim yapmak zorunda kalıyor. Belki de sözcüğün asıl sırrı, tam da kesin çevirisinin imkânsızlığında yatıyor. Zira kalıntısız çevrilebilen bir sözcük genellikle gizemini yitirip sade bir terime dönüşür; toska ise anlaşılan o ki terimlerden değildir.","qs":[{"q":"Nabokov'un gözlemi nedir?","o":["Toska Rusça'ya özgü bir hastalıktır","Toska kolayca çevrilebilir","Toska yalnızca edebiyatta vardır","Hiçbir İngilizce sözcük toska'nın tüm tonlarını veremez"],"a":3},{"q":"Ruslar bu duyguya nasıl yaklaşır?","o":["Utanç verici bir zayıflık olarak","Kesin biçimde tanımlanması gereken bir kavram olarak","Tedavi gerektiren hastalıktan çok yaşamın bir durumu olarak","Yalnızca şairlere özgü bir duygu olarak"],"a":2},{"q":"Çevirmenlerin seçimleri neden hep yaklaşık kalır?","o":["Sözcüğün tüm tonlarını karşılayan tek bir karşılık yoktur","Çevirmenler Rusça bilmez","Sözcük çok eskidir","Çevirmenler dikkatsizdir"],"a":0}],"rom":"Nabokov v kommentariyakh k \"Yevgeniyu Oneginu\" zametil, chto ni odno angliyskoye slovo ne sposobno peredat vsekh ottenkov russkoy toski. On pisal o tom, chto v samoy tyazhyoloy svoyey forme ona oznachayet muchitelnuyu dushevnuyu bol, lishyonnuyu vidimoy prichiny, a v boleye lyogkoy - smutnoye bespokoystvo, noyushchuyu grust, tomleniye po chemu-to neopredelyonnomu. Lyubopytno, chto russkiye sami redko pytayutsya eto chuvstvo opredelit: ono dlya nikh skoreye obstoyatelstvo zhizni, nezheli nedug, trebuyushchiy lecheniya. Nedarom literatura, ot Chekhova do Brodskogo, tak okhotno obrashchayetsya k nemu, vidya v nyom ne slabost, a osobuyu formu vnimaniya k miru. Tot, kto toskuyet, kak budto ostreye, chem drugiye, oshchushchayet nesootvetstviye mezhdu tem, chto yest, i tem, chego yemu nedostayot. Razumeyetsya, podobnoye obyasneniye ne ischerpyvayet predmeta, i perevodchiki po-prezhnemu vynuzhdeny vybirat mezhdu \"pechalyu\", \"khandroy\" i \"tomleniyem\", zaraneye znaya, chto lyuboy vybor okazhetsya priblizitelnym. Byt mozhet, imenno v etoy nevozmozhnosti tochnogo perevoda i zaklyuchayetsya glavnaya tayna slova. Ved slovo, kotoroye mozhno perevesti bez ostatka, obychno perestayot byt taynoy i prevrashchayetsya v prostoy termin, a toska, sudya po vsemu, k terminam ne otnositsya."},{"title":"Saatçi","text":"Старый часовщик Матвей Ильич, у которого я в детстве покупал батарейки для отцовских часов, закрыл свою мастерскую в тот год, когда в нашем квартале открылся третий по счёту торговый центр. Он не жаловался и не устраивал прощальных речей; просто однажды утром на двери появился листок с лаконичной надписью «Закрыто навсегда». Я узнал об этом случайно, много лет спустя, когда вернулся в родной город и обнаружил на месте мастерской кофейню с неоновой вывеской. Удивительно, но меня охватила не столько ностальгия, сколько странное чувство вины, словно я мог что-то предотвратить, хотя в действительности был тогда не более чем мальчишкой с мелочью в кармане. Я зашёл внутрь, заказал эспрессо и долго смотрел на стену, где, по моим расчётам, когда-то висели десятки ходиков, и каждый из них показывал своё, никому не нужное время. Теперь здесь тикали только электронные часы, и их ровный, безликий ход, казалось, окончательно отменял то, чего уже нельзя было вернуть. Расплатившись, я вышел на улицу и впервые за долгое время подумал о том, что отцовские часы до сих пор лежат у меня в ящике стола и до сих пор идут.","tr":"Çocukluğumda babamın saatleri için pil aldığım yaşlı saatçi Matvey İlyiç, mahallemizde üçüncü alışveriş merkezinin açıldığı yıl dükkânını kapattı. Şikâyet etmedi, veda konuşması da yapmadı; bir sabah kapıda “Sonsuza dek kapalı” yazan kısa bir kâğıt belirdi. Bunu tesadüfen, yıllar sonra memleketime döndüğümde, atölyenin yerinde neon tabelalı bir kafe bulunca öğrendim. Şaşırtıcı ama beni nostaljiden çok garip bir suçluluk duygusu sardı; sanki bir şeyi önleyebilirmişim gibi, oysa gerçekte o zamanlar cebinde bozuk para olan bir oğlandan başka bir şey değildim. İçeri girip bir espresso söyledim ve hesaplarıma göre bir zamanlar onlarca duvar saatinin asılı olduğu, her birinin kendine ait, kimsenin ihtiyaç duymadığı bir zamanı gösterdiği duvara uzun uzun baktım. Şimdi burada yalnızca elektronik saatler tıkırdıyordu ve onların düzgün, kimliksiz işleyişi, geri getirilemeyeni sanki kesin olarak ortadan kaldırıyordu. Hesabı ödeyip sokağa çıktım ve uzun zamandır ilk kez, babamın saatlerinin hâlâ masamın çekmecesinde durduğunu ve hâlâ işlediğini düşündüm.","qs":[{"q":"Anlatıcı saatçinin kapandığını nasıl öğrendi?","o":["Yıllar sonra tesadüfen","Kapıdaki duyurudan o gün","Saatçinin kendisinden","Gazeteden"],"a":0},{"q":"Anlatıcıyı ağırlıklı olarak hangi duygu sardı?","o":["Öfke","Sevinç","Nostaljiden çok suçluluk","Hiçbir şey hissetmedi"],"a":2},{"q":"Dükkânın yerinde şimdi ne var?","o":["Bir alışveriş merkezi","Neon tabelalı bir kafe","Başka bir saatçi","Boş bir bina"],"a":1}],"rom":"Staryy chasovshchik Matvey Ilich, u kotorogo ya v detstve pokupal batareyki dlya ottsovskikh chasov, zakryl svoyu masterskuyu v tot god, kogda v nashem kvartale otkrylsya tretiy po schyotu torgovyy tsentr. On ne zhalovalsya i ne ustraival proshchalnykh rechey; prosto odnazhdy utrom na dveri poyavilsya listok s lakonichnoy nadpisyu \"Zakryto navsegda\". Ya uznal ob etom sluchayno, mnogo let spustya, kogda vernulsya v rodnoy gorod i obnaruzhil na meste masterskoy kofeynyu s neonovoy vyveskoy. Udivitelno, no menya okhvatila ne stolko nostalgiya, skolko strannoye chuvstvo viny, slovno ya mog chto-to predotvratit, khotya v deystvitelnosti byl togda ne boleye chem malchishkoy s melochyu v karmane. Ya zashyol vnutr, zakazal espresso i dolgo smotrel na stenu, gde, po moim raschyotam, kogda-to viseli desyatki khodikov, i kazhdyy iz nikh pokazyval svoyo, nikomu ne nuzhnoye vremya. Teper zdes tikali tolko elektronnyye chasy, i ikh rovnyy, bezlikiy khod, kazalos, okonchatelno otmenyal to, chego uzhe nelzya bylo vernut. Rasplativshis, ya vyshel na ulitsu i vpervyye za dolgoye vremya podumal o tom, chto ottsovskiye chasy do sikh por lezhat u menya v yashchike stola i do sikh por idut."},{"title":"Okumanın paradoksu","text":"Принято сетовать на то, что чтение переживает кризис, и вместе с тем статистика издателей упрямо свидетельствует об обратном: тиражи не падают, а книжные клубы множатся. Парадокс, по-видимому, объясняется тем, что изменилось не количество читающих, а сам характер чтения. Прежде книга была почти единственным способом заполнить вечер, и потому её открывали, не особенно задумываясь о выборе. Сегодня же, когда внимание атакуют сотни конкурентов, человек, садящийся с книгой, делает это сознательно, как бы отстаивая у мира право на тишину. Отсюда, вероятно, и возрождение интереса к медленному чтению, к бумажным изданиям, к текстам, требующим усилия. Скептики, правда, возразят, что такое чтение превращается в элитарную привычку, доступную тем, кому позволяют время и достаток. Возражение справедливое, и всё же оно не отменяет главного: если книга перестала быть привычкой, то она, как ни странно, впервые стала выбором, а выбор, в отличие от привычки, предполагает ответственность. Возможно, именно поэтому так важно, чтобы у каждого оставалась возможность сделать этот выбор, а не только сетовать на отсутствие времени и тишины.","tr":"Okumanın kriz yaşadığından yakınmak adettendir; oysa yayıncıların istatistikleri inatla tersini gösteriyor: tirajlar düşmüyor, kitap kulüpleri çoğalıyor. Paradoks görünüşe göre, değişenin okuyucu sayısı değil, okumanın niteliği olmasıyla açıklanıyor. Eskiden kitap bir akşamı doldurmanın neredeyse tek yoluydu ve bu yüzden seçime pek kafa yormadan açılırdı. Bugün ise dikkate yüzlerce rakip saldırırken kitapla oturan insan bunu bilinçli olarak, sanki dünyadan sessizlik hakkını söküp alırcasına yapıyor. Yavaş okumaya, basılı kitaplara, çaba gerektiren metinlere duyulan ilginin yeniden canlanması da muhtemelen buradan geliyor. Şüpheciler ise bu tür okumanın zamanı ve geliri elverenlere özgü seçkin bir alışkanlığa dönüştüğünü söyleyecektir. Haklı bir itiraz, ama asıl noktayı geçersiz kılmıyor: kitap alışkanlık olmaktan çıktıysa, ilginç biçimde ilk kez bir seçim hâline gelmiştir ve seçim, alışkanlığın aksine sorumluluk gerektirir. Belki de bu yüzden herkesin bu seçimi yapabilme imkânının kalması, yalnızca zaman ve sessizlik eksikliğinden yakınmamak açısından önemlidir.","qs":[{"q":"Metinde sözü edilen paradoks nedir?","o":["Kitaplar pahalı ama herkes alıyor","Gençler okuyor, yaşlılar okumuyor","Basılı kitaplar yok oluyor","Okuma krizi söyleniyor ama kitap satışları düşmüyor"],"a":3},{"q":"Bugün kitapla oturan kişi neden farklı davranıyor?","o":["Başka seçeneği yok","Zorunlu olduğu için","Sadece moda olduğu için","Bunu bilinçli bir tercih olarak yapıyor"],"a":3},{"q":"Şüphecilerin itirazı nedir?","o":["Kitaplar çok pahalı","Bu tür okuma, zamanı ve parası olanlara özgü bir ayrıcalığa dönüşüyor","İnsanlar artık hiç okumuyor","Yavaş okuma verimsiz"],"a":1}],"rom":"Prinyato setovat na to, chto chteniye perezhivayet krizis, i vmeste s tem statistika izdateley upryamo svidetelstvuyet ob obratnom: tirazhi ne padayut, a knizhnyye kluby mnozhatsya. Paradoks, po-vidimomu, obyasnyayetsya tem, chto izmenilos ne kolichestvo chitayushchikh, a sam kharakter chteniya. Prezhde kniga byla pochti yedinstvennym sposobom zapolnit vecher, i potomu yeyo otkryvali, ne osobenno zadumyvayas o vybore. Segodnya zhe, kogda vnimaniye atakuyut sotni konkurentov, chelovek, sadyashchiysya s knigoy, delayet eto soznatelno, kak by otstaivaya u mira pravo na tishinu. Otsyuda, veroyatno, i vozrozhdeniye interesa k medlennomu chteniyu, k bumazhnym izdaniyam, k tekstam, trebuyushchim usiliya. Skeptiki, pravda, vozrazyat, chto takoye chteniye prevrashchayetsya v elitarnuyu privychku, dostupnuyu tem, komu pozvolyayut vremya i dostatok. Vozrazheniye spravedlivoye, i vsyo zhe ono ne otmenyayet glavnogo: yesli kniga perestala byt privychkoy, to ona, kak ni stranno, vpervyye stala vyborom, a vybor, v otlichiye ot privychki, predpolagayet otvetstvennost. Vozmozhno, imenno poetomu tak vazhno, chtoby u kazhdogo ostavalas vozmozhnost sdelat etot vybor, a ne tolko setovat na otsutstviye vremeni i tishiny."}]]},"tr":{"A1":[{"title":"Tanışma","lessons":[[["Merhaba, ben Ali.","Hello, I am Ali.","Türkçede 'ben' zamiri cümlenin başında vurgu katar; selamlaşmada 'Merhaba' en temel kalıptır.",""],["Senin adın ne?","What is your name?","'Senin adın' tamlamasında ilgi eki (-in) ve iyelik eki (-ın) uyum içindedir.",""],["Tanıştığımıza çok memnun oldum, Ali.","Nice to meet you, Ali.","'Tanıştığımıza memnun oldum' tanışma sonrası söylenilen en kibar ve yaygın kalıptır.",""],["Ben de çok memnun oldum.","Nice to meet you too.","'Ben de' ifadesindeki 'de' bağlacı ayrı yazılır ve karşılık bildirir.",""]],[["Sen nerelisin?","Where are you from?","'Sen' zamiri vurgu katar; '-li' yapım eki aidiyet bildirir; '-sin' şahıs ekidir.",""],["Ben Türkiyeliyim, ya sen?","I am from Turkey, and you?","'Ya sen?' karşı tarafa aynı soruyu yöneltmek için pratik bir kalıptır.",""],["Kaç yaşındasın?","How old are you?","Yaş sorarken 'kaç' soru sıfatı ve 'yaşındasın' çekimi kullanılır.",""],["On sekiz yaşındayım.","I am eighteen years old.","'Yaşındayım' sözcüğündeki '-y-' kaynaştırma harfidir, '-ım' şahıs ekidir.",""]]]},{"title":"Aile ve arkadaşlar","lessons":[[["Bu benim kız kardeşim.","This is my sister.","'Bu' işaret zamiridir; Türkçede işaret zamirleri cinse göre değişmez.",""],["Onun adı Ayşe.","Her name is Ayşe.","'Onun adı' üçüncü tekil şahıs belirtili isim tamlamasıdır.",""],["O bir üniversite öğrencisidir.","She is a university student.","'-dir' bildirme eki resmi ve kesin ifadelerde cümlenin sonuna gelir.",""],["Onun büyük ve mutlu bir ailesi var.","She has a big and happy family.","'Var' kelimesi Türkçede sahiplik ve mevcudiyet bildirir.",""]],[["O benim en yakın arkadaşımdır.","He is my best friend.","'En yakın arkadaş' üstünlük belirten bir sıfat tamlamasıdır.",""],["Onlar benim anne ve babamdır.","They are my parents.","'Anne ve babam' Türkçede 'ebeveyn' kavramını karşılayan doğal deyiştir.",""],["Hiç erkek veya kız kardeşin var mı?","Do you have any brothers or sisters?","Soru eki 'mı/mi' her zaman kendinden önceki sözcükten ayrı yazılır.",""],["Hayır, ama iki kız kardeşim var.","No, but I have two sisters.","'Ama' bağlacı iki zıt veya tamamlayıcı yargıyı birbirine bağlar.",""]]]},{"title":"Kafede ve restoranda","lessons":[[["Merhaba, iki kişilik bir masa lütfen.","Hello, a table for two, please.","'İki kişilik' sıfatı masanın kaç kişi için ayrılacağını belirtir.",""],["İşte menünüz burada.","Here is the menu.","'İşte' kelimesi yer gösterme ve takdim işlevi görür.",""],["Bir sade kahve rica ediyorum lütfen.","I'd like a black coffee, please.","'Rica ediyorum' kibar bir istek bildirme kalıbıdır.",""],["Biraz su arzu eder misiniz?","Would you like some water?","'Arzu etmek' nezaket bildiren birleşik bir fiildir.",""]],[["Ben tavuk çorbası alayım.","I'll have the chicken soup.","İstek kipi '-ayım/-eyim' sipariş verirken çok yaygın ve doğaldır.",""],["Yanında pilavla mı servis ediliyor?","Does it come with rice?","'Pilavla' sözcüğündeki '-la' edatı 'ile' kelimesinin ekleşmiş hâlidir.",""],["Yemek gerçekten çok lezzetli olmuş.","The food is really very delicious.","'Çok lezzetli olmuş' ifadesi aşçıya ve servise iltifat kalıbıdır.",""],["Hesabı alabilir miyiz lütfen?","Can we have the bill, please?","'Alabilir miyiz?' yeterlilik fiilinin kibar soru biçimidir.",""]]]},{"title":"Alışveriş","lessons":[[["Bu gömleğin fiyatı ne kadar?","How much is this shirt?","'Ne kadar?' fiyat ve miktar sormak için temel soru kalıbıdır.",""],["Fiyatı yirmi beş lira.","It's twenty-five liras.","Sayılar ve para birimi yan yana kullanılarak fiyat söylenir.",""],["Bunun bir beden küçüğü var mı?","Do you have a smaller size of this?","'Bir beden küçüğü' karşılaştırma bildiren alışveriş deyişidir.",""],["Bunu satın alıyorum, teşekkürler.","I'll take it, thanks.","'Satın almak' ticari eylemi kesinleştiren birleşik fiildir.",""]],[["Ödemeyi nereden yapabilirim?","Where can I pay?","'-den' çıkma durumu eki ödeme noktasını sorar.",""],["Kredi kartı geçerli mi acaba?","Do you accept credit cards?","'Geçerli olmak' kartın kabul edilip edilmediğini sorar.",""],["Korkarım yalnızca nakit kabul ediyoruz.","Only cash, I'm afraid.","'Yalnızca nakit' başka ödeme türünün olmadığını belirtir.",""],["Bir alışveriş poşeti alabilir miyim?","Can I have a shopping bag, please?","'Alabilir miyim?' rica yoluyla poşet isteme kalıbıdır.",""]]]},{"title":"Yol sorma","lessons":[[["Buralarda yakınlarda bir eczane var mı?","Is there a pharmacy near here?","'Yakınlarda' bulunma durumu ekiyle yer tarifi sorar.",""],["Evet, dümdüz gidin ve sola dönün.","Yes, go straight and turn left.","'Dümdüz' pekiştirilmiş sıfattır; sapmadan ilerlemeyi bildirir.",""],["Sağdaki ikinci sokaktan içeri girin.","Take the second street on the right.","'-deki' aitlik eki konumu pekiştirir.",""],["Eczane bankanın hemen yanındadır.","The pharmacy is right next to the bank.","'Hemen yanında' tam bitişik konumu tarif eder.",""]],[["Afedersiniz, tren istasyonu nerede?","Excuse me, where is the station?","'Afedersiniz' kibar seslenme ve dikkat çekme ünlemidir.",""],["Buraya çok uzak bir mesafede mi?","Is it far from here?","'Uzak bir mesafede' bulunma ekiyle mesafeyi sorgular.",""],["Hayır, yürüyerek sadece beş dakika.","No, it's just five minutes on foot.","'Yürüyerek' zarf-fiili ulaşım tarzını açıklar.",""],["Harika, yardımınız için çok sağ olun.","Great, thank you very much for your help.","'Çok sağ olun' sıcak ve içten bir teşekkür ifadesidir.",""]]]},{"title":"Günlük rutin","lessons":[[["Her sabah saat yedide uyanırım.","I wake up at seven every morning.","Geniş zaman eki '-r' düzenli alışkanlıkları ve rutinleri anlatır.",""],["Kahvaltımı mutlaka evimde yaparım.","I always have breakfast at home.","'Mutlaka' kesinlik zarfıdır; alışkanlığı pekiştirir.",""],["Okuluma her gün otobüsle giderim.","I go to school by bus every day.","'-le' vasıta eki ulaşım aracını bildirir.",""],["Öğleden sonra saat dörtte eve dönerim.","I return home at four in the afternoon.","'Eve dönmek' yönelme ekiyle hedefe varışı anlatır.",""]],[["Genelde saat kaçta uyumaya gidersin?","What time do you usually go to bed?","'Uyumaya gitmek' mastar eki '-ma' ve yönelme eki '-ya' ile kurulur.",""],["Çoğunlukla saat on birde yatağa girerim.","I usually get into bed at eleven.","'Çoğunlukla' sıklık zarfıdır.",""],["Akşam saatlerinde asla kahve tüketmem.","I never consume coffee in the evenings.","'Asla' kesin olumsuzluk bildirir ve olumsuz fiille kullanılır.",""],["Hafta sonları saat dokuza kadar uyurum.","On weekends, I sleep until nine.","'-e kadar' edatı zaman sınırını belirtir.",""]]]}],"A2":[{"title":"Seyahat ve ulaşım","lessons":[[["Ankara'ya gidiş-dönüş bir tren bileti istiyorum.","I'd like a return train ticket to Ankara.","'Gidiş-dönüş bileti' çift yönlü seyahat tamlamasıdır.",""],["Bir sonraki tren saat kaçta hareket edecek?","What time does the next train leave?","'Hareket etmek' taşıtlar için yola çıkma fiilidir.",""],["Tren dört numaralı perondan kalkış yapacak.","The train will depart from platform four.","'-den' ayrılma durumu eki kalkış noktasını gösterir.",""],["Öğle vaktinden önce havaalanına varmış oluruz.","We'll arrive at the airport before noon.","'-den önce' zaman zarf-fiil öbeğidir.",""]],[["Pardon, bu koltuk boş mu acaba?","Excuse me, is this seat free?","'Pardon' günlük dilde pratik bir nezaket sözüdür.",""],["Otobüsü kaçırdığım için yürümek zorunda kaldım.","I had to walk because I missed the bus.","'-dığı için' sebep-sonuç bağlayıcı yapısıdır.",""],["Metro otobüse kıyasla çok daha hızlıdır.","The metro is much faster compared to the bus.","'-e kıyasla' karşılaştırma edatıdır.",""],["Zaman kazandırdığı için uçakla gitmeyi yeğlerim.","I prefer flying because it saves time.","'Yeğlemek' tercih etmek anlamına gelen öz Türkçe fiildir.",""]]]},{"title":"Otelde","lessons":[[["Ali adına yapılmış bir oda rezervasyonum var.","I have a room reservation under the name Ali.","'Adına yapılmış' sıfat-fiil öbeğidir.",""],["Deniz manzaralı bir oda almamız mümkün mü?","Could we have a room with a sea view?","'-li' yapım eki nitelik ve özellik katar (manzaralı).",""],["Açık büfe kahvaltı oda fiyatına dâhildir.","Buffet breakfast is included in the room price.","'Dâhil olmak' fiyata kapsandığını ifade eder.",""],["Yarın sabah odadan çıkış saati kaçtır?","What time is checkout tomorrow morning?","'Çıkış saati' otel ayrılış vaktini sorar.",""]],[["Odamdaki kablosuz internet bağlantısı çalışmıyor.","The Wi-Fi in my room is not working.","'Kablosuz internet' Wi-Fi teriminin Türkçe karşılığıdır.",""],["Tamir etmesi için bir görevli yönlendirebilir misiniz?","Could you send someone to fix it?","'Yönlendirebilir misiniz?' nazik bir rica sorusudur.",""],["Dün gece oda dışarıdan çok fazla gürültü alıyordu.","The room was too noisy from outside last night.","Şimdiki zamanın hikâyesi '-iyordu' geçmişteki süreci anlatır.",""],["Otelinizde bir gece daha konaklamak arzusundayız.","We would like to stay one more night in your hotel.","'Konaklamak' otelde kalma eylemidir.",""]]]},{"title":"Sağlık ve doktor","lessons":[[["Bugün kendimi hiç iyi hissetmiyorum.","I don't feel well today.","'Hissetmek' birleşik fiili duygusal ve bedensel durumu anlatır.",""],["Şiddetli baş ağrım ve yüksek ateşim var.","I have a severe headache and a high fever.","'Şiddetli' sıfatı ağrının yoğunluğunu derecelendirir.",""],["Bu şikâyetleriniz tam olarak ne zaman başladı?","When exactly did these complaints start?","'Şikâyet' tıbbi muayenede semptom anlamına gelir.",""],["Belirtiler yaklaşık iki gün önce ortaya çıktı.","The symptoms appeared about two days ago.","'Ortaya çıkmak' belirtilerin baş göstermesidir.",""]],[["İyice dinlenmeli ve bol miktarda su tüketmelisiniz.","You should rest well and consume plenty of water.","Gereklilik kipi '-meli/-malı' tavsiye bildirir.",""],["Bu ilacı günde iki defa tok karnına içiniz.","Take this medicine twice a day on a full stomach.","'Tok karnına' ilacın yemek sonrası alınacağını belirtir.",""],["Penisiline karşı alerjim var, lütfen dikkat ediniz.","I'm allergic to penicillin, please be careful.","'-e karşı' edatı alerjik duyarlılığı açıklar.",""],["Kendinizi daha kötü hissederseniz yarın tekrar geliniz.","If you feel worse, come back again tomorrow.","Şart kipi '-se/-sa' olası durumu bağlar.",""]]]},{"title":"Hava durumu ve mevsimler","lessons":[[["Bugün hava oldukça soğuk ve kapalı görünüyor.","The weather looks quite cold and overcast today.","'Kapalı' hava durumunda bulutlu ve kasvetli anlamındadır.",""],["Kış mevsiminde buraların iklimi nasıldır?","What is the climate like here in winter?","'Mevsiminde' zaman belirten bulunma yapısıdır.",""],["Ocak ayında dağlara çok yoğun kar yağar.","It snows heavily in the mountains in January.","'Yoğun kar yağmak' kış hava olayını anlatır.",""],["İlkbaharı çok seviyorum çünkü her yerde çiçekler açıyor.","I love spring because flowers bloom everywhere.","'Çiçek açmak' doğanın canlanışını ifade eden deyimdir.",""]],[["Dün neredeyse bütün gün aralıksız yağmur yağdı.","It rained almost all day yesterday without stopping.","'Aralıksız' zarfı eylemin kesintisiz sürdüğünü bildirir.",""],["Meteorolojiye göre yarın hava pırıl pırıl güneşli olacak.","According to meteorology, it will be brightly sunny tomorrow.","'Pırıl pırıl' ikilemesi aydınlık ve açık havayı niteler.",""],["Burada yaz mevsimi ilkbahardan çok daha sıcaktır.","Summer here is much hotter than spring.","'-den daha' yapısı üstünlük karşılaştırması kurar.",""],["Yanına bir şemsiye al, yoksa sırılsıklam ıslanırsın.","Take an umbrella, or you'll get soaked wet.","'Sırılsıklam' pekiştirilmiş sıfatı aşırı ıslanmayı anlatır.",""]]]},{"title":"Geçmişte olanlar","lessons":[[["Geçen hafta sonu ailemle sahil kenarına gittim.","I went to the seaside with my family last weekend.","Görülen geçmiş zaman eki '-di' kesin bilinen eylemleri anlatır.",""],["Kıyıda şirin ve küçük bir butik otelde kaldık.","We stayed in a charming little boutique hotel on the coast.","'Kaldık' birinci çoğul şahıs geçmiş zaman çekimidir.",""],["Hava muhteşemdi, bu sayede denizde bolca yüzdük.","The weather was great, so we swam a lot in the sea.","'Bu sayede' olumlu sebebi sonuca bağlar.",""],["Orada güzel ve eğlenceli vakit geçirdiniz mi?","Did you have a good and fun time there?","'Vakit geçirmek' zamanı değerlendirmek demektir.",""]],[["Dün gece nedense hiç rahat uyuyamadım.","For some reason, I couldn't sleep well at all last night.","'Uyuyamadım' yeterlilik fiilinin olumsuz geçmiş biçimidir.",""],["Telefonum bozulduğu için seni vaktinde arayamadım.","I couldn't call you in time because my phone broke down.","'-dığı için' mazeret ve sebep bildirir.",""],["Yeni bir deri çanta satın aldı ama biraz pahalıydı.","She bought a new leather bag, but it was a bit expensive.","'Pahalıydı' ek-eylemin geçmiş zamanıdır.",""],["Dünkü zorlu dersten sonra neler yaptın bakalım?","What did you do after yesterday's challenging lesson?","'Neler yaptın?' çoğul soru zamiriyle detaylı bilgi sorar.",""]]]},{"title":"Planlar ve davetler","lessons":[[["Cumartesi akşamı için herhangi bir planın var mı?","Do you have any plans for Saturday evening?","'Planın var mı?' mevcudiyet sorgulayan davet girişidir.",""],["Evimde arkadaşlarla küçük bir kutlama yapacağım.","I'm going to have a small celebration at home with friends.","Gelecek zaman eki '-ecek/-acak' planlanan eylemi bildirir.",""],["Aramıza sen de katılmak ister misin?","Would you like to join us too?","'Aramıza katılmak' bir gruba dâhil olma davetidir.",""],["Çok arzu ederdim ama önceden verilmiş bir sözüm var.","I'd love to, but I have a prior commitment.","'Önceden verilmiş söz' meşguliyet mazeretidir.",""]],[["Eski okul arkadaşlarımla saat altıda buluşuyorum.","I'm meeting my old school friends at six.","'Buluşmak' işteş fiil olup karşılıklı bir araya gelmeyi anlatır.",""],["Belki sonrasında hep beraber sinemaya gideriz.","Maybe we'll all go to the cinema together later.","'Hep beraber' topluca hareket etmeyi vurgular.",""],["İstersen gelirken yanımda lezzetli atıştırmalıklar getirebilirim.","I can bring tasty snacks with me if you like.","'-rken' zarf-fiili eylemin zamanını bağlar.",""],["Öyleyse saat tam yedide sinema salonunun önünde buluşalım.","Then let's meet right in front of the cinema at seven.","'Buluşalım' birinci çoğul istek kipidir.",""]]]}],"B1":[{"title":"İş görüşmesi ve iş hayatı","lessons":[[["Şirketinizdeki satış uzmanı pozisyonu için başvuruda bulundum.","I've applied for the sales specialist position at your company.","'Başvuruda bulunmak' resmî iş müracaatı kalıbıdır.",""],["Daha önce kurumsal bir mağazada iki sene boyunca çalıştım.","I previously worked in a corporate store for two years.","'Boyunca' edatı sürenin kesintisizliğini belirtir.",""],["Beni bu göreve kabul ederseniz önümüzdeki pazartesi başlayabilirim.","If you accept me for this duty, I can start next Monday.","'Görevi kabul etmek' işe alınmayı anlatır.",""],["Hafta sonları esnek saatlerde çalışıp çalışamayacağımı sordular.","They asked me whether I could work flexible hours on weekends.","'-ıp -amayacağı' ikili yapısı dolaylı aktarım kurar.",""]],[["Sizden en kısa sürede olumlu bir geri dönüş almayı umuyorum.","I hope to receive a positive feedback from you as soon as possible.","'Geri dönüş almak' profesyonel iletişim deyimidir.",""],["Bölüm müdürüm hazırladığım raporu bugün teslim etmemi istedi.","My department manager wanted me to submit the report I prepared today.","'Teslim etmek' resmî evrak sunma fiilidir.",""],["Ofiste yazıcı kâğıdı tükendiği için derhâl yenisini sipariş edeceğim.","Since printer paper ran out in the office, I'll order new ones immediately.","'Tükenmek' kalmamak/bitmek anlamına gelir.",""],["Evden çalışmanın her gün yollarda vakit kaybetmekten iyi olduğunu düşünüyorum.","I think working from home is better than wasting time on roads every day.","'Vakit kaybetmek' zaman israfı deyimidir.",""]]]},{"title":"Okul ve eğitim","lessons":[[["Kendimi bildim bileli yabancı dil öğrenmeye büyük ilgi duyuyorum.","I've been deeply interested in learning foreign languages as long as I can remember.","'Kendimi bildim bileli' köklü alışkanlık zarfıdır.",""],["Ders öğretmenimiz dün akşam bize oldukça kapsamlı bir ödev verdi.","Our teacher gave us quite extensive homework yesterday evening.","'Kapsamlı' sıfatı ödevin genişliğini anlatır.",""],["Eğer bu zorlu sınavı başarıyla geçersem doğrudan üniversiteye başlayacağım.","If I pass this tough exam successfully, I will start university directly.","'Başarıyla geçmek' muvaffakiyet ifadesidir.",""],["Rahatsızlandığı için dünkü önemli derse katılamadığını mazeret olarak bildirdi.","She reported as an excuse that she couldn't attend yesterday's important class because she was ill.","'Mazeret bildirmek' devamsızlık gerekçesini sunmaktır.",""]],[["Geleceğim için hangi uzmanlık alanını seçeceğime bir türlü karar veremiyorum.","I just can't make up my mind about which field of specialization to choose for my future.","'Bir türlü' çaresizlik ve kararsızlık belirtecidir.",""],["Profesörün anlattığı ders öylesine tekdüzeydi ki neredeyse uyuyakalacaktım.","The professor's lecture was so monotonous that I nearly fell asleep.","'Uyuyakalmak' tezlik fiilinin süreklilik biçimidir.",""],["Final sınavı başlamadan hemen önce ders notlarını baştan sona gözden geçirmelisin.","You should revise the lecture notes from start to finish right before the final exam starts.","'Gözden geçirmek' tekrar etmek deyimidir.",""],["Keşke bitirme projemi tamamlamak için elimde biraz daha fazla vakit olsaydı.","I wish I had a bit more time on my hands to complete my graduation project.","'Keşke ... olsaydı' geçmişe dönük gerçekleşmemiş dilek kalıbıdır.",""]]]},{"title":"Teknoloji ve internet","lessons":[[["Yeni kelimeler ezberlemek amacıyla akıllı telefonuma pratik bir uygulama indirdim.","I downloaded a practical app to my smartphone in order to memorize new words.","'Amacıyla' hedef bildiren edattır.",""],["Cihazım durmadan donup kilitlendiği için onu yeniden başlatmak zorunda kalıyorum.","Since my device keeps freezing and locking up, I have to restart it.","'Donup kilitlenmek' ikilemeli teknik aksaklık deyişidir.",""],["Kullanıcı şifrenizi unuttuysanız ekrandaki güvenlik bağlantısına tıklayınız.","If you forgot your user password, click on the security link on the screen.","'Tıklamak' dijital eylemdir.",""],["Tüm gereksiz uygulama bildirimlerini tamamen sessize aldığını bana ifade etti.","He expressed to me that he completely muted all unnecessary app notifications.","'Sessize almak' bildirimleri kapatmaktır.",""]],[["Daha önce hiç internet üzerindeki sanal bir mağazadan alışveriş yaptın mı?","Have you ever shopped from an online store on the internet before?","'Daha önce hiç' hayat tecrübesi sorusudur.",""],["Kullanıcıdan aşırı derecede kişisel bilgi talep eden web sitelerine asla güvenmem.","I never trust websites that demand excessive personal information from the user.","'Güvenmemek' olumsuz geniş zaman çekimidir.",""],["Bilinçli ve dengeli kullanıldığı sürece sosyal medya son derece faydalı bir araçtır.","As long as it is used consciously and balanced, social media is an extremely useful tool.","'-dığı sürece' şart zarf-fiilidir.",""],["Tam çok önemli bir sunum dosyasını yüklüyorken ansızın elektrikler kesildi.","Just as I was uploading a very important presentation file, the power went out suddenly.","'Ansızın' beklenmedik durumu belirtir.",""]]]},{"title":"Fikir bildirme","lessons":[[["Benim şahsi kanaatime göre şehir içi toplu taşıma hizmetleri tamamen ücretsiz sunulmalıdır.","In my personal opinion, urban public transport services should be provided completely free of charge.","'Şahsi kanaatime göre' resmi ve olgun fikir beyanı girişidir.",""],["Az önce dile getirdiğin bu iddiaya maalesef bütünüyle katılmam mümkün değil.","Unfortunately, it is not possible for me to agree completely with this claim you just voiced.","'Dile getirmek' ifade etmek deyimidir.",""],["Bir bakıma son derece pratik bir çözüm olsa da maliyet açısından oldukça külfetli görünüyor.","Although it is an extremely practical solution in a way, it looks quite burdensome in terms of cost.","'Külfetli' zahmetli ve masraflı demektir.",""],["Bana öyle geliyor ki toplumun büyük çoğunluğu risk almaktansa temkinli durmayı yeğliyor.","It seems to me that the vast majority of society prefers to stand cautious rather than take risks.","'Bana öyle geliyor ki' kişisel sezgi bildirir.",""]],[["Bu durum her bir bireyin içinde bulunduğu özel şartlara ve koşullara doğrudan bağlıdır.","This situation directly depends on the special circumstances and conditions each individual is in.","'Doğrudan bağlı olmak' nedensellik kurar.",""],["Mevcut karmaşık problemin kendi kendine çözüme kavuşabileceğine pek ihtimal vermiyorum.","I hardly consider it likely that the existing complex problem can reach a solution on its own.","'İhtimal vermemek' şüphe deyimidir.",""],["Eğer iki seçenek arasında bir tercih yapmam gerekseydi kesinlikle ikincisini seçerdim.","If I had to make a choice between two options, I would definitely choose the second one.","'Gerekseydi' şartın şartı çekimidir.",""],["Teknolojik yeniliklerin gündelik yaşantımızı kökten değiştirdiği gerçeği asla inkâr edilemez.","The fact that technological innovations have fundamentally changed our daily life can never be denied.","'Kökten değiştirmek' radikal dönüşüm tamlamasıdır.",""]]]},{"title":"Deneyimler ve hatıralar","lessons":[[["Ege kıyılarında geçirdiğim o unutulmaz yaz tatili gençliğimin en güzel hatırasıdır.","That unforgettable summer holiday I spent on the Aegean coast is the best memory of my youth.","'Unutulmaz hatıra' nostalji tamlamasıdır.",""],["Uçsuz bucaksız denizi hayatımda ilk defa gördüğüm o büyüleyici ânı asla unutmayacağım.","I will never forget that fascinating moment when I saw the endless sea for the first time in my life.","'Uçsuz bucaksız' pekiştirilmiş sıfattır.",""],["Eski günlerde akşamları balkonda toplanıp saatlerce derin sohbetler ederdik.","In the old days, we used to gather on the balcony in the evenings and have deep conversations for hours.","Geniş zamanın hikâyesi '-erdi' eski alışkanlıkları anlatır.",""],["Yaşadığım o zorlu hayat tecrübesi bana sade şeylerin kıymetini bilmeyi öğretti.","That tough life experience I lived taught me to appreciate the value of simple things.","'Kıymetini bilmek' değer vermek deyimidir.",""]],[["Rahmetli dedemin kış gecelerinde bize anlattığı masalları hâlâ sevgi ve özlemle anarım.","I still remember with love and longing the tales my late grandfather told us on winter nights.","'Özlemle anmak' yad etmek deyimidir.",""],["O hadise hayatıma yön veren ve önceliklerimi baştan aşağı değiştiren bir dönüm noktasıydı.","That event was a turning point that gave direction to my life and changed my priorities from top to bottom.","'Dönüm noktası' hayat çizgisinin değiştiği andır.",""],["Karşılaştığımız onca ağır engele rağmen azimle çalışarak hedeflerimize ulaşmayı başardık.","Despite so many heavy obstacles we encountered, we succeeded in reaching our goals by working with perseverance.","'Azimle çalışmak' kararlılık anlatır.",""],["Geriye dönüp baktığımda o yıllarda ne kadar talihli ve şanslı olduğumu çok daha iyi anlıyorum.","Looking back, I understand much better how fortunate and lucky I was in those years.","'Geriye dönüp bakmak' geçmişi değerlendirme deyimidir.",""]]]}],"B2":[{"title":"Haberler ve toplum","lessons":[[["Hükümet yetkilileri yükselen enflasyonu dizginlemek amacıyla yeni bir ekonomik paket açıkladı.","Government officials announced a new economic package in order to rein in rising inflation.","'Dizginlemek' aşırı artışı frenleme mecazıdır.",""],["Ülke çapında düzenlenen barışçıl gösteriler kısa sürede büyük metropollere yayıldı.","Peaceful demonstrations organized across the country soon spread to major metropolises.","'Metropol' anakent sözcüğüdür.",""],["Alanında uzman sosyologlar sosyal medyadaki kasıtlı bilgi kirliliğinin yıkıcı etkilerine dikkat çekiyor.","Sociologists specialized in their field draw attention to the destructive effects of deliberate disinformation on social media.","'Bilgi kirliliği' dezenformasyon karşılığıdır.",""],["Açıklanan son resmi verilere göre işsizlik oranlarında sevindirici bir gerileme kaydedildi.","According to the latest official data announced, a gratifying decline was recorded in unemployment rates.","'Kaydedilmek' istatistiki tespittir.",""]],[["Nitelikli eğitime eşit ve engelsiz erişim sağlanması çağdaş bir toplumun vazgeçilmez görevidir.","Providing equal and unhindered access to qualified education is an indispensable duty of a modern society.","'Vazgeçilmez görev' temel sorumluluktur.",""],["Sosyal konut projelerinin geleceğine ilişkin meclisteki hararetli tartışmalar kesintisiz sürüyor.","Heated debates in parliament regarding the future of social housing projects continue uninterrupted.","'Hararetli tartışma' yoğun müzakeredir.",""],["Sivil toplum kuruluşları toplumsal dayanışmanın ve birlikteliğin güçlenmesinde hayati roller üstlenir.","Non-governmental organizations undertake vital roles in strengthening social solidarity and unity.","'Dayanışma' karşılıklı yardımlaşmadır.",""],["Üniversiteler ile sanayi kuruluşları arasında çok daha koordineli ve sıkı bir iş birliği tesis edilmelidir.","Much more coordinated and tight cooperation must be established between universities and industrial establishments.","'Tesis edilmek' kurulmak/oluşturulmaktır.",""]]]},{"title":"Çevre ve sürdürülebilirlik","lessons":[[["Küresel iklim krizi okyanuslardaki hassas ekosistemlerin biyolojik çeşitliliğini doğrudan tehdit ediyor.","The global climate crisis directly threatens the biodiversity of fragile ecosystems in oceans.","'Biyolojik çeşitlilik' doğa bilimleri terimidir.",""],["Doğayı korumak adına tek kullanımlık plastik tüketimini radikal bir biçimde sınırlandırmalıyız.","In order to protect nature, we must radically limit the consumption of single-use plastics.","'Tek kullanımlık' çevre terimidir.",""],["Yenilenebilir ve temiz enerji kaynaklarına aktarılan kamu yatırımları son yıllarda katlanarak arttı.","Public investments transferred to renewable and clean energy sources have increased exponentially in recent years.","'Katlanarak artmak' geometrik büyümedir.",""],["Doğal orman varlığının titizlikle muhafaza edilmesi atmosferdeki karbon salınımını dengelemek için elzemdir.","Meticulous preservation of natural forest presence is essential to balance carbon emissions in the atmosphere.","'Elzem' vazgeçilmez derecede gerekli demektir.",""]],[["Gezegenimizi koruma bilinci temelde her vatandaşın günlük sorumlu tüketim alışkanlıklarıyla başlar.","The consciousness of protecting our planet basically begins with the daily responsible consumption habits of every citizen.","'Sorumlu tüketim' bilinçli tüketici davranışıdır.",""],["Temiz içme suyu kaynaklarının hızla tükenmesi yirmi birinci yüzyılın en yakıcı küresel krizlerinden biridir.","Rapid depletion of clean drinking water sources is one of the most burning global crises of the twenty-first century.","'Yakıcı kriz' acil tehlikedir.",""],["Geleceğin akıllı şehirleri karbon ayak izini sıfıra indiren çevre dostu toplu taşımayı teşvik ediyor.","Smart cities of the future encourage eco-friendly public transport that reduces carbon footprint to zero.","'Karbon ayak izi' ekoloji terimidir.",""],["Bozulmamış doğal yaşam alanlarını korumak gelecek kuşaklara karşı ertelenemez ahlaki borcumuzdur.","Preserving intact natural habitats is our non-deferrable moral debt to future generations.","'Ertelenemez borç' mutlak mükellefiyettir.",""]]]},{"title":"Tartışma ve ikna","lessons":[[["Elde edilen somut istatistiki veriler başlangıçta öne sürdüğümüz ana hipotezi açıkça doğrulamaktadır.","Concrete statistical data obtained clearly confirms the main hypothesis we put forward initially.","'Ana hipotez' bilimsel araştırma temelidir.",""],["İki olgu arasında gözlemlenen bariz korelasyonu ve nedensellik bağını göz ardı etmek mümkün değildir.","It is not possible to ignore the obvious correlation and causality link observed between the two phenomena.","'Göz ardı etmek' yok saymak deyimidir.",""],["Savunduğunuz tezi gayet iyi anlasam da meselenin can alıcı bir boyutunu gözden kaçırdığınız kanaatindeyim.","Although I understand the thesis you defend quite well, I am of the opinion that you miss a vital dimension of the matter.","'Can alıcı boyut' en mühim noktadır.",""],["Şu ana kadar masaya getirilen deliller tarafsız bir gözle incelendiğinde pek de ikna edici görünmüyor.","When examined with an impartial eye, the evidence brought to the table so far does not seem very convincing.","'İkna edici' inandırma gücü olan demektir.",""]],[["Müsaade ederseniz ortaya atılan bu itirazı somut ve yaşanmış bir örnekle çürütmek isterim.","If you allow, I would like to refute this raised objection with a concrete and experienced example.","'İtirazı çürütmek' mantıksal savunmadır.",""],["Karar vermeden önce önerinin getireceği tüm artı ve eksi yönleri etraflıca tartmak gerekir.","Before deciding, it is necessary to thoroughly weigh all pros and cons the proposal will bring.","'Etraflıca tartmak' her yönüyle düşünmektir.",""],["Kalıcı ve sürdürülebilir bir uzlaşmaya varabilmek her iki tarafın da belirli tavizler vermesini gerektirecektir.","Reaching a lasting and sustainable consensus will require both parties to make certain concessions.","'Taviz vermek' ödün vermektir.",""],["Özetle belirtmek gerekirse, mevcut teklif barındırdığı olası risklerden çok daha fazla avantaj vadetmektedir.","To put it in summary, the current offer promises far more advantages than the possible risks it harbors.","'Özetle belirtmek gerekirse' sonuç bağlacıdır.",""]]]},{"title":"Sağlıklı yaşam ve ruh hâli","lessons":[[["Yoğun iş temposu ile kişisel yaşam arasında sağlıklı bir denge kurmak zindelik için vazgeçilmezdir.","Establishing a healthy balance between intense work pace and personal life is indispensable for vitality.","'İş-yaşam dengesi' çağdaş refah kavramıdır.",""],["Düzenli olarak yapılan açık hava yürüyüşleri vücuttaki stres hormonlarını kanıtlanmış biçimde azaltır.","Open-air walks done regularly reduce stress hormones in the body in a proven way.","'Kanıtlanmış biçimde' nesnellik zarfıdır.",""],["Kronikleşen uykusuzluk ve yorgunluk hem zihinsel odaklanmayı hem de duygu durumunu doğrudan bozar.","Chronic sleeplessness and fatigue directly impair both mental focus and emotional state.","'Duygu durumu' ruh halidir.",""],["Bilinçli farkındalık egzersizleri günlük koşuşturma esnasında ortaya çıkan ani kaygıları dizginler.","Mindfulness exercises rein in sudden anxieties that emerge during daily hustle.","'Bilinçli farkındalık' mindfulness karşılığıdır.",""]],[["Sebze ve lif ağırlıklı dengeli bir beslenme düzeni insan bedenini kronik rahatsızlıklardan korur.","A balanced diet focused on vegetables and fiber protects the human body from chronic ailments.","'Lif ağırlıklı' sağlıklı beslenme kuralıdır.",""],["Hafta sonları iş iletişimini tamamen kesebilmek zihinsel enerjiyi ve tükenen motivasyonu yeniden tazeler.","Being able to disconnect completely from work communication on weekends refreshes mental energy and depleted motivation.","'İletişimi kesmek' dijital detokstur.",""],["Ruhsal sağlığımızın beden sıhhati üzerindeki belirleyici gücünü çoğu zaman hatalı biçimde hafife alıyoruz.","We often mistakenly underestimate the decisive power of our mental health on bodily well-being.","'Hafife almak' azımsamak deyimidir.",""],["Yaratıcı sanat dallarıyla meşgul olmak bireye yüksek bir özsaygı ve derin bir iç huzuru kazandırır.","Being engaged with creative art branches brings high self-esteem and deep inner peace to the individual.","'İç huzuru' manevi sükûnettir.",""]]]},{"title":"Kariyer ve toplantılar","lessons":[[["Önceden belirlenen toplantı gündem maddelerini sırasıyla ele alarak bugünkü oturumu açalım.","Let's open today's session by taking up the previously determined meeting agenda items in order.","'Gündem maddesi' toplantı başlığıdır.",""],["Kurumumuzun uzun vadeli stratejik vizyonunu sizlere bizzat sunma imkânı bulduğum için müteşekkirim.","I am grateful to have found the opportunity to personally present our institution's long-term strategic vision to you.","'Müteşekkir' teşekkür borçlu olandır.",""],["Belirlenen teslim takvimine sadık kalabilmek adına operasyonel süreçlerimizi hızla yalınlaştırmalıyız.","In order to stay loyal to the determined delivery schedule, we must rapidly streamline our operational processes.","'Süreçleri yalınlaştırmak' optimizasyondur.",""],["Aklınıza takılan her türlü husus ve ayrıntı için mesai saatleri dâhilinde her zaman hizmetinizdeyim.","I am always at your service during working hours for any matter and detail stuck in your mind.","'Hizmetinde olmak' hazır bulunmaktır.",""]],[["Vizyoner ve çağdaş bir liderlik ekip üyelerinin öz potansiyellerini açığa çıkarmaktan geçer.","A visionary and contemporary leadership passes through unlocking the self-potentials of team members.","'Öz potansiyel' içsel yetenektir.",""],["Çalışma arkadaşlarımızın gayreti sayesinde yönetim kurulunun koyduğu çeyrek hedeflerini aştık.","Thanks to the effort of our colleagues, we exceeded the quarterly targets set by the board of directors.","'Çeyrek hedefleri' finansal amaçlardır.",""],["Kriz anlarında hızlı problem çözebilme yeteneği kurumsal dünyada en çok aranan temel meziyettir.","The ability to solve problems quickly in moments of crisis is the most sought-after basic virtue in the corporate world.","'Meziyet' üstün yetenektir.",""],["Projenin ilerleyişini yerinde değerlendirmek maksadıyla haftalık bir değerlendirme toplantısı planlayalım.","Let's plan a weekly evaluation meeting with the purpose of evaluating the project's progress on-site.","'Yerinde değerlendirmek' sahada denetimdir.",""]]]}],"C1":[{"title":"Soyut kavramlar ve eleştirel düşünce","lessons":[[["Mutlak ve nesnel hakikat mefhumu günümüz enformasyon çağında aralıksız bir sorgulamaya tabidir.","The notion of absolute and objective truth is subject to continuous questioning in today's information age.","'Mefhum' soyut kavram sözcüğüdür.",""],["Sahici bir nedensellik ilişkisi ile salt zamansal bir tesadüfü birbirinden titizlikle tefrik etmek gerekir.","It is necessary to meticulously distinguish between a genuine causal relationship and a mere temporal coincidence.","'Tefrik etmek' birbirinden ayırt etmektir.",""],["Ortaya konan ahlaki ikilem dar hukuki kuralların ve katı mevzuatın sınırlarını çok aşmaktadır.","The moral dilemma put forward far exceeds the boundaries of narrow legal rules and strict legislation.","'Sınırları aşmak' aşkınlığı bildirir.",""],["Kişinin kendi kökleşmiş zihinsel önyargılarını cesaretle yapısöküme uğratması hakiki aydınlanmanın ilk basamağıdır.","A person's courageously deconstructing their own rooted mental prejudices is the first step of genuine enlightenment.","'Yapısöküme uğratmak' dekonstrüksiyondur.",""]],[["Edebi metnin doğasında içkin olan çokanlamlılık zengin ve tükenmez bir yorumlama sahası açar.","The polysemy inherent in the nature of literary text opens a rich and inexhaustible field of interpretation.","'İçkin' bünyesinde barınan demektir.",""],["Kültürel kimlik yekpare ve donmuş bir anıt değil, ötekiyle kurulan sürekli diyalogda yoğrulan bir süreçtir.","Cultural identity is not a monolithic and frozen monument, but a process kneaded in continuous dialogue established with the other.","'Yekpare' tek parça/monolittir.",""],["Yöntemsel titizlik ile körü körüne sarılınan dogmatik katılık birbirine asla karıştırılmamalıdır.","Methodological meticulousness and blindly clung dogmatic rigidity should never be confused with each other.","'Körü körüne sarılmak' taassuptur.",""],["Eleştirel aklın işletilmesi sorgusuz sualsiz kabullenilmiş yerleşik varsayımları cesaretle parçalamayı zorunlu kılar.","Operating critical reason necessitates courageously shattering unquestioningly accepted established assumptions.","'Yerleşik varsayım' yerleşik ön kabuldür.",""]]]},{"title":"Akademik ve resmi yazışma","lessons":[[["İşbu akademik araştırma makalesi mezkûr sosyoekonomik olgunun uzun vadeli tesirlerini incelemeyi gaye edinmektedir.","This academic research article aims to examine the long-term effects of the aforementioned socioeconomic phenomenon.","'İşbu' ve 'mezkûr' resmi yazışma üslubudur.",""],["Son ampirik bulguların ışığında genel kabul gören geleneksel paradigmaların yeniden gözden geçirilmesi elzemdir.","In light of recent empirical findings, revising generally accepted traditional paradigms is essential.","'Bulguların ışığında' akademik tespittir.",""],["Saha çalışmalarından derlenen veriler ileri sürülen kuramsal modelin tutarlılığını açıkça desteklemektedir.","Data compiled from field studies clearly supports the consistency of the advanced theoretical model.","'Kuramsal model' teorik tasarımdır.",""],["Elde edilen araştırma sonuçlarının her bağlama çekincesiz biçimde genellenemeyeceği özellikle vurgulanmalıdır.","It should be particularly emphasized that the research results obtained cannot be generalized unreservedly to every context.","'Çekincesiz' kayıtsız şartsız demektir.",""]],[["Yürürlükteki yasal mevzuatın ilgili hükümleri uyarınca sunulan gerekçeli talebin kabulüne karar verilmiştir.","Pursuant to relevant provisions of legislation in force, it has been decided to accept the justified request submitted.","'Gerekçeli talep' hukuki başvurudur.",""],["Tazminat talebinin nihai tasfiyesi yetkili tahkim kurulunun yapacağı incelemenin sonucuna bağlı bulunmaktadır.","Final liquidation of the compensation claim depends on the outcome of the examination to be conducted by the authorized arbitration board.","'Tahkim kurulu' hakem heyetidir.",""],["Makale yazarı karşıt görüşlü meslektaşlarının ileri sürdüğü itirazları son derece yetkin delillerle çürütmektedir.","The article author refutes the objections raised by his opposing-minded colleagues with extremely competent evidence.","'Yetkin deliller' güçlü kanıtlardır.",""],["Konuya göstereceğiniz nazik ilgiye şimdiden teşekkür eder, en derin saygılarımı sunarım.","Thanking in advance for your kind attention to the matter, I present my deepest respects.","Resmi mektup saygı kapanışıdır.",""]]]},{"title":"Kültür, sanat ve medya","lessons":[[["Açılan retrospektif sergi büyük ustanın çok katmanlı sanat serüvenine yepyeni bir ışık tutmaktadır.","The retrospective exhibition opened sheds a brand new light on the great master's multi-layered art adventure.","'Sanat serüveni' sanatsal gelişimdir.",""],["Yönetmenin sinematografik dili kolektif toplumsal hafıza ile bireysel dramı ustalıkla birbirine dokuyor.","The director's cinematographic language skillfully weaves collective social memory and individual drama together.","'Birbirine dokumak' harmanlamaktır.",""],["Dijital kanalların akıl almaz yükselişi plastik sanatların kitlelerce alımlanma biçimini baştan aşağı dönüştürdü.","The incredible rise of digital channels has fundamentally transformed the way plastic arts are received by masses.","'Alımlanma' estetik algıdır.",""],["Sergilenen cesur enstalasyon döneminin yerleşik ve katılaşmış estetik teamüllerine açıkça meydan okuyor.","The brave installation exhibited openly challenges the established and solidified aesthetic conventions of its era.","'Teamül' yerleşik gelenektir.",""]],[["Somut olmayan zengin kültürel mirasımız etkin koruma tedbirleri alınmadığı takdirde unutulmaya mahkûmdur.","Our rich intangible cultural heritage is doomed to oblivion unless active protection measures are taken.","'Somut olmayan miras' kültürel varlıktır.",""],["Çağdaş tiyatro sanatı toplumun ikiyüzlü ahlak anlayışına ve çelişkilerine karşı acımasız bir ayna işlevi görür.","Contemporary theater art functions as a merciless mirror against society's hypocritical morality and contradictions.","'Acımasız ayna' keskin eleştiridir.",""],["Edebiyat eleştirmenleri yazarın son romanında yakaladığı üslup yetkinliğini ve dil zenginliğini oybirliğiyle övdü.","Literary critics unanimously praised the stylistic competence and linguistic richness the author captured in his latest novel.","'Üslup yetkinliği' edebi olgunluktur.",""],["Şiir tercümesi yapmak yalnızca lafızları değil, orijinal metnin derunundaki gizli ahengi yeniden yaratmayı gerektirir.","Translating poetry requires recreating not only the words, but also the secret harmony within the original text.","'Derunundaki' içsel özündeki demektir.",""]]]},{"title":"Diplomasi ve nezaket","lessons":[[["Akit devletlerin tam yetkili temsilcileri ihtilafların barışçıl müzakerelerle çözülmesine olan bağlılıklarını teyit ettiler.","Plenipotentiary representatives of contracting states confirmed their commitment to resolving disputes through peaceful negotiations.","'Akit devletler' sözleşmeci ülkelerdir.",""],["Ülkem ve heyetim adına en derin ve içten taziyelerimizi kabul buyurmanızı istirham ederim.","I request that you kindly accept our deepest and sincere condolences on behalf of my country and delegation.","'İstirham etmek' yüksek ricanın ifadesidir.",""],["İkili görüşmelerin her iki tarafın yüksek menfaatlerine hizmet eden dengeli bir mutabakatla neticeleneceğine inanıyoruz.","We believe that bilateral talks will result in a balanced consensus serving high interests of both sides.","'Yüksek menfaatler' milli çıkarlardır.",""],["Bölgesel gerilimin tırmanmasını önlemek maksadıyla uluslararası kamuoyu bütün tarafları azami itidale davet etmektedir.","In order to prevent regional tension from escalating, the international public invites all parties to maximum restraint.","'Azami itidal' en yüksek derecede sakinliktir.",""]],[["Düzenlenecek olan açılış töreninde zatıalinizin seçkin varlığını aramızda görmek bizler için büyük bir onurdur.","Seeing your distinguished presence among us at the opening ceremony to be held is a great honor for us.","'Zatıaliniz' en üst nezaket hitabıdır.",""],["Mevcut anlaşmazlıkların yerleşik ve kadim diplomatik teamüller çerçevesinde giderileceğini belirtmeye lüzum dahi yoktur.","There is no need even to mention that existing disputes will be resolved within the framework of established and ancient diplomatic customs.","'Lüzum dahi yoktur' aşikârdır demektir.",""],["Heyetimize gösterilen fevkalade asil ve samimi misafirperverlikten ötürü en derin şükranlarımızı sunarız.","We present our deepest gratitude due to the extraordinarily noble and sincere hospitality shown to our delegation.","'Şükran sunmak' teşekkür etmektir.",""],["Dost halklarımız arasındaki ebedi kardeşliğin ve ortak refahın artarak devam etmesi yönündeki en kalbi temennilerimizi bildiririz.","We convey our most heartfelt wishes for the eternal brotherhood and common welfare between our friendly peoples to continue increasing.","'Kalbi temenniler' yürekten dileklerdir.",""]]]}],"C2":[{"title":"Deyimler ve mecazlar","lessons":[[["Hakikat gün gibi ortadayken pireyi deve yapıp olmayacak yerde kusur aramanın kimseye faydası yoktur.","When truth is obvious as day, making a mountain out of a molehill and looking for flaws in unlikely places benefits no one.","'Pireyi deve yapmak' küçük şeyi büyütmektir.",""],["Yaptığı derinlikli tahlille meselenin bam teline dokunmuş ve taşı tam gediğine koymayı başarmıştır.","With the in-depth analysis he made, he touched the raw nerve of the issue and succeeded in hitting the nail on the head.","'Taşı gediğine koymak' tam yerinde sözdür.",""],["Bu tekinsiz işin arkasında kesinlikle bir bit yeniği var; temkini elden bırakmasak iyi ederiz.","There is definitely something fishy behind this uncanny business; we'd better not let caution out of hand.","'Bit yeniği olmak' gizli hiledir.",""],["Sorumluluktan kaçmak için lafı eveleyip geveledi ve kimsenin anlayamayacağı muğlak sözler söyledi.","To avoid responsibility, he beat about the bush and uttered ambiguous words nobody could understand.","'Lafı eveleyip gevelemek' lafı dolandırmaktır.",""]],[["Tarihi konağı aslına sadık kalarak ayağa kaldırmak mirasçılara adeta bir servete mal oldu.","Restoring the historical mansion staying faithful to its original cost the heirs almost a fortune.","'Bir servete mal olmak' ateş pahasıdır.",""],["Bu çetin badire karşısında dişini sıkıp bağrına taş basmaktan başka hiçbir çıkar yol kalmamıştı.","In the face of this difficult ordeal, there was no way out left other than gritting one's teeth and bearing it.","'Bağrına taş basmak' acıya sabretmektir.",""],["Bozuk bir taklidi orijinal diye yutturmaya kalkarak zavallı adama resmen tereciye tere sattılar.","By attempting to pass off a broken imitation as original, they officially sold cress to a cress seller to the poor man.","'Tereciye tere satmak' bilene akıl satmaktır.",""],["Bütün o iyi niyetli samimi ikazlar ne yazık ki havada kaldı ve sağır kulaklara çarpmaktan öteye gidemedi.","All those well-intentioned sincere warnings unfortunately remained in the air and could not go beyond hitting deaf ears.","'Havada kalmak' boşa gitmektir.",""]]]},{"title":"İnce anlam farkları","lessons":[[["Basiretli bir temkinlilik ile tabansız bir korkaklık arasında görünüşte ince fakat esasta uçurum gibi bir fark vardır.","There is an apparently subtle but essentially vast difference between prudent caution and cowardly timidity.","'Basiretli' ileri görüşlü demektir.",""],["Kaderine uyuşukça boyun eğmek ile çaresiz olanı metanetle kabullenmek kesinlikle birbiriyle eşdeğer tutulamaz.","Lethargically submitting to one's fate and accepting what is helpless with fortitude can definitely not be equated with each other.","'Metanet' dayanıklılık ve sabırdır.",""],["Ağzından tek bir yakınma kelimesi dahi çıkmadı; nitekim bu derin suskunluğu her şeyden çok daha manidardı.","Not even a single word of complaint came out of his mouth; indeed, this deep silence of his was far more meaningful than anything.","'Manidar' çok şey anlatan demektir.",""],["Uğradığı haksızlığa öfkelenmekten ziyade, vefasızlık karşısında içi sızlamış ve derinden yaralanmıştı.","Rather than being angered by the injustice he suffered, his heart ached and he was deeply hurt in the face of unfaithfulness.","'İçi sızlamak' vicdani acıdır.",""]],[["Teklif edilen görünüşteki cömert lütuf aslında safdilleri avlamak için kurulmuş sinsi bir tuzak barındırıyordu.","The seemingly generous favor offered actually harbored an insidious trap set up to catch the naive.","'Safdilleri avlamak' hiledir.",""],["Beni nafile bir belirsizlikte oyalamaktansa gerçeği acı da olsa yüzüme açıkça vurmanı bin defa yeğlerdim.","Rather than stalling me in futile uncertainty, I would thousand times prefer you to frankly confront me with truth even if bitter.","'Yüzüne vurmak' açıkça söylemektir.",""],["Başlangıçtaki peşin hükümleri her ne olursa olsun, billur gibi parlayan kanıtlar karşısında pes etti.","Whatever his initial prejudices might be, he gave in in the face of crystal clear shining evidence.","'Billur gibi' berrak ve nettir.",""],["Dillendirdiği ince alay bir küstahlıktan değil, hüznün imbiğinden geçmiş keskin bir sağduyudan besleniyordu.","The subtle irony he voiced was fed not from arrogance, but from a sharp common sense passed through the alembic of sorrow.","'İmbiğinden geçmek' süzülmektir.",""]]]},{"title":"Edebî ve yüksek üslup","lessons":[[["Karanlığa gömülmüş dar sokaktan bir kemanın yürek dağlayan, ince ve hüzünlü iniltisi süzülüyordu.","From the narrow street buried in darkness, the heart-wrenching, thin and melancholic moan of a violin was filtering.","'Yürek dağlayan' edebî hüzündür.",""],["O mühürlü mektubun hayatının bütün mukadderatını kökünden değiştireceğini henüz aklının ucundan bile geçiremiyordu.","She could not even yet cross through the edge of her mind that that sealed letter would radically change all the destiny of her life.","'Mukadderat' yazgı ve kaderdir.",""],["Engin deniz kurşun rengi ağır bir gök kubbenin altında kımıldamaksızın ve asude bir vakarla yatıyordu.","The vast sea was lying without stirring and with a serene dignity beneath a lead-colored heavy celestial dome.","'Asude vakar' dingin soyluluktur.",""],["Etrafı kuşatan sükûnet öylesine ulviydi ki adımlarımızın fısıltısı dahi bu büyüye karşı bir saygısızlık gibiydi.","The serenity surrounding the surroundings was so sublime that even the whisper of our footsteps was like a disrespect against this magic.","'Sükûnet' derin sessizliktir.",""]],[["Tarihin fırtınalarına karşı ayakta kalanlar kaba kuvvet sahipleri değil, değişime uyum sağlama esnekliği gösterenlerdir.","Those who stand against storms of history are not owners of brute force, but those who show flexibility of adapting to change.","'Kaba kuvvet' salt fiziki güçtür.",""],["Kapsamlı okumak binlerce ömrü tek nefeste katetmek; yazmak ise o fanileri ebediyetin zırhıyla kuşatmaktır.","Reading extensively is traversing thousands of lives in a single breath; writing is equipping those mortals with the armor of eternity.","'Katetmek' aşıp geçmektir.",""],["Gelecek ne tür çalkantılar getirirse getirsin, doğup büyüdüğümüz bu ata yurdunun silinmez izini bağrımızda taşıyacağız.","Whatever kind of turmoils the future brings, we will carry the indelible mark of this ancestral homeland where we were born and grew up in our bosom.","'Ata yurdu' anavatandır.",""],["Gözlerimi açtığım o şirin köyü hüzün ve minnetle yâd etmediğim tek bir akşam alacası dahi geçip gitmiyor.","Not even a single evening dusk passes without my remembering with sadness and gratitude that charming village where I opened my eyes.","'Akşam alacası' gün batımıdır.",""]]]},{"title":"Ekonomi, hukuk ve bilim dili","lessons":[[["Süregelen yüksek enflasyon alım gücünü derinden aşındırarak dar gelirli haneleri geçim sıkıntısına sürüklemiştir.","Ongoing high inflation has eroded purchasing power deeply, dragging low-income households into living difficulties.","'Alım gücünü aşındırmak' iktisat terimidir.",""],["Konut sektöründeki aşırı talep arzı katbekat aşmış ve bölge genelindeki kira rayiçlerini rekor seviyelere taşımıştır.","Excessive demand in the housing sector has exceeded supply many times over and carried rental market rates across the region to record levels.","'Kira rayici' piyasa bedelidir.",""],["Ekonomistler uzun süreli bir durgunluğun istihdam piyasasında telafisi güç yapısal tahribatlar bırakacağı uyarısında bulunuyor.","Economists warn that a prolonged downturn will leave structural damage difficult to compensate in the employment market.","'Yapısal tahribat' kalıcı hasardır.",""],["Merkez bankasının politika faizini artırması durumunda piyasadaki kredi ve finansman maliyetleri belirgin biçimde tırmanacaktır.","In the event that the central bank raises the policy rate, credit and financing costs in the market will climb significantly.","'Politika faizi' temel para oranıdır.",""]],[["Sanık hakkında delil yetersizliği gerekçesiyle beraat kararı verilmiş olup istinaf yolu açık bulunmaktadır.","An acquittal decision has been given regarding the defendant on grounds of insufficiency of evidence, with the appeal path remaining open.","'Delil yetersizliği' ceza usulüdür.",""],["Taraflardan birinin temel vecibelerini yerine getirmemesi hâlinde akdedilen sözleşme kendiliğinden hükümsüz sayılacaktır.","In the event that one of the parties fails to fulfill basic obligations, the contract executed will be deemed void ipso facto.","'Akdedilen sözleşme' imzalanan bağdır.",""],["Öne sürülen çalışma varsayımı mantıksal görünmekle birlikte laboratuvar koşullarında sıkı bir kontrolden geçirilmeye muhtaçtır.","Although the advanced working hypothesis appears logical, it is in need of undergoing a strict control under laboratory conditions.","'Kontrolden geçirilmek' test edilmektir.",""],["Elde edilen deneysel çıktılar öncül mahiyette olsa da istatistiki bakımdan kayda değer güçlü bir korelasyona işaret ediyor.","Although the experimental outputs obtained are of preliminary nature, they point to a strong correlation noteworthy in statistical terms.","'Öncül mahiyette' başlangıç düzeyindedir.",""]]]}],"G":[{"title":"Selamlaşma ve nezaket","lessons":[[["Afedersiniz, bana biraz yardımcı olabilir misiniz?","Excuse me, could you help me a little?","'Yardımcı olabilir misiniz?' nazik yardım kalıbıdır.",""],["Gösterdiğiniz ilgi ve alaka için çok teşekkür ederim.","Thank you very much for your interest and attention.","'İlgi ve alaka' nezaket ikilemesidir.",""],["Rica ederim, ne demek, vazifemiz.","You're welcome, don't mention it, our duty.","'Ne demek' Türkçede samimi 'rica ederim' karşılığıdır.",""],["Kusura bakmayınız, ne söylediğinizi tam olarak anlayamadım.","Excuse me, I couldn't quite understand what you said.","'Kusura bakmayınız' özür beyanıdır.",""]],[["Biraz daha yavaş ve tane tane konuşabilir misiniz?","Could you speak a little slower and distinctively, please?","'Tane tane' anlaşılır biçimde konuşmaktır.",""],["Efendim? Söylediğinizi bir kez daha tekrar eder misiniz?","Pardon? Could you repeat what you said once more?","'Efendim?' kibar tekrar isteme ünlemidir.",""],["Acaba buralarda İngilizce bilen birisi var mı?","Is there someone who speaks English around here by any chance?","'Acaba' kibarlık katan soru sözüdür.",""],["Gününüz nasıl geçiyor, her şey yolunda mı?","How is your day going, is everything alright?","'Her şey yolunda mı?' hâl hatır sormadır.",""]]]},{"title":"Havalimanında","lessons":[[["Pasaportunuzu ve biniş kartınızı görebilir miyim lütfen?","May I see your passport and boarding pass, please?","'Biniş kartı' boarding pass karşılığıdır.",""],["Ülkeyi ziyaret etmenizdeki esas amaç nedir?","What is the primary purpose of your visit to the country?","'Esas amaç' seyahat gayesidir.",""],["Buraya sadece turistik seyahat ve tatil maksadıyla geldim.","I came here solely for touristic travel and holiday purposes.","'Maksadıyla' gayesiyle demektir.",""],["Şehirde toplamda ne kadar süre konaklamayı planlıyorsunuz?","How long in total do you plan to stay in the city?","'Konaklamak' otelde/şehirde kalmaktır.",""]],[["Koltuk seçiminde cam kenarı mı yoksa koridor mu tercih edersiniz?","Do you prefer a window or aisle seat in seat selection?","'Cam kenarı' pencere tarafıdır.",""],["Gümrük muayenesine beyan etmek istediğiniz bir eşyanız var mı?","Do you have any goods you want to declare for customs inspection?","'Gümrük muayenesi' customs checktir.",""],["On iki numaralı uçağa biniş kapısı tam olarak nerededir?","Where exactly is boarding gate number twelve?","'Biniş kapısı' gate karşılığıdır.",""],["Uçaktan inen kayıtlı bagajımı nereden teslim alabilirim?","Where can I pick up my checked baggage coming off the plane?","'Bagaj teslim' baggage claimdir.",""]]]},{"title":"Taksi ve toplu taşıma","lessons":[[["Havalimanına lütfen, uçağa yetişmem gerekiyor.","To the airport, please, I need to catch the flight.","'Yetişmek' vaktinde varmaktır.",""],["Bu güzergâh için yaklaşık taksi ücreti ne kadar tutar?","How much approximately does the taxi fare cost for this route?","'Taksi ücreti' taksi bedelidir.",""],["Taksimetreyi açabilir misiniz rica etsem?","Could you turn on the taximeter, please?","'Taksimetre' ölçüm cihazıdır.",""],["Para üstü sizde kalabilir, hayırlı işler.","You can keep the change, good day of work.","'Hayırlı işler' esnafa iyi dilek temennisidir.",""]],[["Şehir merkezine giden tek yön bir bilet alabilir miyim?","Can I have a single ticket going to the city center?","'Tek yön bilet' one-way ticket karşılığıdır.",""],["Kalkacak olan tren tam olarak hangi perondan hareket ediyor?","Which platform does the train about to leave depart from exactly?","'Peron' tren kalkış platformudur.",""],["Bu belediye otobüsü doğrudan tarihi meydana uğruyor mu?","Does this city bus stop by the historical square directly?","'Uğramak' güzergâhtan geçmektir.",""],["İneceğim durağa geldiğimizde bana haber verebilir misiniz?","Could you let me know when we arrive at the stop where I will get off?","'Haber vermek' bildirmektir.",""]]]},{"title":"Otele giriş","lessons":[[["İnternet üzerinden adıma yapılmış bir oda rezervasyonu bulunuyor.","There is a room reservation made under my name over the internet.","'Adıma yapılmış' rezervasyon ibaresidir.",""],["Rezervasyonunuz hangi isim ve soyisim adına kayıtlı acaba?","Under what first and last name is your reservation registered, I wonder?","'Kayıtlı olmak' sistemde görünmektir.",""],["Buyrunuz, işte oda kartınız ve internet şifreniz.","Here you go, here is your room card and internet password.","'Buyrunuz' nezaket takdimidir.",""],["Sabah kahvaltısı her gün saat yediden ona kadar açık büfedir.","Morning breakfast is buffet every day from seven to ten.","'Açık büfe' self-servis yemek düzenidir.",""]],[["Yarın için biraz daha geç çıkış yapmamız mümkün olabilir mi?","Could it be possible for us to check out a bit later for tomorrow?","'Geç çıkış' late checkout karşılığıdır.",""],["Odadaki klima ünitesi maalesef yeterince soğuk üflemiyor.","The air conditioning unit in the room unfortunately does not blow cold enough.","'Soğuk üflemek' klimanın çalışmasıdır.",""],["Odamıza fazladan temiz banyo havlusu gönderebilir misiniz?","Could you send extra clean bath towels to our room?","'Banyo havlusu' otel eşyasıdır.",""],["Odaları en geç saat kaçta boşaltmış olmamız gerekiyor?","By what time at the latest do we need to have vacated the rooms?","'Odayı boşaltmak' checkout yapmaktır.",""]]]},{"title":"Restoranda sipariş","lessons":[[["İki kişi için cam kenarında ferah bir masa rica ediyoruz.","We request a spacious table by the window for two people.","'Cam kenarı ferah masa' restoran tercihidir.",""],["Yemek listesini ve günün spesiyallerini görebilir miyiz?","May we see the menu and the specials of the day?","'Günün spesiyali' özel yemektir.",""],["Ben tercihimi mevsim salatası ve ızgara levrekten yana kullanıyorum.","I use my preference in favor of seasonal salad and grilled sea bass.","'Tercih kullanmak' seçmektir.",""],["Müsait bir vaktinizde hesabı masamıza getirebilir misiniz?","Could you bring the bill to our table at an available time of yours?","'Hesabı getirmek' ödeme istemidir.",""]],[["Siparişinizi almaya hazır mısınız yoksa biraz daha bekleyelim mi?","Are you ready to take your order or shall we wait a bit more?","'Sipariş almak' garson hitabıdır.",""],["İçecek olarak doğal madensuyu mu yoksa normal su mu arzu edersiniz?","As a beverage, would you like natural mineral water or regular water?","'Madensuyu' sodadır.",""],["Sipariş ettiğim bu yemekte herhangi bir kabuklu deniz ürünü var mı?","Is there any shellfish in this food I ordered?","'Kabuklu deniz ürünü' alerjen maddedir.",""],["Ceviz ve yer fıstığına karşı ileri derecede alerjim bulunmaktadır.","I have an advanced allergy against walnuts and peanuts.","'İleri derecede alerji' tıbbi hassasiyettir.",""]]]},{"title":"Alışveriş ve pazarlık","lessons":[[["Vitrinde sergilenen bu ürünün etiket fiyatı ne kadardır?","How much is the tag price of this product displayed in the window?","'Etiket fiyatı' resmi bedeldir.",""],["Elinizde bu modelin bir beden daha geniş olanı mevcut mu?","Do you have one size wider of this model available in your hand?","'Mevcut olmak' stokta bulunmaktır.",""],["Soyunma kabininde üzerime deneyip bakmamda bir sakınca var mı?","Is there any harm in my trying it on in the fitting room?","'Soyunma kabini' deneme odasıdır.",""],["Sadece vitrinlere göz gezdiriyorum, ilginiz için teşekkürler.","I'm just browsing the windows, thank you for your interest.","'Göz gezdirmek' bakınıp geçmektir.",""]],[["Bu fiyat benim ayırdığım bütçeyi oldukça aşıyor maalesef.","This price exceeds the budget I set aside quite a bit unfortunately.","'Bütçeyi aşmak' pahalı gelmektir.",""],["Nakit ödeme yapsam fiyatta ufak bir ikram veya indirim yapar mısınız?","If I pay in cash, would you make a small treat or discount on the price?","'İkram/indirim yapmak' pazarlıktır.",""],["Bu söylediğiniz rakam verebileceğiniz en son fiyat mıdır?","Is this figure you mentioned the absolute last price you can give?","'Son fiyat' pazarlık sınırıdır.",""],["Pekâlâ, anlaştık sayılır, bu ürünü paket yapabilirsiniz.","Alright, we're considered agreed, you can wrap this product.","'Paket yapmak' satın almaktır.",""]]]},{"title":"Yol tarifi","lessons":[[["Buralara en yakın belediye otobüsü durağı tam olarak nerededir?","Where exactly is the nearest municipal bus stop around here?","'Belediye otobüsü durağı' durak yeridir.",""],["Işıklardan sonra hiç sapmadan dosdoğru ilerlemeye devam edin.","Continue advancing straight without turning at all after the lights.","'Dosdoğru ilerlemek' sapmadan gitmektir.",""],["Trafik lambalarının bulunduğu köşeden hemen sola kıvrılın.","Bend immediately to the left from the corner where traffic lights are located.","'Sola kıvrılmak' dönmektir.",""],["Aradığınız tarihi taş bina tam sağ kolunuzun üzerinde kalacaktır.","The historical stone building you are looking for will remain right on your right arm.","'Sağ kolunuzun üzerinde' sağ taraftır.",""]],[["Ana tren garına buradan yürüyerek gitmek çok mu mesafe tutar?","Does walking to the main train station from here take a lot of distance?","'Mesafe tutmak' uzak olmaktır.",""],["Aheste bir yürüyüşle en fazla yedi sekiz dakikanızı alacaktır.","With a leisurely walk, it will take at most seven to eight minutes of yours.","'Aheste yürüyüş' yavaş tempolu adımdır.",""],["Güzergâhı telefonumdaki harita üzerinde parmağınızla gösterebilir misiniz?","Could you show the route on the map on my phone with your finger?","'Güzergâhı göstermek' rota tarifidir.",""],["Yaya geçidini kullanarak caddenin karşısına emniyetle geçiniz.","Cross to the opposite side of the avenue safely using the pedestrian crossing.","'Yaya geçidi' güvenli geçiştir.",""]]]},{"title":"Para ve ödeme","lessons":[[["Hesabı banka kartıyla temassız olarak ödemek mümkün mü?","Is it possible to pay the bill contactless with a bank card?","'Temassız ödeme' contactless ödemedir.",""],["Ödemenizi nakit kâğıt parayla mı yoksa kartla mı yapacaksınız?","Will you make your payment with cash paper money or with card?","'Kâğıt para' banknottur.",""],["POS cihazınız temassız ödeme teknolojisini destekliyor mu?","Does your POS device support contactless payment technology?","'POS cihazı' kart okuyucudur.",""],["Buyrunuz para üstünüz ve yazar kasa fişiniz burada.","Here is your change and cash register receipt right here.","'Yazar kasa fişi' resmi makbuzdur.",""]],[["Civarda güvenilir bir döviz bürosu nerede bulabilirim?","Where can I find a reliable exchange office in the neighborhood?","'Döviz bürosu' para bozdurma yeridir.",""],["Masa servis ücreti toplam hesap tutarına önceden eklenmiş mi?","Has the table service fee been added to the total bill amount beforehand?","'Servis ücreti' garsoniye bedelidir.",""],["Şirket adına kayıtlı ayrıntılı bir KDV faturası düzenleyebilir misiniz?","Could you issue a detailed VAT invoice registered in the name of the company?","'KDV faturası' resmi vergi belgesidir.",""],["Sanırım hesap toplamında küçük bir toplama hatası yapılmış.","I think a small addition error was made in the bill total.","'Hesap toplamı' adisyondur.",""]]]},{"title":"Sağlık ve eczane","lessons":[[["Dünden beri kendimde şiddetli bir halsizlik hissediyorum.","I've been feeling severe weakness in myself since yesterday.","'Halsizlik' takatsizlik hissidir.",""],["Şakaklarımda zonklayıcı ve dinmeyen bir baş ağrısı var.","There is a throbbing and unceasing headache in my temples.","'Zonklayıcı baş ağrısı' nabız gibi atan ağrıdır.",""],["Bu gece hangi mahalle eczanesinin nöbetçi olduğunu biliyor musunuz?","Do you know which neighborhood pharmacy is on duty tonight?","'Nöbetçi eczane' gece açık eczanedir.",""],["Boğaz yanması ve gribe karşı reçetesiz etkili bir pastiliniz var mı?","Do you have an over-the-counter effective lozenge against throat burn and flu?","'Reçetesiz pastil' boğaz ilacıdır.",""]],[["Vakit kaybetmeden uzman bir hekime muayene olmam gerekiyor.","I need to be examined by a specialist physician without wasting time.","'Muayene olmak' hekime görünmektir.",""],["Ağrının tam olarak nerede yoğunlaştığını tarif edebilir misiniz?","Could you describe where exactly the pain is concentrated?","'Ağrının yoğunlaşması' sancı merkezidir.",""],["Bu ilacı her sekiz saatte bir bol ılık suyla alınız.","Take this medicine every eight hours with plenty of warm water.","'Bol ılık su' ilaç alma tavsiyesidir.",""],["Ateşim otuz sekiz buçuk dereceye yükseldi ve kuru öksürüğüm var.","My fever rose to thirty-eight and a half degrees and I have a dry cough.","'Kuru öksürük' balgamsız öksürüktür.",""]]]},{"title":"Acil durumlar","lessons":[[["Lütfen acele edin, burada acil yardıma ihtiyacımız var!","Please hurry, we need emergency help here!","'Acil yardım' 112 servisidir.",""],["Vakit kaybetmeden derhâl bir ambulans çağırın lütfen!","Please call an ambulance immediately without wasting time!","'Ambulans çağırmak' can kurtarandır.",""],["İçinde pasaportum ve vizelerimin olduğu çantamı kaybettim.","I lost my bag with my passport and visas inside.","'Çanta kaybetmek' zayiattır.",""],["Buranın en yakın emniyet müdürlüğü veya polis merkezi nerededir?","Where is the nearest police department or police center of here?","'Polis merkezi' karakoldur.",""]],[["Kalabalık otobüste cüzdanımı cebimden çekip çalmışlar.","They pulled and stole my wallet from my pocket on the crowded bus.","'Yankesicilik' cepten hırsızlıktır.",""],["Lütfen vakit kaybetmeksizin polise ihbarda bulunur musunuz?","Could you please report to the police without losing time?","'İhbarda bulunmak' polise bildirmektir.",""],["Kavşakta iki aracın karıştığı yaralanmalı bir trafik kazası oldu.","There was an injury traffic accident involving two vehicles at the intersection.","'Trafik kazası' çarpışmadır.",""],["Tamamen kayboldum, bana doğru yolu bulmamda refakat edebilir misiniz?","I'm completely lost, could you escort me in finding the right way?","'Refakat etmek' eşlik etmektir.",""]]]},{"title":"Telefon, internet ve SIM kart","lessons":[[["Mekânınızda misafirler için ücretsiz kablosuz internet var mı?","Is there free Wi-Fi for guests in your venue?","'Ücretsiz kablosuz internet' free Wi-Fi karşılığıdır.",""],["Rica etsem internete bağlanabilmemiz için kablosuz ağ şifresini söyler misiniz?","If I may ask, would you tell the Wi-Fi password so we can connect to the internet?","'Ağ şifresi' bağlantı anahtarıdır.",""],["Turistler için uygun fiyatlı ön ödemeli bir telefon hattı almak istiyorum.","I want to buy an affordable prepaid phone line for tourists.","'Ön ödemeli hat' faturasız SIM karttır.",""],["Bol miktarda mobil internet kotası içeren hazır kart paketleriniz var mı?","Do you have prepaid card packages containing plenty of mobile internet quota?","'Mobil internet kotası' veri paketidir.",""]],[["Bu satın alacağım pakete kaç gigabayt hızlı internet dâhildir?","How many gigabytes of fast internet are included in this package I will buy?","'Pakete dâhil' içeriktir.",""],["Hattı telefonuma takıp aktivasyonunu yapma nezaketini gösterir misiniz?","Would you show the kindness of inserting the line into my phone and doing its activation?","'Aktivasyon yapmak' hattı açmaktır.",""],["Telefonum burada hiçbir baz istasyonundan çekim sinyali alamıyor.","My phone cannot get reception signal from any base station here.","'Çekim sinyali' şebeke durumudur.",""],["Müsait bir priziniz varsa telefonumu kısa süre şarja takabilir miyim?","If you have an available outlet, could I plug my phone into charge for a short time?","'Şarja takmak' pili doldurmaktır.",""]]]},{"title":"Gezilecek yerler","lessons":[[["Tarihi müze sabahları ziyarete tam olarak saat kaçta açılıyor?","What time exactly does the historical museum open for visits in the mornings?","'Ziyarete açılmak' kapılarını açmaktır.",""],["Kişi başı normal yetişkin müze giriş bileti ücreti ne kadardır?","How much is the normal adult museum entrance ticket fee per person?","'Giriş bileti' bilet bedelidir.",""],["Öğrenciler ve kalabalık gruplar için özel indirim uygulanıyor mu?","Is a special discount applied for students and crowded groups?","'Özel indirim' tenzilattır.",""],["Giriş biletlerini beklemeden gişeden mi yoksa internetten mi temin etmeliyiz?","Should we obtain the entrance tickets from the box office or from the internet without waiting?","'Temin etmek' satın almaktır.",""]],[["Rica etsem hepimizin bir arada olduğu bir hatıra fotoğrafı çekebilir misiniz?","If I may ask, could you take a souvenir photo where all of us are together?","'Hatıra fotoğrafı' anı karesidir.",""],["Tarihi mekânları gezdiren lisanslı Türkçe rehberli turlarınız bulunuyor mu?","Do you have licensed Turkish guided tours taking visitors around historical venues?","'Rehberli tur' guided tour karşılığıdır.",""],["Bu antik şehri keşfetmek için bize özellikle hangi yürüyüş rotasını tavsiye edersiniz?","Which walking route in particular would you recommend to us to discover this ancient city?","'Yürüyüş rotası' gezi parkurudur.",""],["Buralarda mutlaka görülmesi gereken en görkemli simge yapılar hangileridir?","Which are the most magnificent landmark buildings that must definitely be seen around here?","'Simge yapı' landmark anıttır.",""]]]}],"P":{"A1":[[["Merhaba","Hello",""],["Benim adım …","My name is …",""],["Senin adın ne?","What is your name?",""],["Memnun oldum","Nice to meet you",""],["Nerelisin?","Where are you from?",""],["Ben …-lıyım","I am from …",""]],[["Bu …","This is …",""],["Benim ailem","My family",""],["Babam","My father",""],["Annem","My mother",""],["Kardeşin var mı?","Do you have siblings?",""],["Benim … var","I have …",""]],[["İki kişilik masa","Table for two",""],["Menü lütfen","Menu please",""],["… rica ediyorum","I'd like …",""],["Hesap lütfen","Bill please",""],["Çok lezzetli","Very delicious",""],["Ne kadar tuttu?","How much is it?",""]],[["Ne kadar?","How much?",""],["Çok pahalı","Too expensive",""],["Bir beden küçük","One size smaller",""],["Bunu alıyorum","I'll take this",""],["Nerede ödenir?","Where to pay?",""],["Nakit ödeme","Cash payment",""]],[["… nerede?","Where is …?",""],["Dümdüz gidin","Go straight",""],["Sola dönün","Turn left",""],["Sağa dönün","Turn right",""],["Çok yakın","Very close",""],["Çok uzak","Very far",""]],[["Saat …-de kalkarım","I get up at …",""],["Kahvaltı yaparım","I have breakfast",""],["İşe giderim","I go to work",""],["Eve dönerim","I return home",""],["Yatarım","I go to sleep",""],["Hafta sonu","Weekend",""]]]},"R":[[{"title":"İstanbul'da Bir Sabah","text":"Benim adım Ali. Yirmi iki yaşındayım ve doğma büyüme İstanbulluyum. Her sabah erkenden uyanır, vapurla karşı yakaya geçerim. Boğaz'ın serin rüzgârı insana hayat verir. Üniversitede filoloji okuyorum ve yeni lisanlar öğrenmeyi tutkuyla seviyorum.","tr":"My name is Ali. I am twenty-two years old and born and raised in Istanbul. Every morning I wake up early and cross to the opposite shore by ferry. The cool wind of the Bosphorus gives life to people. I study philology at university and passionately love learning new languages."}],[{"title":"Antalya'dan Sıcak Selamlar","text":"Merhaba kadim dostum! Sana Akdeniz'in incisi Antalya'dan sesleniyorum. Hava pırıl pırıl, deniz ise turkuaz renginde. Dün tarihi Kaleiçi sokaklarında kayboldum ve taze sıkılmış portakal suyu içtim. En kısa zamanda buralara gelmeni sabırsızlıkla bekliyorum.","tr":"Hello my ancient friend! I am calling out to you from Antalya, the pearl of the Mediterranean. The weather is bright, and the sea is turquoise. Yesterday I got lost in historical Kaleiçi streets and drank freshly squeezed orange juice. I look forward with impatience to your coming here as soon as possible."}],[{"title":"Şehirde Bisiklet Keyfi","text":"Büyükşehirlerin karmaşık trafiğinde bisikletle seyahat etmek hem bedeni dinç tutar hem de doğayı karbon salınımından korur. Artan bisiklet yolları sayesinde artık pek çok genç işine ve okuluna pedal çevirerek gitmeyi tercih ediyor.","tr":"Traveling by bicycle in the complex traffic of metropolises both keeps the body fit and protects nature from carbon emissions. Thanks to increasing bicycle paths, many young people now prefer going to work and school by pedaling."}],[{"title":"Uzaktan Çalışma Düzeni","text":"Modern bilişim teknolojileri sayesinde evden çalışmak gündelik hayatı yeniden tanzim etti. İşe gidiş geliş çilesini ortadan kaldıran bu model, mesai ile dinlenme vakitleri arasında sıkı bir disiplin kurulmasını zorunlu kılıyor.","tr":"Thanks to modern information technologies, working from home has reorganized daily life. Eliminating the ordeal of commuting, this model necessitates establishing a strict discipline between working hours and rest times."}],[{"title":"Bilgi Çağında Bellek","text":"Arama motorlarının sağladığı anlık bilgi bolluğu, hafızada kuru malumat tutma ihtiyacını azalttı. Günümüz insanı için asıl mühim olan, bilgi yığınları arasından hakikati ayırt edebilme basiretini kazanmaktır.","tr":"The abundance of instant information provided by search engines has reduced the need to hold dry knowledge in memory. What is truly important for modern humans is to gain the foresight to distinguish truth among piles of information."}],[{"title":"Edebi Tercümenin Ruhu","text":"Nitelikli bir edebi çeviri, sözcükleri bir dilden diğerine mekanik olarak aktarmaktan ibaret değildir. Asıl hüner, yazarın muhayyilesindeki estetik coşkuyu ve metnin derunundaki gizli ahengi yeni bir dilde baştan yaratabilmektir.","tr":"A qualified literary translation does not consist of mechanically transferring words from one language to another. The true craft is being able to recreate the aesthetic enthusiasm in the author's imagination and the secret harmony within the text from scratch in a new language."}]]}};
const LANGUAGES = {"de":{"code":"de","name":"Almanca","nativeName":"Deutsch","flag":"🇩🇪","short":"DE","tts":"de-DE","rtl":false,"romanization":false,"persona":{"name":"Lukas","role":"Almanca koçun","hello":"Cümle: Hallo! Ich bin Lukas. Worüber möchtest du heute sprechen?\nTürkçesi: Selam! Ben Lukas. Bugün ne hakkında konuşmak istersin?","avatar":{"hair":"#8D5B4C","bg":"#E2ECE9","shirt":"#2B580C"}},"aliases":["almanca","german","allemand","aleman","deutsch","немецкий","ألماني"],"levels":["A1","A2","B1","B2","C1","C2"],"contentFiles":["A1A2","B1B2","C1C2","G","P","R"],"sampleLine":"Hallo! Freut mich, dich kennenzulernen. Wie geht es dir heute?","introLine":"Hallo, ich heiße {name}."},"en":{"code":"en","name":"İngilizce","nativeName":"English","flag":"🇬🇧","short":"EN","tts":"en-US","rtl":false,"romanization":false,"persona":{"name":"Emma","role":"İngilizce koçun","hello":"Cümle: Hi! I'm Emma. What would you like to talk about today?\nTürkçesi: Selam! Ben Emma. Bugün ne hakkında konuşmak istersin?","avatar":{"hair":"#4A2F22","bg":"#FFE08A","shirt":"#2447F5"}},"aliases":["ingilizce","englisch","anglais","ingles","английский","إنجليزي"],"levels":["A1","A2","B1","B2","C1","C2"],"contentFiles":["A1A2","B1B2","C1C2","G","P","R","E"],"sampleLine":"Hello! Nice to meet you. How are you today?","introLine":"Hello, I'm {name}."},"es":{"code":"es","name":"İspanyolca","nativeName":"Español","flag":"🇪🇸","short":"ES","tts":"es-ES","rtl":false,"romanization":false,"persona":{"name":"Sofia","role":"İspanyolca koçun","hello":"Cümle: ¡Hola! Soy Sofia. ¿De qué te gustaría hablar hoy?\nTürkçesi: Selam! Ben Sofia. Bugün ne hakkında konuşmak istersin?","avatar":{"hair":"#2C1B18","bg":"#FFE8D6","shirt":"#E63946"}},"aliases":["ispanyolca","spanish","spanisch","espagnol","espanol","испанский","إسباني"],"levels":["A1","A2","B1","B2","C1","C2"],"contentFiles":["A1A2","B1B2","C1C2","G","P","R"],"sampleLine":"¡Hola! Mucho gusto. ¿Cómo estás hoy?","introLine":"Hola, me llamo {name}."},"it":{"code":"it","name":"İtalyanca","nativeName":"Italiano","flag":"🇮🇹","short":"IT","tts":"it-IT","rtl":false,"romanization":false,"persona":{"name":"Marco","role":"İtalyanca koçun","hello":"Cümle: Ciao! Sono Marco. Di cosa vorresti parlare oggi?\nTürkçesi: Selam! Ben Marco. Bugün ne hakkında konuşmak istersin?","avatar":{"hair":"#2B1D0C","bg":"#FFF3E0","shirt":"#008855"}},"aliases":["italyanca","italian","italienisch","italien","italiano","итальянский","إيطالي"],"levels":["A1","A2","B1","B2","C1","C2"],"contentFiles":["A1A2","B1B2","C1C2","G","P","R"],"sampleLine":"Ciao! Piacere di conoscerti. Come stai oggi?","introLine":"Ciao, mi chiamo {name}."},"pt":{"code":"pt","name":"Portekizce","nativeName":"Português","flag":"🇵🇹","short":"PT","tts":"pt-PT","rtl":false,"romanization":false,"persona":{"name":"Tiago","role":"Portekizce koçun","hello":"Cümle: Olá! Sou o Tiago. Sobre o que gostaria de falar hoje?\nTürkçesi: Selam! Ben Tiago. Bugün ne hakkında konuşmak istersin?","avatar":{"hair":"#332211","bg":"#E8F5E9","shirt":"#388E3C"}},"aliases":["portekizce","portuguese","portugiesisch","portugais","portugues","португальский","برتغالي"],"levels":["A1","A2","B1","B2","C1","C2"],"contentFiles":["A1A2","B1B2","C1C2","G","P","R"],"sampleLine":"Olá! Prazer em conhecê-lo. Como você está hoje?","introLine":"Olá, meu nome é {name}."},"ru":{"code":"ru","name":"Rusça","nativeName":"Русский","flag":"🇷🇺","short":"RU","tts":"ru-RU","rtl":false,"romanization":true,"persona":{"name":"Anya","role":"Rusça koçun","hello":"Cümle: Привет! Меня зовут Аня. О чём хочешь поговорить сегодня?\nOkunuş: Privet! Menya zovut Anya. O chyom khochesh' pogovorit' segodnya?\nTürkçesi: Selam! Benim adım Anya. Bugün ne hakkında konuşmak istersin?","avatar":{"hair":"#D79B3B","bg":"#BFD7FF","shirt":"#E5484D"}},"aliases":["rusca","rusça","russian","russisch","russe","ruso","روسي"],"levels":["A1","A2","B1","B2","C1","C2"],"contentFiles":["A1A2","B1B2","C1C2","G","P","R","E"],"sampleLine":"Здравствуйте! Приятно познакомиться. Как у вас дела?","introLine":"Привет, меня зовут {name}."},"tr":{"code":"tr","name":"Türkçe","nativeName":"Türkçe","flag":"🇹🇷","short":"TR","tts":"tr-TR","rtl":false,"romanization":false,"persona":{"name":"Elif","role":"Türkçe koçun","hello":"Cümle: Merhaba! Ben Elif. Bugün ne hakkında konuşmak istersin?\nTürkçesi: Merhaba! Ben Elif. Bugün ne hakkında konuşmak istersin?","avatar":{"hair":"#3E2723","bg":"#FFEBEE","shirt":"#D32F2F"}},"aliases":["turkce","türkçe","turkish","türkisch","turc","turco","турецкий","تركي"],"levels":["A1","A2","B1","B2","C1","C2"],"contentFiles":["A1A2","B1B2","C1C2","G","P","R"],"sampleLine":"Merhaba! Tanıştığımıza memnun oldum. Bugün nasılsın?","introLine":"Merhaba, benim adım {name}."}};
const CHATDATA = {};
const LOCALES = {"ar":{"app_name":"Cümle Cümle","app_tagline":"تعلم اللغات من خلال جمل واقعية","tabs":{"path":"المسار","friends":"الأصدقاء","chat":"المحادثة","profile":"الملف الشخصي"},"onboarding":{"welcome_title":"مرحبًا بك في Cümle Cümle","welcome_subtitle":"لا حاجة لحفظ الكلمات المجردة. ستتعلم التحدث خطوة بخطوة مع جمل واقعية.","which_native_lang":"ما هي لغتك الأم؟","search_language":"ابحث عن لغة (الاسم أو الرمز)...","which_learning_lang":"ما هي اللغة التي ترغب في تعلمها؟","ready_badge":"جاهز","coming_soon":"قريبًا","already_native_warn":"هذه هي لغتك الأم بالفعل. يرجى اختيار لغة أخرى للتعلم.","where_start":"من أين نبدأ؟","where_start_sub":"يمكننا تحديد مستواك باختبار سريع أو البدء من البداية تمامًا.","find_level":"تحديد مستواي","find_level_sub":"اختبار من 6 إلى 30 سؤالاً","start_a1":"البدء من A1","start_a1_sub":"أتعلم من الصفر","daily_goal":"ما هو هدفك اليومي؟","daily_goal_sub":"نقاط الخبرة XP التي ترغب في تحقيقها يوميًا. يمنح الدرس حوالي 25-40 XP.","goal_easy":"مريح","goal_easy_sub":"حوالي درس واحد يوميًا","goal_regular":"منتظم","goal_regular_sub":"1-2 درس يوميًا","goal_committed":"ملتزم","goal_committed_sub":"درسان يوميًا","goal_intense":"مكثف","goal_intense_sub":"3-4 دروس يوميًا","start_btn":"لنبدأ","start_test_btn":"بدء الاختبار","next":"متابعة","back":"رجوع","step_of":"الخطوة {step} من {total}"},"path":{"today_done":"اكتمل اليوم","daily_streak":"الحماسة اليومية","streak_safe":"حماستك بأمان. تابع غدًا.","streak_keep":"أكمل درسًا اليوم للحفاظ على سلسلتك.","streak_start":"أكمل درسًا اليوم لبدء سلسلتك.","day":"يوم","day_streak":"أيام متتالية","continue_btn":"متابعة","all_done":"لقد أتممت جميع الدروس في هذا المسار! استمر في المراجعة للحفاظ على الطلاقة.","mistakes":"أخطائي ({count})","review":"مراجعة","reading":"القراءة والاستماع","level_test":"اختبار تحديد المستوى","retake_test":"إعادة الاختبار","sentences_learned":"{count} / {total} جملة","track_cefr":"مسار المستويات","track_cefr_sub":"A1 → C2","track_daily":"العبارات اليومية","track_daily_sub":"السفر والحياة اليومية","current_badge":"حاليًا","daily_desc":"أهم الجمل التي تحتاجها أثناء التنقل. يمكنك البدء من أي وحدة.","lessons_count":"{done} / {total} درس","building_blocks":"التراكيب الأساسية","lesson_n":"الدرس {n}","hello_am":"صباح الخير","hello_pm":"طاب يومك","hello_eve":"مساء الخير","xp_left":"تبقّى {n} XP اليوم","goal_met":"تم تحقيق هدف اليوم!","levels":"المستويات"},"profile":{"title":"الملف الشخصي","you":"أنت","level":"المستوى {n}","next_level":"{xp} XP للمستوى التالي","total_xp":"إجمالي XP","sentences":"جمل","tasks":"مهام","streak_title":"سلسلة الحماسة","longest_streak":"أطول سلسلة: {n} أيام","streak_shield":"درع الحماية {n}","next_goal":"الهدف التالي: {n} يوم · تكسب درعًا كل 7 أيام","levels_title":"مستوياتك","notebook_title":"دفتر الجمل","notebook_desc":"استمع إلى الجمل التي تعلمتها وابحث فيها","settings_title":"الإعدادات","interface_language":"لغة التطبيق","interface_language_sub":"لغة الواجهة والقوائم","learning_language":"لغة التعلم","learning_language_sub":"اللغة التي تتعلمها حاليًا","daily_goal_label":"الهدف اليومي","daily_goal_label_sub":"نقاط XP المستهدفة يوميًا","phonetic_transcription":"النطق بالحروف اللاتينية","phonetic_transcription_sub":"عرض تحت الجمل الروسية","sentence_correction":"تصحيح الجمل","sentence_correction_sub":"شرح الأخطاء النحوية في المحادثة","speech_rate":"سرعة النطق","speech_rate_sub":"سرعة نطق الجمل الصوتية","voice_label":"الصوت ({lang})","voice_sub":"يتم اختيار أفضل صوت طبيعي متاح تلقائيًا.","voice_test_btn":"تجربة الصوت","level_test_label":"اختبار تحديد المستوى","level_test_sub":"تحديد مستوى البداية لـ {lang}","start_test_btn":"بدء الاختبار","note_title":"ملاحظتك","note_placeholder":"ملاحظة قصيرة (يطلع عليها الأصدقاء)","rate_slow":"بطيء","rate_normal":"عادي","rate_fast":"سريع"},"chat":{"title":"المحادثة","free_chat":"تدريب حر","scenarios":"السيناريوهات","scenario_intro":"التعريف بالنفس","scenario_cafe":"الطلب في المقهى","scenario_way":"السؤال عن الطريق","input_placeholder":"اكتب رسالة...","send":"إرسال","correction":"تصحيح"},"friends":{"title":"الأصدقاء","search_placeholder":"بحث عن صديق (الاسم)","no_friends":"لا يوجد أصدقاء بعد. ابحث بالاسم وأرسل دعوة.","incoming_requests":"الطلبات الواردة","your_friends":"أصدقاؤك","outgoing_requests":"الطلبات الصادرة","accept":"قبول","reject":"رفض","cancel":"إلغاء","add":"إضافة","request_sent":"تم الطلب","friends_now":"أصدقاء"},"common":{"continue":"متابعة","check":"تحقق","skip":"تخطي","correct":"رائع! إجابة صحيحة.","wrong":"الصحيح هو:","saved":"تم الحفظ","close":"إغلاق","back":"رجوع","search":"بحث","loading":"جاري التحميل...","active":"نشط","change":"تغيير"}},"de":{"app_name":"Cümle Cümle","app_tagline":"Lerne Sprachen mit echten Sätzen","tabs":{"path":"Lernpfad","friends":"Freunde","chat":"Chat","profile":"Profil"},"onboarding":{"welcome_title":"Willkommen bei Cümle Cümle","welcome_subtitle":"Kein stumpfes Vokabelpauken. Du lernst Schritt für Schritt mit echten Sätzen.","which_native_lang":"Welche Sprache sprichst du?","search_language":"Sprache suchen (Name oder Code)...","which_learning_lang":"Welche Sprache möchtest du lernen?","ready_badge":"Bereit","coming_soon":"Demnächst","already_native_warn":"Dies ist bereits deine gesprochene Sprache. Bitte wähle eine andere Sprache zum Lernen.","where_start":"Wo fangen wir an?","where_start_sub":"Wir können dein Sprachniveau mit einem kurzen Test ermitteln oder du startest von vorn.","find_level":"Mein Niveau ermitteln","find_level_sub":"6–30 Fragen je nach Vorkenntnissen","start_a1":"Bei A1 beginnen","start_a1_sub":"Ich lerne ganz von vorn","daily_goal":"Was ist dein Tagesziel?","daily_goal_sub":"Wie viele XP du täglich sammeln möchtest. Eine Lektion gibt etwa 25–40 XP. Kann jederzeit im Profil geändert werden.","goal_easy":"Gemütlich","goal_easy_sub":"Etwa 1 Lektion pro Tag","goal_regular":"Regelmäßig","goal_regular_sub":"1–2 Lektionen pro Tag","goal_committed":"Engagiert","goal_committed_sub":"2 Lektionen pro Tag","goal_intense":"Intensiv","goal_intense_sub":"3–4 Lektionen pro Tag","start_btn":"Los geht's","start_test_btn":"Test starten","next":"Weiter","back":"Zurück","step_of":"Schritt {step} von {total}"},"path":{"today_done":"HEUTE ERLEDIGT","daily_streak":"TAGES-STREAK","streak_safe":"Dein Streak ist sicher. Mach morgen weiter.","streak_keep":"Mache heute eine Lektion, um deinen Streak zu halten.","streak_start":"Mache heute eine Lektion, um deinen Streak zu starten.","day":"Tag","day_streak":"Tage Streak","continue_btn":"Weiterlernen","all_done":"Du hast alle Lektionen auf diesem Pfad abgeschlossen! Wiederhole regelmäßig.","mistakes":"Meine Fehler ({count})","review":"Wiederholen","reading":"Lesen und Hören","level_test":"Einstufungstest","retake_test":"Test wiederholen","sentences_learned":"{count} / {total} Sätze","track_cefr":"Stufenpfad","track_cefr_sub":"A1 → C2","track_daily":"Alltagssätze","track_daily_sub":"Reisen & Alltag","current_badge":"AKTUELL","daily_desc":"Die nützlichsten Sätze für unterwegs. Du kannst mit jedem Thema beginnen.","lessons_count":"{done} / {total} Lektionen","building_blocks":"Bausteine","lesson_n":"Lektion {n}","hello_am":"Guten Morgen","hello_pm":"Guten Tag","hello_eve":"Guten Abend","xp_left":"Heute noch {n} XP","goal_met":"Tagesziel erreicht!","levels":"Stufen"},"profile":{"title":"Profil","you":"Du","level":"Stufe {n}","next_level":"noch {xp} XP bis zur nächsten Stufe","total_xp":"Gesamt-XP","sentences":"Sätze","tasks":"Aufgaben","streak_title":"Streak","longest_streak":"Längster Streak: {n} Tage","streak_shield":"Streak-Schild {n}","next_goal":"Nächstes Ziel: {n} Tage · Alle 7 Tage erhältst du ein Schutzschild","levels_title":"Deine Sprachstufen","notebook_title":"Mein Satzheft","notebook_desc":"Gelernte Sätze anhören und durchsuchen","settings_title":"Einstellungen","interface_language":"App-Sprache","interface_language_sub":"Sprache der Benutzeroberfläche und Menüs","learning_language":"Lernsprache","learning_language_sub":"Sprache, die du aktiv lernst","daily_goal_label":"Tagesziel","daily_goal_label_sub":"Täglich gewünschte XP","phonetic_transcription":"Lateinische Lautschrift","phonetic_transcription_sub":"Unter russischen Sätzen anzeigen","sentence_correction":"Satzkorrektur","sentence_correction_sub":"Grammatikfehler im Chat erklären","speech_rate":"Sprechgeschwindigkeit","speech_rate_sub":"Geschwindigkeit der gesprochenen Sätze","voice_label":"Stimme ({lang})","voice_sub":"Die beste verfügbare Stimme wird automatisch gewählt.","voice_test_btn":"Stimme testen","level_test_label":"Einstufungstest","level_test_sub":"Startniveau für {lang} ermitteln","start_test_btn":"Test starten","note_title":"Notiz","note_placeholder":"Eine kurze Notiz (für deine Freunde sichtbar)","rate_slow":"Langsam","rate_normal":"Normal","rate_fast":"Schnell"},"chat":{"title":"Chat","free_chat":"Freies Üben","scenarios":"Szenarien","scenario_intro":"Dich vorstellen","scenario_cafe":"Im Café bestellen","scenario_way":"Nach dem Weg fragen","input_placeholder":"Schreibe eine Nachricht...","send":"Senden","correction":"Korrektur"},"friends":{"title":"Freunde","search_placeholder":"Freund suchen (Name)","no_friends":"Noch keine Freunde. Suche oben nach Namen und sende Anfragen.","incoming_requests":"Eingehende Anfragen","your_friends":"Deine Freunde","outgoing_requests":"Gesendete Anfragen","accept":"Annehmen","reject":"Ablehnen","cancel":"Abbrechen","add":"Hinzufügen","request_sent":"Angefragt","friends_now":"Befreundet"},"common":{"continue":"Weiter","check":"Überprüfen","skip":"Überspringen","correct":"Großartig! Richtig.","wrong":"Richtig wäre:","saved":"Gespeichert","close":"Schließen","back":"Zurück","search":"Suchen","loading":"Laden...","active":"Aktiv","change":"Ändern"}},"en":{"app_name":"Cümle Cümle","app_tagline":"Learn languages with real sentences","tabs":{"path":"Path","chat":"AI Chat","friends":"Friends","leaderboard":"Leaderboard","profile":"Profile"},"onboarding":{"welcome_title":"Welcome to Cümle Cümle","welcome_subtitle":"No rote memorization. You'll learn to speak step by step with real sentences.","which_native_lang":"What language do you speak?","search_language":"Search language (name or code)...","which_learning_lang":"What language do you want to learn?","ready_badge":"Ready","coming_soon":"Coming Soon","already_native_warn":"This is already your spoken language. Please pick a different language to learn.","where_start":"Where should we start?","where_start_sub":"We can find your level with a quick placement test or you can start from scratch.","find_level":"Find my level","find_level_sub":"6–30 questions based on your background","start_a1":"Start from A1","start_a1_sub":"Learning from scratch","daily_goal":"What is your daily goal?","daily_goal_sub":"The XP you want to earn every day. Each new lesson awards 25–40 XP. You can change this anytime in profile.","goal_easy":"Casual","goal_easy_sub":"Around 1 lesson per day","goal_regular":"Regular","goal_regular_sub":"1–2 lessons per day","goal_committed":"Committed","goal_committed_sub":"2 lessons per day","goal_intense":"Intensive","goal_intense_sub":"3–4 lessons per day","start_btn":"Let's Start","start_test_btn":"Start Test","next":"Continue","back":"Back","step_of":"Step {step} of {total}"},"path":{"today_done":"COMPLETED TODAY","daily_streak":"DAILY STREAK","streak_safe":"Streak is protected. Continue tomorrow.","streak_keep":"Complete a lesson today to keep your streak.","streak_start":"Complete a lesson today to start your streak.","day":"day","day_streak":"day streak","continue_btn":"Continue","all_done":"You completed all lessons on this path! Keep practicing to stay fluent.","mistakes":"My Mistakes ({count})","review":"Review","reading":"Reading & Listening","level_test":"Placement Test","retake_test":"Retake Test","sentences_learned":"{count} / {total} sentences","track_cefr":"Level Path","track_cefr_sub":"A1 → C2","track_daily":"Daily Phrases","track_daily_sub":"Travel & Daily Life","current_badge":"CURRENT","daily_desc":"The most essential sentences when visiting a place. Start from any unit.","lessons_count":"{done} / {total} lessons","building_blocks":"Building Blocks","lesson_n":"Lesson {n}","hello_am":"Good morning","hello_pm":"Good afternoon","hello_eve":"Good evening","xp_left":"{n} XP left today","goal_met":"Daily goal complete!","levels":"Levels"},"profile":{"title":"Profile","you":"You","level":"Level {n}","next_level":"{xp} XP until next level","total_xp":"total XP","sentences":"sentences","tasks":"tasks","streak_title":"Streak","longest_streak":"Longest streak: {n} days","streak_shield":"Streak shield {n}","next_goal":"Next goal: {n} days · Earn a shield every 7 days","levels_title":"Your Levels","notebook_title":"Sentence Notebook","notebook_desc":"Listen to and search your learned sentences","settings_title":"Settings","interface_language":"App Language","interface_language_sub":"Language of the user interface and menus","learning_language":"Learning Language","learning_language_sub":"Active language you are learning","daily_goal_label":"Daily Goal","daily_goal_label_sub":"Target XP to earn each day","phonetic_transcription":"Latin Transcription","phonetic_transcription_sub":"Display under Russian sentences","sentence_correction":"Sentence Correction","sentence_correction_sub":"Explain grammar mistakes in chat","speech_rate":"Speech Rate","speech_rate_sub":"Playback speed of spoken sentences","voice_label":"Voice ({lang})","voice_sub":"The best natural voice on your device is chosen automatically.","voice_test_btn":"Test Voice","level_test_label":"Placement Test","level_test_sub":"Determine your starting level for {lang}","start_test_btn":"Start Test","note_title":"Note","note_placeholder":"A short note (visible to friends)","rate_slow":"Slow","rate_normal":"Normal","rate_fast":"Fast"},"chat":{"title":"Chat","free_chat":"Free Practice","scenarios":"Scenarios","scenario_intro":"Introduce yourself","scenario_cafe":"Order at a café","scenario_way":"Ask for directions","input_placeholder":"Write a message...","send":"Send","correction":"Correction"},"friends":{"title":"Friends","search_placeholder":"Search friend (name)","no_friends":"No friends yet. Search by name above and send an invite.","incoming_requests":"Incoming Requests","your_friends":"Your Friends","outgoing_requests":"Outgoing Requests","accept":"Accept","reject":"Reject","cancel":"Cancel","add":"Add","request_sent":"Requested","friends_now":"Friends"},"common":{"continue":"Continue","check":"Check","skip":"Skip","correct":"Great! Correct.","wrong":"Correction:","saved":"Saved","close":"Close","back":"Back","search":"Search","loading":"Loading...","active":"Active","change":"Change"},"lesson":{"continue":"Continue","check":"Check","correct":"Correction:","idk":"I don't know","slow_listen":"Slow play","skip_to_questions":"Go to questions","tap_mic":"Tap the microphone and say the sentence","listening":"Listening…","new_sentence":"New sentence","new_part":"New part","intro_listen_parts":"This part appears in the sentences you just saw. Listen and repeat it once aloud.","intro_listen":"Listen, then repeat the sentence once aloud.","meaning_question":"What does this sentence mean?","fill_blank":"Fill in the blank","which_part_missing":"Which building block is missing in this sentence?","reverse_question":"What is the {lang} equivalent?","build_sentence":"Build this in {lang}","listen_build":"Build the sentence you heard","read_text":"Read the text. Then you'll answer questions.","listen_text":"Listen to the text. Then you'll answer questions.","show_text":"Show text","hide_text":"Hide text","show_tr":"Show translation","hide_tr":"Hide translation","cant_hear":"I can't hear, show text","clear":"Clear","question_n":"Question {n}","question_n_of":"Question {n} / {of}","listen_again":"Listen again","peek_text":"Look at text","skip_speak":"Skip","try_again_mic":"Tap the microphone to try again","no_sound":"No sound detected. Try again.","no_sound_detected":"Could not detect audio. Try again.","mic_blocked":"Microphone not available in this view. You can skip.","mic_blocked_short":"Microphone is off in this view. You can skip.","mic_failed":"Could not start microphone. You can skip.","heard":"Heard:","confidence":"recognition confidence %{n}","speech_note":"This score is based on your device's speech recognition. Accent differences may affect the score.","great_speak":"Very clear, great!","good_speak":"Good. Try the red words again.","retry_speak":"Try again. Listen slowly first, then speak.","normal_slow":"Normal · slow","now_you_say":"Now you say it","saw_sentences":"You just saw these sentences","building_blocks_intro":"Now let's look at the building blocks of these sentences. Once you know them, you'll be able to build new sentences yourself.","lesson_done":"Lesson complete","review_done":"Review complete","sentences_placed":"Sentences are in place","needs_practice":"A bit more practice would help","first_try_correct":"correct on first try","practice_cap_note":"You've reached the daily XP cap for reviews. New lessons give full XP.","day_streak":"day streak","exit_confirm":"Exit?","exit_label":"Exit","hint":"Hint","listen_heard":"What does the sentence you heard mean?","unsupported_speech":"Speech recognition is not supported on this device."}},"es":{"app_name":"Cümle Cümle","app_tagline":"Aprende idiomas con frases reales","tabs":{"path":"Ruta","friends":"Amigos","chat":"Chat","profile":"Perfil"},"onboarding":{"welcome_title":"Bienvenido a Cümle Cümle","welcome_subtitle":"Sin memorizar listas. Aprende paso a paso con oraciones reales.","which_native_lang":"¿Qué idioma hablas?","search_language":"Buscar idioma (nombre o código)...","which_learning_lang":"¿Qué idioma quieres aprender?","ready_badge":"Listo","coming_soon":"Próximamente","already_native_warn":"Este ya es tu idioma hablado. Por favor elige otro idioma para aprender.","where_start":"¿Por dónde empezamos?","where_start_sub":"Podemos encontrar tu nivel con un test rápido o empezar desde cero.","find_level":"Encontrar mi nivel","find_level_sub":"Test de 6 a 30 preguntas","start_a1":"Empezar desde A1","start_a1_sub":"Aprender desde cero","daily_goal":"¿Cuál es tu meta diaria?","daily_goal_sub":"Los puntos XP que quieres ganar cada día. Cada lección otorga 25-40 XP.","goal_easy":"Tranquilo","goal_easy_sub":"Aproximadamente 1 lección al día","goal_regular":"Regular","goal_regular_sub":"1-2 lecciones al día","goal_committed":"Decidido","goal_committed_sub":"2 lecciones al día","goal_intense":"Intensivo","goal_intense_sub":"3-4 lecciones al día","start_btn":"Empecemos","start_test_btn":"Iniciar prueba","next":"Continuar","back":"Atrás","step_of":"Paso {step} de {total}"},"path":{"today_done":"COMPLETADO HOY","daily_streak":"RACHA DIARIA","streak_safe":"Tu racha está protegida. Continúa mañana.","streak_keep":"Completa una lección hoy para mantener tu racha.","streak_start":"Completa una lección hoy para iniciar tu racha.","day":"día","day_streak":"días de racha","continue_btn":"Continuar","all_done":"¡Has completado todas las lecciones de esta ruta! Practica para mantener la fluidez.","mistakes":"Mis errores ({count})","review":"Repasar","reading":"Lectura y escucha","level_test":"Prueba de nivel","retake_test":"Repetir prueba","sentences_learned":"{count} / {total} oraciones","track_cefr":"Ruta de niveles","track_cefr_sub":"A1 → C2","track_daily":"Frases diarias","track_daily_sub":"Viajes y vida cotidiana","current_badge":"ACTUAL","daily_desc":"Las frases más útiles al viajar. Comienza desde cualquier unidad.","lessons_count":"{done} / {total} lecciones","building_blocks":"Estructuras clave","lesson_n":"Lección {n}","hello_am":"Buenos días","hello_pm":"Buenas tardes","hello_eve":"Buenas noches","xp_left":"Hoy faltan {n} XP","goal_met":"¡Meta diaria cumplida!","levels":"Niveles"},"profile":{"title":"Perfil","you":"Tú","level":"Nivel {n}","next_level":"{xp} XP para el siguiente nivel","total_xp":"XP total","sentences":"oraciones","tasks":"tareas","streak_title":"Racha","longest_streak":"Mayor racha: {n} días","streak_shield":"Escudo de racha {n}","next_goal":"Próxima meta: {n} días · Gana un escudo cada 7 días","levels_title":"Tus niveles","notebook_title":"Mi cuaderno de frases","notebook_desc":"Escucha y busca tus oraciones aprendidas","settings_title":"Ajustes","interface_language":"Idioma de la aplicación","interface_language_sub":"Idioma de la interfaz y menús","learning_language":"Idioma de aprendizaje","learning_language_sub":"Idioma que estás aprendiendo activamente","daily_goal_label":"Meta diaria","daily_goal_label_sub":"XP objetivo a ganar por día","phonetic_transcription":"Transcripción latina","phonetic_transcription_sub":"Mostrar debajo de oraciones en ruso","sentence_correction":"Corrección de oraciones","sentence_correction_sub":"Explicar errores gramaticales en el chat","speech_rate":"Velocidad de habla","speech_rate_sub":"Velocidad al reproducir las oraciones","voice_label":"Voz ({lang})","voice_sub":"La mejor voz disponible se selecciona automáticamente.","voice_test_btn":"Probar voz","level_test_label":"Prueba de nivel","level_test_sub":"Determinar nivel inicial para {lang}","start_test_btn":"Iniciar prueba","note_title":"Nota","note_placeholder":"Una nota breve (visible para amigos)","rate_slow":"Lento","rate_normal":"Normal","rate_fast":"Rápido"},"chat":{"title":"Chat","free_chat":"Práctica libre","scenarios":"Escenarios","scenario_intro":"Presentarse","scenario_cafe":"Pedir en una cafetería","scenario_way":"Preguntar por el camino","input_placeholder":"Escribe un mensaje...","send":"Enviar","correction":"Corrección"},"friends":{"title":"Amigos","search_placeholder":"Buscar amigo (nombre)","no_friends":"Aún no tienes amigos. Busca por nombre para enviar solicitudes.","incoming_requests":"Solicitudes recibidas","your_friends":"Tus amigos","outgoing_requests":"Solicitudes enviadas","accept":"Aceptar","reject":"Rechazar","cancel":"Cancelar","add":"Agregar","request_sent":"Solicitado","friends_now":"Amigos"},"common":{"continue":"Continuar","check":"Comprobar","skip":"Saltar","correct":"¡Excelente! Correcto.","wrong":"Corrección:","saved":"Guardado","close":"Cerrar","back":"Atrás","search":"Buscar","loading":"Cargando...","active":"Activo","change":"Cambiar"}},"fr":{"app_name":"Cümle Cümle","app_tagline":"Apprenez des langues avec de vraies phrases","tabs":{"path":"Parcours","friends":"Amis","chat":"Discussion","profile":"Profil"},"onboarding":{"welcome_title":"Bienvenue sur Cümle Cümle","welcome_subtitle":"Pas de mémorisation par cœur. Apprenez pas à pas avec de vraies phrases.","which_native_lang":"Quelle langue parlez-vous ?","search_language":"Rechercher une langue (nom ou code)...","which_learning_lang":"Quelle langue voulez-vous apprendre ?","ready_badge":"Prêt","coming_soon":"Bientôt","already_native_warn":"C'est déjà votre langue parlée. Veuillez choisir une autre langue.","where_start":"Par où commencer ?","where_start_sub":"Faites un test de niveau rapide ou commencez depuis le début.","find_level":"Trouver mon niveau","find_level_sub":"Test rapide de 6 à 30 questions","start_a1":"Commencer à A1","start_a1_sub":"Débuter à partir de zéro","daily_goal":"Quel est votre objectif quotidien ?","daily_goal_sub":"Les points XP à gagner chaque jour. Une leçon donne environ 25-40 XP.","goal_easy":"Tranquille","goal_easy_sub":"Environ 1 leçon par jour","goal_regular":"Régulier","goal_regular_sub":"1-2 leçons par jour","goal_committed":"Déterminé","goal_committed_sub":"2 leçons par jour","goal_intense":"Intensif","goal_intense_sub":"3-4 leçons par jour","start_btn":"Commençons","start_test_btn":"Démarrer le test","next":"Continuer","back":"Retour","step_of":"Étape {step} sur {total}"},"path":{"today_done":"TERMINÉ AUJOURD'HUI","daily_streak":"SÉRIE DU JOUR","streak_safe":"Votre série est protégée. Continuez demain.","streak_keep":"Faites une leçon aujourd'hui pour garder votre série.","streak_start":"Faites une leçon aujourd'hui pour démarrer votre série.","day":"jour","day_streak":"jours de série","continue_btn":"Continuer","all_done":"Vous avez terminé toutes les leçons de ce parcours ! Pratiquez pour rester fluide.","mistakes":"Mes erreurs ({count})","review":"Réviser","reading":"Lecture et écoute","level_test":"Test de niveau","retake_test":"Refaire le test","sentences_learned":"{count} / {total} phrases","track_cefr":"Parcours de niveaux","track_cefr_sub":"A1 → C2","track_daily":"Phrases quotidiennes","track_daily_sub":"Voyage et vie courante","current_badge":"ACTUEL","daily_desc":"Les phrases les plus utiles en déplacement. Commencez par n'importe quelle unité.","lessons_count":"{done} / {total} leçons","building_blocks":"Éléments clés","lesson_n":"Leçon {n}","hello_am":"Bonjour","hello_pm":"Bon après-midi","hello_eve":"Bonsoir","xp_left":"Encore {n} XP aujourd'hui","goal_met":"Objectif du jour atteint !","levels":"Niveaux"},"profile":{"title":"Profil","you":"Vous","level":"Niveau {n}","next_level":"{xp} XP avant le niveau suivant","total_xp":"XP total","sentences":"phrases","tasks":"tâches","streak_title":"Série","longest_streak":"Plus longue série : {n} jours","streak_shield":"Bouclier de série {n}","next_goal":"Prochain objectif : {n} jours · Gagnez un bouclier tous les 7 jours","levels_title":"Vos niveaux","notebook_title":"Mon carnet de phrases","notebook_desc":"Écoutez et recherchez vos phrases apprises","settings_title":"Paramètres","interface_language":"Langue de l'application","interface_language_sub":"Langue de l'interface et des menus","learning_language":"Langue d'apprentissage","learning_language_sub":"Langue que vous apprenez activement","daily_goal_label":"Objectif quotidien","daily_goal_label_sub":"Points XP ciblés chaque jour","phonetic_transcription":"Transcription latine","phonetic_transcription_sub":"Afficher sous les phrases russes","sentence_correction":"Correction de phrases","sentence_correction_sub":"Expliquer les fautes de grammaire dans le chat","speech_rate":"Vitesse d'élocution","speech_rate_sub":"Vitesse de lecture des phrases","voice_label":"Voix ({lang})","voice_sub":"La meilleure voix disponible est sélectionnée automatiquement.","voice_test_btn":"Tester la voix","level_test_label":"Test de niveau","level_test_sub":"Déterminer le niveau de départ pour {lang}","start_test_btn":"Démarrer le test","note_title":"Note","note_placeholder":"Une courte note (visible par vos amis)","rate_slow":"Lent","rate_normal":"Normal","rate_fast":"Rapide"},"chat":{"title":"Discussion","free_chat":"Pratique libre","scenarios":"Scénarios","scenario_intro":"Se présenter","scenario_cafe":"Commander au café","scenario_way":"Demander son chemin","input_placeholder":"Écrivez un message...","send":"Envoyer","correction":"Correction"},"friends":{"title":"Amis","search_placeholder":"Rechercher un ami (nom)","no_friends":"Pas encore d'amis. Recherchez un nom ci-dessus pour inviter.","incoming_requests":"Demandes reçues","your_friends":"Vos amis","outgoing_requests":"Demandes envoyées","accept":"Accepter","reject":"Refuser","cancel":"Annuler","add":"Ajouter","request_sent":"Demandé","friends_now":"Amis"},"common":{"continue":"Continuer","check":"Vérifier","skip":"Passer","correct":"Bravo ! Correct.","wrong":"Correction :","saved":"Enregistré","close":"Fermer","back":"Retour","search":"Rechercher","loading":"Chargement...","active":"Actif","change":"Modifier"}},"ru":{"app_name":"Cümle Cümle","app_tagline":"Учите языки с помощью реальных фраз","tabs":{"path":"Учить","chat":"ИИ Чат","friends":"Друзья","leaderboard":"Лига","profile":"Профиль"},"onboarding":{"welcome_title":"Добро пожаловать в Cümle Cümle","welcome_subtitle":"Никакой скучной зубрежки. Учитесь говорить шаг за шагом на реальных фразах.","which_native_lang":"На каком языке вы говорите?","search_language":"Поиск языка (название или код)...","which_learning_lang":"Какой язык вы хотите учить?","ready_badge":"Готов","coming_soon":"Скоро","already_native_warn":"Это уже ваш разговорный язык. Пожалуйста, выберите другой язык для изучения.","where_start":"С чего начнем?","where_start_sub":"Пройдите быстрый тест для определения уровня или начните с самого начала.","find_level":"Определить мой уровень","find_level_sub":"Тест из 6–30 вопросов","start_a1":"Начать с A1","start_a1_sub":"Учу с нуля","daily_goal":"Какова ваша ежедневная цель?","daily_goal_sub":"Очки опыта (XP), которые вы хотите получать каждый день. Урок дает 25-40 XP.","goal_easy":"Спокойный","goal_easy_sub":"Около 1 урока в день","goal_regular":"Обычный","goal_regular_sub":"1-2 урока в день","goal_committed":"Уверенный","goal_committed_sub":"2 урока в день","goal_intense":"Интенсивный","goal_intense_sub":"3-4 урока в день","start_btn":"Начать","start_test_btn":"Начать тест","next":"Далее","back":"Назад","step_of":"Шаг {step} из {total}"},"path":{"today_done":"СЕГОДНЯ ВЫПОЛНЕНО","daily_streak":"УДАРНЫЙ РЕЖИМ","streak_safe":"Ударный режим сохранен. Продолжайте завтра.","streak_keep":"Пройдите урок сегодня, чтобы сохранить режим.","streak_start":"Пройдите урок сегодня, чтобы начать серию.","day":"день","day_streak":"дней подряд","continue_btn":"Продолжить","all_done":"Вы завершили все уроки на этом пути! Повторяйте для закрепления.","mistakes":"Мои ошибки ({count})","review":"Повторение","reading":"Чтение и аудирование","level_test":"Тест на уровень","retake_test":"Пересдать тест","sentences_learned":"{count} / {total} фраз","track_cefr":"Путь по уровням","track_cefr_sub":"A1 → C2","track_daily":"Разговорные фразы","track_daily_sub":"Путешествия и быт","current_badge":"ТЕКУЩИЙ","daily_desc":"Самые полезные фразы в поездке. Начинайте с любой темы.","lessons_count":"{done} / {total} уроков","building_blocks":"Конструкции","lesson_n":"Урок {n}","hello_am":"Доброе утро","hello_pm":"Добрый день","hello_eve":"Добрый вечер","xp_left":"Сегодня осталось {n} XP","goal_met":"Цель на сегодня выполнена!","levels":"Уровни"},"profile":{"title":"Профиль","you":"Вы","level":"Уровень {n}","next_level":"{xp} XP до следующего уровня","total_xp":"всего XP","sentences":"фраз","tasks":"заданий","streak_title":"Ударный режим","longest_streak":"Лучшая серия: {n} дней","streak_shield":"Защита серии {n}","next_goal":"Следующая цель: {n} дней · Получайте щит каждые 7 дней","levels_title":"Ваши уровни","notebook_title":"Мой блокнот фраз","notebook_desc":"Слушайте и ищите изученные предложения","settings_title":"Настройки","interface_language":"Язык приложения","interface_language_sub":"Язык интерфейса и меню","learning_language":"Изучаемый язык","learning_language_sub":"Язык, который вы сейчас учите","daily_goal_label":"Ежедневная цель","daily_goal_label_sub":"Количество XP в день","phonetic_transcription":"Латинская транскрипция","phonetic_transcription_sub":"Показывать под русскими фразами","sentence_correction":"Исправление ошибок","sentence_correction_sub":"Объяснять грамматику в чате","speech_rate":"Скорость речи","speech_rate_sub":"Скорость озвучивания предложений","voice_label":"Голос ({lang})","voice_sub":"Лучший доступный голос выбирается автоматически.","voice_test_btn":"Проверить голос","level_test_label":"Тест на уровень","level_test_sub":"Определить начальный уровень для {lang}","start_test_btn":"Начать тест","note_title":"Заметка","note_placeholder":"Краткая заметка (видят друзья)","rate_slow":"Медленно","rate_normal":"Обычно","rate_fast":"Быстро"},"chat":{"title":"Чат","free_chat":"Свободная практика","scenarios":"Сценарии","scenario_intro":"Знакомство","scenario_cafe":"Заказ в кафе","scenario_way":"Как пройти","input_placeholder":"Напишите сообщение...","send":"Отправить","correction":"Исправление"},"friends":{"title":"Друзья","search_placeholder":"Поиск друга (по имени)","no_friends":"Пока нет друзей. Введите имя выше и отправьте запрос.","incoming_requests":"Входящие запросы","your_friends":"Ваши друзья","outgoing_requests":"Отправленные запросы","accept":"Принять","reject":"Отклонить","cancel":"Отмена","add":"Добавить","request_sent":"Запрошено","friends_now":"Друзья"},"common":{"continue":"Далее","check":"Проверить","skip":"Пропустить","correct":"Отлично! Верно.","wrong":"Правильно:","saved":"Сохранено","close":"Закрыть","back":"Назад","search":"Поиск","loading":"Загрузка...","active":"Активен","change":"Изменить"}},"tr":{"app_name":"Cümle Cümle","app_tagline":"Gerçek cümlelerle dil öğren","tabs":{"path":"Yol","chat":"AI Sohbet","friends":"Arkadaşlar","leaderboard":"Rekabet","profile":"Profil"},"onboarding":{"welcome_title":"Cümle Cümle'ye Hoş Geldin","welcome_subtitle":"Kelime ezberlemek yok. Gerçek cümlelerle, adım adım konuşmayı öğreneceksin.","which_native_lang":"Hangi dili konuşuyorsun?","search_language":"Dil ara (isim veya kod)...","which_learning_lang":"Hangi dili öğrenmek istiyorsun?","ready_badge":"Hazır","coming_soon":"Yakında","already_native_warn":"Bu zaten konuştuğun dil. Lütfen öğrenmek istediğin farklı bir dil seç.","ui_coming_soon":"{lang} arayüz desteği çok yakında eklenecektir. Lütfen şimdilik hazır dillerden birini seçin.","where_start":"Nereden başlayalım?","where_start_sub":"Küçük bir testle seviyeni bulabiliriz ya da en baştan başlayabilirsin.","find_level":"Seviyemi bul","find_level_sub":"Seviyene göre 6-30 soruluk test","start_a1":"A1'den başla","start_a1_sub":"Sıfırdan öğreniyorum","daily_goal":"Günlük hedefin ne olsun?","daily_goal_sub":"Her gün kazanmak istediğin XP. Yeni bir ders yaklaşık 25-40 XP verir. İstediğin zaman profilden değiştirebilirsin.","goal_easy":"Rahat","goal_easy_sub":"Günde yaklaşık 1 ders","goal_regular":"Düzenli","goal_regular_sub":"Günde 1-2 ders","goal_committed":"Kararlı","goal_committed_sub":"Günde 2 ders","goal_intense":"Yoğun","goal_intense_sub":"Günde 3-4 ders","start_btn":"Başlayalım","start_test_btn":"Teste başla","next":"Devam","back":"Geri","step_of":"Adım {step} / {total}"},"path":{"today_done":"BUGÜN TAMAM","daily_streak":"GÜNLÜK SERİ","streak_safe":"Serin güvende. Yarın devam et.","streak_keep":"Bugün bir ders yap, serin sürsün.","streak_start":"Bugün bir ders yap, serini başlat.","day":"gün","day_streak":"gün seri","continue_btn":"Devam et","all_done":"Bu yoldaki tüm dersleri bitirdin. Tekrar ederek akıcılığını koru.","mistakes":"Hatalarım ({count})","review":"Tekrar et","reading":"Okuma ve dinleme","level_test":"Seviye testi","retake_test":"Testi tekrarla","sentences_learned":"{count} / {total} cümle","track_cefr":"Seviye yolu","track_cefr_sub":"A1 → C2","track_daily":"Günlük kalıplar","track_daily_sub":"Gezi ve günlük hayat","current_badge":"ŞU AN","daily_desc":"Bir yere gittiğinde en çok işine yarayacak cümleler. İstediğin birimden başlayabilirsin.","lessons_count":"{done} / {total} ders","building_blocks":"Yapı taşları","lesson_n":"Ders {n}","hello_am":"Günaydın","hello_pm":"İyi günler","hello_eve":"İyi akşamlar","xp_left":"Bugün {n} XP kaldı","goal_met":"Bugünkü hedef tamam!","levels":"Seviyeler"},"profile":{"title":"Profil","you":"Sen","level":"Seviye {n}","next_level":"sonraki seviyeye {xp} XP","total_xp":"toplam XP","sentences":"cümle","tasks":"görev","streak_title":"Seri","longest_streak":"En uzun seri {n} gün","streak_shield":"Seri kalkanı {n}","next_goal":"Sıradaki hedef: {n} gün · her 7. günde bir seri kalkanı kazanırsın","levels_title":"Seviyelerin","notebook_title":"Cümle defterim","notebook_desc":"Öğrendiğin cümleleri dinle ve ara","settings_title":"Ayarlar","interface_language":"Uygulama dili","interface_language_sub":"Arayüzün ve menülerin dili","learning_language":"Öğrenilen dil","learning_language_sub":"Geliştirmek istediğin aktif dil","daily_goal_label":"Günlük hedef","daily_goal_label_sub":"Her gün kazanmak istediğin XP","phonetic_transcription":"Latin okunuş","phonetic_transcription_sub":"Rusça cümlelerin altında göster","sentence_correction":"Cümle düzeltme","sentence_correction_sub":"Sohbetteki dilbilgisi hatalarını açıkla","speech_rate":"Konuşma hızı","speech_rate_sub":"Dinlediğin cümlelerin hızı","voice_label":"Ses ({lang})","voice_sub":"Cihazındaki en doğal ses otomatik seçilir. İstersen değiştir.","voice_test_btn":"Sesi dene","level_test_label":"Seviye testi","level_test_sub":"{lang} için başlangıç seviyeni belirle","start_test_btn":"Testi başlat","notebook_empty":"Henüz cümle öğrenmedin. İlk dersi bitirince cümleler burada birikir.","notebook_no_match":"Eşleşen cümle yok.","no_voice_for_lang":"Bu cihazda bu dil için ses bulunamadı.","online_voice":"çevrimiçi","local_only_note":"Profilin yalnızca bu cihazda kayıtlı. Paylaşılan kayıt için “Katkıda bulunan” erişimi gerekir.","note_title":"Notun","note_placeholder":"Kısa bir not (arkadaşların görür)","rate_slow":"Yavaş","rate_normal":"Normal","rate_fast":"Hızlı"},"chat":{"title":"Sohbet","free_chat":"Serbest Pratik","scenarios":"Senaryolar","scenario_intro":"Kendini tanıt","scenario_cafe":"Kafede sipariş","scenario_way":"Yol sor","input_placeholder":"Bir şeyler yaz...","send":"Gönder","correction":"Düzeltme","repeat":"Tekrar et","your_sentence":"Senin cümlen","correct_sentence":"Doğrusu","scene_preparing":"Sahne hazırlanıyor…","finish_task":"Görevi bitir","exit_task":"Çık","speaking_task":"Konuşma görevi"},"friends":{"title":"Arkadaşlar","search_placeholder":"Arkadaş ara (isim)","no_friends":"Henüz arkadaşın yok. Yukarıdan isimle ara ve istek gönder.","incoming_requests":"Gelen istekler","your_friends":"Arkadaşların","outgoing_requests":"Gönderilen istekler","accept":"Kabul et","reject":"Reddet","cancel":"İptal","add":"Ekle","request_sent":"İstek var","friends_now":"Arkadaşsınız","search_no_results":"Kimse bulunamadı. Arkadaşını önce bu sayfaya katkıda bulunan olarak davet etmen gerekebilir.","no_messages":"Henüz mesaj yok. Öğrendiğin bir cümleyle başla.","pending_reply":"Yanıt bekleniyor","security_note":"Güvenlik notu: Yeni mesajlar uçtan uca şifrelenir."},"common":{"continue":"Devam","check":"Kontrol et","skip":"Atla","correct":"Harika! Doğru.","wrong":"Doğrusu:","saved":"Kaydedildi","close":"Kapat","back":"Geri","search":"Ara","loading":"Yükleniyor...","active":"Aktif","change":"Değiştir"},"lesson":{"continue":"Devam","check":"Kontrol et","correct":"Doğrusu:","idk":"Bilmiyorum","slow_listen":"Yavaş dinle","skip_to_questions":"Sorulara geç","tap_mic":"Mikrofona dokun ve cümleyi söyle","listening":"Dinleniyor…","new_sentence":"Yeni cümle","new_part":"Yeni parça","intro_listen_parts":"Bu parça, az önce gördüğün cümlelerde geçiyor. Dinle ve bir kez yüksek sesle tekrar et.","intro_listen":"Dinle, sonra cümleyi yüksek sesle bir kez tekrar et.","meaning_question":"Bu cümle ne anlama geliyor?","fill_blank":"Boşluğu doldur","which_part_missing":"Bu cümlede hangi yapı taşı eksik?","reverse_question":"Bunun {lang} karşılığı hangisi?","build_sentence":"Şunu {lang} olarak kur","listen_build":"Duyduğun cümleyi kur","read_text":"Metni oku. Sonra sorulara cevap vereceksin.","listen_text":"Metni dinle. Sonra sorulara cevap vereceksin.","show_text":"Yazıyı göster","hide_text":"Yazıyı gizle","show_tr":"Türkçesini göster","hide_tr":"Türkçesini gizle","cant_hear":"Duyamıyorum, yazıyı göster","clear":"Temizle","question_n":"Soru {n}","question_n_of":"Soru {n} / {of}","listen_again":"Tekrar dinle","peek_text":"Metne bak","skip_speak":"Atla","try_again_mic":"Tekrar denemek için mikrofona dokun","no_sound":"Ses duyulmadı. Tekrar dene.","no_sound_detected":"Ses algılanamadı. Tekrar dene.","mic_blocked":"Mikrofon bu görünümde kullanılamıyor. Atlayabilirsin.","mic_blocked_short":"Mikrofon bu görünümde kapalı. Atlayabilirsin.","mic_failed":"Mikrofon başlatılamadı. Atlayabilirsin.","heard":"Duyulan:","confidence":"tanıma güveni %{n}","speech_note":"Bu puan, cihazın konuşma tanıma sonucuna dayanır. Aksan farkları puanı etkileyebilir.","great_speak":"Çok net, harika!","good_speak":"İyi. Kırmızı kelimeleri bir daha söyle.","retry_speak":"Bir daha dene. Önce yavaş dinle, sonra söyle.","normal_slow":"Normal · yavaş","now_you_say":"Şimdi sen söyle","saw_sentences":"Az önce şu cümleleri gördün","building_blocks_intro":"Şimdi bu cümlelerin ortak yapı taşlarına bakalım. Bunları bilince yeni cümleleri kendin kurabileceksin.","lesson_done":"Ders bitti","review_done":"Tekrar bitti","sentences_placed":"Cümleler yerine oturdu","needs_practice":"Biraz daha tekrar iyi gelir","first_try_correct":"ilk denemede doğru","practice_cap_note":"Tekrar için günlük XP sınırına ulaştın. Yeni dersler tam XP verir.","day_streak":"günlük seri","exit_confirm":"Çık?","exit_label":"Çık","hint":"İpucu","listen_heard":"Duyduğun cümle ne anlama geliyor?","unsupported_speech":"Bu cihazda konuşma tanıma desteklenmiyor."}}};
window.CUMLE_CONFIG = Object.assign({"backendUrl":"http://127.0.0.1:8787","firebaseApiKey":"AIzaSyA2sKmrYNqzuQ6ZIdnCo8eLUDult8L-BPo"}, window.CUMLE_CONFIG || {}, window.__CUMLE_CONFIG__ || {});

if (typeof document !== "undefined" && document.documentElement) {
  const valid = !!(CONTENT && CONTENT.en && CONTENT.ru && Object.keys(CONTENT.en).length > 0 && Object.keys(CONTENT.ru).length > 0);
  document.documentElement.dataset.contentLoaded = valid ? "true" : "false";
}
if (typeof location !== "undefined" && /[?&]cctest=1/.test(location.search || "")) {
  // YALNIZCA otomatik testler için (adrese ?cctest=1 eklenince): gerçek finish() akışını sürer. Uygulamada (Electron loadFile) etkin değildir.
  Object.defineProperty(globalThis, "__ccTest", { value: { completeLesson: n => { const r = REFS[S.lang].filter(x => !x.parts)[n || 0]; openPlayer(r.sents, { lang: S.lang, key: r.key, lv: r.lv }, false); finish(); }, done: () => totalLessonsDone() } });
}
if (typeof globalThis !== "undefined") {
  // IIFE kapsamını bozmadan kontrollü test erişimi sağlayan güvenli yardımcı
  Object.defineProperty(globalThis, "__getContentStats", {
    value: () => ({
      hasContent: !!(CONTENT && CONTENT.en && CONTENT.ru && Object.keys(CONTENT.en).length > 0 && Object.keys(CONTENT.ru).length > 0),
      languages: Object.keys(CONTENT || {}),
      en: {
        levels: Object.keys(CONTENT.en || {}),
        unitCounts: Object.fromEntries(Object.entries(CONTENT.en || {}).map(([k, v]) => [k, Array.isArray(v) ? v.length : typeof v])),
        totalUnits: Object.values(CONTENT.en || {}).reduce((sum, v) => sum + (Array.isArray(v) ? v.length : 0), 0)
      },
      ru: {
        levels: Object.keys(CONTENT.ru || {}),
        unitCounts: Object.fromEntries(Object.entries(CONTENT.ru || {}).map(([k, v]) => [k, Array.isArray(v) ? v.length : typeof v])),
        totalUnits: Object.values(CONTENT.ru || {}).reduce((sum, v) => sum + (Array.isArray(v) ? v.length : 0), 0)
      }
    }),
    configurable: false,
    enumerable: false,
    writable: false
  });
}

"use strict";

/* ---------- Çok Dilli Mimari ve Uluslararasılaştırma (i18n) ---------- */

const LANG_CATALOG = [
  {
    code: "tr",
    name: "Türkçe",
    flag: "🇹🇷",
    aliases: ["turkce", "turkish", "türkisch", "turc", "turco", "турецкий", "تركي"],
    hasCourse: false,
    hasUI: true,
    rtl: false
  },
  {
    code: "en",
    name: "English",
    flag: "🇬🇧",
    aliases: ["ingilizce", "englisch", "anglais", "ingles", "английский", "إنجليزي"],
    hasCourse: true,
    hasUI: true,
    rtl: false
  },
  {
    code: "de",
    name: "Deutsch",
    flag: "🇩🇪",
    aliases: ["almanca", "german", "allemand", "aleman", "немецкий", "ألماني"],
    hasCourse: false,
    hasUI: true,
    rtl: false
  },
  {
    code: "ru",
    name: "Русский",
    flag: "🇷🇺",
    aliases: ["rusca", "rusça", "russian", "russisch", "russe", "ruso", "روسي"],
    hasCourse: true,
    hasUI: true,
    rtl: false
  },
  {
    code: "fr",
    name: "Français",
    flag: "🇫🇷",
    aliases: ["fransizca", "fransızca", "french", "französisch", "frances", "французский", "فرنسي"],
    hasCourse: false,
    hasUI: true,
    rtl: false
  },
  {
    code: "es",
    name: "Español",
    flag: "🇪🇸",
    aliases: ["ispanyolca", "spanish", "spanisch", "espagnol", "испанский", "إسباني"],
    hasCourse: false,
    hasUI: true,
    rtl: false
  },
  {
    code: "ar",
    name: "العربية",
    flag: "🇸🇦",
    aliases: ["arapca", "arapça", "arabic", "arabisch", "arabe", "арабский", "عربي"],
    hasCourse: false,
    hasUI: true,
    rtl: true
  },
  {
    code: "zh",
    name: "中文",
    flag: "🇨🇳",
    aliases: ["cince", "çince", "chinese", "chinesisch", "chinois", "chino", "китайский", "صيني"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "ja",
    name: "日本語",
    flag: "🇯🇵",
    aliases: ["japonca", "japanese", "japanisch", "japonais", "japones", "японский", "ياباني"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "ko",
    name: "한국어",
    flag: "🇰🇷",
    aliases: ["korece", "korean", "koreanisch", "coreen", "coreano", "корейский", "كوري"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "pt",
    name: "Português",
    flag: "🇵🇹",
    aliases: ["portekizce", "portuguese", "portugiesisch", "portugais", "португальский", "برتغالي"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "it",
    name: "Italiano",
    flag: "🇮🇹",
    aliases: ["italyanca", "italian", "italienisch", "italien", "итальянский", "إيطالي"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "nl",
    name: "Nederlands",
    flag: "🇳🇱",
    aliases: ["hollandaca", "felemenkce", "felemenkçe", "dutch", "niederländisch", "hollandais", "голландский"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "pl",
    name: "Polski",
    flag: "🇵🇱",
    aliases: ["lehce", "lehçe", "polish", "polnisch", "polonais", "polaco", "польский"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "hi",
    name: "हिन्दी",
    flag: "🇮🇳",
    aliases: ["hintce", "hintçe", "hindi", "indisch", "hindou", "хинди", "هندي"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "fa",
    name: "فارسی",
    flag: "🇮🇷",
    aliases: ["farsça", "farsca", "persian", "persisch", "persan", "персидский", "فارسي"],
    hasCourse: false,
    hasUI: false,
    rtl: true
  },
  {
    code: "el",
    name: "Ελληνικά",
    flag: "🇬🇷",
    aliases: ["yunanca", "greek", "griechisch", "grec", "griego", "греческий", "يوناني"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "sv",
    name: "Svenska",
    flag: "🇸🇪",
    aliases: ["isvecce", "isveççe", "swedish", "schwedisch", "suedois", "шведский", "سويدي"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "uk",
    name: "Українська",
    flag: "🇺🇦",
    aliases: ["ukraynaca", "ukrainian", "ukrainisch", "ukrainien", "украинский", "أوكراني"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "vi",
    name: "Tiếng Việt",
    flag: "🇻🇳",
    aliases: ["vietnamca", "vietnamese", "vietnamesisch", "vietnamien", "вьетнамский", "فيتنامي"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  },
  {
    code: "id",
    name: "Bahasa Indonesia",
    flag: "🇮🇩",
    aliases: ["endonezce", "indonesian", "indonesisch", "indonesien", "индонезийский", "إندونيسي"],
    hasCourse: false,
    hasUI: false,
    rtl: false
  }
];
/* Kurslu diller languages/*.json kaydından gelir: katalogda varsa hasCourse açılır, yoksa eklenir. */
for (const code in LANGUAGES) {
  const m = LANGUAGES[code], ex = LANG_CATALOG.find(l => l.code === code);
  if (ex) ex.hasCourse = true;
  else LANG_CATALOG.push({ code, name: m.nativeName, flag: m.flag, aliases: (m.aliases || []).slice(), hasCourse: true, hasUI: false, rtl: !!m.rtl });
}

const I18N = {
  currentLang: "tr",
  locales: typeof LOCALES !== "undefined" ? LOCALES : {},

  isRTL(lang) {
    const item = LANG_CATALOG.find(l => l.code === lang);
    return item ? !!item.rtl : (lang === "ar" || lang === "fa" || lang === "he" || lang === "ur");
  },

  updateDirection(lang) {
    const rtl = this.isRTL(lang);
    if (typeof document !== "undefined" && document.documentElement) {
      if (typeof document.documentElement.setAttribute === "function") {
        document.documentElement.setAttribute("dir", rtl ? "rtl" : "ltr");
      }
      if (document.documentElement.classList && typeof document.documentElement.classList.toggle === "function") {
        document.documentElement.classList.toggle("rtl", rtl);
      }
    }
  },

  getRaw(lang, key) {
    if (!this.locales[lang]) return null;
    const parts = key.split(".");
    let cur = this.locales[lang];
    for (const p of parts) {
      if (!cur || typeof cur !== "object") return null;
      cur = cur[p];
    }
    return typeof cur === "string" ? cur : null;
  },

  t(key, params = {}) {
    const lang = (typeof S !== "undefined" && S.interfaceLanguage) || this.currentLang || "tr";
    let val = this.getRaw(lang, key);
    if (!val && lang !== "en") val = this.getRaw("en", key);
    if (!val && lang !== "tr") val = this.getRaw("tr", key);
    if (!val) {
      for (const fallbackLang of ["de", "fr", "es", "ru"]) {
        val = this.getRaw(fallbackLang, key);
        if (val) break;
      }
    }
    if (!val) {
      val = key;
    }

    for (const p in params) {
      val = val.replace(new RegExp("\\{" + p + "\\}", "g"), params[p]);
    }
    return val;
  },

  setInterfaceLanguage(lang) {
    const item = LANG_CATALOG.find(l => l.code === lang);
    if (!item || !item.hasUI || !this.locales[lang]) {
      console.warn(`[i18n] '${lang}' dili arayüz olarak desteklenmiyor.`);
      return false;
    }
    this.currentLang = lang;
    if (typeof S !== "undefined") {
      S.interfaceLanguage = lang;
      if (typeof persist === "function") persist();
    }
    this.updateDirection(lang);
    if (typeof renderTabs === "function") renderTabs();
    if (typeof renderLangSeg === "function") renderLangSeg();
    if (typeof renderTab === "function") renderTab();
    return true;
  },

  normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .replace(/İ/g, "i");
  },

  searchLanguages(query, list = LANG_CATALOG, options = {}) {
    let sourceList = list;
    if (options && options.uiOnly) {
      sourceList = sourceList.filter(l => l.hasUI);
    } else if (options && options.courseOnly) {
      sourceList = sourceList.filter(l => l.hasCourse);
    }
    const rawQ = (query || "").trim().toLowerCase();
    const normQ = this.normalizeText(rawQ);
    if (!rawQ) return sourceList.slice().sort((a, b) => a.name.localeCompare(b.name, "tr"));

    return sourceList.filter(item => {
      if (item.code.toLowerCase() === rawQ) return true;
      if (item.name.toLowerCase().includes(rawQ) || this.normalizeText(item.name).includes(normQ)) return true;
      if (Array.isArray(item.aliases) && item.aliases.some(alias =>
        alias.toLowerCase().includes(rawQ) || this.normalizeText(alias).includes(normQ)
      )) return true;
      return false;
    }).sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(rawQ) || a.code.toLowerCase() === rawQ;
      const bStarts = b.name.toLowerCase().startsWith(rawQ) || b.code.toLowerCase() === rawQ;
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      return a.name.localeCompare(b.name, "tr");
    });
  },

  formatNumber(n) {
    const lang = (typeof S !== "undefined" && S.interfaceLanguage) || this.currentLang || "tr";
    try {
      return new Intl.NumberFormat(lang).format(n);
    } catch (e) {
      return String(n);
    }
  },

  formatDate(date, options) {
    const lang = (typeof S !== "undefined" && S.interfaceLanguage) || this.currentLang || "tr";
    try {
      return new Intl.DateTimeFormat(lang, options).format(date);
    } catch (e) {
      return (date instanceof Date ? date : new Date(date)).toLocaleDateString();
    }
  }
};

const t = (key, params) => I18N.t(key, params);

if (typeof globalThis !== "undefined") {
  globalThis.LANG_CATALOG = LANG_CATALOG;
  globalThis.I18N = I18N;
  globalThis.t = t;
}

"use strict";
/**
 * platform.js — Platform Soyutlama Katmanı (Mobile & Desktop Bridge)
 *
 * Hedef Ortamlar:
 *   1. Electron (Geliştirme & Masaüstü Test): window.electronAPI (preload.js) üzerinden IPC.
 *   2. Capacitor Mobil (Android & iOS): TODO: @capacitor/preferences & native eklentiler.
 *   3. Web / Tarayıcı: Standart Web API'leri + kontrollü localStorage.
 *
 * Güvenlik İlkesi:
 *   - Refresh token saklama: Electron'da OS safeStorage şifrelemesiyle saklanır.
 *   - Tarayıcı ve Capacitor-iskelet ortamında düz localStorage'a refresh token yazılmaz;
 *     "Beni Hatırla" bu ortamlarda güvenlik nedeniyle kapalı tutulur.
 *   - Harici bağlantılar yalnızca https ve mailto şemalarıyla açılır.
 *
 * Kullanım:
 *   Platform.isElectron()                  → boolean
 *   Platform.isMobile()                    → boolean
 *   Platform.isRememberAllowed()           → boolean
 *   Platform.secureGet(key)                → Promise<string|null>
 *   Platform.secureSet(key, value)         → Promise<void>
 *   Platform.secureClear(key)              → Promise<void>
 *   Platform.openExternal(url)             → void
 *   Platform.getConfig()                   → Promise<object>
 *   Platform.ttsFetch(text, lang)          → Promise<string|null>
 *   Platform.getSpeechRecognition()        → SpeechRecognition constructor | null
 */

const Platform = (() => {
  const isElectron = () =>
    typeof window !== "undefined" &&
    !!(window.electronAPI && window.electronAPI.isElectron);

  const isMobile = () =>
    typeof window !== "undefined" &&
    !!(window.Capacitor || (window.cordova && window.cordova.platformId));

  const isCapacitor = () =>
    typeof window !== "undefined" &&
    !!(window.Capacitor && (typeof window.Capacitor.isNativePlatform === "function" ? window.Capacitor.isNativePlatform() : true));

  /* Tarayıcıda güvenli anahtarlık olmadığı için "Beni Hatırla" kapalı tutulur.
     Electron'da safeStorage (OS DPAPI/Keychain), Capacitor'da ise native Preferences kullanılır. */
  const isRememberAllowed = () => {
    if (isElectron()) return true;
    if (isCapacitor()) return true;
    return false;
  };

  /* ---- Güvenli Depolama (secureStore / Preferences) ---- */

  /**
   * 1. Electron: preload -> safeStorage (OS DPAPI / Keychain / Secret Service)
   * 2. Capacitor Mobil: @capacitor/preferences (Native SharedPreferences / iOS Keychain)
   * 3. Web / Tarayıcı: Kontrollü session/bellek
   */
  async function secureGet(key) {
    const k = String(key || "");
    if (isElectron()) {
      try {
        if (window.electronAPI && window.electronAPI.secureStore && typeof window.electronAPI.secureStore.get === "function") {
          const val = await window.electronAPI.secureStore.get(k);
          return val || null;
        }
      } catch (e) {
        return null;
      }
    }
    // Capacitor Preferences eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) {
      try {
        const res = await window.Capacitor.Plugins.Preferences.get({ key: "_sec_" + k });
        return (res && res.value) || null;
      } catch (e) {
        return null;
      }
    }
    if (isRememberAllowed()) {
      try { return localStorage.getItem("_sec_" + k) || null; } catch (_) { return null; }
    }
    return null;
  }

  async function secureSet(key, value) {
    const k = String(key || "");
    const v = String(value || "");
    if (isElectron()) {
      try {
        if (window.electronAPI && window.electronAPI.secureStore && typeof window.electronAPI.secureStore.set === "function") {
          await window.electronAPI.secureStore.set(k, v);
          return;
        }
      } catch (e) {}
    }
    // Capacitor Preferences eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) {
      try {
        await window.Capacitor.Plugins.Preferences.set({ key: "_sec_" + k, value: v });
        return;
      } catch (e) {}
    }
    if (isRememberAllowed()) {
      try { localStorage.setItem("_sec_" + k, v); } catch (_) {}
    }
  }

  async function secureClear(key) {
    const k = String(key || "");
    if (isElectron()) {
      try {
        if (window.electronAPI && window.electronAPI.secureStore && typeof window.electronAPI.secureStore.clear === "function") {
          await window.electronAPI.secureStore.clear(k);
          return;
        }
      } catch (e) {}
    }
    // Capacitor Preferences eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Preferences) {
      try {
        await window.Capacitor.Plugins.Preferences.remove({ key: "_sec_" + k });
        return;
      } catch (e) {}
    }
    try { localStorage.removeItem("_sec_" + k); } catch (_) {}
  }

  /* ---- Harici URL Açma ---- */
  function openExternal(url) {
    if (!url || typeof url !== "string") return;
    const cleanUrl = url.trim();
    if (!/^https:\/\/|^mailto:/i.test(cleanUrl)) {
      console.warn("[Platform] Güvenli olmayan URL engellendi:", cleanUrl);
      return;
    }
    if (isElectron()) {
      try {
        if (window.electronAPI && typeof window.electronAPI.openExternal === "function") {
          window.electronAPI.openExternal(cleanUrl);
          return;
        }
      } catch (e) {}
    }
    // Capacitor Browser eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser) {
      try {
        window.Capacitor.Plugins.Browser.open({ url: cleanUrl });
        return;
      } catch (e) {}
    }
    try {
      window.open(cleanUrl, "_blank", "noopener,noreferrer");
    } catch (_) {}
  }

  /* ---- Uygulama Yapılandırması (Config) ---- */
  async function getConfig() {
    if (isElectron()) {
      try {
        if (window.electronAPI && typeof window.electronAPI.getConfig === "function") {
          const cfg = await window.electronAPI.getConfig();
          if (cfg && typeof cfg === "object") return cfg;
        }
      } catch (e) {}
    }
    // Paket içi derleme yapılandırması (window.CUMLE_CONFIG / window.__CUMLE_CONFIG__)
    if (typeof window !== "undefined") {
      const cfg = Object.assign({}, window.CUMLE_CONFIG || {}, window.__CUMLE_CONFIG__ || {});
      if (Object.keys(cfg).length > 0) return cfg;
    }
    return {};
  }

  /* ---- Doğal Ses Köprüsü (TTS) ---- */
  async function ttsFetch(text, lang) {
    if (isElectron()) {
      try {
        if (window.electronAPI && typeof window.electronAPI.ttsFetch === "function") {
          return await window.electronAPI.ttsFetch(text, lang);
        }
      } catch (e) {}
    }
    // Capacitor TextToSpeech eklentisi
    if (typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech) {
      try {
        await window.Capacitor.Plugins.TextToSpeech.speak({
          text,
          lang: lang || "en-US",
          rate: 1.0
        });
        return "native:tts";
      } catch (e) {}
    }
    return null;
  }

  /* ---- Konuşma Tanıma (Speech Recognition) ---- */
  function getSpeechRecognition() {
    if (isElectron()) {
      // Electron Chromium'da yerleşik Google Speech API anahtarı olmadan SR çalışmaz
      return null;
    }
    if (typeof window !== "undefined") {
      // Capacitor SpeechRecognition eklentisi veya WebView yerel SpeechRecognition
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SpeechRecognition) {
        return window.Capacitor.Plugins.SpeechRecognition;
      }
      return window.SpeechRecognition || window.webkitSpeechRecognition || null;
    }
    return null;
  }

  return {
    isElectron,
    isMobile,
    isCapacitor,
    isRememberAllowed,
    secureGet,
    secureSet,
    secureClear,
    openExternal,
    getConfig,
    ttsFetch,
    getSpeechRecognition
  };
})();

if (typeof globalThis !== "undefined") {
  globalThis.Platform = Platform;
}
"use strict";

/* ---------- müfredat ---------- */
const LEVELS = [
  { id: "A1", name: "Başlangıç" }, { id: "A2", name: "Temel" }, { id: "B1", name: "Orta" },
  { id: "B2", name: "Orta üstü" }, { id: "C1", name: "İleri" }, { id: "C2", name: "Uzman" }
];
const GL = { id: "G", name: "Günlük kalıplar" };
const lvInfo = li => li === 6 ? GL : LEVELS[li];
const META = {}, PERSONA = {}, SIDX = {};
for (const code in LANGUAGES) {
  const m = LANGUAGES[code];
  META[code] = { name: m.name, short: m.short, tts: m.tts, flag: m.flag, rtl: !!m.rtl, romanization: !!m.romanization };
  PERSONA[code] = { name: m.persona.name, role: m.persona.role, hello: m.persona.hello, avatar: m.persona.avatar || null };
  SIDX[code] = {};
}
const DATA = {}, REFS = {}, GREFS = {}, REFIDX = {}, REFMAP = {};
function mapUnits(units, lang, li, id) {
  return units.map((u, ui) => ({ title: u.title, lessons: u.lessons.map((les, l) => les.map((a, si) => ({
    t: a[0], tr: a[1], note: a[2], rom: a[3] || "", lang, lv: li, u: ui, l, id: lang + ":" + id + ":" + ui + ":" + l + ":" + si
  }))) }));
}
for (const lang in META) {
  DATA[lang] = Object.assign({}, META[lang], {
    levels: LEVELS.map((lv, li) => ({ id: lv.id, name: lv.name, idx: li, units: mapUnits(CONTENT[lang][lv.id] || [], lang, li, lv.id) })),
    daily: { id: "G", name: GL.name, idx: 6, units: mapUnits(CONTENT[lang].G || [], lang, 6, "G") }
  });
  REFS[lang] = []; GREFS[lang] = []; REFIDX[lang] = {}; REFMAP[lang] = {};
  const reg = (lv, arr) => lv.units.forEach((u, ui) => {
    const pc = ((CONTENT[lang].P || {})[lv.id] || [])[ui];
    const addLesson = l => {
      const sents = u.lessons[l]; if (!sents) return;
      const key = lv.id + ":" + ui + ":" + l;
      const ref = { key, lv: lv.idx, u: ui, l, sents, unit: u, level: lv };
      sents.forEach(x => { SIDX[lang][x.id] = x; });
      REFIDX[lang][key] = arr.length; arr.push(ref); REFMAP[lang][key] = ref;
    };
    addLesson(0);
    if (pc && pc.length) {
      const key = lv.id + ":" + ui + ":p";
      const ref = { key, lv: lv.idx, u: ui, l: -1, parts: pc, sents: [], unit: u, level: lv };
      REFIDX[lang][key] = arr.length; arr.push(ref); REFMAP[lang][key] = ref;
    }
    for (let l = 1; l < u.lessons.length; l++) addLesson(l);
  });
  DATA[lang].levels.forEach(lv => reg(lv, REFS[lang]));
  reg(DATA[lang].daily, GREFS[lang]);
}
const levelData = (lang, li) => li === 6 ? DATA[lang].daily : DATA[lang].levels[li];
const unitSents = s => levelData(s.lang, s.lv).units[s.u].lessons.flat();
const levelSents = (lang, li) => levelData(lang, li).units.flatMap(u => u.lessons.flat());
const validKey = (lang, k) => Object.prototype.hasOwnProperty.call(REFMAP[lang], k);

if (typeof globalThis !== "undefined") {
  globalThis.DATA = DATA;
  globalThis.LEVELS = LEVELS;
  globalThis.META = META;
  globalThis.REFS = REFS;
  globalThis.validKey = validKey;
}
/* ---------- yardımcılar ---------- */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  if (props) for (const k in props) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k === "value") e.value = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, "");
    else e.setAttribute(k, v);
  }
  for (const c of kids.flat(Infinity)) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return e;
}
const put = (el, ...k) => { for (const c of k.flat(Infinity)) if (c != null && c !== false) el.append(c); return el; };
const IC = {
  path: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  friends: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.2.7 3.5 2.6 3.5 5.7"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  speaker: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.2 1.2.8 2 1.6 2.4C10.2 8 10.6 5.4 12 3z"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  send: '<path d="M4 12l16-8-6 16-3-7z"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  book: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  trophy: '<path d="M8 21h8M12 17v4M6 4h12v4a6 6 0 0 1-12 0V4z"/><path d="M6 6H4a2 2 0 0 0-2 2v1a4 4 0 0 0 4 4h0M18 6h2a2 2 0 0 1 2 2v1a4 4 0 0 1-4 4h0"/>'
};
function ico(name, size = 20, sw = 2) {
  const s = document.createElement("span"); s.className = "ico";
  s.innerHTML = '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[name] + "</svg>";
  return s;
}
function mascot(size) {
  const s = document.createElement("span"); s.className = "ico mascot";
  s.innerHTML = '<svg viewBox="0 0 120 120" width="' + size + '" height="' + size + '" aria-hidden="true"><path d="M20 30a18 18 0 0 1 18-18h44a18 18 0 0 1 18 18v38a18 18 0 0 1-18 18H58L38 106V86a18 18 0 0 1-18-18z" fill="var(--mark)"/><circle cx="46" cy="50" r="6.5" fill="#1B1B2F"/><circle cx="74" cy="50" r="6.5" fill="#1B1B2F"/><circle cx="48" cy="48" r="2" fill="#fff"/><circle cx="76" cy="48" r="2" fill="#fff"/><circle cx="36" cy="62" r="5" fill="#FF8F6B" opacity=".55"/><circle cx="84" cy="62" r="5" fill="#FF8F6B" opacity=".55"/><path d="M50 64q10 9 20 0" stroke="#1B1B2F" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  return s;
}
let avN = 0;
function avatar(lang, size) {
  const id = "av" + (++avN), av = (PERSONA[lang] && PERSONA[lang].avatar) || {};
  const hair = av.hair || "#4A2F22", bg = av.bg || "#FFE08A", shirt = av.shirt || "#2447F5";
  const s = document.createElement("span"); s.className = "ico avatar";
  s.innerHTML = '<svg viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true"><defs><clipPath id="' + id + '"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect width="64" height="64" fill="' + bg + '"/><path d="M10 64c1-12 9-17 22-17s21 5 22 17z" fill="' + shirt + '"/><path d="M12 40c-3-20 9-30 20-30s23 10 20 30c-1 6-3 9-5 11H17c-2-2-4-5-5-11z" fill="' + hair + '"/><rect x="28" y="40" width="8" height="10" rx="3" fill="#EFC3A2"/><ellipse cx="32" cy="32" rx="13" ry="15" fill="#F7D2B5"/><path d="M18 30c1-11 8-15 14-15s13 4 14 15c-4-5-8-7-14-7s-10 2-14 7z" fill="' + hair + '"/><circle cx="26.5" cy="34" r="1.9" fill="#2A2233"/><circle cx="37.5" cy="34" r="1.9" fill="#2A2233"/><path d="M27 40.5q5 4.5 10 0" stroke="#B5524A" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="23.5" cy="39" r="2.2" fill="#F4A39A" opacity=".6"/><circle cx="40.5" cy="39" r="2.2" fill="#F4A39A" opacity=".6"/></g></svg>';
  return s;
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);
const dayStr = d => d.toLocaleDateString("sv-SE");
const today = () => dayStr(new Date());
const dd = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
const strip = w => w.replace(/[.,?!;:]+$/, "");
let toastEl = null, toastT = 0;
function toast(msg) {
  if (toastEl) toastEl.remove();
  toastEl = h("div", { class: "toast", text: msg, role: "status" });
  $("#app").append(toastEl);
  clearTimeout(toastT); toastT = setTimeout(() => { toastEl && toastEl.remove(); toastEl = null; }, 3200);
}
/* ---------- durum ---------- */
const KEY = "cumle-cumle.v3";
const LANG_CODES = Object.keys(META);
const perLang = f => { const o = {}; LANG_CODES.forEach(c => { o[c] = f(); }); return o; };

function makeDefaultState() {
  return {
    interfaceLanguage: "tr",
    learningLanguages: [LANG_CODES[0]],
    activeLearningLanguage: LANG_CODES[0],
    onboardingCompleted: false,
    lang: LANG_CODES[0], xp: 0, streak: 0, best: 0, freeze: 0, lastDay: "", days: {},
    done: perLang(() => []), tasks: perLang(() => []), start: perLang(() => 0), placed: perLang(() => false), view: perLang(() => null),
    track: "cefr", goal: 30, bio: "", rom: true, updatedAt: 0, correctionEnabled: true,
    prac: { d: "", n: 0 }, mistakes: perLang(() => []), srs: perLang(() => ({})), onboarded: false, migratedP: false, rd: perLang(() => []),
    rate: 0.95, voice: perLang(() => ""), aiAuto: false, aiFast: false,
    achievements: {},
    notifications: { enabled: false, dailyReminder: true, streakWarning: true, reminderHour: 20 }
  };
}

let S = makeDefaultState();
const rdOk = k => /^[0-5]:[0-2]:[rl]$/.test(k);
const cleanKeys = (lang, a) => (Array.isArray(a) ? a : []).filter(k => validKey(lang, k));
const cleanTasks = a => (Array.isArray(a) ? a : []).filter(k => /^([ABC][12]|G):\d+$/.test(k));
function adopt(j) {
  if (!j || typeof j !== "object") return;
  if (typeof j.interfaceLanguage === "string") S.interfaceLanguage = j.interfaceLanguage;
  if (typeof j.activeLearningLanguage === "string") S.activeLearningLanguage = j.activeLearningLanguage;
  if (Array.isArray(j.learningLanguages)) {
    const active = j.activeLearningLanguage || j.lang || LANG_CODES[0];
    const filtered = j.learningLanguages.filter(c => {
      if (!META[c]) return false;
      if (c === active) return true;
      const dn = (j.done && j.done[c]) ? j.done[c].length : 0;
      return dn > 0;
    });
    S.learningLanguages = filtered.length ? filtered : [active];
  } else {
    S.learningLanguages = [S.activeLearningLanguage || S.lang || LANG_CODES[0]];
  }
  if (typeof j.onboardingCompleted === "boolean") S.onboardingCompleted = j.onboardingCompleted;
  for (const f of ["xp", "streak", "best", "freeze", "goal", "updatedAt", "rate"]) if (typeof j[f] === "number") S[f] = j[f];
  for (const f of ["lastDay", "bio", "lang", "track"]) if (typeof j[f] === "string") S[f] = j[f];
  if (S.activeLearningLanguage && META[S.activeLearningLanguage]) S.lang = S.activeLearningLanguage;
  else if (S.lang && META[S.lang]) S.activeLearningLanguage = S.lang;
  if (!META[S.lang]) { S.lang = LANG_CODES[0]; S.activeLearningLanguage = LANG_CODES[0]; }
  if (S.track !== "daily") S.track = "cefr";
  for (const f of ["rom", "aiAuto", "aiFast", "onboarded", "migratedP", "correctionEnabled"]) if (typeof j[f] === "boolean") S[f] = j[f];
  if (typeof j.onboardingCompleted === "boolean") S.onboarded = j.onboardingCompleted;
  else if (typeof j.onboarded === "boolean") S.onboardingCompleted = j.onboarded;
  try {
    if (typeof localStorage !== "undefined" && localStorage.getItem("cumle_onboarded") === "1") {
      S.onboarded = true;
      S.onboardingCompleted = true;
    }
  } catch (e) {}
  if (j.days && typeof j.days === "object") S.days = j.days;
  if (j.achievements && typeof j.achievements === "object") S.achievements = j.achievements;
  if (j.notifications && typeof j.notifications === "object") S.notifications = Object.assign({ enabled: false, dailyReminder: true, streakWarning: true, reminderHour: 20 }, j.notifications);
  if (j.view && typeof j.view === "object") for (const l in META) if (Number.isInteger(j.view[l]) && j.view[l] >= 0 && j.view[l] <= 5) S.view[l] = j.view[l];
  for (const lang in META) {
    if (j.done) S.done[lang] = cleanKeys(lang, j.done[lang]);
    if (j.tasks) S.tasks[lang] = cleanTasks(j.tasks[lang]);
    if (j.start && typeof j.start[lang] === "number") S.start[lang] = Math.max(0, Math.min(5, j.start[lang]));
    if (j.placed && typeof j.placed[lang] === "boolean") S.placed[lang] = j.placed[lang];
    if (j.view && typeof j.view[lang] === "number" && j.view[lang] >= 0 && j.view[lang] < 6) S.view[lang] = j.view[lang];
    if (j.prac && typeof j.prac.d === "string" && typeof j.prac.n === "number") S.prac = { d: j.prac.d, n: j.prac.n };
    if (j.mistakes && Array.isArray(j.mistakes[lang])) S.mistakes[lang] = j.mistakes[lang].filter(id => SIDX[lang][id]).slice(-40);
    if (j.srs && j.srs[lang] && typeof j.srs[lang] === "object") { const o = {}; for (const id in j.srs[lang]) { const e = j.srs[lang][id]; if (SIDX[lang][id] && Array.isArray(e) && e.length === 2) o[id] = [Math.max(0, Math.min(5, e[0] | 0)), e[1] | 0]; } S.srs[lang] = o; }
    if (j.rd && Array.isArray(j.rd[lang])) S.rd[lang] = j.rd[lang].filter(rdOk);
    if (j.voice && typeof j.voice[lang] === "string") S.voice[lang] = j.voice[lang];
  }
}

function getUserStorageKey(uid) {
  if (uid && typeof uid === "string") return KEY + "." + uid;
  return KEY;
}

function loadUserState(uid) {
  const targetKey = getUserStorageKey(uid);
  let raw = null;
  try {
    raw = localStorage.getItem(targetKey);
    // Geriye dönük uyumluluk: UID anahtarında yoksa genel anahtardan kopyala
    if (!raw && uid) {
      raw = localStorage.getItem(KEY);
      if (!raw) raw = localStorage.getItem("cumle-cumle.v2");
      if (raw) {
        try { localStorage.setItem(targetKey, raw); } catch (e) {}
      }
    }
  } catch (e) {}

  S = makeDefaultState();
  if (raw) {
    try { adopt(JSON.parse(raw)); } catch (e) {}
  }
  if (!S.onboarded && (S.xp > 0 || LANG_CODES.some(c => (S.done[c] || []).length))) {
    S.onboarded = true;
    S.onboardingCompleted = true;
  }
  if (typeof I18N !== "undefined") {
    I18N.currentLang = S.interfaceLanguage || "tr";
    I18N.updateDirection(S.interfaceLanguage || "tr");
  }
  if (typeof globalThis !== "undefined") {
    globalThis.S = S;
  }
  if (typeof updateChips === "function") updateChips();
  return S;
}

function resetUserState() {
  S = makeDefaultState();
  if (typeof globalThis !== "undefined") {
    globalThis.S = S;
  }
  if (typeof updateChips === "function") updateChips();
  return S;
}

try {
  let raw = localStorage.getItem(KEY);
  if (!raw) raw = localStorage.getItem("cumle-cumle.v2");
  adopt(JSON.parse(raw || "null"));
} catch (e) {}
try {
  if (typeof localStorage !== "undefined" && localStorage.getItem("cumle_onboarded") === "1") {
    S.onboarded = true;
    S.onboardingCompleted = true;
  }
} catch (e) {}
if (!S.onboarded && (S.xp > 0 || LANG_CODES.some(c => (S.done[c] || []).length))) {
  S.onboarded = true;
  S.onboardingCompleted = true;
  try { localStorage.setItem("cumle_onboarded", "1"); } catch (e) {}
}
if (typeof I18N !== "undefined") {
  I18N.currentLang = S.interfaceLanguage || "tr";
  I18N.updateDirection(S.interfaceLanguage || "tr");
}
if (typeof globalThis !== "undefined") {
  globalThis.S = S;
  globalThis.KEY = KEY;
  globalThis.makeDefaultState = makeDefaultState;
  globalThis.getUserStorageKey = getUserStorageKey;
  globalThis.loadUserState = loadUserState;
  globalThis.resetUserState = resetUserState;
}
const ENV = { user: null, db: null, sample: null, uid: null, me: null, can: null, hydrated: false, blocked: false };
let PROFILES = {}, FR = [];
const V = { tab: "path", chat: null, nb: false };

"use strict";

/* ---------- Cümle Cümle — Profesyonel Kimlik Doğrulama ve Oturum Çekirdeği ---------- */

const AUTH = {
  user: null,          // { uid: string, email: string, displayName: string }
  session: null,       // { idToken: string, refreshToken: string, exp: number }
  rememberMe: true,
  busy: false,
  initialized: false,
  checking: false
};

const AUTH_ERR_MESSAGES = {
  EMAIL_EXISTS: "Bu e-posta adresiyle kayıtlı bir hesap zaten var. Lütfen giriş yapın.",
  EMAIL_NOT_FOUND: "Bu e-posta adresiyle kayıtlı bir hesap bulunamadı.",
  INVALID_PASSWORD: "Girdiğiniz şifre hatalı. Lütfen tekrar deneyin.",
  INVALID_LOGIN_CREDENTIALS: "E-posta veya şifre hatalı.",
  WEAK_PASSWORD: "Şifreniz en az 8 karakter uzunluğunda olmalıdır.",
  PASSWORD_TOO_SHORT: "Şifreniz en az 8 karakter olmalıdır.",
  PASSWORD_NEEDS_LETTER_AND_NUMBER: "Şifreniz en az bir harf ve bir rakam içermelidir.",
  PASSWORD_TOO_COMMON: "Bu şifre çok yaygın ve tahmin edilmesi kolay. Lütfen daha güvenli bir şifre seçin.",
  INVALID_EMAIL: "Lütfen geçerli bir e-posta adresi yazın.",
  USER_DISABLED: "Bu kullanıcı hesabı devre dışı bırakılmış.",
  TOO_MANY_ATTEMPTS_TRY_LATER: "Çok fazla başarısız deneme yapıldı. Lütfen biraz bekleyip tekrar deneyin.",
  NETWORK_ERROR: "Sunucuya bağlanılamadı. Lütfen internet bağlantınızı kontrol edin.",
  PASSWORDS_DONT_MATCH: "Şifreler birbiriyle eşleşmiyor. Lütfen kontrol edin.",
  NAME_REQUIRED: "Lütfen Ad ve Soyadınızı eksiksiz girin.",
  EMAIL_REQUIRED: "Lütfen bir e-posta adresi girin.",
  PASSWORD_REQUIRED: "Lütfen şifrenizi girin.",
  TERMS_REQUIRED: "Kayıt olmak için Gizlilik Politikası ve Kullanım Koşulları'nı onaylamalısınız.",
  EMAIL_NOT_VERIFIED: "Sosyal özellikleri (arkadaş ekleme, mesajlaşma) kullanabilmek için lütfen e-posta adresinizi doğrulayın.",
  SERVER_DELETE_FAILED: "Sunucu verileri silinemedi. Lütfen tekrar deneyin.",
  FIREBASE_DELETE_FAILED: "Sunucudaki verileriniz silindi ancak Firebase hesabı silinemedi. Lütfen tekrar deneyin."
};

function authGetApiKey() {
  if (typeof PREM !== "undefined" && PREM.cfg && PREM.cfg.firebaseApiKey) {
    return PREM.cfg.firebaseApiKey;
  }
  if (typeof window !== "undefined" && window.CUMLE_CONFIG && window.CUMLE_CONFIG.firebaseApiKey) {
    return window.CUMLE_CONFIG.firebaseApiKey;
  }
  return "AIzaSyA2sKmrYNqzuQ6ZIdnCo8eLUDult8L-BPo";
}

async function authFetch(url, body) {
  let r;
  try {
    r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined
    });
  } catch (e) {
    throw Object.assign(new Error("NETWORK_ERROR"), { code: "NETWORK_ERROR" });
  }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const rawCode = String((j.error && j.error.message) || "").split(" ")[0] || "AUTH_FAILED";
    throw Object.assign(new Error(rawCode), { code: rawCode, data: j });
  }
  return j;
}

/* 1. Yeni Hesap Oluşturma (Ad Soyad ile, Güçlü Şifre Kuralı) */
async function authSignUp({ fullName, email, password, termsAccepted }) {
  const cleanName = String(fullName || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");

  if (termsAccepted !== undefined && !termsAccepted) {
    throw Object.assign(new Error("TERMS_REQUIRED"), { code: "TERMS_REQUIRED" });
  }

  if (cleanName.length < 2) throw Object.assign(new Error("NAME_REQUIRED"), { code: "NAME_REQUIRED" });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw Object.assign(new Error("INVALID_EMAIL"), { code: "INVALID_EMAIL" });

  // Şifre Güvenlik Kontrolleri: en az 8 karakter + en az bir harf ve bir rakam + yaygın şifre engeli
  const COMMON_PASSWORDS = new Set(["123456", "password", "12345678", "123456789", "qwerty", "111111", "123123", "admin123"]);
  if (cleanPass.length < 8) {
    throw Object.assign(new Error("PASSWORD_TOO_SHORT"), { code: "PASSWORD_TOO_SHORT" });
  }
  if (!/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(cleanPass) || !/[0-9]/.test(cleanPass)) {
    throw Object.assign(new Error("PASSWORD_NEEDS_LETTER_AND_NUMBER"), { code: "PASSWORD_NEEDS_LETTER_AND_NUMBER" });
  }
  if (COMMON_PASSWORDS.has(cleanPass.toLowerCase())) {
    throw Object.assign(new Error("PASSWORD_TOO_COMMON"), { code: "PASSWORD_TOO_COMMON" });
  }

  const apiKey = authGetApiKey();
  // A) Firebase Auth kullanıcısını oluştur
  const upRes = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + encodeURIComponent(apiKey), {
    email: cleanEmail,
    password: cleanPass,
    returnSecureToken: true
  });

  // B) Ad Soyad bilgisini Firebase Auth profiline kalıcı olarak yaz
  try {
    await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:update?key=" + encodeURIComponent(apiKey), {
      idToken: upRes.idToken,
      displayName: cleanName,
      returnSecureToken: true
    });
  } catch (e) {
    // Profil güncellemesi hata verse bile yerel yedeklemeye devam eder
  }

  // C) Kayıt sonrası otomatik e-posta doğrulama bağlantısı (VERIFY_EMAIL) gönder
  try {
    await authSendEmailVerification(upRes.idToken);
  } catch (e) {}

  // D) Yerel kullanıcı profili haritasına kaydet
  const userObj = {
    uid: upRes.localId,
    email: cleanEmail,
    displayName: cleanName,
    emailVerified: false
  };
  try { localStorage.setItem("cumle_user_" + upRes.localId, JSON.stringify(userObj)); } catch (e) {}

  // E) Oturumu aç ve kaydet (Kayıtta Beni Hatırla varsayılan aktiftir)
  await authSetSession(upRes, { rememberMe: true, email: cleanEmail, displayName: cleanName });

  // F) Bu kullanıcı için ayrılmış durum verisini yükle
  if (typeof loadUserState === "function") loadUserState(upRes.localId);
  if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});

  return userObj;
}

/* 2. Giriş Yap (Beni Hatırla desteğiyle) */
async function authSignIn({ email, password, rememberMe = true }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");

  if (!cleanEmail) throw Object.assign(new Error("EMAIL_REQUIRED"), { code: "EMAIL_REQUIRED" });
  if (!cleanPass) throw Object.assign(new Error("PASSWORD_REQUIRED"), { code: "PASSWORD_REQUIRED" });

  const apiKey = authGetApiKey();
  const inRes = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + encodeURIComponent(apiKey), {
    email: cleanEmail,
    password: cleanPass,
    returnSecureToken: true
  });

  // DisplayName belirleme: Firebase Auth yanıtından veya kullanıcı aramasından al
  let displayName = inRes.displayName || "";
  if (!displayName) {
    try {
      const lk = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(apiKey), { idToken: inRes.idToken });
      if (lk && lk.users && lk.users[0] && lk.users[0].displayName) {
        displayName = lk.users[0].displayName;
      }
    } catch (e) {}
  }
  // Eğer sunucuda yoksa bu cihazdaki önceki kayıt verisinden al
  if (!displayName) {
    try {
      const saved = JSON.parse(localStorage.getItem("cumle_user_" + inRes.localId) || "null");
      if (saved && saved.displayName) displayName = saved.displayName;
    } catch (e) {}
  }

  const userObj = {
    uid: inRes.localId,
    email: inRes.email || cleanEmail,
    displayName: displayName || ""
  };
  try { localStorage.setItem("cumle_user_" + inRes.localId, JSON.stringify(userObj)); } catch (e) {}

  await authSetSession(inRes, { rememberMe: !!rememberMe, email: userObj.email, displayName: userObj.displayName });

  if (typeof loadUserState === "function") loadUserState(inRes.localId);
  if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});

  return userObj;
}

/* 3. Oturumu Tanımla ve Güvenli Depola */
async function authSetSession(tokenData, meta) {
  const uid = tokenData.localId || tokenData.user_id;
  const refreshToken = tokenData.refreshToken || tokenData.refresh_token;
  const idToken = tokenData.idToken || tokenData.id_token;
  const expSec = Number(tokenData.expiresIn || tokenData.expires_in) || 3600;

  AUTH.session = {
    idToken,
    refreshToken,
    exp: Date.now() + (expSec * 1000)
  };
  AUTH.user = {
    uid,
    email: meta.email || (AUTH.user && AUTH.user.email) || "",
    displayName: meta.displayName || (AUTH.user && AUTH.user.displayName) || ""
  };
  AUTH.rememberMe = !!meta.rememberMe;

  // Mevcut Premium altyapısıyla tam uyumlu köprü
  if (typeof PREM !== "undefined") {
    PREM.auth = {
      idToken,
      refreshToken,
      exp: AUTH.session.exp,
      uid,
      email: AUTH.user.email
    };
    if (typeof premRefreshStatus === "function") premRefreshStatus().catch(() => {});
  }
  if (typeof ENV !== "undefined") {
    ENV.uid = uid;
  }

  // Geçerli kullanıcı bilgilerini yerel belleğe yaz (Şifre ASLA yazılmaz)
  try { localStorage.setItem("cumle_current_user", JSON.stringify(AUTH.user)); } catch (e) {}

  // Beni Hatırla Sistemi
  if (AUTH.rememberMe && (typeof Platform === "undefined" || Platform.isRememberAllowed())) {
    try { localStorage.setItem("cumle_remember_me", "1"); } catch (e) {}
    try {
      if (typeof Platform !== "undefined" && typeof Platform.secureSet === "function") {
        await Platform.secureSet("refresh", refreshToken);
      } else {
        localStorage.setItem("cumle_remember_token", refreshToken);
      }
    } catch (e) {}
  } else {
    // Beni Hatırla seçilmedi veya bu platformda kapalı: Kalıcı depolamadan tamamen sil!
    try { localStorage.removeItem("cumle_remember_me"); } catch (e) {}
    try { localStorage.removeItem("cumle_remember_token"); } catch (e) {}
    try {
      if (typeof Platform !== "undefined" && typeof Platform.secureClear === "function") {
        await Platform.secureClear("refresh");
      }
    } catch (e) {}
    // Yalnızca mevcut oturum boyunca (sessionStorage) sakla
    try { sessionStorage.setItem("cumle_session_token", refreshToken); } catch (e) {}
  }
}

/* 4. Token Yenileme (Arka planda sessizce) */
async function authRefreshToken() {
  if (!AUTH.session || !AUTH.session.refreshToken) throw Object.assign(new Error("NO_SESSION"), { code: "NO_SESSION" });
  const apiKey = authGetApiKey();
  const j = await authFetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(apiKey), {
    grant_type: "refresh_token",
    refresh_token: AUTH.session.refreshToken
  });

  const idToken = j.id_token || j.idToken;
  const refreshToken = j.refresh_token || j.refreshToken;
  const expSec = Number(j.expires_in || j.expiresIn) || 3600;

  AUTH.session.idToken = idToken;
  AUTH.session.refreshToken = refreshToken;
  AUTH.session.exp = Date.now() + (expSec * 1000);

  if (typeof PREM !== "undefined" && PREM.auth) {
    PREM.auth.idToken = idToken;
    PREM.auth.refreshToken = refreshToken;
    PREM.auth.exp = AUTH.session.exp;
  }

  if (AUTH.rememberMe && (typeof Platform === "undefined" || Platform.isRememberAllowed())) {
    try {
      if (typeof Platform !== "undefined" && typeof Platform.secureSet === "function") {
        await Platform.secureSet("refresh", refreshToken);
      } else {
        localStorage.setItem("cumle_remember_token", refreshToken);
      }
    } catch (e) {}
  } else {
    try { sessionStorage.setItem("cumle_session_token", refreshToken); } catch (e) {}
  }

  return idToken;
}

/* 5. Oturum Kontrolü (Uygulama açılışında çağrılır) */
async function authCheckSession() {
  if (AUTH.checking) return !!AUTH.user;
  AUTH.checking = true;

  try {
    let token = null;
    let isRemembered = false;

    // A) Önce mevcut tarayıcı oturumunu kontrol et (Beni Hatırla seçilmemişse bile sayfa içi sekmelerde korunur)
    try { token = sessionStorage.getItem("cumle_session_token"); } catch (e) {}

    // B) Eğer orada yoksa, "Beni Hatırla" açık mı diye kontrol et
    const rememberFlag = (typeof localStorage !== "undefined" && localStorage.getItem("cumle_remember_me") === "1");
    if (!token && rememberFlag) {
      isRemembered = true;
      try {
        if (typeof Platform !== "undefined" && typeof Platform.secureGet === "function") {
          token = await Platform.secureGet("refresh");
        }
      } catch (e) {}
      if (!token) {
        try { token = localStorage.getItem("cumle_remember_token"); } catch (e) {}
      }
    }

    // C) Eğer geçerli bir token yoksa oturum YOKTUR
    if (!token) {
      AUTH.user = null;
      AUTH.session = null;
      AUTH.initialized = true;
      AUTH.checking = false;
      return false;
    }

    // D) Token'ı Firebase üzerinden doğrula ve yenile
    const apiKey = authGetApiKey();
    let j = null;
    try {
      j = await authFetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(apiKey), {
        grant_type: "refresh_token",
        refresh_token: token
      });
    } catch (e) {
      // Token geçersiz veya süresi dolmuş
      await authClearSessionTokens();
      AUTH.user = null;
      AUTH.session = null;
      AUTH.initialized = true;
      AUTH.checking = false;
      return false;
    }

    // E) Token geçerli: Kullanıcı profil bilgilerini yükle
    const uid = j.user_id;
    let savedUser = null;
    try { savedUser = JSON.parse(localStorage.getItem("cumle_user_" + uid) || "null"); } catch (e) {}
    if (!savedUser) {
      try { savedUser = JSON.parse(localStorage.getItem("cumle_current_user") || "null"); } catch (e) {}
    }

    let displayName = (savedUser && savedUser.displayName) || "";
    let email = (savedUser && savedUser.email) || "";

    // Gerekirse Firebase Auth üzerinden profil sorgula
    if (!displayName || !email) {
      try {
        const lk = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(apiKey), { idToken: j.id_token });
        if (lk && lk.users && lk.users[0]) {
          if (!displayName && lk.users[0].displayName) displayName = lk.users[0].displayName;
          if (!email && lk.users[0].email) email = lk.users[0].email;
        }
      } catch (e) {}
    }

    await authSetSession({
      localId: uid,
      refreshToken: j.refresh_token,
      idToken: j.id_token,
      expiresIn: j.expires_in
    }, {
      rememberMe: isRemembered,
      email,
      displayName
    });

    // Kullanıcıya özel durum verisini yükle
    if (typeof loadUserState === "function") loadUserState(uid);
    if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});

    AUTH.initialized = true;
    AUTH.checking = false;
    return true;
  } catch (err) {
    await authClearSessionTokens();
    AUTH.user = null;
    AUTH.session = null;
    AUTH.initialized = true;
    AUTH.checking = false;
    return false;
  }
}

/* 6. Oturum Tokenlarını Temizle (Güvenli Çıkış) */
async function authClearSessionTokens() {
  try {
    if (typeof Platform !== "undefined" && typeof Platform.secureClear === "function") {
      await Platform.secureClear("refresh");
    }
  } catch (e) {}
  try { localStorage.removeItem("cumle_remember_token"); } catch (e) {}
  try { localStorage.removeItem("cumle_remember_me"); } catch (e) {}
  try { localStorage.removeItem("cumle_current_user"); } catch (e) {}
  try { sessionStorage.removeItem("cumle_session_token"); } catch (e) {}
}

/* 7. Çıkış Yap (Onaylı ve tam izolasyonlu) */
async function authSignOut() {
  await authClearSessionTokens();

  AUTH.user = null;
  AUTH.session = null;

  if (typeof PREM !== "undefined") {
    PREM.auth = null;
    PREM.status = null;
    PREM.error = "";
    if (typeof premNotify === "function") premNotify();
  }
  if (typeof ENV !== "undefined") {
    ENV.uid = null;
  }

  // Önceki kullanıcının bellekteki ilerleme durumunu sıfırla
  if (typeof resetUserState === "function") {
    resetUserState();
  }

  // Arayüzü giriş ekranına çevir
  if (typeof showAuthScreen === "function") {
    showAuthScreen("signin");
  }
}

/* 8. Şifre Sıfırlama */
async function authResetPassword(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail) throw Object.assign(new Error("EMAIL_REQUIRED"), { code: "EMAIL_REQUIRED" });
  const apiKey = authGetApiKey();
  return authFetch("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + encodeURIComponent(apiKey), {
    requestType: "PASSWORD_RESET",
    email: cleanEmail
  });
}

/* 9. E-posta Doğrulama Bağlantısı Gönderme */
async function authSendEmailVerification(explicitIdToken) {
  const token = explicitIdToken || (AUTH.session && AUTH.session.idToken);
  if (!token) throw Object.assign(new Error("UNAUTHENTICATED"), { code: "UNAUTHENTICATED" });
  const apiKey = authGetApiKey();
  return authFetch("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + encodeURIComponent(apiKey), {
    requestType: "VERIFY_EMAIL",
    idToken: token
  });
}

/* 10. E-posta Doğrulama Durumunu Kontrol Etme */
async function authCheckEmailVerified() {
  if (!AUTH.session || !AUTH.session.idToken) return false;
  const apiKey = authGetApiKey();
  try {
    const res = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(apiKey), {
      idToken: AUTH.session.idToken
    });
    if (res && res.users && res.users[0]) {
      const verified = !!res.users[0].emailVerified;
      if (AUTH.user) AUTH.user.emailVerified = verified;
      return verified;
    }
  } catch (_) {}
  return !!(AUTH.user && AUTH.user.emailVerified);
}

/* 11. Hesabı ve Tüm Verileri Kalıcı Olarak Sil (Google Play & Apple Zorunluluğu) */
async function authDeleteAccount(password) {
  if (!AUTH.user || !AUTH.user.email) {
    throw Object.assign(new Error("UNAUTHENTICATED"), { code: "UNAUTHENTICATED" });
  }
  const cleanPass = String(password || "");
  if (!cleanPass) {
    throw Object.assign(new Error("PASSWORD_REQUIRED"), { code: "PASSWORD_REQUIRED" });
  }

  const apiKey = authGetApiKey();
  const uid = AUTH.user.uid;
  const email = AUTH.user.email;

  // (a) Yeniden Doğrulama: Şifreyle taze token al
  let freshIdToken = "";
  try {
    const reAuth = await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + encodeURIComponent(apiKey), {
      email,
      password: cleanPass,
      returnSecureToken: true
    });
    freshIdToken = reAuth.idToken;
  } catch (err) {
    // Yanlış şifre girildiğinde hiçbir veri silinmez
    throw err;
  }

  // (b) Sunucu Verisini Sil (messages, friendships, blocks, reports, xp, completions, usage, subscriptions, users)
  let serverDeleted = false;
  try {
    if (typeof socialDeleteAccount === "function") {
      await socialDeleteAccount(freshIdToken);
      serverDeleted = true;
    }
  } catch (err) {
    throw Object.assign(new Error("Sunucu verileri silinemedi: " + (err.message || "")), {
      code: "SERVER_DELETE_FAILED",
      cause: err
    });
  }

  // (c) Firebase Hesabını Sil (accounts:delete)
  try {
    await authFetch("https://identitytoolkit.googleapis.com/v1/accounts:delete?key=" + encodeURIComponent(apiKey), {
      idToken: freshIdToken
    });
  } catch (fbErr) {
    throw Object.assign(new Error("Sunucudaki profiliniz ve verileriniz silindi ancak kimlik hesabı silinirken bir hata oluştu: " + (fbErr.message || "") + " Lütfen tekrar deneyin."), {
      code: "FIREBASE_DELETE_FAILED",
      serverDeleted: true,
      cause: fbErr
    });
  }

  // (d) Yerel Verileri Temizle (localStorage anahtarları, refresh token, XP/ilerleme)
  await authClearSessionTokens();
  try { localStorage.removeItem("cumle_user_" + uid); } catch (_) {}
  try { localStorage.removeItem("cumle-cumle.v3." + uid); } catch (_) {}
  try { localStorage.removeItem("cumle-cumle.userEmail"); } catch (_) {}

  AUTH.user = null;
  AUTH.session = null;
  if (typeof PREM !== "undefined") {
    PREM.auth = null;
    PREM.status = null;
  }
  if (typeof resetUserState === "function") {
    resetUserState();
  }

  // (e) Giriş Ekranına Dön
  if (typeof showAuthScreen === "function") {
    showAuthScreen("signin");
  }

  return { ok: true, deleted: true, serverDeleted: true };
}

if (typeof globalThis !== "undefined") {
  globalThis.AUTH = AUTH;
  globalThis.authSignUp = authSignUp;
  globalThis.authSignIn = authSignIn;
  globalThis.authSignOut = authSignOut;
  globalThis.authDeleteAccount = authDeleteAccount;
  globalThis.authCheckSession = authCheckSession;
  globalThis.authResetPassword = authResetPassword;
  globalThis.authSendEmailVerification = authSendEmailVerification;
  globalThis.authCheckEmailVerified = authCheckEmailVerified;
}

/* ---------- Cümle Cümle — Yüksek Kaliteli Doğal Ses Motoru (Duolingo Stüdyo Sesi) ---------- */
/* Robotik Windows SAPI sesleri tamamen devre dışı bırakılmıştır. */

// Yalnızca Electron (Windows) için robotik SAPI seslerini kapat. Android WebView'da gerçek TTS kullanılır.
const __synth = (typeof window !== "undefined" && window.speechSynthesis) ? window.speechSynthesis : null;
try {
  if (typeof window !== "undefined" && typeof Platform !== "undefined" && Platform.isElectron()) {
    window.speechSynthesis = { speak: () => {}, cancel: () => {}, pause: () => {}, resume: () => {}, getVoices: () => [] };
    window.SpeechSynthesisUtterance = function() {};
  }
} catch (e) {}

const TTS = true;
let currentAudio = null;

function nativeCall(method, args) {
  try {
    const C = (typeof window !== "undefined") ? window.Capacitor : null;
    if (!C) return null;
    if (C.Plugins && C.Plugins.NativeTTS && typeof C.Plugins.NativeTTS[method] === "function") return C.Plugins.NativeTTS[method](args || {});
    if (typeof C.nativePromise === "function") return C.nativePromise("NativeTTS", method, args || {});
  } catch (e) {}
  return null;
}

/* Çalmakta olan sesi anında durdur */
function stopSpeech() {
  if (currentAudio) {
    try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
    currentAudio = null;
  }
  try { const pr = nativeCall("stop"); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
  try { if (__synth) __synth.cancel(); } catch (e) {}
}

function playAudioSrc(src, speed) {
  return new Promise(resolve => {
    const audio = new Audio();
    currentAudio = audio;
    audio.preload = "auto";
    audio.src = src;
    audio.playbackRate = speed;
    audio.onended = () => { if (currentAudio === audio) currentAudio = null; resolve(true); };
    audio.onerror = () => { if (currentAudio === audio) currentAudio = null; resolve(false); };
    const p = audio.play();
    if (p && p.catch) p.catch(() => { if (currentAudio === audio) currentAudio = null; resolve(false); });
  });
}

function speakWithSynth(text, tag, speed) {
  if (!__synth || typeof SpeechSynthesisUtterance === "undefined" || (typeof Platform !== "undefined" && Platform.isElectron())) return false;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = tag; u.rate = speed;
    try {
      const v = (__synth.getVoices() || []).find(x => x.lang && x.lang.toLowerCase().replace("_", "-").startsWith(tag.slice(0, 2).toLowerCase()));
      if (v) u.voice = v;
    } catch (e) {}
    __synth.cancel(); __synth.speak(u);
    return true;
  } catch (e) { return false; }
}

async function speak(text, lang, mult) {
  if (!text) return;
  stopSpeech();
  const cleanText = String(text).trim();
  if (!cleanText) return;

  const manifestTag = (DATA && DATA[lang] && DATA[lang].tts) ? String(DATA[lang].tts) : "";
  const tag = (manifestTag || lang || "en-US").replace("_", "-");
  const targetLang = tag.slice(0, 2).toLowerCase();
  const speed = Math.max(0.7, Math.min(1.25, ((typeof S !== "undefined" && S.rate) ? S.rate : 0.95) * (mult || 1)));

  // 1. Android yerel TTS köprüsü (MainActivity) — çevrimdışı çalışır, en güvenilir yol
  const nat = nativeCall("speak", { text: cleanText, lang: tag, rate: speed });
  if (nat) {
    try { await nat; return; } catch (e) {}
  }

  // 2. Platform köprüsü (Electron IPC / Capacitor eklentisi)
  if (typeof Platform !== "undefined" && typeof Platform.ttsFetch === "function") {
    try {
      const res = await Platform.ttsFetch(cleanText, tag);
      if (res === "native:tts") return;
      if (res) { stopSpeech(); if (await playAudioSrc(res, speed)) return; }
    } catch (e) {}
  }

  // 3. Tarayıcı / WebView speechSynthesis
  if (speakWithSynth(cleanText, tag, speed)) return;

  // 4. Çevrimiçi yedek (src artık gerçekten atanıyor)
  try {
    const url = "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=" + encodeURIComponent(targetLang) + "&q=" + encodeURIComponent(cleanText.slice(0, 190));
    if (!(await playAudioSrc(url, speed)) && typeof toast === "function") toast("Ses çalınamadı: telefonda metin okuma (TTS) motoru ve internet kontrol edin");
  } catch (e) {}
}

function speakLong(text, lang, mult) {
  speak(text, lang, mult);
}

function canListen(lang) {
  return true;
}
/* ---------- ilerleme, seri ---------- */
const isDone = (lang, key) => S.done[lang].includes(key);
function lessonStates(lang) {
  const refs = REFS[lang];
  const si = refs.findIndex(r => r.lv === S.start[lang]);
  let cur = -1;
  for (let i = Math.max(0, si); i < refs.length; i++) if (!isDone(lang, refs[i].key)) { cur = i; break; }
  return { cur, list: refs.map((r, i) => isDone(lang, r.key) ? "done" : i === cur ? "current" : i < si ? "open" : "locked"), si };
}
function dailyStates(lang) {
  const refs = GREFS[lang], cur = refs.findIndex(r => !isDone(lang, r.key));
  return { cur, list: refs.map((r, i) => isDone(lang, r.key) ? "done" : i === cur ? "current" : "open") };
}
function curLevelIdx(lang) { const st = lessonStates(lang); return st.cur >= 0 ? REFS[lang][st.cur].lv : 5; }
function levelProgress(lang, li) {
  const rs = (li === 6 ? GREFS : REFS)[lang].filter(r => r.lv === li);
  return { done: rs.filter(r => isDone(lang, r.key)).length, total: rs.length };
}
const learnedSents = lang => S.done[lang].map(k => REFMAP[lang][k]).filter(Boolean).flatMap(r => r.sents);
const taskKey = (li, u) => lvInfo(li).id + ":" + u;
function taskState(lang, li, u) {
  if (S.tasks[lang].includes(taskKey(li, u))) return "passed";
  const id = lvInfo(li).id;
  if ((isDone(lang, id + ":" + u + ":0") && isDone(lang, id + ":" + u + ":1")) || (li < 6 && li < S.start[lang])) return "open";
  return "locked";
}
function curStreak() {
  if (!S.lastDay) return 0;
  const g = dd(S.lastDay, today());
  return (g <= 1 || (g === 2 && S.freeze > 0)) ? S.streak : 0;
}
function addXP(n, lessonKey) {
  S.xp += n; const t = today(); S.days[t] = (S.days[t] || 0) + n;
  const keys = Object.keys(S.days).sort(); while (keys.length > 40) delete S.days[keys.shift()];
  // Sunucu tarafı hile korumalı haftalık liderlik tablosu kaydı
  if (typeof socialAwardXP === "function" && lessonKey) {
    socialAwardXP(lessonKey, n).catch(() => {});
  }
}
function markActive() {
  const t = today(), info = { up: false, usedFreeze: false, earned: false };
  if (S.lastDay === t) return info;
  const g = S.lastDay ? dd(S.lastDay, t) : 99;
  if (g === 1) S.streak++;
  else if (g === 2 && S.freeze > 0) { S.freeze--; S.streak++; info.usedFreeze = true; }
  else S.streak = 1;
  S.lastDay = t; S.best = Math.max(S.best, S.streak);
  if (S.streak % 7 === 0 && S.freeze < 2) { S.freeze++; info.earned = true; }
  info.up = true; return info;
}
const perLang0 = f => { const o = {}; LANG_CODES.forEach(c => { o[c] = f(c); }); return o; };
function payload() {
  return {
    interfaceLanguage: S.interfaceLanguage || "tr",
    learningLanguages: S.learningLanguages || LANG_CODES.slice(),
    activeLearningLanguage: S.activeLearningLanguage || S.lang || LANG_CODES[0],
    onboardingCompleted: !!(S.onboardingCompleted || S.onboarded),
    rd: S.rd, prac: S.prac, srs: S.srs, onboarded: S.onboarded, mistakes: S.mistakes,
    view: perLang0(c => S.view[c] == null ? -1 : S.view[c]),
    xp: S.xp, streak: S.streak, best: S.best, freeze: S.freeze, lastDay: S.lastDay,
    days: S.days, done: S.done, tasks: S.tasks, start: S.start, placed: S.placed,
    goal: S.goal, bio: S.bio, lang: S.lang, rom: S.rom,
    lv: perLang0(c => LEVELS[curLevelIdx(c)].id),
    updatedAt: S.updatedAt
  };
}
function persist() {
  S.updatedAt = Date.now();
  const uid = (typeof AUTH !== "undefined" && AUTH.user && AUTH.user.uid) || (typeof ENV !== "undefined" && ENV.uid) || null;
  const targetKey = typeof getUserStorageKey === "function" ? getUserStorageKey(uid) : KEY;
  try { localStorage.setItem(targetKey, JSON.stringify(S)); } catch (e) {}
  if (!uid) {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }
  if (S.onboarded || S.onboardingCompleted) {
    try { localStorage.setItem("cumle_onboarded", "1"); } catch (e) {}
  }
}
if (typeof globalThis !== "undefined") {
  globalThis.persist = persist;
  globalThis.setLearningLanguage = setLearningLanguage;
}
function setLearningLanguage(newLang) {
  if (!newLang || !META[newLang] || !DATA[newLang]) return;
  S.lang = newLang;
  S.activeLearningLanguage = newLang;
  if (!Array.isArray(S.learningLanguages)) S.learningLanguages = [newLang];
  if (!S.learningLanguages.includes(newLang)) S.learningLanguages.push(newLang);

  // Güvenli veri yapısı koruması - mevcut dil ilerlemeleri korunur
  if (!Array.isArray(S.done[newLang])) S.done[newLang] = [];
  if (!Array.isArray(S.tasks[newLang])) S.tasks[newLang] = [];
  if (typeof S.start[newLang] !== "number") S.start[newLang] = 0;
  if (typeof S.placed[newLang] !== "boolean") S.placed[newLang] = false;
  if (!Array.isArray(S.mistakes[newLang])) S.mistakes[newLang] = [];
  if (!S.srs[newLang] || typeof S.srs[newLang] !== "object") S.srs[newLang] = {};
  if (!Array.isArray(S.rd[newLang])) S.rd[newLang] = [];
  if (typeof S.voice[newLang] !== "string") S.voice[newLang] = "";

  if (typeof AI !== "undefined" && AI) {
    Object.assign(AI, { lang: newLang, turns: [], scenario: "", mode: "free", task: null, result: null, error: "" });
  }

  persist();
  renderLangSeg();
  V.nb = false;
  if (typeof renderTab === "function") renderTab();
}
function updateChips() {
  const st = $("#chipStreak"), xp = $("#chipXp");
  if (st) {
    st.replaceChildren(ico("flame", 14), String(curStreak()));
    st.title = t("path.daily_streak");
  }
  if (xp) {
    xp.replaceChildren(ico("bolt", 14), String(S.xp));
    xp.title = t("profile.total_xp");
  }
}
let langDropdownOpen = false;

function closeLanguageDropdown() {
  langDropdownOpen = false;
  const menu = $("#langDropdownMenu");
  if (menu) menu.remove();
  const btn = $(".lang-btn");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function toggleLanguageDropdown() {
  if (langDropdownOpen) {
    closeLanguageDropdown();
    return;
  }
  const wrap = $(".lang-dropdown-wrap") || $("#langSeg");
  if (!wrap) return;

  langDropdownOpen = true;
  const btn = $(".lang-btn");
  if (btn) btn.setAttribute("aria-expanded", "true");

  const currentLang = S.activeLearningLanguage || S.lang || LANG_CODES[0];

  // Kullanıcının kayıtlı olduğu / öğrendiği diller (yalnızca aktif ve ilerlemesi olanlar)
  const userLangs = (Array.isArray(S.learningLanguages) ? S.learningLanguages : [currentLang])
    .filter(c => META[c] && DATA[c]);
  if (!userLangs.includes(currentLang)) userLangs.push(currentLang);
  LANG_CODES.forEach(code => {
    if (!userLangs.includes(code)) {
      const done = (S.done && S.done[code]) ? S.done[code].length : 0;
      if (done > 0) userLangs.push(code);
    }
  });

  const availableToAdd = LANG_CODES.filter(code => !userLangs.includes(code));
  let showAddMode = false;

  const menu = h("div", { class: "lang-dropdown-menu", id: "langDropdownMenu", role: "menu" });

  const buildItems = () => {
    const items = [];
    items.push(h("div", { class: "lang-dropdown-header", text: "Öğrendiğin Kurslar" }));

    userLangs.forEach(code => {
      const m = DATA[code] || META[code] || {};
      const shortCode = m.short || code.toUpperCase();
      const countryCode = code === "en" ? "GB" : (code === "ar" ? "SA" : shortCode);
      const nativeName = (META[code] && META[code].nativeName) || m.name || code;
      const doneCount = (S.done && S.done[code]) ? S.done[code].length : 0;
      const isActive = currentLang === code;

      items.push(h("button", {
        type: "button",
        class: "lang-item" + (isActive ? " active" : ""),
        role: "menuitem",
        onclick: (e) => {
          e.stopPropagation();
          closeLanguageDropdown();
          if (currentLang !== code) setLearningLanguage(code);
        }
      },
        h("span", { class: "flag-code", text: countryCode }),
        h("div", { class: "lang-item-info" },
          h("div", { class: "lang-item-name", text: nativeName }),
          h("div", { class: "lang-item-sub", text: doneCount > 0 ? (doneCount + " ders tamamlandı") : "0 ders" })
        ),
        isActive ? h("span", { class: "lang-item-check", text: "✓" }) : null
      ));
    });

    if (availableToAdd.length > 0) {
      if (!showAddMode) {
        items.push(h("button", {
          type: "button",
          class: "lang-add-btn",
          style: "display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:4px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,0.05);border:1px dashed rgba(255,255,255,0.22);color:var(--brand-primary,#58cc02);font-weight:700;font-size:12px;cursor:pointer;transition:all 0.15s ease",
          onclick: (e) => {
            e.stopPropagation();
            showAddMode = true;
            menu.replaceChildren(...buildItems());
          }
        }, "+ Yeni Dil / Kurs Ekle"));
      } else {
        items.push(h("div", { class: "lang-dropdown-header", style: "margin-top:6px;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px", text: "Öğrenilecek Diğer Diller" }));
        availableToAdd.forEach(code => {
          const m = DATA[code] || META[code] || {};
          const shortCode = m.short || code.toUpperCase();
          const countryCode = code === "en" ? "GB" : (code === "ar" ? "SA" : shortCode);
          const nativeName = (META[code] && META[code].nativeName) || m.name || code;

          items.push(h("button", {
            type: "button",
            class: "lang-item add-candidate",
            role: "menuitem",
            onclick: (e) => {
              e.stopPropagation();
              closeLanguageDropdown();
              if (!Array.isArray(S.learningLanguages)) S.learningLanguages = [currentLang];
              if (!S.learningLanguages.includes(code)) S.learningLanguages.push(code);
              setLearningLanguage(code);
              toast(nativeName + " kursu eklendi!");
            }
          },
            h("span", { class: "flag-code", text: countryCode }),
            h("div", { class: "lang-item-info" },
              h("div", { class: "lang-item-name", text: nativeName }),
              h("div", { class: "lang-item-sub", style: "color:var(--brand-primary,#58cc02)", text: "+ Bu dili öğren" })
            )
          ));
        });
      }
    }

    return items;
  };

  menu.replaceChildren(...buildItems());
  wrap.append(menu);
}

if (typeof document !== "undefined") {
  const handleOutside = (e) => {
    if (langDropdownOpen && !e.target.closest("#langSeg")) {
      closeLanguageDropdown();
    }
  };
  document.addEventListener("click", handleOutside);
  document.addEventListener("touchstart", handleOutside, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && langDropdownOpen) {
      closeLanguageDropdown();
    }
  });
}

function renderLangSeg() {
  const seg = $("#langSeg"); if (!seg) return;
  seg.replaceChildren();
  closeLanguageDropdown();

  const currentLang = S.activeLearningLanguage || S.lang || LANG_CODES[0];
  const meta = DATA[currentLang] || META[currentLang] || {};
  const shortCode = meta.short || currentLang.toUpperCase();
  const countryCode = currentLang === "en" ? "GB" : (currentLang === "ar" ? "SA" : shortCode);
  const displayName = meta.nativeName || meta.name || shortCode;

  const wrap = h("div", { class: "lang-dropdown-wrap" },
    h("button", {
      type: "button",
      class: "lang-btn",
      title: (meta.name || currentLang) + " - Dili değiştir",
      "aria-haspopup": "true",
      "aria-expanded": "false",
      onclick: (e) => {
        e.stopPropagation();
        toggleLanguageDropdown();
      }
    },
      h("span", { class: "flag-code", text: countryCode }),
      h("span", { class: "code", text: displayName }),
      h("span", { class: "caret", text: "▾" })
    )
  );

  seg.append(wrap);
}
const DAYL = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
function weekRow() {
  const now = new Date(), dow = (now.getDay() + 6) % 7, out = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow + i), act = (S.days[dayStr(d)] || 0) > 0;
    out.push(h("div", { class: "wd" + (act ? " on" : "") + (i === dow ? " today" : "") + (i > dow ? " fut" : "") },
      h("span", { class: "wd-c" }, act ? ico("flame", 18) : (i === dow ? "·" : "")), h("span", { class: "wd-l", text: DAYL[i] })));
  }
  return h("div", { class: "weekrow", role: "img", "aria-label": "Bu haftaki çalışma günleri" }, out);
}

"use strict";

/* ---------- Başarımlar ve Rozetler (Hesapsız & Yerel) ---------- */

const ACHIEVEMENTS = [
  {
    id: "first_lesson",
    title: "İlk Adım",
    desc: "İlk dersini başarıyla tamamla",
    icon: "🎯",
    xpBonus: 20,
    check: () => (typeof totalLessonsDone === "function" ? totalLessonsDone() : 0) >= 1,
    progress: (unlocked) => ({ current: unlocked ? 1 : Math.min(1, typeof totalLessonsDone === "function" ? totalLessonsDone() : 0), total: 1 })
  },
  {
    id: "streak_3",
    title: "Seri Başlangıcı",
    desc: "3 günlük çalışma serisine ulaş",
    icon: "🔥",
    xpBonus: 30,
    check: () => (typeof curStreak === "function" ? curStreak() : 0) >= 3,
    progress: (unlocked) => ({ current: unlocked ? 3 : Math.min(3, typeof curStreak === "function" ? curStreak() : 0), total: 3, unit: "gün" })
  },
  {
    id: "streak_7",
    title: "Haftalık Şampiyon",
    desc: "7 günlük seriyle çalışma alışkanlığı kazan",
    icon: "⚡",
    xpBonus: 50,
    check: () => (typeof curStreak === "function" ? curStreak() : 0) >= 7,
    progress: (unlocked) => ({ current: unlocked ? 7 : Math.min(7, typeof curStreak === "function" ? curStreak() : 0), total: 7, unit: "gün" })
  },
  {
    id: "streak_30",
    title: "Ateş Ustası",
    desc: "30 günlük efsanevi seriye ulaş",
    icon: "👑",
    xpBonus: 150,
    check: () => (typeof curStreak === "function" ? curStreak() : 0) >= 30,
    progress: (unlocked) => ({ current: unlocked ? 30 : Math.min(30, typeof curStreak === "function" ? curStreak() : 0), total: 30, unit: "gün" })
  },
  {
    id: "sents_25",
    title: "Cümle Çırağı",
    desc: "Toplam 25 farklı cümle öğren",
    icon: "📖",
    xpBonus: 25,
    check: () => getLearnedSentsTotal() >= 25,
    progress: (unlocked) => ({ current: unlocked ? 25 : Math.min(25, getLearnedSentsTotal()), total: 25, unit: "cümle" })
  },
  {
    id: "sents_50",
    title: "Cümle Gezgini",
    desc: "Toplam 50 farklı cümle öğren",
    icon: "🗺️",
    xpBonus: 50,
    check: () => getLearnedSentsTotal() >= 50,
    progress: (unlocked) => ({ current: unlocked ? 50 : Math.min(50, getLearnedSentsTotal()), total: 50, unit: "cümle" })
  },
  {
    id: "sents_100",
    title: "Cümle Ustası",
    desc: "Toplam 100 farklı cümle öğren",
    icon: "💎",
    xpBonus: 100,
    check: () => getLearnedSentsTotal() >= 100,
    progress: (unlocked) => ({ current: unlocked ? 100 : Math.min(100, getLearnedSentsTotal()), total: 100, unit: "cümle" })
  },
  {
    id: "perfect_lesson",
    title: "Kusursuz Odak",
    desc: "Bir dersi hiç hata yapmadan (%100) bitir",
    icon: "⭐",
    xpBonus: 30,
    check: (ctx) => !!(ctx && ctx.perfect),
    progress: (unlocked) => ({ current: unlocked ? 1 : 0, total: 1 })
  },
  {
    id: "level_complete",
    title: "Seviye Fatihi",
    desc: "Herhangi bir seviyenin tüm derslerini tamamla",
    icon: "🏅",
    xpBonus: 100,
    check: () => checkAnyLevelCompleted(),
    progress: (unlocked) => ({ current: unlocked ? 1 : 0, total: 1 })
  },
  {
    id: "polyglot",
    title: "Çok Dilli",
    desc: "En az 2 farklı dilde ders tamamla",
    icon: "🌍",
    xpBonus: 50,
    check: () => countLangsWithLessons() >= 2,
    progress: (unlocked) => ({ current: unlocked ? 2 : Math.min(2, countLangsWithLessons()), total: 2, unit: "dil" })
  },
  {
    id: "daily_goal_hit",
    title: "Hedef Avcısı",
    desc: "Günlük XP hedefine ulaş",
    icon: "🎯",
    xpBonus: 25,
    check: () => {
      const today = (typeof dayStr === "function") ? dayStr(new Date()) : "";
      return (S.days && S.days[today] || 0) >= (S.goal || 30);
    },
    progress: (unlocked) => {
      const today = (typeof dayStr === "function") ? dayStr(new Date()) : "";
      const val = (S.days && S.days[today] || 0);
      return { current: unlocked ? (S.goal || 30) : Math.min(S.goal || 30, val), total: S.goal || 30, unit: "XP" };
    }
  },
  {
    id: "night_owl",
    title: "Gece Kuşu",
    desc: "Gece 22:00'den sonra bir ders tamamla",
    icon: "🦉",
    xpBonus: 30,
    check: (ctx) => {
      const h = new Date().getHours();
      return (h >= 22 || h < 4) && !!(ctx && ctx.completedLesson);
    },
    progress: (unlocked) => ({ current: unlocked ? 1 : 0, total: 1 })
  }
];

function getLearnedSentsTotal() {
  if (typeof LANG_CODES === "undefined" || !Array.isArray(LANG_CODES)) return 0;
  return LANG_CODES.reduce((n, c) => n + (typeof learnedSents === "function" ? learnedSents(c).length : 0), 0);
}

function countLangsWithLessons() {
  if (typeof LANG_CODES === "undefined" || !Array.isArray(LANG_CODES)) return 0;
  return LANG_CODES.filter(c => S.done && Array.isArray(S.done[c]) && S.done[c].length > 0).length;
}

function checkAnyLevelCompleted() {
  if (typeof LANG_CODES === "undefined" || typeof levelProgress !== "function") return false;
  for (const lang of LANG_CODES) {
    for (let idx = 0; idx < 6; idx++) {
      const lp = levelProgress(lang, idx);
      if (lp && lp.total > 0 && lp.done >= lp.total) return true;
    }
  }
  return false;
}

function checkAchievements(ctx = {}) {
  if (!S.achievements || typeof S.achievements !== "object") S.achievements = {};
  let anyNew = false;

  for (const ach of ACHIEVEMENTS) {
    if (!S.achievements[ach.id]) {
      try {
        if (ach.check(ctx)) {
          S.achievements[ach.id] = Date.now();
          anyNew = true;
          if (ach.xpBonus) {
            S.xp = (S.xp || 0) + ach.xpBonus;
            if (typeof addDayXP === "function") addDayXP(ach.xpBonus);
          }
          if (typeof toast === "function") {
            toast("🏆 Yeni Başarım: " + ach.icon + " " + ach.title + " (+" + ach.xpBonus + " XP)");
          }
        }
      } catch (e) {}
    }
  }

  if (anyNew) {
    if (typeof persist === "function") persist();
    if (typeof updateChips === "function") updateChips();
  }
}

"use strict";

/* ---------- Bildirimler ve Hatırlatıcılar (Hesapsız & Yerel) ---------- */

const Notif = {
  isSupported: () => typeof Notification !== "undefined",
  getPermission: () => (typeof Notification !== "undefined" ? Notification.permission : "denied"),
  requestPermission: async () => {
    if (typeof Notification === "undefined") return false;
    try {
      const res = await Notification.requestPermission();
      return res === "granted";
    } catch (e) {
      return false;
    }
  },
  send: (title, options = {}) => {
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return null;
    try {
      const n = new Notification(title, {
        body: options.body || "",
        tag: options.tag || "cumle-cumle",
        renotify: true
      });
      n.onclick = () => {
        if (typeof window !== "undefined" && typeof window.focus === "function") window.focus();
        try { n.close(); } catch (e) {}
      };
      return n;
    } catch (e) {
      return null;
    }
  },
  checkAndNotify: () => {
    if (!S || !S.notifications || !S.notifications.enabled) return;
    if (Notif.getPermission() !== "granted") return;
    const now = new Date();
    const today = (typeof dayStr === "function") ? dayStr(now) : "";
    const hour = now.getHours();
    let lastNotified = "";
    try { lastNotified = localStorage.getItem("cumle_last_notif_day") || ""; } catch (e) {}
    const todayXP = (S.days && S.days[today]) || 0;
    const streak = (typeof curStreak === "function") ? curStreak() : 0;

    // 1. Seri Koruma Uyarısı: Akşam saat 19:00 - 23:00 arası, bugün henüz XP kazanılmamışsa ve serisi varsa
    if (S.notifications.streakWarning !== false && streak > 0 && todayXP === 0 && hour >= 19 && lastNotified !== today) {
      Notif.send("🔥 Serin Tehlikede!", {
        body: streak + " günlük serin sönmek üzere! Serini kaybetmemek için gün bitmeden bir ders tamamla.",
        tag: "streak-warning"
      });
      try { localStorage.setItem("cumle_last_notif_day", today); } catch (e) {}
      return;
    }

    // 2. Günlük Hatırlatıcı: Kullanıcının belirlediği saatte, hedef tamamlanmamışsa
    const targetHour = S.notifications.reminderHour || 20;
    if (S.notifications.dailyReminder !== false && hour >= targetHour && todayXP < (S.goal || 30) && lastNotified !== today) {
      Notif.send("🎯 Günlük Pratik Vakti!", {
        body: "Bugünkü hedefine ulaşmak ve yeni cümleler keşfetmek için hemen pratik yap!",
        tag: "daily-reminder"
      });
      try { localStorage.setItem("cumle_last_notif_day", today); } catch (e) {}
    }
  },
  sendTest: () => {
    if (Notif.getPermission() !== "granted") {
      Notif.requestPermission().then(granted => {
        if (granted) {
          if (!S.notifications) S.notifications = { enabled: true, dailyReminder: true, streakWarning: true, reminderHour: 20 };
          S.notifications.enabled = true;
          if (typeof persist === "function") persist();
          Notif.send("🎉 Bildirimler Aktif!", {
            body: "Cümle Cümle hatırlatıcıları başarıyla bağlandı. Serini korumak için sana haber vereceğiz!",
            tag: "test"
          });
          if (typeof toast === "function") toast("Test bildirimi gönderildi!");
        } else {
          if (typeof toast === "function") toast("Bildirim izni verilmedi. Tarayıcı ayarlarından izin vermelisiniz.");
        }
      });
      return;
    }
    Notif.send("🎉 Bildirimler Aktif!", {
      body: "Cümle Cümle hatırlatıcıları başarıyla çalışıyor. Serini korumak için sana haber vereceğiz! 🔥",
      tag: "test"
    });
    if (typeof toast === "function") toast("Test bildirimi gönderildi!");
  }
};

// Arka plan kontrolü (her 60 saniyede bir)
if (typeof setInterval === "function") {
  setInterval(() => {
    try { Notif.checkAndNotify(); } catch (e) {}
  }, 60000);
}

/* ---------- Çevrimdışı Mod Sadece Premium İçin Koruma ---------- */

function isDeviceOnline() {
  if (typeof navigator !== "undefined" && typeof navigator.onLine === "boolean") {
    return navigator.onLine;
  }
  return true;
}

function checkOfflineAccess() {
  const online = isDeviceOnline();
  const isPrem = typeof premActive === "function" ? premActive() : false;
  if (!online && !isPrem) {
    openOfflineBarrier();
    return false;
  }
  return true;
}

function openOfflineBarrier() {
  closeOfflineBarrier();
  const modal = h("div", { class: "modal-overlay", id: "offlineBarrierModal", role: "dialog", "aria-modal": "true" },
    h("div", { class: "offline-barrier-card" },
      h("div", { class: "offline-icon" }, "📡"),
      h("h2", { class: "offline-title", text: "Çevrimdışı Mod" }),
      h("p", { class: "offline-desc", text: "İnternet bağlantın bulunmuyor. Ücretsiz planda ders çalışabilmek için internet bağlantısı şarttır." }),
      h("div", { class: "offline-box" },
        h("b", { class: "offline-box-title", text: "⚡ Premium ile Sınırsız Çevrimdışı" }),
        h("span", { class: "offline-box-desc", text: "Metroda, uçakta veya internetinin çekmediği her yerde dersleri, kelimeleri ve egzersizleri kesintisiz çalış." })
      ),
      h("div", { class: "offline-pricing" }, "Yıllık Plan: ", h("b", { text: "999 TL / yıl" }), h("small", { text: " (Sınırsız Çevrimdışı + Tüm Diller)" })),
      h("div", { class: "offline-actions" },
        h("button", {
          class: "btn",
          type: "button",
          text: "Premium'a Geç (999 TL)",
          onclick: () => {
            closeOfflineBarrier();
            if (typeof openPremium === "function") openPremium("offline");
          }
        }),
        h("button", {
          class: "btn ghost sm",
          type: "button",
          text: "Kapat",
          onclick: closeOfflineBarrier
        })
      )
    )
  );
  if (typeof document !== "undefined" && document.body) {
    document.body.append(modal);
  }
}

function closeOfflineBarrier() {
  if (typeof document !== "undefined") {
    const modal = document.getElementById("offlineBarrierModal");
    if (modal) modal.remove();
  }
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("online", () => {
    closeOfflineBarrier();
    if (typeof toast === "function") toast("İnternet bağlantısı yeniden kuruldu.");
  });
  window.addEventListener("offline", () => {
    if (typeof premActive === "function" && !premActive()) {
      if (typeof toast === "function") toast("İnternet bağlantısı kesildi. Çevrimdışı çalışmak için Premium gereklidir.");
    }
  });
}
"use strict";

/* ---------- Premium istemcisi ----------
   ÖNEMLİ: Burada hiçbir Premium kararı verilmez. Abonelik, kota ve ödeme durumu SUNUCUDAN okunur ve yalnızca gösterilir.
   Ücretsiz kullanıcı için bu dosyadaki hiçbir yol AI çağrısı yapmaz. */

const PREM = { cfg: null, status: null, plans: null, plansErr: "", auth: null, busy: false, error: "", loaded: false };
const PROMO_KEY = "cumle-cumle.promo.v1";
/* Ders sonrası tanıtım sıklığı: tek yerden ayarlanır */
const PROMO_CFG = { minLessons: 2, intervalDays: [3, 7, 14, 30], snoozeFactor: 2, delayMs: 700 };
const DAY_MS = 864e5;
const fmtDate = ms => new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
IC.sparkle = '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>';

/* ----- yapılandırma (gizli anahtar içermez: yalnızca sunucu adresi ve herkese açık Firebase web anahtarı) ----- */
async function premLoadConfig() {
  if (PREM.cfg) return PREM.cfg;
  let c = null;
  try {
    if (typeof Platform !== "undefined" && typeof Platform.getConfig === "function") c = await Platform.getConfig();
    else if (typeof window !== "undefined") c = Object.assign({}, window.CUMLE_CONFIG || {}, window.__CUMLE_CONFIG__ || {});
  } catch (e) {}
  const url = String((c && c.backendUrl) || "").replace(/\/+$/, "");
  const okUrl = /^https:\/\//.test(url) || /^http:\/\/(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)(:\d+)?$/.test(url); // http yalnızca yerel ağ (test) adreslerinde
  PREM.cfg = { backendUrl: okUrl ? url : "", firebaseApiKey: String((c && c.firebaseApiKey) || "") };
  return PREM.cfg;
}
const premConfigured = () => !!(PREM.cfg && PREM.cfg.backendUrl && PREM.cfg.firebaseApiKey);
const premActive = () => !!(PREM.status && PREM.status.premium);
const premSignedIn = () => !!(PREM.auth && PREM.auth.refreshToken);

/* ----- Firebase Authentication (REST; ek SDK gerekmez) ----- */
const AUTH_MSG = {
  EMAIL_NOT_FOUND: "Bu e-posta ile hesap bulunamadı.", INVALID_PASSWORD: "E-posta veya şifre hatalı.", INVALID_LOGIN_CREDENTIALS: "E-posta veya şifre hatalı.",
  EMAIL_EXISTS: "Bu e-posta zaten kayıtlı. Giriş yapmayı dene.", WEAK_PASSWORD: "Şifre en az 6 karakter olmalı.", INVALID_EMAIL: "E-posta adresi geçersiz.",
  TOO_MANY_ATTEMPTS_TRY_LATER: "Çok fazla deneme. Biraz bekleyip tekrar dene.", USER_DISABLED: "Bu hesap devre dışı bırakılmış.", MISSING_PASSWORD: "Şifre gerekli.", MISSING_EMAIL: "E-posta gerekli."
};
async function premAuthCall(url, body, form) {
  let r;
  try { r = await fetch(url, { method: "POST", headers: { "content-type": form ? "application/x-www-form-urlencoded" : "application/json" }, body: form ? new URLSearchParams(body).toString() : JSON.stringify(body), signal: AbortSignal.timeout(20000) }); }
  catch (e) { throw Object.assign(new Error("network"), { code: "network" }); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const raw = String((j.error && j.error.message) || "").split(" ")[0]; throw Object.assign(new Error(raw || "auth_failed"), { code: raw || "auth_failed" }); }
  return j;
}
function premSetSession(j) {
  const email = j.email || (PREM.auth && PREM.auth.email) || localStorage.getItem("cumle-cumle.userEmail") || "";
  PREM.auth = { idToken: j.idToken || j.id_token, refreshToken: j.refreshToken || j.refresh_token, exp: Date.now() + (Number(j.expiresIn || j.expires_in) || 3600) * 1000, uid: j.localId || j.user_id, email };
  try { if (email) localStorage.setItem("cumle-cumle.userEmail", email); } catch (e) {}
  try { if (typeof Platform !== "undefined" && typeof Platform.secureSet === "function") Platform.secureSet("refresh", PREM.auth.refreshToken).catch(() => {}); } catch (e) {}
  premNotify();
  if (typeof renderProfile === "function" && typeof V !== "undefined" && V.tab === "profile") renderProfile();
}
async function premSignIn(mode, email, password) {
  await premLoadConfig();
  const ep = mode === "signup" ? "accounts:signUp" : "accounts:signInWithPassword";
  const j = await premAuthCall("https://identitytoolkit.googleapis.com/v1/" + ep + "?key=" + encodeURIComponent(PREM.cfg.firebaseApiKey), { email, password, returnSecureToken: true });
  premSetSession(Object.assign({ email }, j));
  await premRefreshStatus();
  if (typeof toast === "function") toast(mode === "signup" ? "Hesap başarıyla oluşturuldu!" : "Giriş yapıldı!");
  if (typeof closePremium === "function" && typeof PV !== "undefined" && PV.open) closePremium();
}
async function premResetPassword(email) {
  await premLoadConfig();
  await premAuthCall("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + encodeURIComponent(PREM.cfg.firebaseApiKey), { requestType: "PASSWORD_RESET", email });
}
function premSignOut() {
  PREM.auth = null; PREM.status = null; PREM.error = "";
  try { localStorage.removeItem("cumle-cumle.userEmail"); } catch (e) {}
  try { if (typeof Platform !== "undefined" && typeof Platform.secureClear === "function") Platform.secureClear("refresh").catch(() => {}); } catch (e) {}
  if (V.tab === "ai" && AI.engine === "premium") AI.engine = "local";
  premNotify();
  if (typeof renderProfile === "function" && typeof V !== "undefined" && V.tab === "profile") renderProfile();
}
async function premToken() {
  if (!PREM.auth) throw Object.assign(new Error("signed_out"), { code: "signed_out" });
  if (Date.now() > PREM.auth.exp - 60000) {
    try { premSetSession(await premAuthCall("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(PREM.cfg.firebaseApiKey), { grant_type: "refresh_token", refresh_token: PREM.auth.refreshToken }, true)); }
    catch (e) { if (e.code !== "network") { PREM.auth = null; premNotify(); throw Object.assign(new Error("signed_out"), { code: "signed_out" }); } throw e; }
  }
  return PREM.auth.idToken;
}

/* ----- sunucu çağrıları ----- */
async function premApi(path, opts = {}) {
  await premLoadConfig();
  if (!premConfigured()) throw Object.assign(new Error("not_configured"), { code: "not_configured" });
  const headers = { "content-type": "application/json" };
  if (!opts.public) headers.authorization = "Bearer " + await premToken();
  let r;
  try { r = await fetch(PREM.cfg.backendUrl + path, { method: opts.method || "GET", headers, body: opts.body ? JSON.stringify(opts.body) : undefined, signal: AbortSignal.timeout(opts.timeout || 30000) }); }
  catch (e) { throw Object.assign(new Error("network"), { code: "network" }); }
  const j = await r.json().catch(() => null);
  if (!r.ok) throw Object.assign(new Error((j && j.error) || "http_" + r.status), { code: (j && j.error) || "http_" + r.status, status: r.status, data: j });
  return j;
}
async function premLoadPlans() {
  try { PREM.plans = await premApi("/api/plans", { public: true }); PREM.plansErr = ""; }
  catch (e) { PREM.plansErr = e.code; }
}
async function premRefreshStatus() {
  if (!premSignedIn()) { PREM.status = null; premNotify(); return; }
  PREM.busy = true; premNotify();
  try { const j = await premApi("/api/me"); PREM.status = j.status; PREM.error = ""; }
  catch (e) { if (e.code !== "signed_out") PREM.error = e.code === "network" ? "Sunucuya ulaşılamadı. İnternet bağlantını kontrol et." : "Abonelik durumu alınamadı."; }
  PREM.busy = false; premNotify();
}
async function premInit() {
  await premLoadConfig();
  if (!premConfigured()) { PREM.loaded = true; premNotify(); return; }
  // Eğer AUTH modülü zaten oturumu açtıysa onu senkronize et
  if (typeof AUTH !== "undefined" && AUTH.session && AUTH.session.refreshToken) {
    PREM.auth = {
      refreshToken: AUTH.session.refreshToken,
      exp: AUTH.session.exp,
      idToken: AUTH.session.idToken,
      email: (AUTH.user && AUTH.user.email) || "",
      uid: (AUTH.user && AUTH.user.uid) || ""
    };
  } else {
    try {
      const rt = (typeof Platform !== "undefined" && typeof Platform.secureGet === "function") ? await Platform.secureGet("refresh") : null;
      if (rt) { PREM.auth = { refreshToken: rt, exp: 0, idToken: "", email: "" }; await premToken(); }
    } catch (e) {}
  }
  await Promise.all([premLoadPlans(), premRefreshStatus()]);
  PREM.loaded = true; premNotify();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && premSignedIn()) premRefreshStatus(); });
}
const premRid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12));
/* Premium AI çağrısı. Her çağrı yeni requestId taşır; sunucu aynı id'yi iki kez saymaz. */
async function premAI(kind, ctx, messages, extra) {
  const j = await premApi("/api/ai/chat", { method: "POST", body: Object.assign({ requestId: premRid(), kind, ctx, messages }, extra || {}), timeout: 80000 });
  if (j.status) { PREM.status = j.status; premNotify(); }
  return j.text;
}
function premErr(e) {
  const d = e && e.data, c = e && e.code;
  if (c === "quota_exhausted") return "Bu dönemki AI mesaj hakkın doldu." + (d && d.nextResetAt ? " Yenilenme tarihi: " + fmtDate(d.nextResetAt) + "." : "");
  return ({
    network: "Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.", signed_out: "Oturumun sona erdi. Premium için tekrar giriş yap.", not_configured: "Premium bu sürümde henüz yapılandırılmadı.",
    premium_required: "Bu özellik Premium üyelere açık.", rate_limited: "Çok sık denendi. Biraz bekleyip tekrar dene.", ai_not_configured: "Yapay zekâ servisi henüz yapılandırılmadı. Hakkın düşmedi.",
    ai_busy: "Yapay zekâ servisi şu an yoğun. Biraz sonra tekrar dene. Hakkın düşmedi.", ai_timeout: "Yanıt zaman aşımına uğradı. Tekrar dene. Hakkın düşmedi.",
    ai_unavailable: "Yapay zekâ servisine ulaşılamadı. Tekrar dene. Hakkın düşmedi.", ai_misconfigured: "Yapay zekâ servisi yapılandırma hatası verdi. Hakkın düşmedi.", duplicate_request: "Bu mesaj zaten işlendi.",
    payments_not_configured: "Ödeme sistemi henüz etkin değil. Premium şu an satın alınamaz.", plan_unavailable: "Bu plan için fiyat henüz belirlenmedi.", already_subscribed: "Zaten aktif bir aboneliğin var."
  })[c] || "Bir sorun oluştu. Tekrar dene.";
}
async function premCheckout(plan) {
  const j = await premApi("/api/checkout", { method: "POST", body: { plan } });
  if (j && typeof j.url === "string" && /^https:\/\//.test(j.url)) {
    if (typeof Platform !== "undefined" && typeof Platform.openExternal === "function") Platform.openExternal(j.url);
    else window.open(j.url, "_blank", "noopener");
    return true;
  }
  throw Object.assign(new Error("checkout_failed"), { code: "checkout_failed" });
}

/* ----- değişiklik bildirimi ----- */
const PREM_LISTENERS = new Set();
function premNotify() { PREM_LISTENERS.forEach(fn => { try { fn(); } catch (e) {} }); }

/* ----- ders sonrası tanıtım: gösterim sıklığı kuralları (saf fonksiyonlar; test edilebilir) ----- */
function promoLoad() {
  const d = { shown: 0, lastShown: 0, snoozeUntil: 0, never: false };
  try { const j = JSON.parse(localStorage.getItem(PROMO_KEY) || "null"); if (j && typeof j === "object") { for (const k in d) if (typeof j[k] === typeof d[k]) d[k] = j[k]; } } catch (e) {}
  return d;
}
function promoSave(p) { try { localStorage.setItem(PROMO_KEY, JSON.stringify(p)); } catch (e) {} }
/* ctx: { premium, lessons, now, cfg } */
function promoEligible(p, ctx) {
  const cfg = ctx.cfg || PROMO_CFG, now = ctx.now;
  if (ctx.premium || p.never) return false;
  if (ctx.lessons < cfg.minLessons) return false;
  if (!p.shown) return true;
  const gap = cfg.intervalDays[Math.min(p.shown - 1, cfg.intervalDays.length - 1)] * DAY_MS;
  return now >= p.lastShown + gap && now >= p.snoozeUntil;
}
function promoMarkShown(p, now) { p.shown++; p.lastShown = now; promoSave(p); }
function promoDismiss(p, now, never) {
  if (never) p.never = true;
  else { const gap = PROMO_CFG.intervalDays[Math.min(Math.max(p.shown - 1, 0), PROMO_CFG.intervalDays.length - 1)] * DAY_MS; p.snoozeUntil = now + gap * PROMO_CFG.snoozeFactor; }
  promoSave(p);
}
const totalLessonsDone = () => Object.keys(META).reduce((n, l) => n + (S.done[l] ? S.done[l].length : 0), 0);
if (typeof globalThis !== "undefined") {
  globalThis.promoEligible = promoEligible;
  globalThis.PROMO_CFG = PROMO_CFG;
  globalThis.promoLoad = promoLoad;
  globalThis.promoSave = promoSave;
  globalThis.promoDismiss = promoDismiss;
  globalThis.PREM = PREM;
  globalThis.premActive = premActive;
  globalThis.premInit = premInit;
  globalThis.premSignedIn = premSignedIn;
  globalThis.premLoadPlans = premLoadPlans;
  globalThis.premRefreshStatus = premRefreshStatus;
  globalThis.totalLessonsDone = totalLessonsDone;
}
"use strict";

/* ---------- Cümle Cümle — Sosyal Sistem, Mesajlaşma ve Liderlik Çekirdeği ---------- */

const SOCIAL = {
  initialized: false,
  profile: null,
  friends: [],
  incoming: [],
  outgoing: [],
  leaderboard: {
    yearWeek: "",
    remainingMs: 0,
    myRank: 1,
    totalParticipants: 0,
    list: []
  }
};

function socialGetBackendUrl() {
  let url = "";
  if (typeof PREM !== "undefined" && PREM.cfg && PREM.cfg.backendUrl) {
    url = PREM.cfg.backendUrl;
  } else if (typeof window !== "undefined" && window.CUMLE_CONFIG && window.CUMLE_CONFIG.backendUrl) {
    url = window.CUMLE_CONFIG.backendUrl;
  } else {
    url = "http://127.0.0.1:8787";
  }
  return url.replace("://localhost:", "://127.0.0.1:");
}

async function socialFetch(path, options = {}) {
  const backend = (socialGetBackendUrl() || "").replace(/\/$/, "");
  if (!backend) {
    throw Object.assign(new Error("İnternet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz."), { code: "NETWORK_ERROR" });
  }
  let token = "";
  if (typeof premToken === "function" && typeof PREM !== "undefined" && PREM.auth) {
    try { token = await premToken(); } catch (_) {}
  }
  if (!token && typeof AUTH !== "undefined" && AUTH.session) {
    if (Date.now() > (AUTH.session.exp || 0) - 60000 && typeof authRefreshToken === "function") {
      try { await authRefreshToken(); } catch (_) {}
    }
    token = AUTH.session.idToken || "";
  }
  const headers = Object.assign({
    "Content-Type": "application/json"
  }, token ? { "Authorization": "Bearer " + token } : {}, options.headers || {});

  const url = backend + path;
  let res;
  try {
    res = await fetch(url, {
      method: options.method || "GET",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined
    });
  } catch (e) {
    throw Object.assign(new Error("İnternet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz."), { code: "NETWORK_ERROR" });
  }

  const j = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw Object.assign(new Error(j.message || j.error || "İşlem başarısız."), { code: j.error || "ERROR", data: j });
  }
  return j;
}

/* 1. Profil Senkronizasyonu */
async function socialSyncProfile() {
  if (typeof AUTH === "undefined" || !AUTH.user) return null;
  const user = AUTH.user;
  const bio = (typeof S !== "undefined" && S.bio) ? S.bio.slice(0, 200) : "";
  const streak = (typeof S !== "undefined" && typeof curStreak === "function") ? curStreak() : (S ? S.streak : 0);

  let rawUser = user.email ? user.email.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "") : "user";
  if (rawUser.length < 3) rawUser = (rawUser + "123").slice(0, 20);
  if (rawUser.length > 20) rawUser = rawUser.slice(0, 20);

  const rawName = (user.displayName || (user.email ? user.email.split("@")[0] : "Öğrenci")).slice(0, 40);

  const learningLanguages = [];
  if (typeof LANG_CODES !== "undefined" && typeof META !== "undefined" && typeof S !== "undefined") {
    for (const code of LANG_CODES) {
      const doneCount = (S.done && S.done[code]) ? S.done[code].length : 0;
      const startLv = (S.start && typeof S.start[code] === "number") ? S.start[code] : 0;
      const lvObj = (typeof LEVELS !== "undefined" && LEVELS[startLv]) ? LEVELS[startLv] : { id: "A1" };
      const m = META[code] || {};
      const isLearning = (Array.isArray(S.learningLanguages) && S.learningLanguages.includes(code)) || code === S.lang || doneCount > 0;
      if (isLearning) {
        learningLanguages.push({
          code,
          name: m.name || code,
          flag: m.flag || "🌐",
          level: lvObj.id || "A1",
          completedLessons: doneCount
        });
      }
    }
  }

  // Profil senkronizasyonu öncesinde bekleyen çevrimdışı ders XP'lerini aktar
  if (typeof socialFlushPendingXP === "function") {
    await socialFlushPendingXP().catch(() => {});
  }

  try {
    const res = await socialFetch("/api/social/profile/sync", {
      method: "POST",
      body: {
        username: rawUser,
        displayName: rawName,
        avatarUrl: "",
        bio,
        streak: Number(streak) || 0,
        learningLanguages
      }
    });
    if (res && res.profile) {
      SOCIAL.profile = res.profile;
      SOCIAL.initialized = true;
    }
    return SOCIAL.profile;
  } catch (e) {
    return null;
  }
}

/* 1.1 Tekil Kullanıcı Profilini Sorgula */
async function socialGetUserProfile(targetUid) {
  if (!targetUid) return null;
  try {
    const res = await socialFetch("/api/social/users/" + encodeURIComponent(targetUid) + "/profile");
    return (res && res.profile) || null;
  } catch (e) {
    return null;
  }
}

/* 2. Kullanıcı Arama */
async function socialSearchUsers(query) {
  const q = String(query || "").trim();
  if (q.length < 2) return [];
  SOCIAL.lastSearchError = null;
  if (!SOCIAL.initialized && typeof socialSyncProfile === "function") {
    await socialSyncProfile().catch(() => {});
  }
  try {
    const res = await socialFetch("/api/social/users/search?q=" + encodeURIComponent(q));
    return (res && res.users) || [];
  } catch (e) {
    SOCIAL.lastSearchError = e.message || "Arama sırasında bağlantı hatası oluştu.";
    return [];
  }
}

/* 3. Arkadaş Listesi & İstekler */
async function socialLoadFriends() {
  try {
    SOCIAL.lastFriendsError = null;
    const res = await socialFetch("/api/social/friends");
    SOCIAL.friends = res.friends || [];
    SOCIAL.incoming = res.incoming || [];
    SOCIAL.outgoing = res.outgoing || [];
    return res;
  } catch (e) {
    SOCIAL.lastFriendsError = e.message || "İnternet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz.";
    return { friends: [], incoming: [], outgoing: [] };
  }
}

/* 4. Arkadaşlık İsteği Gönder */
async function socialSendRequest(toUid) {
  return await socialFetch("/api/social/friends/request", {
    method: "POST",
    body: { toUid }
  });
}

/* 5. İsteğe Yanıt Ver (accept, decline, cancel) */
async function socialRespondRequest(otherUid, action) {
  const res = await socialFetch("/api/social/friends/respond", {
    method: "POST",
    body: { otherUid, action }
  });
  await socialLoadFriends();
  return res;
}

/* 6. Arkadaşlıktan Çıkar */
async function socialRemoveFriend(friendUid) {
  const res = await socialFetch("/api/social/friends/remove", {
    method: "POST",
    body: { friendUid }
  });
  await socialLoadFriends();
  return res;
}

/* 7. Engelle / Engeli Kaldır / Şikayet */
async function socialBlockUser(targetUid) {
  const res = await socialFetch("/api/social/friends/block", {
    method: "POST",
    body: { targetUid }
  });
  await socialLoadFriends();
  return res;
}

async function socialUnblockUser(targetUid) {
  return await socialFetch("/api/social/friends/unblock", {
    method: "POST",
    body: { targetUid }
  });
}

async function socialReportUser(targetUid, reason, details) {
  return await socialFetch("/api/social/friends/report", {
    method: "POST",
    body: { targetUid, reason, details }
  });
}

/* 8. Mesajlaşma (Arkadaşlar arası sohbet devre dışı) */
async function socialLoadMessages() {
  return [];
}

async function socialSendMessage() {
  return { ok: false };
}

async function socialCheckUnread() {
  return 0;
}

/* 9. Hile Korumalı Ders Tamamlama XP Ödülü + Çevrimdışı Kuyruk */
function getPendingXPQueue() {
  const uid = (typeof AUTH !== "undefined" && AUTH.user && AUTH.user.uid) || "anon";
  try {
    const raw = localStorage.getItem("cumle_pending_xp_" + uid) || localStorage.getItem("cumle_pending_xp");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function savePendingXPQueue(q) {
  const uid = (typeof AUTH !== "undefined" && AUTH.user && AUTH.user.uid) || "anon";
  try {
    localStorage.setItem("cumle_pending_xp_" + uid, JSON.stringify(q));
    localStorage.removeItem("cumle_pending_xp");
  } catch (e) {}
}

function enqueuePendingXP(lessonKey) {
  if (!lessonKey) return;
  const q = getPendingXPQueue();
  if (!q.includes(lessonKey)) {
    q.push(lessonKey);
    savePendingXPQueue(q);
  }
}

async function socialAwardXP(lessonKey) {
  if (typeof AUTH === "undefined" || !AUTH.user || !lessonKey) return null;
  try {
    const res = await socialFetch("/api/social/xp/award", {
      method: "POST",
      body: { lessonKey }
    });
    const q = getPendingXPQueue();
    if (q.includes(lessonKey)) {
      savePendingXPQueue(q.filter(k => k !== lessonKey));
    }
    return res;
  } catch (e) {
    // Ağ hatası veya çevrimdışı: kuyruğa al
    enqueuePendingXP(lessonKey);
    return null;
  }
}

/* 9.0 Çevrimdışı Kuyruktaki Ders XP'lerini Senkronize Et */
async function socialFlushPendingXP() {
  if (typeof AUTH === "undefined" || !AUTH.user) return { synced: 0, remaining: 0 };
  const q = getPendingXPQueue();
  if (!q.length) return { synced: 0, remaining: 0 };

  const remaining = [];
  let synced = 0;
  for (const lessonKey of q) {
    try {
      const res = await socialFetch("/api/social/xp/award", {
        method: "POST",
        body: { lessonKey }
      });
      if (res && (res.ok || res.awarded !== undefined || res.code === "already_completed_today")) {
        synced++;
      } else {
        remaining.push(lessonKey);
      }
    } catch (e) {
      remaining.push(lessonKey);
    }
  }
  savePendingXPQueue(remaining);
  return { synced, remaining: remaining.length };
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("online", () => {
    if (typeof socialFlushPendingXP === "function") socialFlushPendingXP().catch(() => {});
    if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});
  });
}

/* 9.1 Hesap Silme (GDPR / App Store / Play Store Zorunluluğu) */
async function socialDeleteAccount(explicitToken) {
  return await socialFetch("/api/social/account/delete", {
    method: "POST",
    headers: explicitToken ? { "Authorization": "Bearer " + explicitToken } : {}
  });
}

/* 10. Haftalık Liderlik Tablosu */
async function socialLoadLeaderboard() {
  try {
    SOCIAL.lastLeaderboardError = null;
    const res = await socialFetch("/api/social/leaderboard/weekly");
    SOCIAL.leaderboard = {
      yearWeek: res.yearWeek || "",
      remainingMs: res.remainingMs || 0,
      myRank: res.myRank || 1,
      totalParticipants: res.totalParticipants || 0,
      list: res.leaderboard || []
    };
    return SOCIAL.leaderboard;
  } catch (e) {
    SOCIAL.lastLeaderboardError = e.message || "İnternet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz.";
    return SOCIAL.leaderboard;
  }
}

/* Global erişim köprüsü */
if (typeof globalThis !== "undefined") {
  globalThis.SOCIAL = SOCIAL;
  globalThis.socialSyncProfile = socialSyncProfile;
  globalThis.socialGetUserProfile = socialGetUserProfile;
  globalThis.socialSearchUsers = socialSearchUsers;
  globalThis.socialLoadFriends = socialLoadFriends;
  globalThis.socialSendRequest = socialSendRequest;
  globalThis.socialRespondRequest = socialRespondRequest;
  globalThis.socialRemoveFriend = socialRemoveFriend;
  globalThis.socialBlockUser = socialBlockUser;
  globalThis.socialReportUser = socialReportUser;
  globalThis.socialLoadMessages = socialLoadMessages;
  globalThis.socialSendMessage = socialSendMessage;
  globalThis.socialCheckUnread = socialCheckUnread;
  globalThis.socialAwardXP = socialAwardXP;
  globalThis.socialFlushPendingXP = socialFlushPendingXP;
  globalThis.getPendingXPQueue = getPendingXPQueue;
  globalThis.enqueuePendingXP = enqueuePendingXP;
  globalThis.socialDeleteAccount = socialDeleteAccount;
  globalThis.socialLoadLeaderboard = socialLoadLeaderboard;
}

"use strict";

/* ---------- Yerel Sohbet Senaryoları ---------- */
const CHAT_SCENARIOS = [
  {
    id: "intro",
    label: "Kendini tanıt",
    desc: "Adını, nereli olduğunu ve mesleğini paylaş",
    lang: {
      en: {
        initialNode: "greet",
        nodes: {
          greet: {
            botMessage: "Cümle: Hello! I'm Emma. What's your name?\nTürkçesi: Merhaba! Ben Emma. Adın ne?",
            matchers: [
              {
                pattern: /(?:my name is|i am|i'm|im|ben|benim adım|adım)\s+([a-zA-ZçğıöşüÇĞİÖŞÜ]+)/i,
                extract: "userName",
                nextNode: "ask_origin",
                reply: (vars) => `Cümle: Nice to meet you, ${vars.userName || "my friend"}! Where are you from?\nTürkçesi: Tanıştığıma memnun oldum, ${vars.userName || "arkadaşım"}! Nerelisin?`
              },
              {
                pattern: /^[a-zA-ZçğıöşüÇĞİÖŞÜ]{2,20}$/i,
                extract: "userName",
                nextNode: "ask_origin",
                reply: (vars) => `Cümle: Nice to meet you, ${vars.userName}! Where are you from?\nTürkçesi: Tanıştığıma memnun oldum, ${vars.userName}! Nerelisin?`
              }
            ],
            fallback: "Cümle: Sorry, I didn't quite catch your name. Could you say it again?\nTürkçesi: Afedersin, adını tam anlayamadım. Tekrar söyler misin?\nNot: Örneğin 'My name is Ali' veya sadece 'Ali' yazabilirsin."
          },
          ask_origin: {
            matchers: [
              {
                pattern: /(?:from|i'm from|i am from|turkey|türkiye|istanbul|ankara|izmir|germany|france|england|uk|usa)/i,
                extract: "userOrigin",
                nextNode: "ask_occupation",
                reply: (vars) => `Cümle: Oh, ${vars.userOrigin || "Turkey"}! That's wonderful. What do you do?\nTürkçesi: Harika! Ne iş yapıyorsun / mesleğin ne?`
              }
            ],
            fallback: "Cümle: Where are you from? I couldn't understand.\nTürkçesi: Nerelisin? Anlayamadım, lütfen tekrar ifade eder misin?\nNot: Örneğin 'I am from Turkey' (Türkiyeliyim) diyebilirsin."
          },
          ask_occupation: {
            matchers: [
              {
                pattern: /(?<![a-zA-ZçğıöşüÇĞİÖŞÜ])(?:student|engineer|teacher|doctor|developer|programmer|worker|architect|lawyer|designer|manager|nurse|driver|öğrenci(?:yim)?|mühendis(?:im)?|öğretmen(?:im)?|doktor(?:um)?|yazılımcı(?:yım)?)(?![a-zA-ZçğıöşüÇĞİÖŞÜ])/i,
                nextNode: "wrap_up",
                reply: () => `Cümle: That sounds very interesting! It was great talking with you.\nTürkçesi: Kulağa çok ilginç geliyor! Seninle sohbet etmek harikaydı.\nNot: Kendini tanıtma senaryosunu başarıyla tamamladın!`
              }
            ],
            fallback: "Cümle: What is your job? Could you rephrase that?\nTürkçesi: Mesleğin ne? Yeniden ifade edebilir misin?\nNot: Örneğin 'I am a student' (Öğrenciyim) veya 'I am an engineer' (Mühendisim) diyebilirsin."
          },
          wrap_up: {
            isEnd: true,
            botMessage: "Cümle: You did a great job today! Feel free to practice another topic.\nTürkçesi: Bugün harika iş çıkardın! İstediğin zaman başka bir konu seçebilirsin."
          }
        }
      },
      ru: {
        initialNode: "greet",
        nodes: {
          greet: {
            botMessage: "Cümle: Привет! Меня зовут Аня. Как тебя зовут?\nOkunuş: Privet! Menya zovut Anya. Kak tebya zovut?\nTürkçesi: Selam! Benim adım Anya. Adın ne?",
            matchers: [
              {
                pattern: /(?:меня зовут|я|menya zovut|ya|ben|benim adım|adım)\s+([a-zA-Zа-яА-ЯёЁçğıöşüÇĞİÖŞÜ]+)/i,
                extract: "userName",
                nextNode: "ask_origin",
                reply: (vars) => `Cümle: Очень приятно, ${vars.userName || "друг"}! Откуда ты?\nOkunuş: Ochen' priyatno, ${vars.userName || "drug"}! Otkuda ty?\nTürkçesi: Tanıştığıma çok memnun oldum, ${vars.userName || "dostum"}! Nerelisin?`
              },
              {
                pattern: /^[a-zA-Zа-яА-ЯёЁçğıöşüÇĞİÖŞÜ]{2,20}$/i,
                extract: "userName",
                nextNode: "ask_origin",
                reply: (vars) => `Cümle: Очень приятно, ${vars.userName}! Откуда ты?\nOkunuş: Ochen' priyatno, ${vars.userName}! Otkuda ty?\nTürkçesi: Tanıştığıma çok memnun oldum, ${vars.userName}! Nerelisin?`
              }
            ],
            fallback: "Cümle: Извини, я не поняла. Как тебя зовут?\nOkunuş: Izvini, ya ne ponyala. Kak tebya zovut?\nTürkçesi: Afedersin, anlayamadım. Adın ne?\nNot: 'Меня зовут ...' veya sadece adını yazabilirsin."
          },
          ask_origin: {
            matchers: [
              {
                pattern: /(?<!\p{L})(?:из|я из|ya iz)(?!\p{L})|турци[ия]|turkey|türkiye|стамбул|istanbul|анкар[ае]|ankara|росси[ия]|москв[ае]/iu,
                nextNode: "ask_occupation",
                reply: () => `Cümle: Прекрасно! А кем ты работаешь?\nOkunuş: Prekrasno! A kem ty rabotayesh'?\nTürkçesi: Harika! Ne iş yapıyorsun?`
              }
            ],
            fallback: "Cümle: Откуда ты? Пожалуйста, повтори.\nOkunuş: Otkuda ty? Pozhaluysta, povtori.\nTürkçesi: Nerelisin? Lütfen tekrar eder misin?\nNot: Örneğin: 'Я из Турции' (Türkiyeliyim) diyebilirsin."
          },
          ask_occupation: {
            matchers: [
              {
                pattern: /(?<!\p{L})(?:студент(?:ка|ом|кой)?|инженер(?:ом)?|учител(?:ем|ь(?:ница|ницей)?|ь)|врач(?:ом)?|доктор(?:ом)?|программист(?:ом)?|дизайнер(?:ом)?|менеджер(?:ом)?|разработчик(?:ом)?|юрист(?:ом)?|водитель(?:ем)?|student|engineer|teacher|doctor|developer|programmer|öğrenci(?:yim)?|mühendis(?:im)?|öğretmen(?:im)?|doktor(?:um)?|yazılımcı(?:yım)?)(?!\p{L})/iu,
                nextNode: "wrap_up",
                reply: () => `Cümle: Очень интересно! Рада была познакомиться.\nOkunuş: Ochen' interesno! Rada byla poznakomit'sya.\nTürkçesi: Çok ilginç! Tanıştığıma çok sevindim.\nNot: Tanışma sohbetini başarıyla tamamladın!`
              }
            ],
            fallback: "Cümle: Кем ты работаешь? Напиши ещё раз.\nOkunuş: Kem ty rabotayesh'? Napishi yeshchyo raz.\nTürkçesi: Ne iş yapıyorsun? Tekrar yazar mısın?\nNot: Örneğin 'Я студент' (Öğrenciyim) diyebilirsin."
          },
          wrap_up: {
            isEnd: true,
            botMessage: "Cümle: Молодец! Мы можем поговорить снова в любое время.\nOkunuş: Molodets! My mozhem pogovorit' snova v lyuboye vremya.\nTürkçesi: Aferin! İstediğin zaman tekrar konuşabiliriz."
          }
        }
      }
    }
  },
  {
    id: "cafe",
    label: "Kafede sipariş",
    desc: "İçecek ve yiyecek siparişi ver",
    lang: {
      en: {
        initialNode: "order_drink",
        nodes: {
          order_drink: {
            botMessage: "Cümle: Welcome to Central Café! What can I get for you today?\nTürkçesi: Central Café'ye hoş geldiniz! Bugün ne alırsınız?",
            matchers: [
              {
                pattern: /(?:coffee|tea|latte|cappuccino|espresso|water|juice|kahve|çay|su|meyve suyu)/i,
                extract: "drinkItem",
                nextNode: "ask_size",
                reply: (vars) => `Cümle: Great choice! What size would you like: small, medium, or large?\nTürkçesi: Harika seçim! Hangi boy istersiniz: küçük, orta mı büyük mü?`
              }
            ],
            fallback: "Cümle: Sorry, what would you like to drink? A coffee or tea?\nTürkçesi: Afedersiniz, ne içmek istersiniz? Kahve mi çay mı?\nNot: 'A coffee, please' veya 'Tea, please' diyebilirsin."
          },
          ask_size: {
            matchers: [
              {
                pattern: /(?:small|medium|large|küçük|orta|büyük)/i,
                nextNode: "ask_food",
                reply: () => `Cümle: Got it. Would you like anything to eat, like a croissant or cake?\nTürkçesi: Anlaşıldı. Yanında kruvasan veya kek gibi yiyecek bir şey ister misiniz?`
              }
            ],
            fallback: "Cümle: Which size: small, medium or large?\nTürkçesi: Hangi boy: küçük, orta mı büyük mü?\nNot: 'Medium, please' (Orta boy lütfen) diyebilirsin."
          },
          ask_food: {
            matchers: [
              {
                pattern: /(?:no|nothing|nope|hayır|yok|croissant|cake|sandwich|kruvasan|kek|pasta|yes|lütfen|please)/i,
                nextNode: "payment",
                reply: () => `Cümle: Perfect. That will be 5 dollars. How would you like to pay: cash or card?\nTürkçesi: Harika. 5 dolar tuttu. Nasıl ödemek istersiniz: nakit mi kartla mı?`
              }
            ],
            fallback: "Cümle: Would you like any food? You can say 'No thanks' or 'A croissant, please'.\nTürkçesi: Yiyecek ister misiniz? 'No thanks' veya 'A croissant, please' diyebilirsin."
          },
          payment: {
            matchers: [
              {
                pattern: /(?:cash|card|credit card|nakit|kart|kredi kartı)/i,
                nextNode: "cafe_done",
                reply: () => `Cümle: Here is your order and receipt. Enjoy your drink!\nTürkçesi: İşte siparişiniz ve fişiniz. Afiyet olsun!\nNot: Sipariş senaryosunu başarıyla tamamladın!`
              }
            ],
            fallback: "Cümle: Cash or card?\nTürkçesi: Nakit mi kart mı?\nNot: 'Card, please' veya 'Cash' diyebilirsin."
          },
          cafe_done: {
            isEnd: true,
            botMessage: "Cümle: Have a wonderful day! See you next time.\nTürkçesi: Harika bir gün geçirin! Bir dahaki sefere görüşmek üzere."
          }
        }
      },
      ru: {
        initialNode: "order_drink",
        nodes: {
          order_drink: {
            botMessage: "Cümle: Здравствуйте! Что вы хотите заказать?\nOkunuş: Zdravstvuyte! Chto vy khotite zakazat'?\nTürkçesi: Merhaba! Ne sipariş etmek istersiniz?",
            matchers: [
              {
                pattern: /(?:кофе|чай|латте|капучино|воду|вода|сок|coffee|tea|kahve|çay)/i,
                nextNode: "ask_food",
                reply: () => `Cümle: Отлично! Хотите что-нибудь поесть: круассан или торт?\nOkunuş: Otlichno! Khotite chto-nibud' poyest': kruassan ili tort?\nTürkçesi: Harika! Yanında kruvasan veya pasta gibi bir şey ister misiniz?`
              }
            ],
            fallback: "Cümle: Что будете пить? Кофе или чай?\nOkunuş: Chto budete pit'? Kofe ili chay?\nTürkçesi: Ne içeceksiniz? Kahve mi çay mı?\nNot: 'Кофе, пожалуйста' (Kahve lütfen) diyebilirsin."
          },
          ask_food: {
            matchers: [
              {
                pattern: /(?:нет|спасибо|круассан|торт|бутерброд|да|no|yes|kruvasan|kek)/i,
                nextNode: "payment",
                reply: () => `Cümle: Хорошо. С вас 300 рублей. Оплата картой или наличными?\nOkunuş: Khorosho. S vas trista rubley. Oplata kartoy ili nalichnymi?\nTürkçesi: Tamamdır. 300 ruble. Ödeme kartla mı nakit mi?`
              }
            ],
            fallback: "Cümle: Хотите что-нибудь поесть? Скажите 'Нет, спасибо' или 'Круассан, пожалуйста'.\nOkunuş: Khotite chto-nibud' poyest'?\nTürkçesi: Yiyecek ister misiniz? 'Нет, спасибо' diyebilirsin."
          },
          payment: {
            matchers: [
              {
                pattern: /(?:карта|картой|наличные|наличными|card|cash|kart|nakit)/i,
                nextNode: "cafe_done",
                reply: () => `Cümle: Вот ваш заказ и чек. Приятного аппетита!\nOkunuş: Vot vash zakaz i chek. Priyatnogo appetita!\nTürkçesi: İşte siparişiniz ve fişiniz. Afiyet olsun!\nNot: Sipariş görevini başarıyla tamamladın!`
              }
            ],
            fallback: "Cümle: Картой или наличными?\nOkunuş: Kartoy ili nalichnymi?\nTürkçesi: Kartla mı nakitle mi?\nNot: 'Картой, пожалуйста' (Kartla lütfen) diyebilirsin."
          },
          cafe_done: {
            isEnd: true,
            botMessage: "Cümle: Хорошего дня! Ждём вас снова.\nOkunuş: Khoroshego dnya! Zhdyom vas snova.\nTürkçesi: İyi günler! Tekrar bekleriz."
          }
        }
      }
    }
  },
  {
    id: "ask_way",
    label: "Yol sor",
    desc: "Yol ve yön tarifi al",
    lang: {
      en: {
        initialNode: "ask_target",
        nodes: {
          ask_target: {
            botMessage: "Cümle: Excuse me, can I help you find somewhere?\nTürkçesi: Afedersiniz, bir yer bulmanıza yardımcı olabilir miyim?",
            matchers: [
              {
                pattern: /(?:station|museum|hotel|pharmacy|restaurant|park|airport|metro|istasyon|müze|otel|eczane|restoran|metro|where is|how can i get to)/i,
                nextNode: "give_direction",
                reply: () => `Cümle: Go straight ahead for two blocks, then turn left. It will be on your right.\nTürkçesi: İki blok dümdüz gidin, sonra sola dönün. Sağınızda kalacak.`
              }
            ],
            fallback: "Cümle: Where would you like to go? A museum, station, or hotel?\nTürkçesi: Nereye gitmek istersiniz? Müze mi, istasyon mu, otel mi?\nNot: 'Where is the station?' (İstasyon nerede?) şeklinde sorabilirsin."
          },
          give_direction: {
            matchers: [
              {
                pattern: /(?:thank|thanks|teşekkür|sağol|is it far|uzak mı|okay|tamam)/i,
                nextNode: "farewell",
                reply: () => `Cümle: You're very welcome! It's only a five-minute walk. Have a safe trip!\nTürkçesi: Rica ederim! Yürüyerek sadece beş dakika. İyi yolculuklar!\nNot: Yol sorma görevini başarıyla tamamladın!`
              }
            ],
            fallback: "Cümle: Is everything clear, or would you like me to repeat?\nTürkçesi: Her şey açık mı, yoksa tekrarlamamı ister misiniz?\nNot: 'Thank you' (Teşekkürler) diyebilirsin."
          },
          farewell: {
            isEnd: true,
            botMessage: "Cümle: Take care! Don't hesitate to ask if you get lost.\nTürkçesi: Kendine iyi bak! Kaybolursan sormaktan çekinme."
          }
        }
      },
      ru: {
        initialNode: "ask_target",
        nodes: {
          ask_target: {
            botMessage: "Cümle: Извините, вам помочь что-то найти?\nOkunuş: Izvinitye, vam pomoch' chto-to nayti?\nTürkçesi: Afedersiniz, bir yer bulmanıza yardımcı olayım mı?",
            matchers: [
              {
                pattern: /(?:вокзал|музей|отель|гостиница|аптека|ресторан|парк|метро|где|как пройти|istasyon|müze|otel|eczane)/i,
                nextNode: "give_direction",
                reply: () => `Cümle: Идите прямо, затем поверните налево. Это будет справа.\nOkunuş: Idite pryamo, zatem povernite nalevo. Eto budet sprava.\nTürkçesi: Dümdüz gidin, sonra sola dönün. Sağda olacak.`
              }
            ],
            fallback: "Cümle: Куда вы хотите пройти? Например, в метро или музей?\nOkunuş: Kuda vy khotite proyti?\nTürkçesi: Nereye gitmek istiyorsunuz? Örneğin metroya mı müzeye mi?\nNot: 'Где вокзал?' (İstasyon nerede?) diyebilirsin."
          },
          give_direction: {
            matchers: [
              {
                pattern: /(?:спасибо|благодарю|teşekkür|sağol|далеко|uzak mı|хорошо|tamam)/i,
                nextNode: "farewell",
                reply: () => `Cümle: Пожалуйста! Это всего 5 минут пешком. Счастливого пути!\nOkunuş: Pozhaluysta! Eto vsego pyat' minut peshkom. Schastlivogo puti!\nTürkçesi: Rica ederim! Yürüyerek sadece 5 dakika. İyi yolculuklar!\nNot: Yol sorma görevini başarıyla tamamladın!`
              }
            ],
            fallback: "Cümle: Всё понятно? Скажите 'Спасибо'.\nOkunuş: Vsyo ponyatno? Skazhite 'Spasibo'.\nTürkçesi: Her şey anlaşıldı mı? 'Спасибо' (Teşekkürler) diyebilirsin."
          },
          farewell: {
            isEnd: true,
            botMessage: "Cümle: Удачи вам в пути!\nOkunuş: Udachi vam v puti!\nTürkçesi: Yolunuz açık olsun!"
          }
        }
      }
    }
  }
];


/* Veri tabanlı senaryolar (content/<kod>-chat.json): desenler metin olarak gelir, burada RegExp'e ve yanıt fonksiyonlarına çevrilir.
   Yeni dil için senaryo eklemek kaynak kodu değiştirmeyi gerektirmez. */
for (const code in CHATDATA) {
  for (const sid in CHATDATA[code]) {
    const sc = CHAT_SCENARIOS.find(x => x.id === sid); if (!sc) continue;
    const src = CHATDATA[code][sid], nodes = {};
    for (const nid in src.nodes) {
      const n = src.nodes[nid];
      nodes[nid] = Object.assign({}, n, { matchers: (n.matchers || []).map(m => ({
        pattern: new RegExp(m.pattern, m.flags || "iu"), extract: m.extract, nextNode: m.nextNode,
        reply: typeof m.reply === "string" ? (vars => m.reply.replace(/\{(\w+)\}/g, (_, k) => vars[k] || "")) : m.reply
      })) });
    }
    sc.lang[code] = { initialNode: src.initialNode, nodes };
  }
}
"use strict";

/* ---------- Yerel Sohbet Motoru (Local Chat Engine) ---------- */

const LocalChatEngine = {
  scenario: null,
  currentNodeId: null,
  variables: {},
  turnCount: 0,
  lang: "en",

  // Senaryoyu başlat
  startScenario(scenarioId, lang) {
    this.lang = lang || S.lang || "en";
    const scen = CHAT_SCENARIOS.find(s => s.id === scenarioId);
    if (!scen || !scen.lang || !scen.lang[this.lang]) {
      this.scenario = null;
      this.currentNodeId = null;
      this.variables = {};
      return null;
    }
    this.scenario = scen;
    const scenLang = scen.lang[this.lang];
    this.currentNodeId = scenLang.initialNode;
    this.variables = {};
    this.turnCount = 0;

    const initialNode = scenLang.nodes[this.currentNodeId];
    return initialNode ? initialNode.botMessage : null;
  },

  // Senaryoyu sıfırla
  reset() {
    this.scenario = null;
    this.currentNodeId = null;
    this.variables = {};
    this.turnCount = 0;
  },

  // Kullanıcı mesajını işle ve yanıt üret
  processMessage(userText, lang) {
    this.lang = lang || S.lang || "en";
    const text = (userText || "").trim();

    // 1. İsteğe bağlı düzeltme kontrolü
    let correctionBlock = "";
    if (S.correctionEnabled !== false) {
      const fix = this.checkGrammar(text, this.lang);
      if (fix) {
        correctionBlock = `Düzeltme: ${fix.better}\nNeden: ${fix.why}\n`;
      }
    }

    // 2. Senaryo akışında mıyız?
    if (this.scenario && this.scenario.lang && this.scenario.lang[this.lang]) {
      const scenLang = this.scenario.lang[this.lang];
      const currentNode = scenLang.nodes[this.currentNodeId];

      if (currentNode) {
        // Matcher'ları test et
        let matched = false;
        let responseText = "";

        if (currentNode.matchers && Array.isArray(currentNode.matchers)) {
          for (const m of currentNode.matchers) {
            const match = text.match(m.pattern);
            if (match) {
              matched = true;
              if (m.extract && match[1]) {
                this.variables[m.extract] = match[1].trim();
              }
              this.turnCount++;
              this.currentNodeId = m.nextNode;

              if (typeof m.reply === "function") {
                responseText = m.reply(this.variables);
              } else if (typeof m.reply === "string") {
                responseText = m.reply;
              }
              break;
            }
          }
        }

        if (matched) {
          // Sonraki düğümün son düğüm olup olmadığını kontrol et
          const nextNode = scenLang.nodes[this.currentNodeId];
          if (nextNode && nextNode.isEnd && nextNode.botMessage) {
            responseText += "\n" + nextNode.botMessage;
            this.reset();
          }
          return correctionBlock ? correctionBlock + responseText : responseText;
        }

        // Eşleşmediyse fallback mesajı ver (yeniden ifade etmesini iste)
        const fallbackMsg = currentNode.fallback || (
          this.lang === "ru"
            ? "Cümle: Я не совсем поняла. Пожалуйста, напиши другими словами.\nOkunuş: Ya ne sovsem ponyala. Pozhaluysta, napishi drugimi slovami.\nTürkçesi: Tam anlayamadım. Lütfen farklı kelimelerle ifade eder misin?"
            : "Cümle: I didn't quite understand that. Could you please rephrase it?\nTürkçesi: Bunu tam anlayamadım. Lütfen farklı bir şekilde yeniden ifade eder misin?"
        );
        return correctionBlock ? correctionBlock + fallbackMsg : fallbackMsg;
      }
    }

    // 3. Serbest sohbet modu (Senaryo seçilmemişken)
    const freeResponse = this.handleFreeChat(text, this.lang);
    return correctionBlock ? correctionBlock + freeResponse : freeResponse;
  },

  // Serbest sohbet işleyici
  handleFreeChat(text, lang) {
    if (lang !== "en" && lang !== "ru") {
      const L = LANGUAGES[lang];
      return (L && L.freeChatFallback) || "Not: Bu dil için yerel serbest sohbet içeriği henüz eklenmedi. Konuşmak için sohbet konularından birini seçebilir, dersleri kullanabilir ya da Premium AI ile konuşabilirsin.";
    }
    const t = text.toLowerCase();
    const isEn = lang === "en";

    // Selamlaşma
    if (/^(hi|hello|hey|merhaba|selam|greetings)/i.test(t) || /^(привет|здравствуйте|добрый день)/i.test(t)) {
      if (isEn) {
        return "Cümle: Hello! How can I help you practice English today?\nTürkçesi: Merhaba! Bugün İngilizce pratiğinde sana nasıl yardımcı olabilirim?\nNot: Yukarıdaki konulardan birini seçerek pratik yapabilirsin.";
      }
      return "Cümle: Привет! Как твои дела сегодня?\nOkunuş: Privet! Kak tvoi dela segodnya?\nTürkçesi: Selam! Bugün nasılsın?\nNot: Yukarıdaki senaryolardan birini seçerek konuşma pratiği yapabilirsin.";
    }

    // Nasılsın
    if (/(how are you|how's it going|nasılsın|how do you do)/i.test(t) || /(как дела|как ты)/i.test(t)) {
      if (isEn) {
        return "Cümle: I'm doing great, thank you! How are you feeling today?\nTürkçesi: Çok iyiyim, teşekkür ederim! Sen bugün nasıl hissediyorsun?";
      }
      return "Cümle: У меня всё отлично, спасибо! А у тебя?\nOkunuş: U menya vsyo otlichno, spasibo! A u tebya?\nTürkçesi: Bende her şey yolunda, teşekkürler! Ya sende?";
    }

    // Teşekkür
    if (/(thank you|thanks|teşekkür|sağol)/i.test(t) || /(спасибо|благодарю)/i.test(t)) {
      if (isEn) {
        return "Cümle: You're very welcome! Keep up the great work.\nTürkçesi: Rica ederim! Harika çalışmaya devam et.";
      }
      return "Cümle: Пожалуйста! Ты отлично справляешься.\nOkunuş: Pozhaluysta! Ty otlichno spravlyayesh'sya.\nTürkçesi: Rica ederim! Çok iyi gidiyorsun.";
    }

    // Ne yapabilirsin / yardım
    if (/(help|yardım|ne yapabilirsin|what can you do)/i.test(t) || /(помощь|что ты умеешь)/i.test(t)) {
      if (isEn) {
        return "Cümle: I can help you practice English conversations! Choose a scenario above like 'Kendini tanıt' or 'Kafede sipariş'.\nTürkçesi: İngilizce sohbet pratiği yapmana yardımcı olabilirim! Yukarıdan 'Kendini tanıt' veya 'Kafede sipariş' gibi bir konu seçebilirsin.";
      }
      return "Cümle: Я помогу тебе практиковать русский язык! Выбери одну из тем выше.\nOkunuş: Ya pomogu tebe praktirovat' russkiy yazyk! Vyberi odnu iz tem vyshe.\nTürkçesi: Rusça pratik yapmana yardımcı olurum! Yukarıdaki konulardan birini seçebilirsin.";
    }

    // Standart fallback
    if (isEn) {
      return "Cümle: That's interesting! Let's practice with a scenario. Pick one from the chips above!\nTürkçesi: Bu ilginç! Hadi bir senaryoyla pratik yapalım. Yukarıdaki etiketlerden birini seçebilirsin!";
    }
    return "Cümle: Интересно! Давай потренируемся на одной из тем выше.\nOkunuş: Interesno! Davay potreniruyemsya na odnoy iz tem vyshe.\nTürkçesi: İlginç! Yukarıdaki konulardan birini seçip pratik yapalım.";
  },

  // Basit dilbilgisi düzeltme motoru (Correction Engine)
  checkGrammar(text, lang) {
    if (!text || typeof text !== "string") return null;
    const clean = text.trim();

    if (lang === "en") {
      // 1. I is -> I am
      if (/\bi\s+is\b/i.test(clean)) {
        return {
          better: clean.replace(/\bi\s+is\b/gi, "I am"),
          why: "'I' öznesi ile 'is' değil 'am' kullanılır."
        };
      }
      // 2. You is -> You are / They is -> They are
      if (/\b(you|they|we)\s+is\b/i.test(clean)) {
        return {
          better: clean.replace(/\b(you|they|we)\s+is\b/gi, "$1 are"),
          why: "Çoğul ve 2. tekil öznelerle 'is' yerine 'are' kullanılır."
        };
      }
      // 3. He are / She are / It are -> is
      if (/\b(he|she|it)\s+are\b/i.test(clean)) {
        return {
          better: clean.replace(/\b(he|she|it)\s+are\b/gi, "$1 is"),
          why: "3. tekil şahıslarla (he/she/it) 'are' değil 'is' kullanılır."
        };
      }
      // 4. I has -> I have
      if (/\bi\s+has\b/i.test(clean)) {
        return {
          better: clean.replace(/\bi\s+has\b/gi, "I have"),
          why: "'I' öznesi ile 'has' değil 'have' kullanılır."
        };
      }
      // 5. He have / She have -> has
      if (/\b(he|she|it)\s+have\b/i.test(clean)) {
        return {
          better: clean.replace(/\b(he|she|it)\s+have\b/gi, "$1 has"),
          why: "'he/she/it' ile 'have' yerine 'has' kullanılır."
        };
      }
      // 6. I am agree -> I agree
      if (/\bi\s+am\s+agree\b/i.test(clean)) {
        return {
          better: clean.replace(/\bi\s+am\s+agree\b/gi, "I agree"),
          why: "'Agree' bir fiildir; 'I am agree' yerine doğrudan 'I agree' denir."
        };
      }
    } else if (lang === "ru") {
      // Rusça temel düzeltmeler
      // 1. Я есть -> Я ...
      if (/(?<!\p{L})я\s+есть(?!\p{L})/iu.test(clean)) {
        return {
          better: clean.replace(/(?<!\p{L})я\s+есть\s*/giu, "Я "),
          why: "Rusçada şimdiki zamanda 'есть' (olmak) fiili genellikle kullanılmaz."
        };
      }
      // 2. Меня зовут есть
      if (/(?<!\p{L})меня\s+зовут\s+есть(?!\p{L})/iu.test(clean)) {
        return {
          better: clean.replace(/(?<!\p{L})меня\s+зовут\s+есть\s*/giu, "Меня зовут "),
          why: "'Меня зовут' ifadesinden sonra doğrudan isim gelir, 'есть' kullanılmaz."
        };
      }
    }

    return null;
  }
};

/* ---------- ChatProvider Soyutlaması ---------- */
const ChatProvider = {
  currentProvider: "local", // yalnızca "local": Premium AI için bkz. src/core/premium.js

  async sendMessage(userText, options = {}) {
    const lang = options.lang || S.lang || "en";

    // Bu sağlayıcı YALNIZCA yereldir (ücretsiz, sınırsız, ağ çağrısı yok). Premium AI ayrı yoldan (premAI) gider.
    // Varsayılan: Yerel JS Sohbet Motoru
    return new Promise(resolve => {
      // Doğal bir sohbet hissi için kısa bir gecikme (300ms)
      setTimeout(() => {
        const response = LocalChatEngine.processMessage(userText, lang);
        resolve(response);
      }, 300);
    });
  },

  startScenario(scenarioId, lang) {
    return LocalChatEngine.startScenario(scenarioId, lang);
  },

  reset() {
    LocalChatEngine.reset();
  }
};
/* ---------- sekmeler ---------- */
const TABS = [
  { id: "path", key: "tabs.path", icon: "path", defaultLabel: "Öğren" },
  { id: "ai", key: "tabs.chat", icon: "chat", defaultLabel: "AI Sohbet" },
  { id: "friends", key: "tabs.friends", icon: "friends", defaultLabel: "Arkadaşlar" },
  { id: "leaderboard", key: "tabs.leaderboard", icon: "trophy", defaultLabel: "Rekabet" },
  { id: "profile", key: "tabs.profile", icon: "user", defaultLabel: "Profil" }
];

function updateSocialTabsBadge() {
  const badgeEl = $("#friendsTabBadge");
  if (badgeEl) badgeEl.hidden = true;
}

function renderTabs() {
  const nav = $("#tabs"); if (!nav) return; nav.replaceChildren();
  for (const item of TABS) {
    let label = item.defaultLabel;
    try { if (typeof I18N !== "undefined" && I18N.t) { const v = I18N.t(item.key); if (v && v !== item.key) label = v; } } catch (e) {}
    const isFriends = item.id === "friends";
    const pill = h("span", { class: "pill-i", style: "position:relative" },
      ico(item.icon, 20),
      isFriends ? h("span", { class: "tab-badge", id: "friendsTabBadge", hidden: true }) : null
    );
    const lbl = h("span", { class: "tab-l" }, label);
    nav.append(h("button", {
      class: "tab " + (item.cls || ""),
      type: "button",
      role: "tab",
      "aria-selected": String(V.tab === item.id),
      onclick: () => go(item.id)
    }, pill, lbl));
  }
  updateSocialTabsBadge();
}

const main = $("#main");
function go(tab) {
  if (tab !== "ai" && typeof AI !== "undefined" && AI.listening && recog) { try { recog.stop(); } catch (e) {} }
  if (tab !== "profile") V.nb = false;
  V.tab = tab; renderTabs(); renderTab(); main.scrollTop = 0;
}

function renderTab() {
  main.classList.toggle("flex", V.tab === "ai");
  const renderers = {
    path: renderPath,
    friends: renderFriends,
    leaderboard: renderLeaderboard,
    ai: renderAI,
    profile: renderProfile
  };
  if (renderers[V.tab]) {
    renderers[V.tab]();
  } else {
    renderPath();
  }
}
"use strict";

/* ---------- Cümle Cümle — Giriş, Kayıt ve Şifre Sıfırlama Arayüzü (Auth Views) ---------- */

let authEl = null;
const AV = {
  mode: "signin", // "signin" | "signup" | "forgot"
  busy: false,
  error: "",
  success: "",
  rememberMe: true,
  showPass: false,
  showConfirmPass: false,
  fullName: "",
  email: "",
  termsAccepted: false
};

function getAuthOverlay() {
  if (!authEl) {
    authEl = $("#authOverlay");
    if (!authEl) {
      authEl = h("div", { class: "auth-ov", id: "authOverlay" });
      const appEl = $("#app") || document.body;
      appEl.prepend(authEl);
    }
  }
  return authEl;
}

function showAuthScreen(mode) {
  if (mode) AV.mode = mode;
  AV.error = "";
  AV.success = "";
  AV.busy = false;

  const ov = getAuthOverlay();
  ov.hidden = false;
  ov.classList.remove("fade-out");
  ov.classList.add("fade-in");

  // Ana uygulama düzenini gizle (Giriş yapılmadan erişilemez!)
  const topBar = $(".top");
  const mainEl = $("#main");
  const tabsNav = $("#tabs");
  if (topBar) topBar.hidden = true;
  if (mainEl) mainEl.hidden = true;
  if (tabsNav) tabsNav.hidden = true;

  renderAuthView();
}

function hideAuthScreen() {
  const ov = getAuthOverlay();
  ov.classList.remove("fade-in");
  ov.classList.add("fade-out");
  ov.hidden = true;
  ov.replaceChildren();

  // Ana uygulama düzenini görünür yap
  const topBar = $(".top");
  const mainEl = $("#main");
  const tabsNav = $("#tabs");
  if (topBar) topBar.hidden = false;
  if (mainEl) mainEl.hidden = false;
  if (tabsNav) tabsNav.hidden = false;

  if (typeof updateChips === "function") updateChips();
  if (typeof renderLangSeg === "function") renderLangSeg();
  if (typeof renderTabs === "function") renderTabs();
  if (typeof renderTab === "function") renderTab();
}

function showTermsModal() {
  const m = h("div", { class: "modal-backdrop", style: "position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;" },
    h("div", { class: "card", style: "max-width:520px;max-height:80vh;overflow-y:auto;background:var(--bg);padding:24px;border-radius:16px;text-align:left;" },
      h("h3", { text: "Gizlilik Politikası ve Kullanım Koşulları (Taslak)" }),
      h("p", { style: "color:var(--bad);font-size:12px;font-weight:700;margin:8px 0;", text: "ÖNEMLİ: Bu metin bir taslaktır. Canlıya çıkış öncesi hukuk uzmanı/avukat tarafından incelenmelidir." }),
      h("div", { style: "font-size:13px;line-height:1.6;color:var(--muted);margin:12px 0;" },
        h("p", { text: "1. Kişisel Veriler: Kayıt olurken sağladığınız ad, soyad ve e-posta adresi kimlik doğrulama için saklanır." }),
        h("p", { text: "2. Mesajlaşma Güvenliği: Arkadaşlar arası mesajlar sunucuda düz metin saklanır; uçtan uca şifrelenmez. Hassas kişisel bilgilerinizi mesajlaşmada paylaşmayınız." }),
        h("p", { text: "3. Öğrenme ve Rekabet: Dersler ve haftalık lig XP puanları hile koruması amacıyla sunucuda denetlenir." }),
        h("p", { text: "4. Hesap Silme: Profil sekmesinden istediğiniz zaman hesabınızı ve tüm verilerinizi kalıcı olarak silebilirsiniz." })
      ),
      h("button", { class: "btn sm", style: "margin-top:12px;width:100%", text: "Kapat", onclick: () => m.remove() })
    )
  );
  document.body.append(m);
}

function renderAuthView() {
  const ov = getAuthOverlay();
  if (ov.hidden) return;

  const isSignup = AV.mode === "signup";
  const isForgot = AV.mode === "forgot";

  // Şifre göster/gizle ikonu
  const eyeIcon = (show) => {
    return show
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
  };

  // Form elemanları
  let nameInput = null;
  let confirmPassInput = null;

  if (isSignup) {
    nameInput = h("input", {
      class: "auth-input",
      type: "text",
      autocomplete: "name",
      placeholder: "Ad Soyad (Örn: Ali Efe Kılıç)",
      "aria-label": "Ad Soyad",
      required: true,
      value: AV.fullName || "",
      disabled: AV.busy,
      oninput: e => { AV.fullName = e.target.value; }
    });
  }

  const emailInput = h("input", {
    class: "auth-input",
    type: "email",
    autocomplete: "email",
    placeholder: "E-posta Adresi",
    "aria-label": "E-posta Adresi",
    required: true,
    value: AV.email || "",
    disabled: AV.busy,
    oninput: e => { AV.email = e.target.value; }
  });

  let passInput = null;
  let passWrap = null;
  if (!isForgot) {
    passInput = h("input", {
      class: "auth-input",
      type: AV.showPass ? "text" : "password",
      autocomplete: isSignup ? "new-password" : "current-password",
      placeholder: isSignup ? "Şifre (En az 8 karakter, harf ve rakam)" : "Şifre",
      "aria-label": "Şifre",
      required: true,
      disabled: AV.busy
    });

    const passEyeBtn = h("button", {
      class: "auth-eye-btn",
      type: "button",
      "aria-label": AV.showPass ? "Şifreyi gizle" : "Şifreyi göster",
      onclick: () => {
        AV.showPass = !AV.showPass;
        passInput.type = AV.showPass ? "text" : "password";
        passEyeBtn.innerHTML = eyeIcon(AV.showPass);
      }
    });
    passEyeBtn.innerHTML = eyeIcon(AV.showPass);
    passWrap = h("div", { class: "auth-input-wrap" }, passInput, passEyeBtn);
  }

  let confirmWrap = null;
  if (isSignup) {
    confirmPassInput = h("input", {
      class: "auth-input",
      type: AV.showConfirmPass ? "text" : "password",
      autocomplete: "new-password",
      placeholder: "Şifre Tekrar",
      "aria-label": "Şifre Tekrar",
      required: true,
      disabled: AV.busy
    });

    const confirmEyeBtn = h("button", {
      class: "auth-eye-btn",
      type: "button",
      "aria-label": AV.showConfirmPass ? "Şifreyi gizle" : "Şifreyi göster",
      onclick: () => {
        AV.showConfirmPass = !AV.showConfirmPass;
        confirmPassInput.type = AV.showConfirmPass ? "text" : "password";
        confirmEyeBtn.innerHTML = eyeIcon(AV.showConfirmPass);
      }
    });
    confirmEyeBtn.innerHTML = eyeIcon(AV.showConfirmPass);
    confirmWrap = h("div", { class: "auth-input-wrap" }, confirmPassInput, confirmEyeBtn);
  }

  // Zorunlu Gizlilik ve Koşullar Onay Kutusu (Kayıt ekranında)
  let termsRow = null;
  if (isSignup) {
    const termsCheckbox = h("input", {
      type: "checkbox",
      id: "authTermsCheck",
      checked: AV.termsAccepted,
      disabled: AV.busy,
      onchange: e => { AV.termsAccepted = e.target.checked; }
    });
    termsRow = h("div", { class: "auth-rem-row", style: "text-align:left;font-size:12px;margin:8px 0" },
      h("label", { class: "auth-checkbox-label", for: "authTermsCheck", style: "display:flex;align-items:flex-start;gap:8px;cursor:pointer" },
        termsCheckbox,
        h("span", {},
          h("a", {
            href: "#",
            style: "color:var(--accent);text-decoration:underline",
            onclick: e => { e.preventDefault(); showTermsModal(); }
          }, "Gizlilik Politikası ve Kullanım Koşulları'nı"),
          " okudum ve kabul ediyorum."
        )
      )
    );
  }

  // Beni Hatırla ve Şifremi Unuttum (Giriş ekranında)
  let loginExtraRow = null;
  if (!isSignup && !isForgot) {
    const rememberCheckbox = h("input", {
      type: "checkbox",
      id: "authRememberMe",
      checked: AV.rememberMe,
      disabled: AV.busy,
      onchange: e => { AV.rememberMe = e.target.checked; }
    });
    const forgotBtn = h("button", {
      type: "button",
      class: "linkbtn",
      style: "font-size:12px;color:var(--accent);padding:0;",
      onclick: () => {
        AV.mode = "forgot";
        AV.error = "";
        AV.success = "";
        renderAuthView();
      }
    }, "Şifremi unuttum");

    loginExtraRow = h("div", { class: "auth-rem-row", style: "display:flex;justify-content:space-between;align-items:center;margin:6px 0;" },
      h("label", { class: "auth-checkbox-label", for: "authRememberMe", style: "display:flex;align-items:center;gap:6px;cursor:pointer" },
        rememberCheckbox,
        h("span", { text: "Beni Hatırla" })
      ),
      forgotBtn
    );
  }

  // Hata Mesajı Alanı
  const errBox = AV.error
    ? h("div", { class: "auth-err-banner", role: "alert" },
        h("span", { class: "auth-err-icon" }, "⚠️"),
        h("span", { class: "auth-err-text", text: AV.error })
      )
    : null;

  // Başarı Mesajı Alanı (Şifre sıfırlama vb.)
  const successBox = AV.success
    ? h("div", { class: "auth-success-banner", role: "status", style: "background:rgba(88,204,2,0.15);border:1px solid #58cc02;color:#58cc02;padding:12px;border-radius:10px;font-size:13px;margin:8px 0;text-align:left;" },
        h("span", { style: "font-weight:700;margin-right:6px;" }, "✓"),
        h("span", { text: AV.success })
      )
    : null;

  // Submit butonu
  let submitBtnText = isSignup ? "Hesap Oluştur" : isForgot ? "Sıfırlama Bağlantısı Gönder" : "Giriş Yap";
  if (AV.busy) {
    submitBtnText = isSignup ? "Hesap Oluşturuluyor…" : isForgot ? "Gönderiliyor…" : "Giriş Yapılıyor…";
  }

  const submitBtn = h("button", {
    class: "btn auth-submit-btn",
    type: "submit",
    disabled: AV.busy
  }, AV.busy ? h("span", { class: "auth-spinner" }) : null, h("span", { text: submitBtnText }));

  // Mod Değiştirme Linki
  let switchRow = null;
  if (isForgot) {
    switchRow = h("div", { class: "auth-switch-row", style: "margin-top:12px;" },
      h("button", {
        class: "linkbtn auth-switch-link",
        type: "button",
        disabled: AV.busy,
        onclick: () => {
          AV.mode = "signin";
          AV.error = "";
          AV.success = "";
          renderAuthView();
        }
      }, h("b", { text: "‹ Giriş Ekranına Dön" }))
    );
  } else if (isSignup) {
    switchRow = h("div", { class: "auth-switch-row" },
      h("span", { class: "muted", text: "Zaten bir hesabın var mı? " }),
      h("button", {
        class: "linkbtn auth-switch-link",
        type: "button",
        disabled: AV.busy,
        onclick: () => {
          AV.mode = "signin";
          AV.error = "";
          AV.success = "";
          renderAuthView();
        }
      }, h("b", { text: "Giriş Yap" }))
    );
  } else {
    switchRow = h("div", { class: "auth-switch-row" },
      h("span", { class: "muted", text: "Henüz bir hesabın yok mu? " }),
      h("button", {
        class: "linkbtn auth-switch-link",
        type: "button",
        disabled: AV.busy,
        onclick: () => {
          AV.mode = "signup";
          AV.error = "";
          AV.success = "";
          renderAuthView();
        }
      }, h("b", { text: "Yeni Hesap Oluştur" }))
    );
  }

  // Form submit işlemi
  const form = h("form", { class: "auth-form", novalidate: true },
    isSignup ? nameInput : null,
    emailInput,
    passWrap,
    isSignup ? confirmWrap : null,
    termsRow,
    loginExtraRow,
    errBox,
    successBox,
    submitBtn,
    switchRow
  );

  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    AV.error = "";
    AV.success = "";

    const emailVal = emailInput.value.trim();
    AV.email = emailVal;

    // A) Şifremi Unuttum Akışı
    if (isForgot) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        AV.error = AUTH_ERR_MESSAGES.INVALID_EMAIL;
        renderAuthView();
        return;
      }
      AV.busy = true;
      renderAuthView();
      try {
        await authResetPassword(emailVal);
      } catch (_) {
        // Güvenlik kuralı: Kullanıcı var mı yok mu belli etmeyen nötr mesaj!
      } finally {
        AV.busy = false;
        AV.success = "Bu e-posta adresi sistemde kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Lütfen gelen kutunuzu (ve spam klasörünü) kontrol edin.";
        renderAuthView();
      }
      return;
    }

    const passVal = passInput ? passInput.value : "";

    // B) Kayıt Akışı
    if (isSignup) {
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const confirmVal = confirmPassInput ? confirmPassInput.value : "";
      AV.fullName = nameVal;

      if (!AV.termsAccepted) {
        AV.error = AUTH_ERR_MESSAGES.TERMS_REQUIRED;
        renderAuthView();
        return;
      }
      if (nameVal.length < 2) {
        AV.error = AUTH_ERR_MESSAGES.NAME_REQUIRED;
        renderAuthView();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        AV.error = AUTH_ERR_MESSAGES.INVALID_EMAIL;
        renderAuthView();
        return;
      }

      // Şifre gücü kontrolleri
      if (passVal.length < 8) {
        AV.error = AUTH_ERR_MESSAGES.PASSWORD_TOO_SHORT;
        renderAuthView();
        return;
      }
      if (!/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(passVal) || !/[0-9]/.test(passVal)) {
        AV.error = AUTH_ERR_MESSAGES.PASSWORD_NEEDS_LETTER_AND_NUMBER;
        renderAuthView();
        return;
      }
      const commons = new Set(["123456", "password", "12345678", "123456789", "qwerty", "111111", "123123"]);
      if (commons.has(passVal.toLowerCase())) {
        AV.error = AUTH_ERR_MESSAGES.PASSWORD_TOO_COMMON;
        renderAuthView();
        return;
      }
      if (passVal !== confirmVal) {
        AV.error = AUTH_ERR_MESSAGES.PASSWORDS_DONT_MATCH;
        renderAuthView();
        return;
      }

      AV.busy = true;
      renderAuthView();

      try {
        await authSignUp({ fullName: nameVal, email: emailVal, password: passVal, termsAccepted: true });
        if (typeof toast === "function") toast("Hesabınız oluşturuldu. Doğrulama bağlantısı e-postanıza iletildi.");
        hideAuthScreen();
      } catch (err) {
        AV.busy = false;
        AV.error = AUTH_ERR_MESSAGES[err.code] || (err.message && AUTH_ERR_MESSAGES[err.message]) || "Kayıt işlemi başarısız oldu. Lütfen tekrar deneyin.";
        renderAuthView();
      }
      return;
    }

    // C) Giriş Akışı
    if (!emailVal) {
      AV.error = AUTH_ERR_MESSAGES.EMAIL_REQUIRED;
      renderAuthView();
      return;
    }
    if (!passVal) {
      AV.error = AUTH_ERR_MESSAGES.PASSWORD_REQUIRED;
      renderAuthView();
      return;
    }

    AV.busy = true;
    renderAuthView();

    try {
      await authSignIn({ email: emailVal, password: passVal, rememberMe: AV.rememberMe });
      if (typeof toast === "function") toast("Giriş yapıldı. Hoş geldiniz!");
      hideAuthScreen();
    } catch (err) {
      AV.busy = false;
      AV.error = AUTH_ERR_MESSAGES[err.code] || (err.message && AUTH_ERR_MESSAGES[err.message]) || "Giriş yapılamadı. E-posta veya şifrenizi kontrol edin.";
      // Hatalı girişte e-posta silinmez (AV.email korunur), sadece şifre sıfırlanır
      renderAuthView();
    }
  });

  let titleText = isForgot ? "Şifre Sıfırlama" : isSignup ? "Yeni Hesap Oluştur" : "Cümle Cümle'ye Giriş Yap";
  let subText = isForgot ? "Kayıtlı e-posta adresine güvenli şifre sıfırlama bağlantısı göndereceğiz." : isSignup ? "Dil öğrenme yolculuğuna başlamak için kaydol." : "Kaldığın yerden derslerine ve seriye devam et.";

  const card = h("div", { class: "auth-card" },
    h("div", { class: "auth-brand" },
      h("div", { class: "auth-logo-badge" }, ico("sparkle", 32, 2)),
      h("h1", { class: "auth-title", text: titleText }),
      h("p", { class: "auth-sub", text: subText })
    ),
    form
  );

  ov.replaceChildren(card);
}

if (typeof globalThis !== "undefined") {
  globalThis.showAuthScreen = showAuthScreen;
  globalThis.hideAuthScreen = hideAuthScreen;
  globalThis.showTermsModal = showTermsModal;
}
"use strict";

/* ---------- Premium sayfası ve ders sonrası tanıtım ---------- */
const premEl = $("#premium");
const PV = { open: false, plan: "monthly", authMode: "signin", msg: "", from: "", pending: false };

const FEATURES = [
  ["Sınırsız Çevrimdışı Mod", "İnternet bağlantın olmasa bile tüm dersleri, egzersizleri ve okuma metinlerini kesintisiz çalış."],
  ["Gerçek yapay zekâ ile sohbet", "Her yanıt o an üretilir; hazır cevap değildir. Doğal, bağlama uygun ve öğretici."],
  ["Seviyene ve dersine göre", "Öğrendiğin dili, A1–C2 seviyeni, konuştuğun senaryoyu ve yeni öğrendiğin cümleleri bilir."],
  ["İsteğe bağlı düzeltme", "Hatanı sohbeti bozmadan düzeltir. İstediğin zaman kapatabilirsin."],
  ["Konuşma görevleri", "Rol yapma sahneleri ve puanlı değerlendirme: dilbilgisi, kelime, akıcılık."]
];
const FREE_NOTE = "Yerel sohbet, dersler, egzersizler ve kelime çalışması ücretsiz ve sınırsız kalır.";

function premPlanInfo(id) {
  const p = PREM.plans && PREM.plans.plans && PREM.plans.plans.find(x => x.id === id);
  if (p) return p;
  // Sunucudan alınamadıysa yalnızca iş kuralındaki sabitler gösterilir; yıllık fiyat uydurulmaz.
  return id === "monthly" ? { id, title: "Aylık Premium", priceLabel: "99,90 TL", priceUnit: "ay", quota: 1000, purchasable: false } : { id, title: "Yıllık Premium", priceLabel: "999 TL", priceUnit: "yıl", quota: 1500, purchasable: true };
}
const premQuotaLine = id => id === "monthly" ? "Her abonelik döneminde 1.000 AI mesajı" : "Her abonelik ayında 1.500 AI mesajı";

function openPremium(from) {
  PV.open = true; PV.from = from || ""; PV.msg = "";
  premEl.hidden = false; premEl.classList.remove("out");
  premEl.classList.add("in");
  renderPremium();
  premLoadPlans().then(() => { if (PV.open) renderPremium(); });
  if (premSignedIn()) premRefreshStatus();
  const f = premEl.querySelector("[data-focus]"); if (f) f.focus({ preventScroll: true });
}
function closePremium() {
  if (!PV.open) return;
  PV.open = false;
  const done = () => { premEl.hidden = true; premEl.classList.remove("in", "out"); premEl.replaceChildren(); };
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); return; }
  premEl.classList.add("out"); setTimeout(done, 200);
}

function premStatusCard() {
  const st = PREM.status; if (!st || !st.premium) return null;
  const pct = st.limit ? Math.min(100, st.used / st.limit * 100) : 0;
  return h("section", { class: "card pstatus" },
    h("div", { class: "kicker", text: "Aboneliğin" }),
    h("b", { class: "pst-t", text: premPlanInfo(st.plan).title }),
    h("div", { class: "pst-n" }, h("span", { class: "pst-big", text: String(st.remaining) }), h("span", { class: "muted", text: " / " + st.limit + " AI mesajı kaldı" })),
    h("div", { class: "bar" }, h("i", { style: "width:" + pct + "%" })),
    h("div", { class: "pst-row muted" }, h("span", {}, "Haklar yenilenir: ", h("b", { text: fmtDate(st.nextResetAt) })), h("span", {}, "Üyelik bitişi: ", h("b", { text: fmtDate(st.subscriptionEndsAt) }))),
    st.cancelAtPeriodEnd ? h("p", { class: "pst-warn", text: "Abonelik iptal edildi; dönem sonuna kadar kullanabilirsin." }) : null,
    st.remaining === 0 ? h("p", { class: "pst-warn", text: "Bu dönemki hakların bitti. Yerel sohbet ve dersler açık; AI hakların " + fmtDate(st.nextResetAt) + " tarihinde yenilenir." }) : null);
}

function premAuthBlock() {
  const user = (typeof AUTH !== "undefined" && AUTH.user) ? AUTH.user : null;
  if (user) {
    return h("div", { class: "pacct" }, h("span", { class: "muted", text: "Bağlı hesap: " + (user.displayName ? user.displayName + " (" + user.email + ")" : user.email) }));
  }
  return null;
}

function premBuyBlock() {
  if (premActive()) return null;
  const info = premPlanInfo(PV.plan), plans = PREM.plans;
  let label = "Premium'a geç", disabled = false, note = "";
  if (!PREM.cfg || !premConfigured()) { label = "Premium henüz etkin değil"; disabled = true; }
  else if (!premSignedIn()) { label = "Önce giriş yap"; disabled = true; note = "Satın almak için yukarıdan giriş yapmalısın."; }
  else if (!plans) { label = "Bilgiler yükleniyor…"; disabled = true; }
  else if (!plans.paymentsConfigured) { label = "Ödeme sistemi henüz etkin değil"; disabled = true; note = "Ödeme altyapısı bağlanana kadar Premium satın alınamaz. Ücretsiz özelliklerin etkilenmez."; }
  else if (!info.purchasable) { label = "Bu plan için fiyat yakında"; disabled = true; }
  else label = info.title + " — " + info.priceLabel + " / " + info.priceUnit + " · Satın al";
  const btn = h("button", {
    class: "btn pbuy", type: "button", text: PV.pending ? "Ödeme sayfası açılıyor…" : label, disabled: disabled || PV.pending, onclick: async () => {
      PV.pending = true; renderPremium();
      try { await premCheckout(PV.plan); PV.msg = "Ödeme sayfası tarayıcında açıldı. Ödemeyi tamamlayınca aşağıdan durumu yenile."; }
      catch (e) { PV.msg = premErr(e); }
      PV.pending = false; if (PV.open) renderPremium();
    }
  });
  return h("div", {}, btn, note ? h("p", { class: "muted pnote", text: note }) : null,
    premSignedIn() && plans && plans.paymentsConfigured ? h("button", { class: "linkbtn", type: "button", text: "Ödemeyi yaptım, durumu yenile", onclick: async () => { await premRefreshStatus(); PV.msg = premActive() ? "Premium etkinleştirildi." : "Henüz bir ödeme görünmüyor. Birkaç saniye sonra tekrar dene."; renderPremium(); } }) : null);
}

function renderPremium() {
  if (!PV.open) return;
  const prev = premEl.querySelector(".prem-body"), top = prev ? prev.scrollTop : 0;
  const active = premActive();
  const planCard = id => {
    const p = premPlanInfo(id), sel = PV.plan === id;
    return h("button", { class: "plan" + (sel ? " sel" : ""), type: "button", role: "radio", "aria-checked": String(sel), onclick: () => { PV.plan = id; renderPremium(); } },
      h("span", { class: "plan-radio", "aria-hidden": "true" }),
      h("span", { class: "plan-main" },
        h("b", { text: p.title }),
        h("span", { class: "plan-price" }, p.priceLabel ? h("b", { text: p.priceLabel }) : h("b", { class: "soon", text: "Fiyat yakında" }), p.priceLabel ? " / " + p.priceUnit : ""),
        h("small", { text: premQuotaLine(id) })),
      id === "yearly" ? h("em", { class: "plan-tag", text: "Aylık yenilenen 1.500 hak" }) : null);
  };
  const body = h("div", { class: "prem-body" },
    h("section", { class: "phero" },
      h("span", { class: "pstar" }, ico("sparkle", 30, 1.8)),
      h("h1", {}, "Yapay zekâ ile ", h("em", { text: "konuş," }), h("br"), "akıcı ol."),
      h("p", { text: "Öğrendiğin dilde gerçek bir yapay zekâ ile konuş. Seviyene, dersine ve hatalarına göre yanıt verir." })),
    PREM.error ? h("div", { class: "hint", text: PREM.error }) : null,
    premStatusCard(),
    premAuthBlock(),
    active ? null : h("div", { class: "plans", role: "radiogroup", "aria-label": "Plan seç" }, planCard("monthly"), planCard("yearly")),
    premBuyBlock(),
    h("ul", { class: "pfeats" }, FEATURES.map((f, i) => h("li", { class: "pfeat", style: "--i:" + i }, h("span", { class: "pf-i" }, ico("check", 16, 2.4)), h("div", {}, h("b", { text: f[0] }), h("small", { text: f[1] }))))),
    h("p", { class: "pfree", text: FREE_NOTE }),
    PV.msg ? h("div", { class: "pmsg", role: "status", text: PV.msg }) : null,
    h("p", { class: "pfine", text: "Yalnızca Premium AI mesajları sayılır; yerel sohbet sayılmaz. Kullanılmayan haklar sonraki döneme aktarılmaz. AI servisi hata verirse hakkın düşmez." }));
  const head = h("div", { class: "lhead" }, h("button", { class: "xbtn", type: "button", "aria-label": "Kapat", onclick: closePremium }, ico("back", 18)), h("b", { class: "prem-title", text: "Cümle Cümle Premium" }));
  premEl.replaceChildren(head, body);
  body.scrollTop = top;
}
PREM_LISTENERS.add(() => {
  if (PV.open) renderPremium();
  document.querySelectorAll(".pentry[data-from]").forEach(el => el.replaceWith(premEntryCard({ from: el.dataset.from, compact: el.dataset.compact === "1" })));
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && PV.open) closePremium(); });

/* ----- giriş noktaları için küçük bileşenler ----- */
function premEntryCard(opts) {
  const compact = opts && opts.compact, st = PREM.status;
  /* Ödeme yapılandırılmamışsa ve premium aktif değilse kart gizlenir */
  if (!premActive() && (!PREM.plans || !PREM.plans.paymentsConfigured) && !premConfigured()) return h("span", { hidden: true });
  const line = premActive()
    ? "Kalan " + st.remaining + " / " + st.limit + " AI mesajı · yenilenme " + fmtDate(st.nextResetAt)
    : "Gerçek yapay zekâ ile konuş · yakında";
  return h("button", { class: "pentry" + (compact ? " compact" : ""), type: "button", "data-from": (opts && opts.from) || "", "data-compact": compact ? "1" : null, onclick: () => openPremium((opts && opts.from) || "") },
    h("span", { class: "pstar sm" }, ico("sparkle", 20, 1.8)),
    h("span", { class: "pe-t" }, h("b", { text: premActive() ? "Premium aktif" : "Cümle Cümle Premium" }), h("small", { text: line })),
    h("span", { class: "pe-go" }, ico("back", 16)));
}

/* ----- ders sonrası tanıtım (reklam değil: sonuç ekranının altında, ders akışını kesmeyen yumuşak bir kart) ----- */
function lessonPromoCard() {
  const p = promoLoad(), now = Date.now();
  if (!promoEligible(p, { premium: premActive(), lessons: totalLessonsDone(), now })) return null;
  promoMarkShown(p, now);
  const card = h("section", { class: "promo", "aria-label": "Premium tanıtımı" },
    h("div", { class: "promo-top" }, h("span", { class: "pstar sm" }, ico("sparkle", 20, 1.8)), h("div", {}, h("div", { class: "kicker", text: "Cümle Cümle Premium" }), h("h3", { text: "Öğrendiklerini bir yapay zekâyla konuşarak pekiştir" }))),
    h("ul", { class: "promo-list" },
      h("li", { text: "Gerçek AI: her yanıt o an üretilir, seviyene ve bu derse göre" }),
      h("li", { text: "İstersen hatalarını düzeltir; istersen kapatırsın" }),
      h("li", { text: "Ders ve yerel sohbet ücretsiz ve sınırsız kalır" })),
    h("div", { class: "promo-price" },
      h("span", {}, h("b", { text: "Aylık 99,90 TL" }), " · her dönem 1.000 AI mesajı"),
      h("span", {}, h("b", { text: "Yıllık 999 TL" }), " · 1.500 AI mesajı/ay + Sınırsız Çevrimdışı Mod")),
    h("div", { class: "promo-act" },
      h("button", { class: "btn sm", type: "button", text: "Premium'u incele", onclick: () => openPremium("lesson") }),
      h("button", { class: "linkbtn", type: "button", text: "Şimdi değil", onclick: () => { promoDismiss(p, Date.now(), false); card.classList.add("gone"); setTimeout(() => card.remove(), 220); } })),
    h("button", { class: "promo-never linkbtn", type: "button", text: "Bunu bir daha gösterme", onclick: () => { promoDismiss(p, Date.now(), true); card.classList.add("gone"); setTimeout(() => card.remove(), 220); } }));
  return card;
}

/* ---------- yol ---------- */
function goalRing(v, g) {
  const r = 26, c = 2 * Math.PI * r, p = Math.min(1, v / g);
  const d = document.createElement("div"); d.className = "ring"; d.setAttribute("role", "img"); d.setAttribute("aria-label", "Bugünkü hedef: " + v + " / " + g + " XP");
  d.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="6"/><circle cx="32" cy="32" r="' + r + '" fill="none" stroke="var(--mark)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (c * p).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 32 32)"/></svg><b>' + (v > 999 ? "999+" : v) + "</b><small>/ " + g + " XP</small>";
  return d;
}
function renderPath() {
  const lang = S.lang, D = DATA[lang], daily = S.track === "daily";
  const st = lessonStates(lang), dst = dailyStates(lang);
  const curLv = curLevelIdx(lang), learned = learnedSents(lang).length, totalS = REFS[lang].concat(GREFS[lang]).reduce((n, r) => n + r.sents.length, 0);
  const streak = curStreak(), doneToday = S.lastDay === today(), todayXp = S.days[today()] || 0;
  const cta = daily ? (dst.cur >= 0 ? { refs: GREFS, i: dst.cur } : null) : (st.cur >= 0 ? { refs: REFS, i: st.cur } : null);
  const ctaEl = cta ? h("button", { class: "btn cta", type: "button", onclick: () => startLesson(cta.refs === GREFS ? "G" : "C", cta.i) }, h("span", {}, t("path.continue_btn"), h("small", { text: (cta.refs[lang][cta.i].parts ? t("path.building_blocks") : t("path.lesson_n", { n: (cta.refs[lang].slice(0, cta.i).filter(x => !x.parts).length) + 1 })) + " · " + lvInfo(cta.refs[lang][cta.i].lv).id + " · " + cta.refs[lang][cta.i].unit.title })), ico("path", 22)) : null;
  const goalLeft = Math.max(0, S.goal - todayXp), hr = new Date().getHours();
  const jhead = h("div", { class: "jhead" }, h("small", { text: t(hr < 12 ? "path.hello_am" : hr < 18 ? "path.hello_pm" : "path.hello_eve") }), h("b", { text: goalLeft ? t("path.xp_left", { n: goalLeft }) : t("path.goal_met") }));
  const hero = h("section", { class: "hero" },
    h("div", { class: "hero-top" },
      goalRing(todayXp, S.goal),
      h("div", { style: "min-width:0;flex:1" },
        h("div", { class: "hk", text: doneToday ? t("path.today_done") : t("path.daily_streak") }),
        h("div", { class: "hstreak" }, h("span", { class: "flame-big" }, ico("flame", 30, 2)), h("b", { text: String(streak) }), h("span", { class: "hs-l", text: streak === 1 ? t("path.day") : t("path.day_streak") })),
        h("div", { class: "hero-sub", text: streak ? (doneToday ? t("path.streak_safe") : t("path.streak_keep")) : t("path.streak_start") }))),
    weekRow(),
    cta ? null : h("div", { class: "hero-done", text: t("path.all_done") }),
    h("div", { class: "hs-count", text: t("path.sentences_learned", { count: learned, total: totalS }) }));
  const quick = h("div", { class: "quick" },
    S.mistakes[lang].length ? h("button", { class: "hbtn warn", type: "button", text: t("path.mistakes", { count: S.mistakes[lang].length }), onclick: startMistakes }) : null,
    learned >= 3 ? h("button", { class: "hbtn", type: "button", text: dueSents(lang).length ? t("path.review") + " (" + dueSents(lang).length + ")" : t("path.review"), onclick: startReview }) : null,
    h("button", { class: "hbtn", type: "button", text: t("path.reading"), onclick: () => openRD() }),
    h("button", { class: "hbtn", type: "button", text: S.placed[lang] ? t("path.retake_test") : t("path.level_test"), onclick: openTest }));
  const wrap = h("div", {}, jhead, hero, quick, premEntryCard({ from: "home", compact: true }));
  wrap.append(h("div", { class: "tracksw", role: "group", "aria-label": "Yol seç" },
    h("button", { type: "button", "aria-pressed": String(!daily), onclick: () => { S.track = "cefr"; persist(); renderPath(); } }, ico("star", 18), h("span", {}, h("b", { text: t("path.track_cefr") }), h("small", { text: t("path.track_cefr_sub") }))),
    h("button", { type: "button", "aria-pressed": String(daily), onclick: () => { S.track = "daily"; persist(); renderPath(); } }, ico("globe", 18), h("span", {}, h("b", { text: t("path.track_daily") }), h("small", { text: t("path.track_daily_sub") })))));
  if (!daily) {
    const viewIdx = S.view[lang] != null ? S.view[lang] : curLv;
    wrap.append(h("div", { class: "jsec" }, t("path.levels")));
    wrap.append(h("div", { class: "lv-grid" }, LEVELS.map((lv, li) => {
      const p = levelProgress(lang, li);
      return h("button", { class: "lv", style: "--lc:var(--l-" + li + ")", type: "button", "aria-pressed": String(viewIdx === li), onclick: () => { S.view[lang] = li; persist(); renderPath(); } },
        li === curLv ? h("em", { text: t("path.current_badge") }) : null, h("b", { text: lv.id }), h("span", { text: lv.name }),
        h("div", { class: "bar" }, h("i", { style: "width:" + (p.done / p.total * 100) + "%" })));
    })));
    const lvl = D.levels[viewIdx], p = levelProgress(lang, viewIdx);
    wrap.append(h("div", { class: "sec-h", text: lvl.id + " · " + lvl.name + " · " + t("path.lessons_count", { done: p.done, total: p.total }) }));
    lvl.units.forEach((u, ui) => wrap.append(unitSection(lang, viewIdx, ui, u, st)));
  } else {
    const p = levelProgress(lang, 6);
    wrap.append(h("div", { class: "sec-h", text: t("path.track_daily") + " · " + t("path.lessons_count", { done: p.done, total: p.total }) }),
      h("p", { class: "muted", style: "font-size:14px;margin:0 2px 4px", text: t("path.daily_desc") }));
    D.daily.units.forEach((u, ui) => wrap.append(unitSection(lang, 6, ui, u, dst)));
  }
  if (ctaEl) { wrap.append(h("div", { class: "cta-spacer" })); wrap.append(h("div", { class: "cta-dock" }, ctaEl)); }
  main.replaceChildren(wrap);
  scheduleTracks();
}
function scheduleTracks() {
  if (typeof requestAnimationFrame !== "function" || typeof window === "undefined") return;
  const all = () => document.querySelectorAll(".ntrack").forEach(drawTrack);
  requestAnimationFrame(all); setTimeout(all, 450);
  if (!window.__trkBound) { window.__trkBound = true; window.addEventListener("resize", all); }
}
/* düğümleri birleştiren yumuşak noktalı yol çizgisi */
function drawTrack(track) {
  try {
    const old = track.querySelector(".tline"); if (old) old.remove();
    const nodes = [...track.querySelectorAll(".node")]; if (nodes.length < 2) return;
    const tr = track.getBoundingClientRect(); if (!tr.width) return;
    const pts = nodes.map(n => { const r = n.getBoundingClientRect(); return [r.left - tr.left + r.width / 2, r.top - tr.top + r.height / 2]; });
    let d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (let i = 1; i < pts.length; i++) { const [x1, y1] = pts[i - 1], [x2, y2] = pts[i], m = (y2 - y1) / 2; d += " C" + x1.toFixed(1) + " " + (y1 + m).toFixed(1) + " " + x2.toFixed(1) + " " + (y2 - m).toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1); }
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), pa = document.createElementNS(NS, "path");
    svg.setAttribute("class", "tline"); svg.setAttribute("width", tr.width); svg.setAttribute("height", tr.height); svg.setAttribute("aria-hidden", "true");
    pa.setAttribute("d", d); svg.append(pa); track.prepend(svg);
  } catch (e) {}
}
function unitSection(lang, li, ui, u, ctx) {
  const id = lvInfo(li).id, daily = li === 6;
  const ts = taskState(lang, li, ui);
  const keys = [0, 1].map(l => id + ":" + ui + ":" + l);
  const nDone = keys.filter(k => isDone(lang, k)).length + (ts === "passed" ? 1 : 0);
  const sec = h("section", { class: "unit", style: "--lc:var(--l-" + li + ")" },
    h("div", { class: "ubanner" }, h("div", {}, h("div", { class: "unit-n", text: "BİRİM " + (ui + 1) }), h("div", { class: "unit-t", text: u.title })), h("div", { class: "ucount", text: nDone + "/3" })));
  const track = h("div", { class: "ntrack" });
  let seq = 0;
  const pkey = id + ":" + ui + ":p";
  const addP = () => { if (validKey(lang, pkey)) {
    const i = REFIDX[lang][pkey], state = ctx.list[i], r = REFMAP[lang][pkey];
    track.append(h("div", { class: "pn p" + (seq++ % 2) },
      state === "current" ? h("div", { class: "go-bubble", text: "BAŞLA" }) : null,
      h("button", { class: "node " + state, type: "button", disabled: state === "locked", "aria-label": "Yapı taşları dersi", onclick: () => startLesson("C", i) },
        state === "done" ? ico("check", 30, 3) : state === "locked" ? ico("lock", 24) : ico("book", 28)),
      h("div", { class: "pn-l" }, h("b", { text: "Yapı taşları" }), h("span", { text: r.parts.slice(0, 2).map(c => c[0]).join(" · ") }))));
  } };
  const addL = (les, l) => {
    const i = REFIDX[lang][id + ":" + ui + ":" + l], state = ctx.list[i], num = (daily ? GREFS : REFS)[lang].slice(0, i).filter(x => !x.parts).length + 1;
    track.append(h("div", { class: "pn p" + (seq++ % 2) },
      state === "current" ? h("div", { class: "go-bubble", text: "BAŞLA" }) : null,
      h("button", { class: "node " + state, type: "button", disabled: state === "locked", "aria-label": "Ders " + num, onclick: () => startLesson(daily ? "G" : "C", i) },
        state === "done" ? ico("check", 30, 3) : state === "locked" ? ico("lock", 24) : String(num)),
      h("div", { class: "pn-l" }, h("b", { text: "Ders " + num }), h("span", { text: les[0].t }))));
  };
  u.lessons.forEach((les, l) => { addL(les, l); if (l === 0) addP(); });
  track.append(h("div", { class: "pn p2" },
    ts === "open" ? h("div", { class: "go-bubble alt", text: "GÖREV" }) : null,
    h("button", { class: "node task " + ts, type: "button", disabled: ts === "locked", "aria-label": "Konuşma görevi", onclick: () => startTask(li, ui) },
      ts === "passed" ? ico("check", 30, 3) : ts === "locked" ? ico("lock", 24) : ico("mic", 28)),
    h("div", { class: "pn-l" }, h("b", { text: "Konuşma görevi" }), h("span", { text: "Rol yap, puan kazan" }))));
  sec.append(track);
  return sec;
}
/* ---------- alıştırma üretimi ---------- */
function tilesFor(s) {
  const tokens = s.t.split(" ");
  const have = new Set(tokens.map(w => strip(w).toLowerCase()));
  const unit = unitSents(s).filter(x => x.id !== s.id);
  const pool = [...new Set(unit.flatMap(x => x.t.split(" ")).map(strip).filter(w => w && !have.has(w.toLowerCase())))];
  return shuffle(tokens.concat(pickN(pool, 2)));
}
function chooseFor(s) {
  /* Çeldiriciler: önce aynı ünite, eksikse aynı seviyeden tamamla */
  const unitOthers = unitSents(s).filter(x => x.id !== s.id).map(x => x.tr).filter(x => x !== s.tr);
  const lvAll = levelSents(s.lang, s.lv).filter(x => x.id !== s.id);
  const lvOthers = lvAll.filter(x => !unitSents(s).includes(x)).map(x => x.tr).filter(x => x !== s.tr);
  const pool = [...new Set([...unitOthers, ...lvOthers])];
  return { opts: shuffle([s.tr, ...pickN(pool, 2)]), answer: s.tr };
}
function clozeFor(s) {
  const toks = s.t.split(" ");
  let cand = toks.map((w, i) => i).filter(i => strip(toks[i]).replace(/[^\p{L}]/gu, "").length >= 3);
  if (!cand.length) cand = toks.map((w, i) => i);
  const idx = cand[Math.floor(Math.random() * cand.length)];
  const word = strip(toks[idx]), punct = toks[idx].slice(word.length);
  /* Çeldiriciler: aynı üniteden + aynı seviyeden genişlet */
  const unitPool = unitSents(s).filter(x => x.id !== s.id).flatMap(x => x.t.split(" ")).map(strip);
  const lvPool = levelSents(s.lang, s.lv).filter(x => x.id !== s.id).flatMap(x => x.t.split(" ")).map(strip);
  const pool = [...new Set([...unitPool, ...lvPool].filter(w => w && w.toLowerCase() !== word.toLowerCase() && !toks.map(strip).includes(w)))];
  if (pool.length < 2) return null;
  return { type: "cloze", s, idx, punct, opts: shuffle([word, ...pickN(pool, 2)]), answer: word };
}
/* ---------- konuşma karşılaştırma ---------- */
/* Platform soyutlaması üzerinden ses tanıma alınır; Electron'da veya desteklenmeyen WebView'da null döner */
const SR = (typeof Platform !== "undefined" && typeof Platform.getSpeechRecognition === "function")
  ? Platform.getSpeechRecognition()
  : (typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition || null) : null);
const MIC = { blocked: false };
const normW = t => t.toLowerCase().replace(/ё/g, "е").replace(/[’]/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, " ").split(/\s+/).filter(Boolean);
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
const wordEq = (a, b) => { if (a === b) return true; const L = Math.max(a.length, b.length); return L >= 5 && lev(a, b) <= Math.floor(L / 4); };
function speakCompare(target, heard) {
  const T = target.split(/\s+/).filter(Boolean), tn = T.map(w => normW(w).join("")), H = normW(heard);
  const n = T.length, m = H.length, dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) dp[i][j] = tn[i - 1] && wordEq(tn[i - 1], H[j - 1]) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  const ok = new Array(n).fill(false); let i = n, j = m;
  while (i > 0 && j > 0) {
    if (tn[i - 1] && wordEq(tn[i - 1], H[j - 1]) && dp[i][j] === dp[i - 1][j - 1] + 1) { ok[i - 1] = true; i--; j--; }
    else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
  }
  const real = tn.filter(Boolean).length || 1;
  return { words: T.map((w, k) => ({ w, ok: ok[k] || !tn[k] })), score: Math.round(ok.filter(Boolean).length / real * 100) };
}
function buildQueue(sents, lang, review) {
  const q = [];
  /* Tekrar önleme: oturumda already-missed olan cümleler hariç (sadece yanlış yapılanlar tekrar edilir) */
  const missedIds = (typeof P !== "undefined" && P && P.missed) ? P.missed : new Set();
  const freshSents = review ? sents : sents.filter(s => !s.id || !missedIds.has(s.id) || review);
  const workSents = freshSents.length > 0 ? freshSents : sents;
  const ch = workSents.map(s => Object.assign({ type: "choose", s }, chooseFor(s)));
  const bd = workSents.map(s => ({ type: "build", s, tiles: tilesFor(s) }));
  if (review) return shuffle(ch.concat(bd));
  sents.forEach((s, i) => q.push({ type: "intro", s, n: i + 1, of: sents.length }));
  const cl = pickN(workSents, 2).map(clozeFor).filter(Boolean);
  const ls = canListen(lang) ? pickN(workSents, 2).map(s => ({ type: "listen", s, tiles: tilesFor(s) })) : [];
  const sp = SR && !MIC.blocked && workSents.length ? [{ type: "speak", s: workSents[Math.floor(Math.random() * workSents.length)] }] : [];
  return q.concat(shuffle(ch), cl, shuffle(bd), ls, sp);
}
/* ---------- ders oynatıcı ---------- */
let P = null;
const lessonEl = $("#lesson");
function startLesson(kind, i) {
  const lang = S.lang, r = (kind === "G" ? GREFS : REFS)[lang][i];
  if (r.parts) { openParts(r); return; }
  openPlayer(r.sents, { lang, key: r.key, lv: r.lv }, false);
}
const XP_PRACTICE_CAP = 30;
const XP_TASK = 30;
const SRS_INT = [1, 2, 4, 7, 14, 30];
const dayNum = () => dd("2026-01-01", today());
/* Bir oturumda cümle başına tek sonuç: ilk denemede tüm alıştırmalar doğruysa başarılı.
   Vadesi gelmiş + doğru: kutu +1. Vadesi gelmemiş + doğru: değişmez (erken tekrar kutu yükseltmez).
   Yanlış: kutu 2 düşer (en az 0), yarın tekrar. */
function srsApply(lang, id, ok) {
  const e = S.srs[lang][id] || [0, dayNum()], due = e[1] <= dayNum();
  if (ok) { if (due) { const b = Math.min(5, e[0] + 1); S.srs[lang][id] = [b, dayNum() + SRS_INT[b]]; } }
  else S.srs[lang][id] = [Math.max(0, e[0] - 2), dayNum() + 1];
}
const srsNote = (P0, id, ok, retry) => { if (retry) return; const r = P0.srsRes || (P0.srsRes = {}); r[id] = r[id] !== false && ok; };
function migrateP() {
  if (S.migratedP) return;
  for (const lang in META) REFS[lang].filter(r => r.parts).forEach(r => { const b = r.key.slice(0, -1); if (S.done[lang].includes(b + "0") && S.done[lang].includes(b + "1") && !S.done[lang].includes(r.key)) S.done[lang].push(r.key); });
  S.migratedP = true;
}
function srsBackfill() {
  for (const lang in META) learnedSents(lang).forEach(x => { if (!S.srs[lang][x.id]) S.srs[lang][x.id] = [0, dayNum() + 1]; });
}
const dueSents = lang => Object.keys(S.srs[lang]).filter(id => S.srs[lang][id][1] <= dayNum() && SIDX[lang][id]).sort((a, b) => S.srs[lang][a][1] - S.srs[lang][b][1] || S.srs[lang][a][0] - S.srs[lang][b][0]).map(id => SIDX[lang][id]);
function addMistake(lang, id) { const a = S.mistakes[lang]; if (!a.includes(id)) { a.push(id); if (a.length > 40) a.shift(); } }
function delMistake(lang, id) { S.mistakes[lang] = S.mistakes[lang].filter(x => x !== id); }
function startMistakes() {
  const lang = S.lang, pool = S.mistakes[lang].map(id => SIDX[lang][id]).filter(Boolean);
  if (!pool.length) return;
  openPlayer(pickN(pool, 5), { lang, lv: curLevelIdx(lang) }, true);
}
function startReview() {
  const lang = S.lang, all = learnedSents(lang);
  if (all.length < 3) { toast("Tekrar için en az 3 cümle öğrenmelisin."); return; }
  const due = dueSents(lang).slice(0, 5), ids = new Set(due.map(x => x.id));
  const pick = due.concat(pickN(all.filter(x => !ids.has(x.id)), Math.max(0, 5 - due.length)));
  openPlayer(pick, { lang, lv: curLevelIdx(lang) }, true);
}
function newPlayer(extra) {
  lessonEl.hidden = false; lessonEl.replaceChildren();
  lessonEl.style.setProperty("--lc", "var(--l-" + ((extra.ref && extra.ref.lv != null) ? extra.ref.lv : 2) + ")");
  const bar = h("i"), close = h("button", { class: "xbtn", type: "button", "aria-label": t("lesson.exit_label") }, ico("close", 18));
  close.addEventListener("click", () => {
    if (!P.closing) { P.closing = true; close.replaceChildren(t("lesson.exit_confirm")); setTimeout(() => { if (P) { P.closing = false; close.replaceChildren(ico("close", 18)); } }, 3000); return; }
    closePlayer();
  });
  P = Object.assign({ i: 0, firstOk: 0, closing: false, bar, body: h("div", { class: "lbody" }), foot: h("div", { class: "lfoot" }) }, extra);
  lessonEl.append(h("div", { class: "lhead" }, close, h("div", { class: "pbar" }, bar)), P.body, P.foot);
}
function openParts(r) {
  if (typeof checkOfflineAccess === "function" && !checkOfflineAccess()) return;
  const lang = S.lang;
  const mk = c => ({ t: c[0], tr: c[1], rom: c[2] || "", note: "", lang, id: null });
  const parts = r.parts.map(mk);
  const unitL = r.unit.lessons, l0 = unitL[0] || [], all = unitL.flat();
  const core = t => t.replace(/…/g, "").replace(/\s+/g, " ").trim().replace(/[?!.,]+$/, "");
  const q = [{ type: "precap", sents: l0.slice(0, 2) }];
  parts.forEach((s, i) => q.push({ type: "intro", s, n: i + 1, of: parts.length }));
  const first = ENV.me && ENV.me.name ? String(ENV.me.name).trim().split(/\s+/)[0] : "";
  if (r.key === "A1:0:p" && first) q.push({ type: "intro", s: { t: (LANGUAGES[lang].introLine || "{name}").replace("{name}", first), tr: "Merhaba, ben " + first + ". Şimdi sen de kendini tanıt.", rom: lang === "ru" ? "Privet, menya zovut " + first + "." : "", note: "", lang, id: null }, n: parts.length + 1, of: parts.length + 1 });
  const cz = [];
  parts.forEach(pt => {
    const c = core(pt.t); if (c.length < 3) return;
    const pool = l0.concat(all.filter(x => !l0.includes(x)));
    for (const sent of pool) {
      const idx = sent.t.toLowerCase().indexOf(c.toLowerCase());
      if (idx < 0) continue;
      const rest = (sent.t.slice(0, idx) + sent.t.slice(idx + c.length)).replace(/[\s?!.,]/g, "");
      if (!rest) continue;
      const wrong = pickN(parts.filter(x => x !== pt).map(x => core(x.t)).filter(x => x && x.toLowerCase() !== c.toLowerCase()).sort((a, b) => Math.abs(a.length - c.length) - Math.abs(b.length - c.length)).slice(0, 4), 2);
      if (wrong.length < 2) continue;
      cz.push({ type: "pcloze", shown: sent.t.slice(0, idx) + "_____" + sent.t.slice(idx + c.length), tr: sent.tr, full: sent.t, opts: shuffle([sent.t.substr(idx, c.length), ...wrong]), answer: sent.t.substr(idx, c.length) });
      break;
    }
  });
  const queue = q.concat(shuffle(cz));
  newPlayer({ ref: { lang, key: r.key, lv: r.lv }, review: false, lang, sents: parts, queue, parts: true });
  P.exTotal = cz.length;
  renderStep();
}
function openPlayer(sents, ref, review) {
  if (typeof checkOfflineAccess === "function" && !checkOfflineAccess()) return;
  newPlayer({ ref, review, lang: ref.lang, sents, queue: buildQueue(sents, ref.lang, review) });
  P.exTotal = P.queue.filter(x => x.type !== "intro" && x.type !== "speak").length;
  renderStep();
}
function closePlayer() { P = null; lessonEl.hidden = true; lessonEl.replaceChildren(); try { stopSpeech(); } catch (e) {} updateChips(); renderTab(); }

function spkBtn(text, lang, cls, mult) {
  if (!TTS) return null;
  return h("button", { class: "spk " + (cls || ""), type: "button", "aria-label": "Dinle", onclick: () => speak(text, lang, mult) }, ico("speaker", cls === "big" ? 28 : 20));
}
function sentBlock(s, withSpk) {
  return h("div", { class: "sentcard" },
    h("div", { class: "grow" }, h("div", { class: "sent", text: s.t }), (S.rom && s.rom) ? h("div", { class: "rom", text: s.rom }) : null),
    withSpk ? spkBtn(s.t, s.lang) : null);
}
function tilesUI(tiles, onChange) {
  const placed = []; let locked = false;
  const zone = h("div", { class: "zone" }), bank = h("div", { class: "bank" });
  const mk = (i, inZone) => h("button", { class: "tile", type: "button", text: tiles[i], onclick: () => {
    if (locked) return;
    if (inZone) placed.splice(placed.indexOf(i), 1); else placed.push(i);
    draw(); onChange(placed.length);
  } });
  function draw() {
    zone.replaceChildren(...placed.map(i => mk(i, true)));
    bank.replaceChildren(...tiles.map((w, i) => placed.includes(i) ? h("span", { class: "tile ghost", text: w }) : mk(i, false)));
  }
  draw();
  return { clear: () => { if (locked) return; placed.length = 0; draw(); onChange(0); }, zone, bank, answer: () => placed.map(i => tiles[i]).join(" "), lock: () => { locked = true; } };
}
const PRAISE = ["Doğru!", "Harika!", "Tam isabet!", "Aynen öyle!", "Çok iyi!"];

function renderStep() {
  const st = P.queue[P.i];
  if (!st || (P.mode === "test" && P.tdone)) return P.mode === "test" ? finishTest() : P.mode === "rd" ? finishRD() : finish();
  const lang = P.lang, D = DATA[lang];
  P.bar.style.width = (P.i / P.queue.length * 100) + "%";
  P.body.replaceChildren(); P.foot.replaceChildren(); P.body.scrollTop = 0;
  const fb = h("div", { class: "fb", hidden: true, role: "status" });
  const btn = h("button", { class: "btn", type: "button" });
  P.foot.append(fb, btn);
  const next = () => { P.i++; renderStep(); };
  const judge = (ok, correctText, trEl) => {
    if (st.s && st.s.id && !P.mode && P.review) srsNote(P, st.s.id, ok, st.retry);
    if (st.s && st.s.id && !P.mode) { if (!ok) addMistake(lang, st.s.id); else if (P.review && !st.retry) delMistake(lang, st.s.id); }
    if (!ok && st.s && st.s.id) (P.missed = P.missed || new Set()).add(st.s.id);
    if (ok) { if (!st.retry && !st.peeked) P.firstOk++; } else if (!st.retry) P.queue.push(Object.assign({}, st, { retry: true }));
    fb.className = "fb " + (ok ? "good" : "bad"); fb.hidden = false;
    fb.replaceChildren(h("b", { text: ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : t("lesson.correct") }));
    if (!ok) fb.append(h("div", { class: "fbans", text: correctText }));
    /* Yanlış cevapta Türkçe ipucunu göster (cloze) */
    if (!ok && trEl) trEl.hidden = false;
    btn.textContent = t("lesson.continue"); btn.disabled = false; btn.onclick = next;
    btn.classList.toggle("bad", !ok);
  };
  const mcq = (opts, answer, onCheck, skip) => {
    let sel = null, locked = false; const els = [];
    opts.forEach(o => {
      const b = h("button", { class: "opt", type: "button", text: o, onclick: () => { if (locked) return; sel = o; els.forEach(x => x.el.classList.toggle("sel", x.o === o)); btn.disabled = false; } });
      els.push({ o, el: b }); P.body.append(b);
    });
    if (skip) P.body.append(h("button", { class: "opt skip", type: "button", text: t("lesson.idk"), onclick: () => { if (locked) return; locked = true; onCheck(null, els); } }));
    btn.textContent = skip ? t("lesson.continue") : t("lesson.check"); btn.disabled = true;
    btn.onclick = () => { locked = true; onCheck(sel, els); };
  };

  if (st.type === "intro") {
    const s = st.s;
    put(P.body, h("div", { class: "kicker", text: (P.parts ? t("lesson.new_part") : t("lesson.new_sentence")) + " " + st.n + " / " + st.of }), h("div", { style: "height:10px" }), sentBlock(s, true), h("div", { class: "tr", text: s.tr }), s.note ? h("div", { class: "note" }, h("b", { text: "Not" }), s.note) : null,
      TTS ? h("p", { class: "muted", style: "font-size:13px;margin-top:14px", text: (P.parts ? t("lesson.intro_listen_parts") : t("lesson.intro_listen")) }) : null);
    btn.textContent = t("lesson.continue"); btn.onclick = next;
    setTimeout(() => P && P.queue[P.i] === st && speak(s.t, lang), 250);
  } else if (st.type === "choose") {
    const s = st.s;
    P.body.append(h("p", { class: "prompt", text: t("lesson.meaning_question") }), sentBlock(s, true));
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      judge(sel === st.answer, s.t + "\n" + st.answer);
    });
  } else if (st.type === "precap") {
    put(P.body, h("h2", { style: "font:700 22px/1.2 var(--font-display);margin:6px 0 12px", text: t("lesson.saw_sentences") }),
      st.sents.map(s => [sentBlock(s, true), h("div", { class: "tr", style: "margin-top:8px", text: s.tr })]),
      h("p", { class: "muted", text: t("lesson.building_blocks_intro") }));
    btn.textContent = t("lesson.continue"); btn.onclick = next;
  } else if (st.type === "pcloze") {
    P.body.append(h("p", { class: "prompt", text: t("lesson.which_part_missing") }), h("div", { class: "sentcard" }, h("div", { class: "grow" }, h("div", { class: "sent", text: st.shown }))), h("div", { class: "tr", text: st.tr }));
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      judge(sel === st.answer, st.full);
      if (sel === st.answer && TTS) speak(st.full, lang);
    });
  } else if (st.type === "rchoose") {
    const s = st.s;
    P.body.append(h("p", { class: "prompt", text: t("lesson.reverse_question", { lang: D.name }) }), h("div", { class: "sentcard" }, h("div", { class: "sent", text: s.tr })));
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      judge(sel === st.answer, st.answer);
      if (sel === st.answer && TTS) speak(s.t, lang);
    });
  } else if (st.type === "cloze") {
    const s = st.s, toks = s.t.split(" ");
    const shown = toks.map((w, i) => i === st.idx ? "_____" + st.punct : w).join(" ");
    const trEl = h("div", { class: "tr", hidden: true, text: s.tr });
    const hintBtn = h("button", { class: "opt skip", type: "button", text: t("lesson.hint"), onclick: () => { trEl.hidden = false; st.peeked = true; } });
    P.body.append(h("p", { class: "prompt", text: t("lesson.fill_blank") }), h("div", { class: "sentcard" }, h("div", { class: "grow" }, h("div", { class: "sent", text: shown }))), trEl, hintBtn);
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      judge(sel === st.answer, s.t, trEl);
    });
  } else if (st.type === "rdtext") {
    const ps = st.ps, listen = P.rd.kind === "l", txt = h("div", { class: "rdtext", hidden: listen }), trEl = h("div", { class: "rdtr", hidden: true });
    put(txt, h("div", { text: ps.text }), (S.rom && ps.rom) ? h("div", { class: "rom", text: ps.rom }) : null); trEl.textContent = ps.tr;
    put(P.body, h("div", { class: "kicker", text: (listen ? "Dinleme" : "Okuma") + " · " + ps.title }), h("div", { style: "height:8px" }),
      h("p", { class: "prompt", text: listen ? t("lesson.listen_text") : t("lesson.read_text") }),
      h("div", { class: "listenrow" }, spkBtn("x", lang, "big") && h("button", { class: "spk big", type: "button", "aria-label": "Dinle", onclick: () => speakLong(ps.text, lang) }, ico("speaker", 28)), h("button", { class: "spk", type: "button", "aria-label": t("lesson.slow_listen"), onclick: () => speakLong(ps.text, lang, 0.7) }, ico("speaker", 20)), h("span", { class: "muted", text: t("lesson.normal_slow") })),
      txt,
      h("button", { class: "linkbtn", type: "button", text: listen ? t("lesson.show_text") : t("lesson.show_tr"), onclick: e => { if (listen) { txt.hidden = !txt.hidden; e.target.textContent = txt.hidden ? t("lesson.show_text") : t("lesson.hide_text"); } else { trEl.hidden = !trEl.hidden; e.target.textContent = trEl.hidden ? t("lesson.show_tr") : t("lesson.hide_tr"); } } }),
      trEl);
    btn.textContent = t("lesson.skip_to_questions"); btn.onclick = () => { try { stopSpeech(); } catch (e) {} next(); };
    if (listen) setTimeout(() => P && P.queue[P.i] === st && speakLong(ps.text, lang), 300);
  } else if (st.type === "rdq") {
    const listen = P.rd.kind === "l", ps = st.ps;
    const body = [h("div", { class: "kicker", text: t("lesson.question_n", { n: st.n }) + " / " + st.of }), h("div", { style: "height:8px" }), h("p", { class: "prompt", text: st.q })];
    if (listen) body.push(h("div", { class: "listenrow" }, h("button", { class: "spk", type: "button", "aria-label": t("lesson.listen_again"), onclick: () => speakLong(ps.text, lang) }, ico("speaker", 20)), h("button", { class: "spk", type: "button", "aria-label": t("lesson.slow_listen"), onclick: () => speakLong(ps.text, lang, 0.7) }, ico("speaker", 20)), h("span", { class: "muted", text: t("lesson.listen_again") })));
    else body.push(h("details", { class: "rdpeek" }, h("summary", { text: t("lesson.peek_text") }), h("div", { class: "rdtext" }, ps.text)));
    put(P.body, body);
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      const ok = sel === st.answer; if (ok) P.right++;
      fb.className = "fb " + (ok ? "good" : "bad"); fb.hidden = false;
      fb.replaceChildren(h("b", { text: ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : t("lesson.correct") })); if (!ok) fb.append(h("div", { class: "fbans", text: st.answer }));
      btn.textContent = t("lesson.continue"); btn.disabled = false; btn.onclick = next; btn.classList.toggle("bad", !ok);
    }, true);
  } else if (st.type === "speak") {
    const s = st.s;
    const res = h("div", { class: "spres" }), status = h("div", { class: "muted", style: "text-align:center;font-size:14px", text: t("lesson.tap_mic") });
    const mic = h("button", { class: "speakmic", type: "button", "aria-label": "Konuş" }, ico("mic", 30));
    P.body.append(h("p", { class: "prompt", text: t("lesson.now_you_say") }), sentBlock(s, true), h("div", { class: "tr", text: s.tr }),
      h("div", { class: "listenrow", style: "margin-top:6px" }, spkBtn(s.t, lang, "", 0.65), h("span", { class: "muted", text: t("lesson.slow_listen") })),
      h("div", { style: "display:flex;justify-content:center;margin:14px 0 8px" }, mic), status, res);
    btn.textContent = t("lesson.skip_speak"); btn.classList.add("ghost"); btn.disabled = false; btn.onclick = next;
    const show = (heard, cmp, conf) => {
      const sc = cmp.score;
      res.replaceChildren(h("div", { class: "spwords" }, cmp.words.map(w => h("span", { class: "wd " + (w.ok ? "ok" : "no"), text: w.w + " " }))),
        h("div", { class: "muted", style: "font-size:13px", text: t("lesson.heard") + " " + (heard || "—") + (conf ? " · " + t("lesson.confidence", { n: Math.round(conf * 100) }) : "") }),
        h("p", { style: "font-weight:700;color:var(--" + (sc >= 70 ? "good" : "bad") + ")", text: sc >= 85 ? t("lesson.great_speak") : sc >= 60 ? t("lesson.good_speak") : t("lesson.retry_speak") }),
        h("p", { class: "muted", style: "font-size:12px", text: t("lesson.speech_note") }));
      if (sc >= 60) { btn.textContent = t("lesson.continue"); btn.classList.remove("ghost"); }
    };
    mic.onclick = () => {
      if (st.rec) { try { st.rec.stop(); } catch (e) {} return; }
      if (!SR || MIC.blocked) { status.textContent = t("lesson.mic_blocked"); return; }
      let got = false, err = "";
      try {
        const r = new SR(); r.lang = D.tts; r.interimResults = false; r.maxAlternatives = 3; r.continuous = false;
        r.onresult = e => {
          got = true; let best = null;
          Array.from(e.results[0]).forEach(a => { const c = speakCompare(s.t, a.transcript); if (!best || c.score > best.c.score) best = { a, c }; });
          show(best.a.transcript, best.c, best.a.confidence);
        };
        r.onerror = e => { err = e.error; if (err === "not-allowed" || err === "service-not-allowed") { MIC.blocked = true; status.textContent = t("lesson.mic_blocked_short"); } else if (err === "no-speech") status.textContent = t("lesson.no_sound"); else if (err !== "aborted") status.textContent = t("lesson.no_sound_detected"); };
        r.onend = () => { st.rec = null; mic.classList.remove("on"); if (got) status.textContent = t("lesson.try_again_mic"); else if (!err) status.textContent = t("lesson.no_sound"); };
        st.rec = r; mic.classList.add("on"); status.textContent = t("lesson.listening"); r.start();
      } catch (e) { st.rec = null; mic.classList.remove("on"); status.textContent = t("lesson.mic_failed"); }
    };
  } else if (st.type === "tchoose" || st.type === "trev" || st.type === "tcloze") {
    const s = st.s, tb = P.tb;
    P.bar.style.width = Math.min(95, (tb.li * TEST_BLOCK + tb.asked) / TEST_EST * 100) + "%";
    const head = [h("div", { class: "kicker", text: t("lesson.question_n", { n: P.answers.length + 1 }) }), h("div", { style: "height:8px" })];
    if (st.type === "tchoose") {
      const lis = st.kind === "listen";
      put(P.body, head, h("p", { class: "prompt", text: lis ? t("lesson.listen_heard") : t("lesson.meaning_question") }), lis ? h("div", { class: "listenrow" }, spkBtn(s.t, lang, "big"), spkBtn(s.t, lang, "", 0.65), h("span", { class: "muted", text: t("lesson.slow_listen") })) : sentBlock(s, true));
      if (lis) setTimeout(() => P && P.queue[P.i] === st && speak(s.t, lang), 250);
    } else if (st.type === "trev") {
      put(P.body, head, h("p", { class: "prompt", text: t("lesson.reverse_question", { lang: D.name }) }), h("div", { class: "sentcard" }, h("div", { class: "sent", text: s.tr })));
    } else {
      const toks = s.t.split(" ");
      put(P.body, head, h("p", { class: "prompt", text: t("lesson.fill_blank") }), h("div", { class: "sentcard" }, h("div", { class: "grow" }, h("div", { class: "sent", text: toks.map((w, i) => i === st.idx ? "_____" + st.punct : w).join(" ") }))), h("div", { class: "tr", text: s.tr }));
    }
    mcq(st.opts, st.answer, sel => { testAnswer(st, sel === st.answer); next(); }, true);
  } else {
    const s = st.s, listen = st.type === "listen";
    const ui = tilesUI(st.tiles, n => { btn.disabled = n === 0; });
    if (listen) {
      const shown = h("div", { class: "sent", style: "margin-top:12px" });
      P.body.append(h("p", { class: "prompt", text: t("lesson.listen_build") }),
        h("div", { class: "listenrow" }, spkBtn(s.t, lang, "big"), spkBtn(s.t, lang, "", 0.65), h("span", { class: "muted", text: t("lesson.slow_listen") })),
        h("button", { class: "linkbtn", type: "button", text: t("lesson.cant_hear"), onclick: () => { st.peeked = true; shown.textContent = s.t; } }), shown);
      setTimeout(() => P && P.queue[P.i] === st && speak(s.t, lang), 250);
    } else {
      P.body.append(h("p", { class: "prompt", text: t("lesson.build_sentence", { lang: D.name }) }), h("div", { class: "sentcard" }, h("div", { class: "sent", text: s.tr })));
    }
    P.body.append(ui.zone, ui.bank, h("button", { class: "linkbtn", type: "button", text: t("lesson.clear"), onclick: () => ui.clear() }));
    btn.textContent = t("lesson.check"); btn.disabled = true;
    btn.onclick = () => { ui.lock(); const norm = x => x.replace(/\s+/g, " ").trim(); const ok = norm(ui.answer()) === norm(s.t); judge(ok, s.t + (S.rom && s.rom ? "\n" + s.rom : "") + "\n" + s.tr); if (ok && TTS) speak(s.t, lang); };
  }
}
const MIL = { 1: "İlk gün tamam. Güzel bir başlangıç!", 2: "İki gün üst üste. Alışkanlık başlıyor!", 3: "Üç gün! Ritmi yakaladın.", 5: "Beş gün! Durmak yok.", 7: "Bir hafta aralıksız! Alışkanlık oturdu.", 14: "İki hafta! Gerçek bir istikrar.", 21: "Üç hafta! Bu artık rutinin.", 30: "Bir ay! Muhteşem.", 50: "50 gün! Efsane gidiyorsun.", 100: "100 gün! Sen artık bir dil insanısın." };
function showStreak(info, cb) {
  P.bar.style.width = "100%";
  P.body.replaceChildren(); P.foot.replaceChildren();
  const n = S.streak, msg = MIL[n] || (n + ". gün! Seriyi sürdürüyorsun.");
  put(P.body, h("div", { class: "streakscr" },
    h("div", { class: "sk-flame" }, ico("flame", 72, 1.8)),
    h("div", { class: "sk-num", text: String(n) }),
    h("div", { class: "sk-lab", text: t("lesson.day_streak") }),
    h("p", { class: "sk-msg", text: msg }),
    weekRow(),
    info.usedFreeze ? h("div", { class: "note", style: "margin-top:14px", text: "Bir günü kaçırmıştın; seri kalkanın serini kurtardı." }) : null,
    info.earned ? h("div", { class: "note", style: "margin-top:14px" }, h("b", { text: "Yeni!" }), "Seri kalkanı kazandın. Bir günü kaçırırsan serin bozulmaz.") : null));
  P.foot.append(h("button", { class: "btn", type: "button", text: t("lesson.continue"), onclick: cb }));
}
function finish() {
  const lang = P.lang, review = P.review, ref = P.ref;
  const acc = P.exTotal ? Math.round(P.firstOk / P.exTotal * 100) : 100;
  const first = !review && ref.key && !isDone(lang, ref.key);
  /* XP dengesi: yeni ders = 2 XP/doğru + 10 bitirme + 5 mükemmel (≈25-40 XP).
     Tekrar ve daha önce bitirilmiş dersler = 1 XP/doğru, günlük toplam 30 XP ile sınırlı. */
  let xp = first ? P.firstOk * 2 + 10 + (acc >= 90 ? 5 : 0) : P.firstOk;
  let capped = false;
  if (!first) {
    if (!S.prac || S.prac.d !== today()) S.prac = { d: today(), n: 0 };
    const room = Math.max(0, XP_PRACTICE_CAP - S.prac.n);
    if (xp > room) { xp = room; capped = true; }
    S.prac.n += xp;
  }
  addXP(xp, ref ? ref.key : "lesson"); const info = markActive();
  if (review && P.srsRes) for (const id in P.srsRes) if (S.srs[lang][id] || SIDX[lang][id]) srsApply(lang, id, P.srsRes[id]);
  if (first) { S.done[lang].push(ref.key); P.sents.forEach(x => { if (!x.id) return; const miss = P.missed && P.missed.has(x.id); S.srs[lang][x.id] = miss ? [0, dayNum() + 1] : [1, dayNum() + SRS_INT[1]]; }); }
  persist(); updateChips();
  if (typeof checkAchievements === "function") {
    checkAchievements({ completedLesson: true, perfect: P.firstOk === P.exTotal && P.exTotal > 0, acc });
  }
  const showResult = () => {
    P.bar.style.width = "100%";
    P.body.replaceChildren(); P.foot.replaceChildren();
    put(P.body, h("div", { class: "result" },
      mascot(84),
      h("div", { class: "kicker", text: review ? t("lesson.review_done") : t("lesson.lesson_done") }),
      h("h2", { text: acc >= 80 ? t("lesson.sentences_placed") : t("lesson.needs_practice") }),
      h("div", { class: "rstats" }, h("div", { class: "rstat" }, h("b", { text: "+" + xp }), h("span", { class: "muted", text: "XP" })), h("div", { class: "rstat" }, h("b", { text: acc + "%" }), h("span", { class: "muted", text: t("lesson.first_try_correct") }))),
      capped ? h("p", { class: "muted", style: "font-size:13px;margin:0 0 10px", text: t("lesson.practice_cap_note") }) : null,
      review ? null : h("div", { class: "learned" }, P.sents.map(s => h("div", { class: "lrw" }, h("div", { class: "grow" }, h("b", { text: s.t }), h("small", { text: s.tr })), spkBtn(s.t, lang, "sm")))),
      review ? null : lessonPromoCard()));
    P.foot.append(h("button", { class: "btn", type: "button", text: t("lesson.continue"), onclick: closePlayer }));
  };
  if (info.up) showStreak(info, showResult); else showResult();
}
/* ---------- seviye testi ---------- */
const TEST_BLOCK = 4, TEST_EXTRA = 2, TEST_EST = 22;
function testBlock(lang, li, n) {
  const units = DATA[lang].levels[li].units, order = shuffle(units.map((u, ui) => ui)), kinds = shuffle(["tr", "rev", "cloze", canListen(lang) ? "listen" : "tr"]);
  const out = [], all = levelSents(lang, li);
  for (let k = 0; k < n; k++) {
    const ui = order[k % order.length], pool = units[ui].lessons.flat(), s = pool[Math.floor(Math.random() * pool.length)];
    let kind = kinds[k % kinds.length];
    const others = f => [...new Set(all.filter(x => x.id !== s.id && x.tr !== s.tr).map(f))];
    let q = null;
    if (kind === "cloze") { const c = clozeFor(s); if (c) q = Object.assign(c, { kind, lv: li, type: "tcloze" }); else kind = "rev"; }
    if (!q && kind === "rev") { const o = others(x => x.t).filter(x => x !== s.t); q = { type: "trev", kind, s, lv: li, opts: shuffle([s.t, ...pickN(o, 3)]), answer: s.t }; }
    if (!q) q = { type: "tchoose", kind, s, lv: li, opts: shuffle([s.tr, ...pickN(others(x => x.tr), 3)]), answer: s.tr };
    out.push(q);
  }
  return out;
}
function openTest() {
  if (typeof checkOfflineAccess === "function" && !checkOfflineAccess()) return;
  const lang = S.lang;
  newPlayer({ mode: "test", lang, queue: testBlock(lang, 0, TEST_BLOCK), answers: [], tb: { li: 0, asked: 0, right: 0, extra: false }, tdone: false });
  renderStep();
}
function testAnswer(st, ok) {
  P.answers.push({ lv: st.lv, ok, kind: st.kind });
  const tb = P.tb; tb.asked++; if (ok) tb.right++;
  const target = tb.extra ? TEST_BLOCK + TEST_EXTRA : TEST_BLOCK;
  if (tb.asked < target) return;
  const need = tb.extra ? 4 : 3;
  if (tb.right >= need) {
    if (tb.li >= LEVELS.length - 1) { P.tdone = true; return; }
    P.tb = { li: tb.li + 1, asked: 0, right: 0, extra: false };
    P.queue.push(...testBlock(P.lang, tb.li + 1, TEST_BLOCK));
  } else if (!tb.extra && tb.right === 2) {
    tb.extra = true; P.queue.push(...testBlock(P.lang, tb.li, TEST_EXTRA));
  } else P.tdone = true;
}
function finishTest() {
  const lang = P.lang, A = P.answers;
  const per = LEVELS.map((lv, li) => { const a = A.filter(x => x.lv === li); return { n: a.length, r: a.filter(x => x.ok).length }; });
  let top = -1; for (let i = 0; i < 6; i++) { const e = per[i]; if (e.n && (e.r >= (e.n > TEST_BLOCK ? 4 : 3))) top = i; else break; }
  const start = Math.min(5, top + 1), full = top === 5;
  const asked = A.length, right = A.filter(x => x.ok).length;
  P.bar.style.width = "100%";
  P.body.replaceChildren(); P.foot.replaceChildren();
  P.body.append(h("div", { class: "result" },
    mascot(84),
    h("div", { class: "kicker", text: "Seviye testi bitti" }),
    h("h2", { text: (full ? "Çok iyi! " : "") + "Önerilen başlangıç: " + LEVELS[start].id }),
    h("p", { class: "muted", text: (top >= 0 ? LEVELS[top].id + " seviyesine kadar rahat ilerledin. " : "") + LEVELS[start].name + " seviyesinden başlaman iyi olur. Alt seviyelerdeki dersler açık kalır, istediğin zaman tekrar edebilirsin." + (asked < 8 ? " Test kısa sürdüğü için sonuç kesin değil; çok kolay ya da zor gelirse seviyeyi değiştirebilirsin." : "") }),
    h("div", { class: "learned" }, per.filter(e => e.n).map((e, i) => h("div", {}, h("b", { text: LEVELS[i].id + " · " + LEVELS[i].name }), h("small", { text: e.r + " / " + e.n + " doğru" })))),
    h("p", { class: "muted", style: "font-size:13px", text: asked + " sorudan " + right + " doğru." })));
  const go1 = s0 => { S.start[lang] = s0; S.placed[lang] = true; S.view[lang] = s0; S.track = "cefr"; persist(); closePlayer(); };
  put(P.foot, h("button", { class: "btn", type: "button", text: LEVELS[start].id + " seviyesinden başla", onclick: () => go1(start) }),
    start > 0 ? h("button", { class: "linkbtn", type: "button", style: "margin-top:8px", text: "A1'den başlamayı tercih ederim", onclick: () => go1(0) }) : null);
}
/* ---------- okuma ve dinleme ---------- */
const rdList = (lang, li) => (CONTENT[lang].R || [])[li] || [];
const rdWords = t => t.split(/\s+/).length;
function openRD(li) {
  const lang = S.lang;
  if (!(CONTENT[lang].R || []).length) { toast("Bu dil için okuma metinleri henüz yok."); return; }
  if (li == null) li = Math.min(5, S.view[lang] != null ? S.view[lang] : curLevelIdx(lang));
  newPlayer({ mode: "rdlist", lang, ref: { lv: li }, queue: [] });
  drawRDList(li);
}
function drawRDList(li) {
  const lang = S.lang, list = rdList(lang, li);
  lessonEl.style.setProperty("--lc", "var(--l-" + li + ")");
  P.body.replaceChildren(); P.foot.replaceChildren(); P.bar.style.width = "0%";
  put(P.body, h("h2", { style: "font:700 24px/1.2 var(--font-display);margin:4px 0 6px", text: "Okuma ve dinleme" }),
    h("p", { class: "muted", text: "Kısa metinleri oku ya da sadece dinleyip soruları cevapla. Her metin 3 soru içerir." }),
    h("div", { class: "lv-grid", style: "margin:12px 0" }, LEVELS.map((lv, i) => h("button", { class: "lv", style: "--lc:var(--l-" + i + ")", type: "button", "aria-pressed": String(i === li), onclick: () => drawRDList(i) }, h("b", { text: lv.id })))),
    list.map((ps, i) => {
      const dr = S.rd[lang].includes(li + ":" + i + ":r"), dl = S.rd[lang].includes(li + ":" + i + ":l");
      return h("section", { class: "card rdcard" }, h("b", { text: ps.title }), h("small", { class: "muted", text: "≈" + rdWords(ps.text) + " kelime" }),
        h("div", { class: "actions" },
          h("button", { class: "btn sm", type: "button", text: (dr ? "✓ " : "") + "Oku", onclick: () => startRD(li, i, "r") }),
          h("button", { class: "btn ghost sm", type: "button", text: (dl ? "✓ " : "") + "Dinle", disabled: !canListen(lang), onclick: () => startRD(li, i, "l") })));
    }), !canListen(lang) ? h("p", { class: "muted", style: "font-size:13px", text: "Bu cihazda " + DATA[lang].name + " sesi bulunamadığı için dinleme kapalı." }) : null);
}
function startRD(li, i, kind) {
  if (typeof checkOfflineAccess === "function" && !checkOfflineAccess()) return;
  const lang = S.lang, ps = rdList(lang, li)[i]; if (!ps) return;
  const q = [{ type: "rdtext", ps }].concat(ps.qs.map((x, k) => ({ type: "rdq", ps, n: k + 1, of: ps.qs.length, q: x.q, opts: shuffle(x.o.slice()), answer: x.o[x.a] })));
  newPlayer({ mode: "rd", lang, ref: { lv: li }, queue: q, rd: { li, i, kind }, right: 0 });
  renderStep();
}
function finishRD() {
  const lang = P.lang, { li, i, kind } = P.rd, ps = rdList(lang, li)[i], key = li + ":" + i + ":" + kind, n = ps.qs.length;
  const first = !S.rd[lang].includes(key);
  let xp = first ? P.right * 3 + 6 + (P.right === n ? 3 : 0) : P.right, capped = false;
  if (!first || true) {
    if (!S.prac || S.prac.d !== today()) S.prac = { d: today(), n: 0 };
    if (!first) { const room = Math.max(0, XP_PRACTICE_CAP - S.prac.n); if (xp > room) { xp = room; capped = true; } S.prac.n += xp; }
  }
  if (first) S.rd[lang].push(key);
  addXP(xp, `${lang}:${key}`); markActive(); persist(); updateChips();
  P.bar.style.width = "100%"; P.body.replaceChildren(); P.foot.replaceChildren();
  put(P.body, h("div", { class: "result" }, mascot(84), h("div", { class: "kicker", text: kind === "l" ? "Dinleme bitti" : "Okuma bitti" }),
    h("h2", { text: P.right + " / " + n + " doğru" }),
    h("p", { class: "muted", text: "+" + xp + " XP" + (capped ? " · günlük tekrar sınırına ulaştın" : first ? "" : " · tekrar") }),
    h("section", { class: "card", style: "text-align:left" }, h("div", { class: "rdtext" }, ps.text), (S.rom && ps.rom) ? h("div", { class: "rom", text: ps.rom }) : null, h("div", { class: "rdtr", style: "margin-top:8px", text: ps.tr }),
      TTS ? h("div", { class: "listenrow", style: "margin-top:8px" }, h("button", { class: "spk", type: "button", "aria-label": "Dinle", onclick: () => speakLong(ps.text, lang) }, ico("speaker", 20)), h("span", { class: "muted", text: "Metni dinle" })) : null)));
  put(P.foot, h("button", { class: "btn", type: "button", text: "Listeye dön", onclick: () => { try { stopSpeech(); } catch (e) {} openRD(li); } }));
}
"use strict";

/* ---------- Sohbet (Chat UI & Controller) ---------- */
const AI = { turns: [], busy: false, ctl: null, scenario: "", scenarioLabel: "", scenarioDesc: "", lang: null, partial: "", wrap: null, draft: "", error: "", mode: "free", task: null, result: null, evaluating: false, engine: "local" };
const ENGINE_KEY = "cumle-cumle.engine";
try { if (localStorage.getItem(ENGINE_KEY) === "premium") AI.engine = "premium"; } catch (e) {}
function setEngine(e) { AI.engine = e; try { localStorage.setItem(ENGINE_KEY, e); } catch (x) {} }
/* Premium AI mi kullanılıyor? Görevler her zaman Premium'dur. Ücretsiz yol hiçbir zaman ağ çağrısı yapmaz. */
const aiIsPremium = () => AI.engine === "premium" || AI.mode === "task";
const AIV = {};

function parseAI(text) {
  const blocks = []; let cur = null, raw = null;
  for (const ln of (text || "").split("\n")) {
    const line = ln.trim(); if (!line) { raw = null; continue; }
    const m = line.match(/^(Cümle|Okunuş|Türkçesi|Düzeltme|Neden|Not)\s*:\s*(.*)$/i);
    if (!m) { if (raw) raw.text += " " + line; else { raw = { k: "raw", text: line }; blocks.push(raw); } cur = null; continue; }
    raw = null;
    const tag = m[1].toLowerCase(), val = m[2].trim();
    if (tag === "cümle") { cur = { k: "say", t: val, rom: "", tr: "" }; blocks.push(cur); }
    else if (tag === "düzeltme") { cur = { k: "fix", t: val, why: "" }; blocks.push(cur); }
    else if (tag === "okunuş" && cur && cur.k === "say") cur.rom = val;
    else if (tag === "türkçesi" && cur && cur.k === "say") cur.tr = val;
    else if (tag === "neden" && cur && cur.k === "fix") cur.why = val;
    else { blocks.push({ k: "note", text: val }); cur = null; }
  }
  return blocks;
}

function useSentence(t) {
  if (!AIV.ta) return;
  AIV.ta.value = t; AIV.ta.dispatchEvent(new Event("input")); AIV.ta.focus();
}

function fillAI(box, text, prevUser) {
  const lang = S.lang, kids = [];
  for (const b of parseAI(text)) {
    if ((b.k === "say" || b.k === "fix") && !b.t) continue;
    if (b.k === "say") {
      kids.push(h("div", { class: "ac say" },
        h("div", { class: "ac-k", text: DATA[lang].name }),
        h("div", { class: "ac-main" }, h("div", { class: "ac-t", text: b.t })),
        (S.rom && b.rom) ? h("div", { class: "ac-rom", text: b.rom }) : null,
        b.tr ? h("div", { class: "ac-tr", text: b.tr }) : null,
        h("div", { class: "ac-act" },
          h("button", { class: "pill sm", type: "button", "aria-label": "Cümleyi dinle", onclick: () => speak(b.t, lang) }, ico("speaker", 15), h("span", { style: "margin-left:4px", text: "Dinle" })),
          h("button", { class: "pill sm acc", type: "button", text: "Tekrar et", onclick: () => useSentence(b.t) })
        )));
    } else if (b.k === "fix") {
      kids.push(h("div", { class: "ac fix" },
        h("div", { class: "ac-k", text: "Düzeltme" }),
        (prevUser && prevUser.trim() !== b.t) ? [h("div", { class: "lab", text: "Senin cümlen" }), h("div", { class: "old", text: prevUser })] : null,
        h("div", { class: "lab", text: "Doğrusu" }),
        h("div", { class: "ac-main" }, h("div", { class: "new", style: "flex:1;min-width:0", text: b.t })),
        b.why ? h("div", { class: "ac-why", text: b.why }) : null));
    } else if (b.k === "note") kids.push(h("div", { class: "ac note", text: b.text }));
    else kids.push(h("div", { class: "bub ai", text: b.text }));
  }
  box.replaceChildren(...kids);
}

/* Sistem istemi SUNUCUDA kurulur; istemci yalnızca bağlam gönderir (dil, seviye, senaryo, öğrenilen cümleler). */
function aiContext() {
  const lang = S.lang, task = AI.mode === "task" ? AI.task : null;
  const ctx = {
    lang, level: task ? (task.lv === 6 ? "G" : lvInfo(task.lv).id) : LEVELS[curLevelIdx(lang)].id,
    correction: S.correctionEnabled !== false, fast: !!S.aiFast, mode: task ? "task" : "free",
    learned: learnedSents(lang).slice(-6).map(x => x.t)
  };
  if (task) { ctx.taskTitle = task.title; ctx.structures = (task.lv === 6 ? GREFS : REFS)[lang].filter(r => r.lv === task.lv && r.u === task.u).flatMap(r => r.sents).map(x => x.t).slice(0, 8); }
  else if (AI.scenarioLabel) { ctx.scenarioLabel = AI.scenarioLabel; ctx.scenarioDesc = AI.scenarioDesc; }
  return ctx;
}

function msgRow(content) { return h("div", { class: "mrow" }, avatar(S.lang, 32), content); }

function drawAIMsgs() {
  const box = AIV.msgs; if (!box) return;
  box.replaceChildren();
  if (!AI.turns.length && !AI.busy && !AI.result) {
    if (AI.mode === "task") box.append(h("div", { class: "empty", text: "Sahne hazırlanıyor…" }));
    else if (AI.engine === "premium") box.append(h("div", { class: "empty", text: (AI.scenarioLabel ? "Konu: " + AI.scenarioLabel + ". " : "") + "Gerçek yapay zekâ yanıtlar. Bir mesaj yaz; her gönderim 1 Premium AI mesajı sayılır." }));
    else { const w = h("div", { class: "aimsg" }); fillAI(w, PERSONA[S.lang].hello, ""); box.append(msgRow(w)); }
  }
  AI.turns.forEach((t, i) => {
    if (t.role === "user") box.append(h("div", { class: "bub me", text: t.content }));
    else { const w = h("div", { class: "aimsg" }); const prev = AI.turns[i - 1]; fillAI(w, t.content, prev && prev.role === "user" ? prev.content : ""); box.append(msgRow(w)); }
  });
  if (AI.busy && !AI.evaluating) {
    AI.wrap = h("div", { class: "aimsg" });
    if (AI.partial) { const last = AI.turns[AI.turns.length - 1]; fillAI(AI.wrap, AI.partial, last && last.role === "user" ? last.content : ""); } else AI.wrap.append(h("div", { class: "bub ai typing", "aria-label": PERSONA[S.lang].name + " yazıyor" }, h("i"), h("i"), h("i")));
    box.append(msgRow(AI.wrap));
  } else AI.wrap = null;
  if (AI.evaluating) box.append(msgRow(h("div", { class: "aimsg" }, h("div", { class: "bub ai typing" }, h("i"), h("i"), h("i")))));
  if (AI.result) box.append(taskResultCard(AI.result));
  if (AI.error) box.append(h("div", { class: "bub ai err", text: AI.error }));
  box.scrollTop = box.scrollHeight;
}

function userCount() { return AI.turns.filter(t => t.role === "user").length; }

function drawBanner() {
  const b = AIV.banner; if (!b) return;
  if (AI.mode !== "task" || !AI.task) { b.hidden = true; return; }
  b.hidden = false;
  const n = userCount(), need = AI.task.need, ready = n >= need && !AI.busy && !AI.result;
  b.replaceChildren(
    h("div", { class: "kicker", text: "Konuşma görevi" }),
    h("b", { text: lvInfo(AI.task.lv).id + " · " + AI.task.title }),
    h("div", { class: "bar" }, h("i", { style: "width:" + Math.min(100, n / need * 100) + "%" })),
    h("div", { class: "row" }, h("span", { class: "muted", text: Math.min(n, need) + " / " + need + " mesaj yaz" }),
      h("div", { style: "display:flex;gap:6px" },
        h("button", { class: "btn sm", type: "button", text: "Görevi bitir", disabled: !ready, onclick: finishTask }),
        h("button", { class: "btn ghost sm", type: "button", text: "Çık", onclick: exitTask }))));
}

function renderAI() {
  if (AI.lang !== S.lang) {
    Object.assign(AI, { lang: S.lang, turns: [], scenario: "", scenarioLabel: "", scenarioDesc: "", mode: "free", task: null, result: null, error: "" });
    ChatProvider.reset();
  }
  const D = DATA[S.lang], pe = PERSONA[S.lang];
  const msgs = h("div", { class: "msgs", "aria-live": "polite" }); AIV.msgs = msgs;
  const banner = h("div", { class: "card tbanner", hidden: true }); AIV.banner = banner;
  const ta = h("textarea", { rows: "1", placeholder: D.name + " yaz ya da Türkçe sor…", "aria-label": "Mesajın", value: AI.draft }); AIV.ta = ta;
  const send = h("button", { class: "sendbtn", type: "button", "aria-label": "Gönder" });
  const engBox = h("div", { class: "eng" });
  const lock = h("div", { class: "pchatlock", hidden: true });
  const hintBox = h("div", {});
  const cost = h("div", { class: "pcost", hidden: true, text: "Her gönderim 1 Premium AI mesajı sayılır. Yerel sohbet sayılmaz." });
  const composer = h("div", { class: "composer" }, ta, send);

  const quotaOut = () => aiIsPremium() && premActive() && PREM.status.remaining <= 0;
  const setBtn = () => {
    const premBusy = AI.busy && aiIsPremium(); /* Premium yanıtı iptal edilemez: sunucu isteği işler */
    send.replaceChildren(ico(AI.busy && !premBusy ? "stop" : "send", 20));
    send.setAttribute("aria-label", premBusy ? "Yanıt bekleniyor" : AI.busy ? "Durdur" : "Gönder");
    send.disabled = AI.evaluating || premBusy || quotaOut() || (!AI.busy && !ta.value.trim());
  };
  AIV.setBtn = setBtn;

  /* Motor seçimi, kota ve kilit durumu */
  const drawEngine = () => {
    const free = AI.mode === "free", premOn = AI.engine === "premium";
    const locked = premOn && !premActive() && free;
    engBox.hidden = !free;
    const segBtn = (id, label) => h("button", { type: "button", text: label, "aria-pressed": String(AI.engine === id), onclick: () => { if (AI.busy) return; setEngine(id); AI.error = ""; renderAI(); } });
    const st = PREM.status;
    engBox.replaceChildren(
      h("div", { class: "seg", role: "group", "aria-label": "Sohbet türü" }, segBtn("local", "Yerel sohbet"), segBtn("premium", "Premium AI")),
      h("div", { class: "engq" }, premOn && premActive() ? [h("b", { text: String(st.remaining) }), " / " + st.limit + " mesaj", h("br"), "Yenilenme: " + fmtDate(st.nextResetAt)] : premOn ? "Premium gerekli" : "Sınırsız · ücretsiz"));
    lock.hidden = !locked; chips.hidden = locked; msgs.hidden = locked; composer.hidden = locked; cost.hidden = locked || !aiIsPremium();
    if (locked) {
      const signed = premSignedIn();
      lock.replaceChildren(h("span", { class: "pstar" }, ico("sparkle", 28, 1.8)), h("h3", { text: "Gerçek yapay zekâ ile konuş" }),
        h("p", { text: "Premium AI, seviyene ve öğrendiğin cümlelere göre her seferinde yeni yanıt üretir. Aylık 99,90 TL · 1.000 AI mesajı. Yıllık planda her ay 1.500 mesaj." }),
        h("button", { class: "btn sm", type: "button", text: signed ? "Premium'u incele" : "Giriş yap / Premium'u incele", onclick: () => openPremium("chat") }),
        h("button", { class: "linkbtn", type: "button", text: "Yerel sohbete dön (ücretsiz, sınırsız)", onclick: () => { setEngine("local"); renderAI(); } }));
    }
    hintBox.replaceChildren(quotaOut() ? h("div", { class: "hint", text: "Bu dönemki AI mesaj hakkın doldu. Haklar " + fmtDate(PREM.status.nextResetAt) + " tarihinde yenilenir. Yerel sohbet kullanmaya devam edebilirsin." }) : "");
    setBtn();
  };
  AIV.drawEngine = drawEngine;

  ta.addEventListener("input", () => {
    AI.draft = ta.value;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
    setBtn();
  });
  ta.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (!send.disabled && !AI.busy) doSend();
    }
  });

  const doSend = () => {
    const t = ta.value.trim();
    if (!t) return;
    ta.value = ""; AI.draft = ""; ta.style.height = "auto";
    sendAI(t, false);
    setBtn();
  };

  send.addEventListener("click", () => {
    if (AI.busy) { if (!aiIsPremium()) { AI.req = (AI.req || 0) + 1; AI.busy = false; AI.partial = ""; drawAIMsgs(); setBtn(); } } else doSend();
  });

  const chips = h("div", { class: "chips-row" }, CHAT_SCENARIOS.map(sc => h("button", {
    class: "pill", type: "button", text: sc.label, title: sc.desc, disabled: AI.busy, onclick: () => startScenario(sc)
  })));

  main.replaceChildren(h("div", { class: "chatwrap" },
    h("div", { class: "pheader" },
      avatar(S.lang, 46),
      h("div", { class: "pinfo" },
        h("b", { text: pe.name }),
        h("span", {}, h("i", { class: "dot" }), pe.role + " · " + (AI.mode === "task" && AI.task ? (AI.task.lv === 6 ? "Günlük kalıplar" : lvInfo(AI.task.lv).id) : LEVELS[curLevelIdx(S.lang)].id))),
      h("div", { class: "ptools" })),
    banner,
    engBox,
    AI.mode === "free" ? chips : null,
    msgs, lock, hintBox, cost, composer));

  drawEngine();
  drawAIMsgs();
  drawBanner();
  if (ta.value) { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 120) + "px"; }
}
PREM_LISTENERS.add(() => { if (V.tab === "ai" && !AI.busy && AIV.drawEngine && AIV.msgs && AIV.msgs.isConnected) AIV.drawEngine(); });

function startScenario(sc) {
  if (AI.busy) return;
  Object.assign(AI, { mode: "free", task: null, turns: [], scenario: sc.id, scenarioLabel: sc.label, scenarioDesc: sc.desc, error: "", result: null });
  if (AI.engine === "premium") { drawAIMsgs(); return; } /* Premium: konu bağlam olarak gider; ilk mesajı kullanıcı yazar (otomatik hak harcanmaz) */
  const opening = ChatProvider.startScenario(sc.id, S.lang);
  if (opening) {
    AI.turns.push({ role: "assistant", content: opening });
    drawAIMsgs();
  } else {
    sendAI(null);
  }
}

async function sendAI(userText, force) {
  if (AI.busy && !force) return;
  const premium = aiIsPremium();
  if (premium) {
    /* Ücretsiz kullanıcı Premium AI yoluna giremez: ağ çağrısı yapılmaz, Premium sayfası açılır. */
    if (!premActive()) { if (userText) { AI.draft = userText; } openPremium("chat"); return; }
    if (PREM.status.remaining <= 0) { AI.error = premErr({ code: "quota_exhausted", data: { nextResetAt: PREM.status.nextResetAt } }); if (userText) AI.draft = userText; drawAIMsgs(); return; }
  }
  const my = AI.req = (AI.req || 0) + 1;
  AI.error = ""; AI.partial = "";
  if (userText) AI.turns.push({ role: "user", content: userText });
  AI.busy = true;
  drawAIMsgs(); drawBanner(); AIV.setBtn && AIV.setBtn();

  try {
    if (premium) {
      const starting = !AI.turns.length && !userText;
      const text = await premAI("chat", aiContext(), (AI.mode === "task" ? AI.turns : AI.turns.slice(-20)).map(t => ({ role: t.role, content: t.content })), { starting });
      if (my !== AI.req) return;
      AI.turns.push({ role: "assistant", content: text });
    } else {
      // Yerel JS Sohbet Motoru (ücretsiz, sınırsız, ağ yok)
      const reply = await ChatProvider.sendMessage(userText, { lang: S.lang });
      if (my !== AI.req) return;
      if (reply) AI.turns.push({ role: "assistant", content: reply });
    }
  } catch (e) {
    if (my !== AI.req) return;
    AI.error = premErr(e);
    /* Başarısız Premium isteğinde sunucu hakkı iade eder; kullanıcının mesajı yazı alanına geri konur, çift baloncuk olmaz. */
    if (premium && userText && AI.turns.length && AI.turns[AI.turns.length - 1].role === "user") { AI.turns.pop(); AI.draft = userText; }
    if (e && e.code === "signed_out") openPremium("chat");
  } finally {
    if (my === AI.req) {
      AI.busy = false; AI.ctl = null; AI.partial = "";
      if (V.tab === "ai") {
        const keep = AI.draft; renderAI(); void keep;
      }
    }
  }
}
/* ---------- konuşma görevi ---------- */
function startTask(li, u) {
  const lang = S.lang;
  if (AI.busy && AI.ctl) AI.ctl.abort();
  /* Konuşma görevleri gerçek AI kullanır: yalnızca Premium. Ücretsiz kullanıcıda AI çağrısı yapılmaz. */
  if (!premActive()) { openPremium("task"); return; }
  Object.assign(AI, { lang, mode: "task", task: { lang, lv: li, u, title: levelData(lang, li).units[u].title, need: 5 }, turns: [], scenario: "", error: "", result: null, evaluating: false });
  go("ai"); sendAI(null, true);
}
function exitTask() {
  if (AI.busy && AI.ctl) AI.ctl.abort();
  AI.req = (AI.req || 0) + 1; AI.busy = false; AI.ctl = null;
  Object.assign(AI, { mode: "free", task: null, turns: [], result: null, error: "", evaluating: false });
  renderAI();
}
async function finishTask() {
  const task = AI.task; if (!task || AI.busy || userCount() < task.need) return;
  const D = DATA[task.lang];
  AI.evaluating = true; AI.busy = true; AI.error = ""; drawAIMsgs(); drawBanner(); AIV.setBtn && AIV.setBtn();
  const vt = AI.turns.filter(t => t.role === "user" && t.conf), pron = vt.length ? Math.round(vt.reduce((a, t) => a + t.conf, 0) / vt.length * 100) : null;
  try {
    const raw = await premAI("task_eval", { lang: task.lang, level: task.lv === 6 ? "G" : lvInfo(task.lv).id, taskTitle: task.title }, AI.turns.map(t => ({ role: t.role, content: t.content })));
    const jm = raw.match(/\{[\s\S]*\}/); if (!jm) throw { code: "bad_json" };
    const r = JSON.parse(jm[0]);
    const score = Math.max(0, Math.min(100, Math.round(Number(r && r.score) || 0)));
    const res = { score, summary: String((r && r.summary) || ""), strengths: Array.isArray(r && r.strengths) ? r.strengths.slice(0, 2).map(String) : [], fixes: Array.isArray(r && r.fixes) ? r.fixes.slice(0, 3).map(f => ({ yours: String(f.yours || ""), better: String(f.better || ""), why: String(f.why || "") })) : [], next: String((r && r.next) || ""), xp: 0, passed: score >= 60, lv: task.lv, u: task.u, sub: [["Dilbilgisi", r && r.grammar], ["Kelime", r && r.vocab], ["Akıcılık", r && r.fluency]].filter(x => Number.isFinite(+x[1])).map(x => [x[0], Math.max(0, Math.min(100, Math.round(+x[1])))]), pron };
    const k = taskKey(task.lv, task.u);
    if (res.passed && !S.tasks[task.lang].includes(k)) { S.tasks[task.lang].push(k); res.xp = XP_TASK; addXP(XP_TASK); markActive(); }
    persist(); updateChips();
    AI.result = res;
  } catch (e) { AI.error = premErr(e); }
  finally { AI.evaluating = false; AI.busy = false; if (V.tab === "ai") { drawAIMsgs(); drawBanner(); AIV.setBtn && AIV.setBtn(); } }
}
function taskResultCard(r) {
  return h("section", { class: "card tres" },
    h("div", { class: "kicker", text: "Görev sonucu" }),
    h("div", { class: "score", text: String(r.score) }),
    (r.sub && r.sub.length) || r.pron != null ? h("div", { class: "subs" }, (r.sub || []).concat(r.pron != null ? [["Telaffuz (tanıma)", r.pron]] : []).map(x => h("div", { class: "sub" }, h("span", { text: x[0] }), h("div", { class: "meter" }, h("i", { style: "width:" + x[1] + "%" })), h("b", { text: String(x[1]) })))) : null,
    h("p", { text: r.summary }),
    r.passed ? h("p", { style: "color:var(--good);font-weight:700", text: r.xp ? "Görev geçildi · +" + r.xp + " XP" : "Görev geçildi" }) : h("p", { style: "color:var(--bad);font-weight:700", text: "Geçmek için en az 60 puan gerekir. Tekrar dene." }),
    r.strengths.length ? [h("h3", { text: "İyi giden" }), h("ul", {}, r.strengths.map(x => h("li", { text: x })))] : null,
    r.fixes.length ? [h("h3", { text: "Düzeltmeler" }), r.fixes.map(f => h("div", { class: "fx" }, f.yours ? h("div", { style: "text-decoration:line-through;color:var(--bad)", text: f.yours }) : null, h("div", { style: "color:var(--good);font-weight:700", text: f.better }), f.why ? h("div", { class: "muted", style: "font-size:14px", text: f.why }) : null))] : null,
    r.next ? h("p", { class: "muted", style: "margin-top:10px", text: r.next }) : null,
    h("div", { class: "actions" },
      h("button", { class: "btn sm", type: "button", text: "Tekrar dene", onclick: () => startTask(r.lv, r.u) }),
      h("button", { class: "btn ghost sm", type: "button", text: "Yola dön", onclick: () => { exitTask(); go("path"); } })));
}
"use strict";

/* ---------- Cümle Cümle — Arkadaş Yönetimi Görünümü ---------- */

async function renderFriends() {
  if (typeof socialSyncProfile === "function" && (!SOCIAL.profile || !SOCIAL.initialized)) {
    socialSyncProfile().catch(() => {});
  }

  const wrap = h("div", { class: "friends-wrap" });
  main.replaceChildren(wrap);

  // Başlık
  wrap.append(
    h("div", { class: "chat-h" },
      h("h2", { text: "Arkadaşlar" }),
      h("button", {
        class: "btn ghost sm",
        type: "button",
        text: "Yenile",
        onclick: async () => {
          if (typeof socialSyncProfile === "function") await socialSyncProfile().catch(() => {});
          renderFriends();
        }
      })
    )
  );

  // Arama Alanı
  const searchInput = h("input", {
    class: "search",
    type: "search",
    id: "userSearchInput",
    placeholder: "Kullanıcı adı veya isim ile ara…",
    "aria-label": "Kullanıcı ara"
  });

  const searchResults = h("div", { class: "search-results", id: "userSearchResults" });
  wrap.append(searchInput, searchResults);

  let searchDebounce = null;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    const q = searchInput.value.trim();
    if (q.length < 2) {
      searchResults.replaceChildren();
      return;
    }
    searchDebounce = setTimeout(async () => {
      searchResults.replaceChildren(h("div", { class: "note-line", text: "Aranıyor…" }));
      const users = await socialSearchUsers(q);
      if (!users.length) {
        const msg = SOCIAL.lastSearchError || "Eşleşen kullanıcı bulunamadı.";
        searchResults.replaceChildren(h("div", { class: "note-line", text: msg }));
        return;
      }
      searchResults.replaceChildren(...users.map(u => {
        const initial = (u.displayName || "Ö").charAt(0).toUpperCase();
        let actionBtn = null;

        if (u.isSelf || u.friendshipStatus === "self") {
          actionBtn = h("span", {
            class: "friend-badge friend-badge-self",
            style: "font-size:12px;font-weight:700;color:#58cc02;background:rgba(88,204,2,0.12);padding:4px 10px;border-radius:12px;",
            text: "Sen (Kendi Hesabın)"
          });
        } else if (u.friendshipStatus === "accepted") {
          actionBtn = h("span", { class: "muted", style: "font-size:13px;font-weight:600", text: "✓ Arkadaşsınız" });
        } else if (u.friendshipStatus === "pending") {
          actionBtn = h("span", { class: "muted", style: "font-size:13px", text: u.isActionUser ? "İstek Gönderildi" : "İstek Geldi" });
        } else {
          actionBtn = h("button", {
            class: "btn sm",
            type: "button",
            text: "İstek Gönder",
            onclick: async () => {
              actionBtn.disabled = true;
              try {
                await socialSendRequest(u.uid);
                if (typeof toast === "function") toast("Arkadaşlık isteği gönderildi!");
                renderFriends();
              } catch (e) {
                if (typeof toast === "function") toast(e.message || "İstek gönderilemedi.");
                actionBtn.disabled = false;
              }
            }
          });
        }

        return h("div", {
          class: "frow",
          style: "cursor:pointer",
          onclick: () => showUserProfileDialog(u)
        },
          h("div", { class: "av placeholder-av", text: initial }),
          h("div", { class: "grow" },
            h("b", { text: u.displayName }),
            h("small", { class: "muted", text: "@" + u.username + (u.totalXp ? " · " + u.totalXp + " XP" : "") })
          ),
          h("div", { onclick: (e) => e.stopPropagation() }, actionBtn)
        );
      }));
    }, 350);
  });

  // Profil senkronizasyonu yap ve verileri çek
  await socialSyncProfile();
  const data = await socialLoadFriends();

  const contentArea = h("div", { class: "friends-content" });
  wrap.append(contentArea);

  // 1. Gelen İstekler
  if (data.incoming && data.incoming.length > 0) {
    contentArea.append(h("div", { class: "sec-h", text: `Gelen İstekler (${data.incoming.length})` }));
    const incList = h("div", { class: "requests-list" });
    data.incoming.forEach(req => {
      const initial = (req.displayName || "Ö").charAt(0).toUpperCase();
      incList.append(h("div", { class: "frow request-row" },
        h("div", { class: "av placeholder-av", text: initial }),
        h("div", { class: "grow" },
          h("b", { text: req.displayName }),
          h("small", { class: "muted", text: "@" + req.username })
        ),
        h("div", { style: "display:flex;gap:6px" },
          h("button", {
            class: "btn sm",
            type: "button",
            text: "Kabul Et",
            onclick: async () => {
              await socialRespondRequest(req.uid, "accept");
              if (typeof toast === "function") toast("Arkadaşlık kabul edildi!");
              renderFriends();
            }
          }),
          h("button", {
            class: "btn sm danger",
            type: "button",
            text: "Reddet",
            onclick: async () => {
              await socialRespondRequest(req.uid, "decline");
              renderFriends();
            }
          })
        )
      ));
    });
    contentArea.append(incList);
  }

  // 2. Giden İstekler
  if (data.outgoing && data.outgoing.length > 0) {
    contentArea.append(h("div", { class: "sec-h", text: `Gönderilen İstekler (${data.outgoing.length})` }));
    const outList = h("div", { class: "requests-list" });
    data.outgoing.forEach(req => {
      const initial = (req.displayName || "Ö").charAt(0).toUpperCase();
      outList.append(h("div", { class: "frow request-row" },
        h("div", { class: "av placeholder-av", text: initial }),
        h("div", { class: "grow" },
          h("b", { text: req.displayName }),
          h("small", { class: "muted", text: "@" + req.username + " · Yanıt bekleniyor" })
        ),
        h("button", {
          class: "btn sm ghost danger-text",
          type: "button",
          text: "İptal",
          onclick: async () => {
            await socialRespondRequest(req.uid, "cancel");
            renderFriends();
          }
        })
      ));
    });
    contentArea.append(outList);
  }

  // 3. Arkadaşlar Listesi
  contentArea.append(h("div", { class: "sec-h", text: `Arkadaşların (${(data.friends || []).length})` }));
  const friendsList = h("div", { class: "friends-list" });

  if (!data.friends || data.friends.length === 0) {
    if (typeof SOCIAL !== "undefined" && SOCIAL.lastFriendsError) {
      friendsList.append(h("div", { class: "empty card", style: "margin-top:8px" },
        mascot(56),
        h("h3", { text: "Bağlantı Gerekli", style: "margin:8px 0 4px" }),
        h("p", { class: "muted", text: "Arkadaşlar sekmesi için internet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz." }),
        h("button", { class: "btn sm", type: "button", style: "margin-top:10px", text: "Yeniden Dene", onclick: () => renderFriends() })
      ));
    } else {
      friendsList.append(h("div", { class: "empty card", style: "margin-top:8px" },
        mascot(56),
        h("h3", { text: "Henüz arkadaşın yok", style: "margin:8px 0 4px" }),
        h("p", { class: "muted", text: "Yukarıdaki arama çubuğundan arkadaşlarını arayıp istek gönderebilirsin." })
      ));
    }
  } else {
    data.friends.forEach(f => {
      const initial = (f.displayName || "Ö").charAt(0).toUpperCase();
      const subInfo = f.bio ? f.bio : ("@" + f.username + (f.totalXp ? " · " + f.totalXp + " XP" : ""));

      const itemBtn = h("div", {
        class: "frow friend-card-btn",
        style: "cursor:pointer",
        onclick: () => showUserProfileDialog(f)
      },
        h("div", { class: "av placeholder-av", text: initial }),
        h("div", { class: "grow", style: "text-align:left;min-width:0" },
          h("div", { style: "display:flex;justify-content:space-between;align-items:center" },
            h("b", { class: "friend-name", text: f.displayName }),
            h("span", { class: "friend-xp-pill", text: (f.weeklyXp || 0) + " XP" })
          ),
          h("small", { class: "friend-sub-text muted", text: subInfo })
        ),
        h("div", { style: "display:flex;align-items:center;gap:6px", onclick: (e) => e.stopPropagation() },
          h("button", {
            class: "btn ghost sm",
            type: "button",
            text: "Profil",
            onclick: () => showUserProfileDialog(f)
          })
        )
      );
      friendsList.append(itemBtn);
    });
  }

  contentArea.append(friendsList);
}

/* Arkadaş Seçenekleri Diyaloğu (Arkadaşlıktan çıkar, Engelle, Şikayet et) */
function showFriendOptionsDialog(friend) {
  const overlay = h("div", { class: "auth-confirm-ov", role: "dialog", "aria-modal": "true" });
  const box = h("div", { class: "auth-confirm-box card", style: "max-width:320px;text-align:left" },
    h("h3", { text: friend.displayName }),
    h("p", { class: "muted", style: "font-size:13px;margin:4px 0 16px", text: "@" + friend.username }),
    h("div", { style: "display:flex;flex-direction:column;gap:8px" },
      h("button", {
        class: "btn ghost",
        type: "button",
        style: "color:var(--bad);text-align:left",
        text: "Arkadaşlıktan Çıkar",
        onclick: async () => {
          overlay.remove();
          if (confirm(`${friend.displayName} adlı kullanıcıyı arkadaşlıktan çıkarmak istediğine emin misin?`)) {
            await socialRemoveFriend(friend.uid);
            if (typeof toast === "function") toast("Arkadaşlıktan çıkarıldı.");
            renderFriends();
          }
        }
      }),
      h("button", {
        class: "btn ghost",
        type: "button",
        style: "color:var(--bad);text-align:left",
        text: "Kullanıcıyı Engelle",
        onclick: async () => {
          overlay.remove();
          if (confirm(`${friend.displayName} adlı kullanıcıyı engellemek istediğine emin misin?`)) {
            await socialBlockUser(friend.uid);
            if (typeof toast === "function") toast("Kullanıcı engellendi.");
            renderFriends();
          }
        }
      }),
      h("button", {
        class: "btn ghost",
        type: "button",
        style: "text-align:left",
        text: "Şikâyet Et",
        onclick: () => {
          overlay.remove();
          showReportModal(friend);
        }
      }),
      h("button", {
        class: "btn",
        type: "button",
        style: "margin-top:8px",
        text: "Kapat",
        onclick: () => overlay.remove()
      })
    )
  );
  overlay.append(box);
  document.body.appendChild(overlay);
}

/* Şikayet Modal Penceresi */
function showReportModal(friend) {
  const overlay = h("div", { class: "auth-confirm-ov", role: "dialog", "aria-modal": "true" });
  const reasonSelect = h("select", { class: "search", style: "width:100%;margin:10px 0" },
    h("option", { value: "spam", text: "İstenmeyen mesaj / Spam" }),
    h("option", { value: "harassment", text: "Taciz veya hakaret" }),
    h("option", { value: "inappropriate", text: "Uygunsuz profil içeriği" }),
    h("option", { value: "other", text: "Diğer nedenler" })
  );
  const detailInput = h("input", {
    class: "search",
    type: "text",
    placeholder: "Ek açıklama (isteğe bağlı)",
    maxlength: "200"
  });

  const box = h("div", { class: "auth-confirm-box card" },
    h("h3", { text: "Kullanıcıyı Şikâyet Et" }),
    h("p", { class: "muted", style: "font-size:13px", text: `${friend.displayName} (@${friend.username}) hakkında şikayet oluştur.` }),
    reasonSelect,
    detailInput,
    h("div", { class: "auth-confirm-btns", style: "margin-top:14px" },
      h("button", { class: "btn ghost", type: "button", text: "İptal", onclick: () => overlay.remove() }),
      h("button", {
        class: "btn danger",
        type: "button",
        text: "Şikâyeti Gönder",
        onclick: async () => {
          const reason = reasonSelect.value;
          const details = detailInput.value.trim();
          try {
            await socialReportUser(friend.uid, reason, details);
            overlay.remove();
            if (typeof toast === "function") toast("Şikayetiniz iletildi. İncelenecektir.");
          } catch (e) {
            if (typeof toast === "function") toast("Şikayet gönderilemedi.");
          }
        }
      })
    )
  );
  overlay.append(box);
  document.body.appendChild(overlay);
}

/* ---------- KULLANICI / ARKADAŞ PROFİL DETAYI PENCERESİ ---------- */

async function showUserProfileDialog(userOrUid) {
  const uid = typeof userOrUid === "object" ? userOrUid.uid : userOrUid;
  if (!uid) return;

  const overlay = h("div", { class: "modal-overlay", id: "userProfileModal" });
  const dialog = h("div", { class: "user-profile-dialog" });
  overlay.append(dialog);

  const closeDialog = () => overlay.remove();
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeDialog();
  });

  dialog.append(
    h("button", {
      class: "profile-modal-close",
      type: "button",
      "aria-label": "Kapat",
      text: "✕",
      onclick: closeDialog
    }),
    h("div", { class: "note-line", style: "padding:24px 0;text-align:center", text: "Profil yükleniyor…" })
  );

  document.body.appendChild(overlay);

  // Profil verisini sunucudan çek
  const prof = await socialGetUserProfile(uid);
  if (!prof) {
    dialog.replaceChildren(
      h("button", { class: "profile-modal-close", type: "button", text: "✕", onclick: closeDialog }),
      h("div", { class: "empty", style: "padding:20px 0;text-align:center" },
        h("h3", { text: "Profil Bilgisi Alınamadı", style: "margin-bottom:6px" }),
        h("p", { class: "muted", text: "Kullanıcı bulunamadı veya sunucuya ulaşılamadı." })
      )
    );
    return;
  }

  const initial = (prof.displayName || "Ö").charAt(0).toUpperCase();

  // Öğrendiği Diller Bölümü
  const langsList = h("div", { class: "user-lang-section" },
    h("div", { class: "user-lang-section-title", text: "Öğrendiği Diller" })
  );

  if (Array.isArray(prof.learningLanguages) && prof.learningLanguages.length > 0) {
    prof.learningLanguages.forEach(l => {
      langsList.append(h("div", { class: "user-lang-card" },
        h("span", { class: "flag", text: l.flag || "🌐" }),
        h("div", { class: "info" },
          h("div", { class: "name", text: l.name || l.code }),
          h("div", { class: "detail", text: (l.completedLessons || 0) > 0 ? (l.completedLessons + " ders tamamlandı") : "Yeni başladı" })
        ),
        h("span", { class: "badge", text: l.level || "A1" })
      ));
    });
  } else {
    langsList.append(h("div", { class: "muted", style: "font-size:13px;padding:8px 0;text-align:center", text: "Henüz öğrenilen dil bilgisi bulunmuyor." }));
  }

  // Aksiyon Butonları
  const actions = h("div", { class: "user-profile-actions" });
  if (prof.isSelf) {
    actions.append(h("div", { class: "friend-badge friend-badge-self", style: "text-align:center;padding:10px;font-size:13px;font-weight:700", text: "Bu senin kendi hesabın" }));
  } else if (prof.friendshipStatus === "accepted") {
    actions.append(
      h("button", {
        class: "btn ghost sm danger-text",
        type: "button",
        style: "width:100%",
        text: "✕ Arkadaşlıktan Çıkar",
        onclick: async () => {
          if (!confirm(`${prof.displayName} arkadaş listenizden çıkarılsın mı?`)) return;
          closeDialog();
          await socialRemoveFriend(prof.uid);
          renderFriends();
        }
      })
    );
  } else if (prof.friendshipStatus === "pending") {
    actions.append(h("div", { class: "muted", style: "text-align:center;font-size:13px;padding:8px;background:rgba(255,255,255,0.05);border-radius:12px", text: prof.isActionUser ? "✓ Arkadaşlık isteği gönderildi (Yanıt bekleniyor)" : "Bu kullanıcıdan sana bekleyen arkadaşlık isteği var" }));
  } else {
    actions.append(
      h("button", {
        class: "btn sm",
        type: "button",
        style: "width:100%;font-weight:700",
        text: "➕ Arkadaş Ekle",
        onclick: async () => {
          try {
            await socialSendRequest(prof.uid);
            if (typeof toast === "function") toast("Arkadaşlık isteği gönderildi!");
            closeDialog();
            renderFriends();
          } catch (e) {
            if (typeof toast === "function") toast(e.message || "İstek gönderilemedi.");
          }
        }
      })
    );
  }

  dialog.replaceChildren(
    h("button", { class: "profile-modal-close", type: "button", text: "✕", onclick: closeDialog }),
    h("div", { class: "user-profile-head" },
      h("div", { class: "user-profile-av", text: initial }),
      h("div", { class: "user-profile-name", text: prof.displayName }),
      h("div", { class: "user-profile-user", text: "@" + prof.username }),
      prof.bio ? h("div", { class: "user-profile-bio", text: prof.bio }) : null
    ),
    h("div", { class: "user-stats-row" },
      h("div", { class: "user-stat-card" },
        h("div", { class: "val" }, ico("bolt", 14), " " + (prof.totalXp || 0)),
        h("div", { class: "lbl", text: "Toplam XP" })
      ),
      h("div", { class: "user-stat-card" },
        h("div", { class: "val" }, ico("flame", 14), " " + (prof.streak || 0)),
        h("div", { class: "lbl", text: "Günlük Seri" })
      ),
      h("div", { class: "user-stat-card" },
        h("div", { class: "val" }, ico("trophy", 14), " " + (prof.weeklyXp || 0)),
        h("div", { class: "lbl", text: "Haftalık XP" })
      )
    ),
    langsList,
    actions
  );
}

if (typeof globalThis !== "undefined") {
  globalThis.renderFriends = renderFriends;
  globalThis.showUserProfileDialog = showUserProfileDialog;
}
"use strict";

/* ---------- Cümle Cümle — Arkadaşlar Arası Haftalık Liderlik Tablosu & Rekabet ---------- */

let lbTimer = null;

async function renderLeaderboard() {
  if (V.tab !== "leaderboard") return;
  if (lbTimer) { clearInterval(lbTimer); lbTimer = null; }

  const wrap = h("div", { class: "lb-wrap" });
  main.replaceChildren(wrap);

  // Yükleniyor durumu
  wrap.append(
    h("div", { class: "chat-h" }, h("h2", { text: "Haftalık Rekabet" })),
    h("div", { class: "empty", text: "Liderlik tablosu yükleniyor…" })
  );

  const data = await socialLoadLeaderboard();
  if (V.tab !== "leaderboard") return;
  wrap.replaceChildren();

  // Kalan süre hesaplayıcı
  const formatRemaining = ms => {
    if (ms <= 0) return "Yeni dönem başlıyor…";
    const totalSec = Math.floor(ms / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (d > 0) return `${d} gün ${h} saat kaldı`;
    return `${h}s ${m}d ${s}sn kaldı`;
  };

  // Üst Başlık & Kalan Süre
  const headerCard = h("div", { class: "lb-header-card" },
    h("div", { class: "lb-header-top" },
      h("div", {},
        h("div", { class: "kicker", text: data.yearWeek ? "HAFTALIK LİG · " + data.yearWeek : "HAFTALIK LİG" }),
        h("h1", { class: "lb-title", text: "Arkadaş Ligi" })
      ),
      h("div", { class: "lb-time-badge" },
        ico("trophy", 16),
        h("span", { id: "lbTimeLeft", text: formatRemaining(data.remainingMs) })
      )
    ),
    h("p", { class: "muted", style: "font-size:13px;margin:6px 0 0", text: "Her Pazar gece yarısı sıfırlanır. Yalnızca arkadaşlarınla yarıştığın haftalık XP tablosu." })
  );

  // Sayacı her saniye güncelle
  let currentMs = data.remainingMs;
  lbTimer = setInterval(() => {
    currentMs = Math.max(0, currentMs - 1000);
    const timeEl = $("#lbTimeLeft");
    if (timeEl) timeEl.textContent = formatRemaining(currentMs);
    else { clearInterval(lbTimer); lbTimer = null; }
  }, 1000);

  wrap.append(headerCard);

  const list = data.list || [];

  if (list.length === 0) {
    if (typeof SOCIAL !== "undefined" && SOCIAL.lastLeaderboardError) {
      wrap.append(
        h("div", { class: "card empty", style: "margin-top:16px" },
          mascot(64),
          h("h3", { text: "Bağlantı Gerekli", style: "margin:8px 0 4px" }),
          h("p", { class: "muted", text: "Haftalık liderlik tablosu için internet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz." }),
          h("button", { class: "btn sm", type: "button", style: "margin-top:10px", text: "Yeniden Dene", onclick: () => renderLeaderboard() })
        )
      );
      return;
    }
    wrap.append(
      h("div", { class: "card empty", style: "margin-top:16px" },
        mascot(64),
        h("h3", { text: "Yarışacak kimse yok", style: "margin:8px 0 4px" }),
        h("p", { class: "muted", text: "Henüz arkadaş eklemedin. Arkadaşlar sekmesinden arkadaşlarını ekleyerek haftalık yarışa katıl!" }),
        h("button", { class: "btn sm", type: "button", style: "margin-top:10px", text: "Arkadaş Ekle", onclick: () => go("friends") })
      )
    );
    return;
  }

  // İlk 3 Podyumu (Podium)
  if (list.length >= 1) {
    const top1 = list[0];
    const top2 = list[1] || null;
    const top3 = list[2] || null;

    const mkPodiumCol = (item, place, heightCls) => {
      if (!item) return h("div", { class: "podium-col empty-podium" });
      const initial = (item.displayName || "Ö").charAt(0).toUpperCase();
      return h("div", {
        class: `podium-col place-${place}`,
        style: "cursor:pointer",
        title: "Profili Görüntüle",
        onclick: () => typeof showUserProfileDialog === "function" && showUserProfileDialog(item.uid)
      },
        h("div", { class: "podium-crown" }, place === 1 ? "👑" : place === 2 ? "🥈" : "🥉"),
        h("div", { class: `podium-av av-${place}` },
          item.avatarUrl ? h("img", { src: item.avatarUrl, class: "av" }) : h("div", { class: "av placeholder-av", text: initial })
        ),
        h("b", { class: "podium-name", text: item.displayName || item.username }),
        h("div", { class: "podium-xp" }, h("b", { text: item.weeklyXp }), " XP"),
        h("div", { class: `podium-step step-${place} ${heightCls}` },
          h("span", { class: "step-number", text: String(place) })
        )
      );
    };

    const podium = h("div", { class: "podium-row" },
      mkPodiumCol(top2, 2, "h-2"),
      mkPodiumCol(top1, 1, "h-1"),
      mkPodiumCol(top3, 3, "h-3")
    );

    wrap.append(podium);
  }

  // Kullanıcının Kendi Sırası Göstergesi
  const myItem = list.find(x => x.isMe);
  if (myItem) {
    const myRankCard = h("div", { class: "my-rank-banner" },
      h("div", { class: "my-rank-badge", text: "#" + myItem.rank }),
      h("div", { class: "grow" },
        h("div", { style: "font-weight:700", text: "Senin Sıran" }),
        h("div", { class: "muted", style: "font-size:12px", text: `${list.length} arkadaş arasında ${myItem.rank}. sıradasın` })
      ),
      h("div", { style: "text-align:right" },
        h("div", { style: "font-weight:700;color:var(--accent);font-size:16px", text: myItem.weeklyXp + " XP" }),
        h("small", { class: "muted", text: "bu hafta" })
      )
    );
    wrap.append(myRankCard);
  }

  // Tam Sıralama Listesi
  const listCard = h("div", { class: "lb-list card" });
  wrap.append(h("div", { class: "sec-h", text: "Tüm Sıralama" }), listCard);

  list.forEach(item => {
    const initial = (item.displayName || "Ö").charAt(0).toUpperCase();
    const isMe = item.isMe;

    const row = h("div", {
      class: "lb-row " + (isMe ? "me" : ""),
      style: "cursor:pointer",
      title: "Profili Görüntüle",
      onclick: () => typeof showUserProfileDialog === "function" && showUserProfileDialog(item.uid)
    },
      h("div", { class: "lb-rank-num", text: String(item.rank) }),
      h("div", { class: "av lb-av", text: initial }),
      h("div", { class: "grow lb-user-info" },
        h("b", { class: "lb-name", text: item.displayName + (isMe ? " (Sen)" : "") }),
        h("small", { class: "muted", text: "@" + item.username + " · Toplam: " + item.totalXp + " XP" })
      ),
      h("div", { class: "lb-xp-col" },
        h("b", { text: String(item.weeklyXp) }),
        h("span", { class: "muted", text: " XP" })
      )
    );
    listCard.append(row);
  });
}

if (typeof globalThis !== "undefined") {
  globalThis.renderLeaderboard = renderLeaderboard;
}

/* ---------- profil ---------- */
const MILESTONES = [3, 7, 14, 30, 60, 100, 200, 365];
const SAMPLE_LINE = {}; for (const c in LANGUAGES) SAMPLE_LINE[c] = LANGUAGES[c].sampleLine || "";

function renderCustomSelect({ id, value, options, onChange, ariaLabel }) {
  const current = options.find(o => o.value === value) || options[0] || {};
  let isOpen = false;

  const wrap = h("div", { class: "custom-select-wrap", id: id || "" });

  const btn = h("button", {
    type: "button",
    class: "custom-select-btn",
    "aria-label": ariaLabel || "",
    "aria-haspopup": "listbox",
    "aria-expanded": "false",
    onclick: (e) => {
      e.stopPropagation();
      toggle();
    }
  },
    current.code ? h("span", { class: "flag-code", text: current.code }) : null,
    h("span", { class: "custom-select-label", text: current.name || "" }),
    h("span", { class: "custom-select-caret", text: "▾" })
  );

  wrap.append(btn);

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    btn.setAttribute("aria-expanded", "false");
    const menu = wrap.querySelector(".custom-select-menu");
    if (menu) menu.remove();
  };

  const toggle = () => {
    if (isOpen) {
      close();
      return;
    }
    document.querySelectorAll(".custom-select-menu").forEach(m => m.remove());
    document.querySelectorAll(".custom-select-btn[aria-expanded='true']").forEach(b => b.setAttribute("aria-expanded", "false"));

    isOpen = true;
    btn.setAttribute("aria-expanded", "true");

    const menu = h("div", { class: "custom-select-menu", role: "listbox" },
      options.map(opt => {
        const isSelected = opt.value === value;
        return h("button", {
          type: "button",
          class: "custom-select-item" + (isSelected ? " active" : ""),
          role: "option",
          "aria-selected": String(isSelected),
          onclick: (e) => {
            e.stopPropagation();
            close();
            if (opt.value !== value) onChange(opt.value);
          }
        },
          opt.code ? h("span", { class: "flag-code", text: opt.code }) : null,
          h("span", { class: "custom-select-item-text", text: opt.name }),
          isSelected ? h("span", { class: "custom-select-check", text: "✓" }) : null
        );
      })
    );

    wrap.append(menu);
  };

  return wrap;
}

if (typeof document !== "undefined") {
  const closeCustomSelects = (e) => {
    if (!e.target.closest(".custom-select-wrap")) {
      document.querySelectorAll(".custom-select-menu").forEach(m => m.remove());
      document.querySelectorAll(".custom-select-btn[aria-expanded='true']").forEach(b => b.setAttribute("aria-expanded", "false"));
    }
  };
  document.addEventListener("click", closeCustomSelects);
  document.addEventListener("touchstart", closeCustomSelects, { passive: true });
}

function renderAchievementsGrid() {
  if (typeof ACHIEVEMENTS === "undefined") return h("div", {});
  if (typeof checkAchievements === "function") checkAchievements();
  const unlockedMap = S.achievements || {};
  const unlockedCount = Object.keys(unlockedMap).length;

  const header = h("div", { class: "ach-header", style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:12px" },
    h("span", { class: "ach-stat-badge", style: "background:rgba(88,204,2,0.12);color:#58cc02;font-weight:700;font-size:12px;padding:3px 10px;border-radius:99px;border:1px solid rgba(88,204,2,0.25)" }, unlockedCount + " / " + ACHIEVEMENTS.length + " Başarım"),
    h("span", { class: "muted", style: "font-size:12px" }, "Rozetleri topla, bonus XP kazan!")
  );

  const grid = h("div", { class: "ach-grid", style: "display:grid;grid-template-columns:repeat(auto-fill, minmax(130px, 1fr));gap:10px" },
    ACHIEVEMENTS.map(ach => {
      const isUnlocked = !!unlockedMap[ach.id];
      const prog = ach.progress ? ach.progress(isUnlocked) : { current: isUnlocked ? 1 : 0, total: 1 };
      const pct = Math.min(100, Math.round((prog.current / prog.total) * 100));

      return h("div", {
        class: "ach-card" + (isUnlocked ? " unlocked" : " locked"),
        style: isUnlocked
          ? "background:rgba(255,255,255,0.06);border:1px solid rgba(88,204,2,0.35);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:4px;box-shadow:0 4px 12px rgba(88,204,2,0.08)"
          : "background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:4px;opacity:0.75"
      },
        h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:2px" },
          h("span", { style: "font-size:24px;filter:" + (isUnlocked ? "none" : "grayscale(80%)") }, ach.icon),
          h("span", { style: "font-size:10px;font-weight:700;color:#58cc02;background:rgba(88,204,2,0.12);padding:1px 5px;border-radius:4px" }, "+" + ach.xpBonus + " XP")
        ),
        h("b", { style: "font-size:12px;color:#f8fafc;line-height:1.2", text: ach.title }),
        h("p", { style: "font-size:10.5px;color:#94a3b8;margin:2px 0 6px;line-height:1.25;flex:1", text: ach.desc }),
        h("div", { class: "bar", style: "height:4px;margin:0 0 4px" },
          h("i", { style: "width:" + pct + "%;background:" + (isUnlocked ? "#58cc02" : "var(--accent)") })
        ),
        h("div", { style: "display:flex;justify-content:space-between;align-items:center;font-size:10px" },
          isUnlocked
            ? h("span", { style: "color:#58cc02;font-weight:700" }, "✓ Açıldı")
            : h("span", { class: "muted" }, (prog.unit ? prog.current + "/" + prog.total + " " + prog.unit : pct + "%"))
        )
      );
    })
  );

  return h("div", {}, header, grid);
}

async function renderProfile() {
  if (V.nb) return renderNotebook();
  const me = ENV.me || (ENV.user ? await ENV.user.me().catch(() => null) : null);
  if (V.tab !== "profile" || V.nb) return;
  const user = (typeof AUTH !== "undefined" && AUTH.user) ? AUTH.user : null;
  const userEmail = (user && user.email) || (typeof PREM !== "undefined" && PREM.auth && PREM.auth.email) || "";
  // Ad Soyad bilgisi gerçek kayıt verisinden alınır; e-posta kesilerek üretilmez
  const displayName = (user && user.displayName) || (me && me.name) || (userEmail ? userEmail.split("@")[0] : "Öğrenci");
  const avatarLetter = (displayName ? displayName.charAt(0) : "Ö").toUpperCase();
  const lvl = Math.floor(S.xp / 100) + 1, into = S.xp % 100;
  const streak = curStreak(), nextM = MILESTONES.find(m => m > streak) || (Math.floor(streak / 100) + 1) * 100;
  const bio = h("input", { class: "search", id: "bio", type: "text", maxlength: "80", placeholder: "Kısa bir not (arkadaşların görür)", value: S.bio, "aria-label": "Kısa not" });
  let bioT = 0; const saveBio = () => { S.bio = bio.value.trim().slice(0, 80); persist(); };
  bio.addEventListener("input", () => { clearTimeout(bioT); bioT = setTimeout(saveBio, 600); });
  bio.addEventListener("change", () => { clearTimeout(bioT); saveBio(); toast("Kaydedildi"); });
  const cal = []; for (let i = 27; i >= 0; i--) { const n0 = new Date(), d = new Date(n0.getFullYear(), n0.getMonth(), n0.getDate() - i), v = S.days[dayStr(d)] || 0; cal.push(h("i", { class: "cd" + (v >= S.goal ? " hi" : v > 0 ? " lo" : "") + (i === 0 ? " now" : ""), title: dayStr(d) + (v ? " · " + v + " XP" : "") })); }
  const learningLangs = (Array.isArray(S.learningLanguages) ? S.learningLanguages : [S.lang])
    .filter(c => META[c] && DATA[c]);
  if (!learningLangs.includes(S.lang)) learningLangs.push(S.lang);
  LANG_CODES.forEach(c => {
    if (!learningLangs.includes(c)) {
      const dn = (S.done && S.done[c]) ? S.done[c].length : 0;
      if (dn > 0) learningLangs.push(c);
    }
  });
  const langCard = lang => {
    const li = curLevelIdx(lang), p = levelProgress(lang, li), tot = REFS[lang].length;
    const dn = REFS[lang].filter(r => isDone(lang, r.key)).length;
    const g = levelProgress(lang, 6);
    const isCur = lang === S.lang;

    const levelRows = LEVELS.slice(0, 6).map((lv, idx) => {
      const lp = levelProgress(lang, idx);
      if (!lp || lp.total === 0) return null;
      return h("div", {
        class: "profile-level-row" + (idx === li ? " current" : ""),
        style: "display:flex;align-items:center;gap:8px;padding:4px 0;font-size:12px;"
      },
        h("span", {
          style: "background:var(--l-" + idx + ");color:#fff;font-weight:700;font-size:10px;padding:1px 5px;border-radius:4px;min-width:24px;text-align:center"
        }, lv.id),
        h("div", { style: "flex:1;min-width:0" },
          h("div", { style: "display:flex;justify-content:space-between;margin-bottom:2px" },
            h("span", { style: "color:var(--ink);font-weight:600" }, lv.name),
            h("span", { class: "muted" }, lp.done + " / " + lp.total + " ders")
          ),
          h("div", { class: "bar", style: "height:4px;margin:0" },
            h("i", { style: "width:" + (lp.total ? (lp.done / lp.total * 100) : 0) + "%" })
          )
        )
      );
    }).filter(Boolean);

    return h("div", { class: "lvlcard", style: "flex-direction:column;align-items:stretch;gap:6px" },
      h("div", { style: "display:flex;align-items:center;gap:10px" },
        h("div", { class: "lvbadge", style: "background:var(--l-" + li + ");color:#fff", text: LEVELS[li].id }),
        h("div", { class: "grow" },
          h("div", { style: "display:flex;justify-content:space-between;gap:8px" },
            h("b", { text: DATA[lang].name + (isCur ? " (Öğrenilen)" : "") }),
            h("span", { class: "muted", text: dn + " / " + tot + " ders" })
          ),
          h("div", { class: "bar", style: "margin-top:6px" }, h("i", { style: "width:" + (tot ? (dn / tot * 100) : 0) + "%" })),
          h("small", { class: "muted", text: LEVELS[li].name + " · bu seviyede " + p.done + " / " + p.total + " ders · günlük kalıplar " + g.done + " / " + g.total })
        )
      ),
      levelRows.length ? h("div", { style: "margin-top:4px;border-top:1px solid rgba(255,255,255,0.06);padding-top:4px" }, levelRows) : null
    );
  };
  const goalSeg = h("div", { class: "seg" }, [20, 30, 50, 100].map(g => h("button", { type: "button", text: String(g), "aria-pressed": String(S.goal === g), onclick: () => { S.goal = g; persist(); renderProfile(); } })));
  const rateSeg = h("div", { class: "seg" }, [["Yavaş", 0.8], ["Normal", 0.95], ["Hızlı", 1.1]].map(([l, v]) => h("button", { type: "button", text: l, "aria-pressed": String(S.rate === v), onclick: () => { S.rate = v; persist(); renderProfile(); speak(SAMPLE_LINE[S.lang], S.lang); } })));
  main.replaceChildren(h("div", {},
    h("section", { class: "card" },
      h("div", { class: "pcard" },
        me && me.avatarUrl
          ? h("img", { class: "av", src: me.avatarUrl, alt: "" })
          : h("div", { class: "av", style: "display:flex;align-items:center;justify-content:center;font-weight:700;font-size:22px;background:var(--accent);color:#fff", text: avatarLetter }),
        h("div", { style: "min-width:0;flex:1" },
          h("h1", { text: displayName }),
          userEmail
            ? h("div", { class: "muted", style: "font-size:13px;margin-bottom:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", text: userEmail })
            : h("button", { class: "linkbtn", style: "padding:0;font-size:13px;margin-bottom:2px;color:var(--accent)", type: "button", text: "Giriş yap veya hesap oluştur ›", onclick: () => openPremium("profile") }),
          h("div", { class: "lvl", text: "Seviye " + lvl + " · sonraki seviyeye " + (100 - into) + " XP" }))),
      h("div", { class: "bar", style: "margin-top:12px" }, h("i", { style: "width:" + into + "%" })),
      h("div", { class: "stats3" }, h("div", { class: "stat" }, h("b", { text: String(S.xp) }), h("span", { text: "toplam XP" })), h("div", { class: "stat" }, h("b", { text: String(LANG_CODES.reduce((n, c) => n + learnedSents(c).length, 0)) }), h("span", { text: "cümle" })), h("div", { class: "stat" }, h("b", { text: String(LANG_CODES.reduce((n, c) => n + (S.tasks[c] || []).length, 0)) }), h("span", { text: "görev" })))),
    premEntryCard({ from: "profile" }),
    h("div", { class: "sec-h", text: "Seri" }),
    h("section", { class: "card streakcard" },
      h("div", { class: "sc-top" }, h("span", { class: "flame-big" }, ico("flame", 40, 2)), h("div", {}, h("b", { class: "sc-n", text: String(streak) }), h("span", { class: "muted", text: streak === 1 ? " gün" : " günlük seri" }))),
      h("div", { class: "sc-stats" }, h("span", {}, "En uzun seri ", h("b", { text: S.best + " gün" })), h("span", {}, ico("shield", 16), " Seri kalkanı ", h("b", { text: String(S.freeze) }))),
      h("div", { class: "bar", style: "margin-top:10px" }, h("i", { style: "width:" + Math.min(100, streak / nextM * 100) + "%" })),
      h("small", { class: "muted", text: "Sıradaki hedef: " + nextM + " gün · her 7. günde bir seri kalkanı kazanırsın" }),
      h("div", { class: "cal", role: "img", "aria-label": "Son 28 günün takvimi" }, cal)),
    h("div", { class: "sec-h", text: "Başarımlar ve Rozetler" }),
    h("section", { class: "card" }, renderAchievementsGrid()),
    h("div", { class: "sec-h", text: t("profile.levels_title") }),
    h("section", { class: "card" },
      (learningLangs.length ? learningLangs : [S.lang]).map(c => langCard(c)),
      h("button", {
        type: "button",
        class: "linkbtn",
        style: "display:flex;align-items:center;justify-content:center;gap:6px;margin-top:10px;padding:9px;border-radius:10px;background:rgba(255,255,255,0.04);border:1px dashed rgba(255,255,255,0.2);color:var(--brand-primary,#58cc02);font-weight:700;font-size:12.5px;cursor:pointer;width:100%",
        onclick: () => {
          if (typeof toggleLanguageDropdown === "function") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            toggleLanguageDropdown();
          }
        }
      }, "+ Yeni Bir Dil Öğrenmeye Başla")
    ),
    h("div", { class: "sec-h", text: t("profile.notebook_title") }),
    h("button", { class: "frow", type: "button", onclick: () => { V.nb = true; NB.q = ""; renderProfile(); } }, h("span", { class: "lvbadge" }, ico("book", 22)), h("div", { class: "grow" }, h("b", { text: DATA[S.lang].name + " · " + learnedSents(S.lang).length + " " + t("profile.sentences") }), h("small", { text: t("profile.notebook_desc") }))),
    h("div", { class: "sec-h", text: t("profile.settings_title") }),
    h("section", { class: "card" },
      h("div", { class: "srow" }, h("span", {}, t("profile.interface_language"), h("small", { text: t("profile.interface_language_sub") })),
        renderCustomSelect({
          id: "interfaceLangSelect",
          value: S.interfaceLanguage || "tr",
          ariaLabel: t("profile.interface_language"),
          options: LANG_CATALOG.filter(l => l.hasUI).map(l => ({
            value: l.code,
            name: l.name,
            code: l.code === "en" ? "GB" : (l.code === "ar" ? "SA" : l.code.toUpperCase())
          })),
          onChange: newCode => {
            I18N.setInterfaceLanguage(newCode);
            renderProfile();
            toast(t("common.saved"));
          }
        })),
      h("div", { class: "srow" }, h("span", {}, t("profile.learning_language"), h("small", { text: t("profile.learning_language_sub") })),
        renderCustomSelect({
          id: "learningLangSelect",
          value: S.activeLearningLanguage || S.lang,
          ariaLabel: t("profile.learning_language"),
          options: LANG_CATALOG.filter(l => l.hasCourse).map(l => ({
            value: l.code,
            name: l.name,
            code: l.code === "en" ? "GB" : l.code.toUpperCase()
          })),
          onChange: newCode => {
            setLearningLanguage(newCode);
            renderProfile();
            toast(t("common.saved"));
          }
        })),
      h("div", { class: "srow" }, h("span", {}, t("profile.daily_goal_label"), h("small", { text: t("profile.daily_goal_label_sub") })), goalSeg),
      h("div", { class: "srow" },
        h("span", {}, "Günlük Pratik Hatırlatıcısı", h("small", { text: "Hedefini kaçırmamak için yerel hatırlatıcı al" })),
        h("button", {
          class: "switch",
          type: "button",
          "aria-pressed": String(!!(S.notifications && S.notifications.enabled && S.notifications.dailyReminder !== false)),
          onclick: async () => {
            if (!S.notifications) S.notifications = { enabled: false, dailyReminder: true, streakWarning: true, reminderHour: 20 };
            if (!S.notifications.enabled) {
              const granted = typeof Notif !== "undefined" ? await Notif.requestPermission() : false;
              if (granted) {
                S.notifications.enabled = true;
                S.notifications.dailyReminder = true;
                toast("Günlük hatırlatıcı açıldı!");
              } else {
                toast("Tarayıcınızdan bildirim izni vermelisiniz.");
                return;
              }
            } else {
              S.notifications.dailyReminder = !S.notifications.dailyReminder;
              if (!S.notifications.dailyReminder && !S.notifications.streakWarning) S.notifications.enabled = false;
            }
            persist();
            renderProfile();
          }
        })),
      h("div", { class: "srow" },
        h("span", {}, "Seri Koruma Uyarısı", h("small", { text: "Serin sönmek üzereyken akşam bildirim al" })),
        h("button", {
          class: "switch",
          type: "button",
          "aria-pressed": String(!!(S.notifications && S.notifications.enabled && S.notifications.streakWarning !== false)),
          onclick: async () => {
            if (!S.notifications) S.notifications = { enabled: false, dailyReminder: true, streakWarning: true, reminderHour: 20 };
            if (!S.notifications.enabled) {
              const granted = typeof Notif !== "undefined" ? await Notif.requestPermission() : false;
              if (granted) {
                S.notifications.enabled = true;
                S.notifications.streakWarning = true;
                toast("Seri koruma uyarısı açıldı!");
              } else {
                toast("Tarayıcınızdan bildirim izni vermelisiniz.");
                return;
              }
            } else {
              S.notifications.streakWarning = !S.notifications.streakWarning;
              if (!S.notifications.dailyReminder && !S.notifications.streakWarning) S.notifications.enabled = false;
            }
            persist();
            renderProfile();
          }
        })),
      h("div", { class: "srow" },
        h("span", {}, "Bildirimi Test Et", h("small", { text: "Cihazında anlık bir test bildirimi gör" })),
        h("button", {
          class: "btn ghost sm",
          type: "button",
          text: "Test Et",
          onclick: () => {
            if (typeof Notif !== "undefined") Notif.sendTest();
          }
        })),
      DATA[S.lang].romanization ? h("div", { class: "srow" }, h("span", {}, t("profile.phonetic_transcription"), h("small", { text: t("profile.phonetic_transcription_sub") })), h("button", { class: "switch", type: "button", "aria-pressed": String(S.rom), "aria-label": t("profile.phonetic_transcription"), onclick: () => { S.rom = !S.rom; persist(); renderProfile(); } })) : null,
      h("div", { class: "srow" }, h("span", {}, t("profile.sentence_correction"), h("small", { text: t("profile.sentence_correction_sub") })), h("button", { class: "switch", type: "button", "aria-pressed": String(S.correctionEnabled !== false), "aria-label": t("profile.sentence_correction"), onclick: () => { S.correctionEnabled = !(S.correctionEnabled !== false); persist(); renderProfile(); } })),
      h("div", { class: "srow" }, h("span", {}, t("profile.speech_rate"), h("small", { text: t("profile.speech_rate_sub") })), rateSeg),
      h("div", { class: "srow" }, h("span", {}, "Doğal Konuşma Sesi", h("small", { text: "Duolingo stüdyo kalitesinde gerçek telaffuz" })), h("button", { class: "btn ghost sm", type: "button", text: "Sesi Test Et", onclick: () => speak(SAMPLE_LINE[S.lang], S.lang) })),
      user
        ? h("div", { class: "srow" }, h("span", {}, "Hesap", h("small", { text: (user.displayName ? user.displayName + " · " : "") + user.email })), h("button", { class: "btn sm danger", type: "button", text: "Çıkış Yap", onclick: confirmSignOut }))
        : null,
      user
        ? h("div", { class: "srow" }, h("span", {}, "Hesabı Sil", h("small", { text: "Tüm verilerin kalıcı olarak silinir" })), h("button", { class: "btn sm danger", type: "button", text: "Hesabımı Sil", onclick: confirmDeleteAccount }))
        : null,
      h("div", { class: "srow" }, h("span", {}, "Premium", h("small", { text: premActive() ? "Aktif · kalan " + PREM.status.remaining + " AI mesajı" : (typeof premConfigured === "function" && premConfigured() ? "Gerçek AI sohbet ve konuşma görevleri" : "Yakında aktif olacak") })), h("button", { class: "btn ghost sm", type: "button", text: premActive() ? "Yönet" : "İncele", onclick: () => openPremium("settings") })),
      h("div", { class: "srow" }, h("span", {}, "Ders sonrası Premium önerisi", h("small", { text: "Ders bitince ara sıra Premium'u hatırlatır" })), h("button", { class: "switch", type: "button", "aria-pressed": String(!promoLoad().never), "aria-label": "Ders sonrası Premium önerisi", onclick: () => { const p = promoLoad(); p.never = !p.never; promoSave(p); renderProfile(); } })),
      h("div", { class: "srow" }, h("span", {}, t("profile.level_test_label"), h("small", { text: t("profile.level_test_sub", { lang: DATA[S.lang].name }) })), h("button", { class: "btn ghost sm", type: "button", text: t("profile.start_test_btn"), onclick: openTest }))),
    h("div", { class: "sec-h", text: "Notun" }), bio,
    ENV.blocked ? h("div", { class: "note-line", text: "Profilin yalnızca bu cihazda kayıtlı. Paylaşılan kayıt için “Katkıda bulunan” erişimi gerekir." }) : null));
}
const NB = { q: "" };
function renderNotebook() {
  const lang = S.lang, list = h("div", {});
  const sents = learnedSents(lang);
  const draw = () => {
    const q = NB.q.trim().toLowerCase();
    const rows = sents.filter(s => !q || (s.t + " " + s.tr + " " + s.rom).toLowerCase().includes(q));
    if (!rows.length) { list.replaceChildren(h("div", { class: "empty" }, mascot(64), h("div", { text: sents.length ? "Eşleşen cümle yok." : "Henüz cümle öğrenmedin. İlk dersi bitirince cümleler burada birikir." }))); return; }
    list.replaceChildren(...rows.map(s => h("div", { class: "nrow" }, spkBtn(s.t, lang, "sm"), h("div", { class: "grow" }, h("b", { text: s.t }), (S.rom && s.rom) ? h("small", { text: s.rom }) : null, h("small", { text: s.tr + " · " + lvInfo(s.lv).id })))));
  };
  const input = h("input", { class: "search", type: "search", id: "nbSearch", placeholder: "Cümle ara", "aria-label": "Cümle ara", value: NB.q });
  input.addEventListener("input", () => { NB.q = input.value; draw(); });
  main.replaceChildren(h("div", {}, h("div", { class: "chat-h" }, h("button", { class: "xbtn", type: "button", "aria-label": "Geri", onclick: () => { V.nb = false; renderProfile(); } }, ico("back", 18)), h("h2", { text: DATA[lang].name + " cümle defterim" })), input, list));
  draw();
}

function confirmDeleteAccount() {
  const passInput = h("input", {
    type: "password",
    class: "search",
    placeholder: "Onaylamak için şifreni gir",
    "aria-label": "Hesap silme şifresi",
    style: "width:100%;margin:12px 0 6px"
  });
  const errBox = h("div", { class: "note-line", style: "color:var(--bad);display:none;margin-bottom:8px" });
  const submitBtn = h("button", { class: "btn danger", type: "button", text: "Hesabımı Kalıcı Olarak Sil" });
  const cancelBtn = h("button", { class: "btn ghost", type: "button", text: "İptal", onclick: () => overlay.remove() });

  submitBtn.onclick = async () => {
    const pass = passInput.value.trim();
    if (!pass) {
      errBox.textContent = "Lütfen hesap şifrenizi girin.";
      errBox.style.display = "block";
      passInput.focus();
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = "Siliniyor…";
    errBox.style.display = "none";
    try {
      if (typeof authDeleteAccount === "function") {
        await authDeleteAccount(pass);
      } else {
        if (typeof socialDeleteAccount === "function") await socialDeleteAccount();
        if (typeof authSignOut === "function") await authSignOut();
      }
      overlay.remove();
      if (typeof toast === "function") toast("Hesabın ve tüm verilerin başarıyla silindi.");
    } catch (e) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Hesabımı Kalıcı Olarak Sil";
      const code = e.code || e.message;
      let msg = (typeof AUTH_ERR_MESSAGES !== "undefined" && AUTH_ERR_MESSAGES[code]) || e.message || "Hesap silinemedi. Lütfen tekrar deneyin.";
      if (code === "INVALID_PASSWORD" || code === "INVALID_LOGIN_CREDENTIALS") {
        msg = "Girdiğiniz şifre hatalı. Hesap silinmedi.";
      }
      errBox.textContent = msg;
      errBox.style.display = "block";
    }
  };

  const overlay = h("div", { class: "auth-confirm-ov", role: "dialog", "aria-modal": "true" },
    h("div", { class: "auth-confirm-box card", style: "max-width:380px" },
      h("h3", { text: "Hesabımı ve Tüm Verilerimi Sil" }),
      h("p", { class: "muted", style: "font-size:13px", text: "Bu işlem geri alınamaz. İlerlemeniz, dersleriniz, arkadaşlar ve mesajlarınız kalıcı olarak silinir." }),
      passInput,
      errBox,
      h("div", { class: "auth-confirm-btns", style: "display:flex;gap:8px;margin-top:10px" },
        cancelBtn,
        submitBtn
      )
    )
  );
  document.body.appendChild(overlay);
  setTimeout(() => passInput.focus(), 100);
}

function confirmSignOut() {
  const overlay = h("div", { class: "auth-confirm-ov", role: "dialog", "aria-modal": "true" },
    h("div", { class: "auth-confirm-box card" },
      h("h3", { text: "Çıkış Yap" }),
      h("p", { text: "Çıkış yapmak istediğine emin misin?" }),
      h("div", { class: "auth-confirm-btns" },
        h("button", { class: "btn ghost", type: "button", text: "İptal", onclick: () => overlay.remove() }),
        h("button", { class: "btn danger", type: "button", text: "Çıkış Yap", onclick: () => {
          overlay.remove();
          if (typeof authSignOut === "function") {
            authSignOut();
            if (typeof toast === "function") toast("Başarıyla çıkış yapıldı");
          }
        } })
      )
    )
  );
  document.body.appendChild(overlay);
}

if (typeof globalThis !== "undefined") {
  globalThis.renderProfile = renderProfile;
  globalThis.confirmSignOut = confirmSignOut;
  globalThis.confirmDeleteAccount = confirmDeleteAccount;
}
"use strict";

/* ---------- Çok Dilli İlk Açılış ve Kurulum Sistemi (Onboarding) ---------- */
let obEl = null;

function maybeOnboard() {
  try {
    if (typeof localStorage !== "undefined" && localStorage.getItem("cumle_onboarded") === "1") {
      S.onboarded = true;
      S.onboardingCompleted = true;
    }
  } catch (e) {}
  if (S.onboardingCompleted || S.onboarded || obEl || P) return;

  const draft = {
    interfaceLanguage: S.interfaceLanguage || "tr",
    learningLanguage: S.activeLearningLanguage || S.lang || "en",
    goal: S.goal || 30,
    test: false,
    nativeSearch: "",
    learningSearch: ""
  };

  obEl = h("div", { class: "lesson ob", role: "dialog", "aria-label": t("onboarding.which_native_lang") });
  const appEl = $("#app") || document.body;
  appEl.append(obEl);

  const done = () => {
    S.interfaceLanguage = draft.interfaceLanguage;
    S.learningLanguages = Array.from(new Set([...(S.learningLanguages || []), draft.learningLanguage]));
    S.activeLearningLanguage = draft.learningLanguage;
    S.lang = draft.learningLanguage;
    S.goal = draft.goal;
    S.onboarded = true;
    S.onboardingCompleted = true;
    try { localStorage.setItem("cumle_onboarded", "1"); } catch (e) {}
    persist();

    if (obEl) {
      obEl.remove();
      obEl = null;
    }

    I18N.updateDirection(S.interfaceLanguage);
    if (typeof renderLangSeg === "function") renderLangSeg();
    if (typeof renderTabs === "function") renderTabs();
    if (typeof renderTab === "function") renderTab();

    if (draft.test && typeof openTest === "function") {
      openTest();
    }
  };

  const dots = (stepIndex, totalSteps = 4) => {
    const items = [];
    for (let i = 0; i < totalSteps; i++) {
      items.push(h("i", { class: i <= stepIndex ? "on" : "" }));
    }
    return h("div", { class: "obdots" }, items);
  };

  const choice = (title, sub, on, sel) =>
    h("button", { class: "obopt", type: "button", "aria-pressed": String(!!sel), onclick: on },
      h("b", { text: title }),
      sub ? h("small", { text: sub }) : null
    );

  const renderStep = n => {
    const body = h("div", { class: "obbody" });
    const foot = h("div", { class: "lfoot" });

    obEl.replaceChildren(h("div", { class: "obtop" }, dots(n, 4)), body, foot);

    // 1. Ekran: "Hangi dili konuşuyorsun?" (Doğrudan ilk açılış ekranı)
    if (n === 0) {
      const searchBox = h("input", {
        class: "search lang-search",
        type: "search",
        placeholder: t("onboarding.search_language"),
        value: draft.nativeSearch,
        "aria-label": t("onboarding.which_native_lang")
      });

      const listContainer = h("div", { class: "lang-list" });

      const updateList = () => {
        const matches = I18N.searchLanguages(draft.nativeSearch);
        listContainer.replaceChildren(...matches.map(l => {
          const isSelected = draft.interfaceLanguage === l.code;
          const isSupported = !!l.hasUI;
          return h("button", {
            class: "lang-item" + (isSelected ? " sel" : "") + (!isSupported ? " disabled" : ""),
            type: "button",
            "aria-disabled": String(!isSupported),
            onclick: () => {
              if (!isSupported) {
                toast(t("onboarding.ui_coming_soon", { lang: l.name }));
                return;
              }
              draft.interfaceLanguage = l.code;
              // KURAL 2: Konuştuğu dili seçtiği anda arayüz dili anında değişir!
              const ok = I18N.setInterfaceLanguage(l.code);
              if (ok) {
                // KURAL 3: Sonraki ekranda "Hangi dili öğrenmek istiyorsun?" sorusu gösterilir
                renderStep(1);
              }
            }
          },
          h("span", { class: "lang-flag", text: l.flag || "🌐" }),
          h("div", { class: "lang-info" },
            h("b", { text: l.name }),
            h("small", { text: isSupported ? t("onboarding.ready_badge") : t("onboarding.coming_soon") })
          ),
          isSupported
            ? (isSelected
                ? h("span", { class: "ico", style: "color:var(--accent)" }, ico("check", 18))
                : h("span", { class: "lang-badge ready", text: t("onboarding.ready_badge") }))
            : h("span", { class: "lang-badge soon", text: t("onboarding.coming_soon") }));
        }));
      };

      searchBox.addEventListener("input", e => {
        draft.nativeSearch = e.target.value;
        updateList();
      });

      put(body,
        h("h2", { text: t("onboarding.which_native_lang") }),
        h("p", { class: "muted", text: t("onboarding.step_of", { step: 1, total: 4 }) }),
        searchBox,
        listContainer
      );
      updateList();

      // İlk ekran olduğu için geri butonu gerekmez; doğrudan liste üzerinden seçim yapılır
    }

    // 2. Ekran: "Hangi dili öğrenmek istiyorsun?" (Seçilen arayüz dilinde)
    else if (n === 1) {
      const searchBox = h("input", {
        class: "search lang-search",
        type: "search",
        placeholder: t("onboarding.search_language"),
        value: draft.learningSearch,
        "aria-label": t("onboarding.which_learning_lang")
      });

      const listContainer = h("div", { class: "lang-list" });

      const updateList = () => {
        const matches = I18N.searchLanguages(draft.learningSearch);
        listContainer.replaceChildren(...matches.map(l => {
          const isNative = l.code === draft.interfaceLanguage;
          const isSelected = draft.learningLanguage === l.code;

          return h("button", {
            class: "lang-item" + (isSelected ? " sel" : ""),
            type: "button",
            disabled: isNative,
            onclick: () => {
              if (isNative) {
                toast(t("onboarding.already_native_warn"));
                return;
              }
              if (!l.hasCourse) {
                toast(`${l.name} ${t("onboarding.coming_soon").toLowerCase()}. Lütfen hazır dillerden birini seçin.`);
                return;
              }
              draft.learningLanguage = l.code;
              renderStep(2);
            }
          },
          h("span", { class: "lang-flag", text: l.flag || "🌐" }),
          h("div", { class: "lang-info" },
            h("b", { text: l.name }),
            h("small", { text: isNative ? t("onboarding.already_native_warn") : (l.hasCourse ? t("onboarding.ready_badge") : t("onboarding.coming_soon")) })
          ),
          isNative
            ? h("span", { class: "lang-badge soon", text: "Ana Dilin" })
            : (l.hasCourse
                ? h("span", { class: "lang-badge ready", text: t("onboarding.ready_badge") })
                : h("span", { class: "lang-badge soon", text: t("onboarding.coming_soon") }))
          );
        }));
      };

      searchBox.addEventListener("input", e => {
        draft.learningSearch = e.target.value;
        updateList();
      });

      put(body,
        h("h2", { text: t("onboarding.which_learning_lang") }),
        h("p", { class: "muted", text: t("onboarding.step_of", { step: 2, total: 4 }) }),
        searchBox,
        listContainer
      );
      updateList();

      foot.append(h("button", { class: "linkbtn", type: "button", text: t("common.back"), onclick: () => renderStep(0) }));
    }

    // 3. Ekran: Seviye Belirleme
    else if (n === 2) {
      put(body,
        h("h2", { text: t("onboarding.where_start") }),
        h("p", { class: "muted", text: t("onboarding.where_start_sub") }),
        choice(t("onboarding.find_level"), t("onboarding.find_level_sub"), () => { draft.test = true; renderStep(2); }, draft.test),
        choice(t("onboarding.start_a1"), t("onboarding.start_a1_sub"), () => { draft.test = false; renderStep(2); }, !draft.test)
      );
      foot.append(
        h("button", { class: "btn", type: "button", text: t("common.continue"), onclick: () => renderStep(3) }),
        h("button", { class: "linkbtn", type: "button", text: t("common.back"), onclick: () => renderStep(1) })
      );
    }

    // 4. Ekran: Günlük Hedef ve Başlama
    else {
      put(body,
        h("h2", { text: t("onboarding.daily_goal") }),
        h("p", { class: "muted", text: t("onboarding.daily_goal_sub") }),
        [
          [20, t("onboarding.goal_easy"), t("onboarding.goal_easy_sub")],
          [30, t("onboarding.goal_regular"), t("onboarding.goal_regular_sub")],
          [50, t("onboarding.goal_committed"), t("onboarding.goal_committed_sub")],
          [100, t("onboarding.goal_intense"), t("onboarding.goal_intense_sub")]
        ].map(([g, title, sub]) =>
          choice(`${g} XP · ${title}`, sub, () => { draft.goal = g; renderStep(3); }, draft.goal === g)
        )
      );
      foot.append(
        h("button", { class: "btn", type: "button", text: draft.test ? t("onboarding.start_test_btn") : t("onboarding.start_btn"), onclick: done }),
        h("button", { class: "linkbtn", type: "button", text: t("common.back"), onclick: () => renderStep(2) })
      );
    }
  };

  // Doğrudan "Hangi dili konuşuyorsun?" ekranıyla başla!
  renderStep(0);
}
/* ---------- başlangıç ---------- */
/* NOT: window.claude / Firestore (ENV.db, ensureKeys, hydrate) blokları
   artık kullanılmamaktadır. Backend SQLite + Node.js sunucusuna taşındı.
   Bu bloklar legacy/ klasörüne alındı (build.py, firestore.rules, rules-test/). */
async function initCaps() {
  /* Eski Firestore / window.claude bağlantısı kaldırıldı.
     Sosyal sistem, liderlik tablosu ve profil senkronizasyonu artık
     src/core/social.js üzerinden sunucu API'sine bağlanmaktadır. */
  maybeOnboard();
}

migrateP(); srsBackfill();
/* klavye açılınca yüksekliği görünür alana uydur (mobil) */
try {
  const vv = window.visualViewport, appEl = $("#app");
  if (vv && appEl) {
    const fit = () => { appEl.style.height = Math.round(vv.height) + "px"; if (vv.offsetTop) window.scrollTo(0, 0); };
    vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); fit();
  }
} catch (e) {}

async function startApp() {
  // 1. Uygulama açılışında oturum kontrolü (Gated Startup)
  let hasSession = false;
  try {
    if (typeof authCheckSession === "function") {
      hasSession = await authCheckSession();
    }
  } catch (e) {
    hasSession = false;
  }

  // 2. Oturum yoksa doğrudan giriş ekranını göster; özel alanlara erişimi kilitle
  if (!hasSession) {
    if (typeof showAuthScreen === "function") {
      showAuthScreen("signin");
    }
    return;
  }

  // 3. Geçerli oturum varsa doğrudan ana uygulamayı aç
  if (typeof hideAuthScreen === "function") {
    hideAuthScreen();
  } else {
    updateChips(); renderLangSeg(); renderTabs(); renderTab();
  }
  initCaps();
  if (typeof premInit === "function") premInit();
  if (typeof socialSyncProfile === "function") socialSyncProfile().catch(() => {});
  if (typeof checkAchievements === "function") checkAchievements();
  if (typeof Notif !== "undefined" && typeof Notif.checkAndNotify === "function") Notif.checkAndNotify();
}

startApp();
})();