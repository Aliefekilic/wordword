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

