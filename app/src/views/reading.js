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
