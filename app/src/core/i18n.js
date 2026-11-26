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

