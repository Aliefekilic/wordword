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

