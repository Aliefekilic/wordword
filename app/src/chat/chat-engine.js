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
