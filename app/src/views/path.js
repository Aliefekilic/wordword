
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
