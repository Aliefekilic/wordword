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
