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
