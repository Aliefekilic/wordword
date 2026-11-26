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
