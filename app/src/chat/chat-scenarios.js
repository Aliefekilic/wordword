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
