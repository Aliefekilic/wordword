/* ---------- ders oynatıcı ---------- */
let P = null;
const lessonEl = $("#lesson");
function startLesson(kind, i) {
  const lang = S.lang, r = (kind === "G" ? GREFS : REFS)[lang][i];
  if (r.parts) { openParts(r); return; }
  openPlayer(r.sents, { lang, key: r.key, lv: r.lv }, false);
}
const XP_PRACTICE_CAP = 30;
const XP_TASK = 30;
const SRS_INT = [1, 2, 4, 7, 14, 30];
const dayNum = () => dd("2026-01-01", today());
/* Bir oturumda cümle başına tek sonuç: ilk denemede tüm alıştırmalar doğruysa başarılı.
   Vadesi gelmiş + doğru: kutu +1. Vadesi gelmemiş + doğru: değişmez (erken tekrar kutu yükseltmez).
   Yanlış: kutu 2 düşer (en az 0), yarın tekrar. */
function srsApply(lang, id, ok) {
  const e = S.srs[lang][id] || [0, dayNum()], due = e[1] <= dayNum();
  if (ok) { if (due) { const b = Math.min(5, e[0] + 1); S.srs[lang][id] = [b, dayNum() + SRS_INT[b]]; } }
  else S.srs[lang][id] = [Math.max(0, e[0] - 2), dayNum() + 1];
}
const srsNote = (P0, id, ok, retry) => { if (retry) return; const r = P0.srsRes || (P0.srsRes = {}); r[id] = r[id] !== false && ok; };
function migrateP() {
  if (S.migratedP) return;
  for (const lang in META) REFS[lang].filter(r => r.parts).forEach(r => { const b = r.key.slice(0, -1); if (S.done[lang].includes(b + "0") && S.done[lang].includes(b + "1") && !S.done[lang].includes(r.key)) S.done[lang].push(r.key); });
  S.migratedP = true;
}
function srsBackfill() {
  for (const lang in META) learnedSents(lang).forEach(x => { if (!S.srs[lang][x.id]) S.srs[lang][x.id] = [0, dayNum() + 1]; });
}
const dueSents = lang => Object.keys(S.srs[lang]).filter(id => S.srs[lang][id][1] <= dayNum() && SIDX[lang][id]).sort((a, b) => S.srs[lang][a][1] - S.srs[lang][b][1] || S.srs[lang][a][0] - S.srs[lang][b][0]).map(id => SIDX[lang][id]);
function addMistake(lang, id) { const a = S.mistakes[lang]; if (!a.includes(id)) { a.push(id); if (a.length > 40) a.shift(); } }
function delMistake(lang, id) { S.mistakes[lang] = S.mistakes[lang].filter(x => x !== id); }
function startMistakes() {
  const lang = S.lang, pool = S.mistakes[lang].map(id => SIDX[lang][id]).filter(Boolean);
  if (!pool.length) return;
  openPlayer(pickN(pool, 5), { lang, lv: curLevelIdx(lang) }, true);
}
function startReview() {
  const lang = S.lang, all = learnedSents(lang);
  if (all.length < 3) { toast("Tekrar için en az 3 cümle öğrenmelisin."); return; }
  const due = dueSents(lang).slice(0, 5), ids = new Set(due.map(x => x.id));
  const pick = due.concat(pickN(all.filter(x => !ids.has(x.id)), Math.max(0, 5 - due.length)));
  openPlayer(pick, { lang, lv: curLevelIdx(lang) }, true);
}
function newPlayer(extra) {
  lessonEl.hidden = false; lessonEl.replaceChildren();
  lessonEl.style.setProperty("--lc", "var(--l-" + ((extra.ref && extra.ref.lv != null) ? extra.ref.lv : 2) + ")");
  const bar = h("i"), close = h("button", { class: "xbtn", type: "button", "aria-label": t("lesson.exit_label") }, ico("close", 18));
  close.addEventListener("click", () => {
    if (!P.closing) { P.closing = true; close.replaceChildren(t("lesson.exit_confirm")); setTimeout(() => { if (P) { P.closing = false; close.replaceChildren(ico("close", 18)); } }, 3000); return; }
    closePlayer();
  });
  P = Object.assign({ i: 0, firstOk: 0, closing: false, bar, body: h("div", { class: "lbody" }), foot: h("div", { class: "lfoot" }) }, extra);
  lessonEl.append(h("div", { class: "lhead" }, close, h("div", { class: "pbar" }, bar)), P.body, P.foot);
}
function openParts(r) {
  if (typeof checkOfflineAccess === "function" && !checkOfflineAccess()) return;
  const lang = S.lang;
  const mk = c => ({ t: c[0], tr: c[1], rom: c[2] || "", note: "", lang, id: null });
  const parts = r.parts.map(mk);
  const unitL = r.unit.lessons, l0 = unitL[0] || [], all = unitL.flat();
  const core = t => t.replace(/…/g, "").replace(/\s+/g, " ").trim().replace(/[?!.,]+$/, "");
  const q = [{ type: "precap", sents: l0.slice(0, 2) }];
  parts.forEach((s, i) => q.push({ type: "intro", s, n: i + 1, of: parts.length }));
  const first = ENV.me && ENV.me.name ? String(ENV.me.name).trim().split(/\s+/)[0] : "";
  if (r.key === "A1:0:p" && first) q.push({ type: "intro", s: { t: (LANGUAGES[lang].introLine || "{name}").replace("{name}", first), tr: "Merhaba, ben " + first + ". Şimdi sen de kendini tanıt.", rom: lang === "ru" ? "Privet, menya zovut " + first + "." : "", note: "", lang, id: null }, n: parts.length + 1, of: parts.length + 1 });
  const cz = [];
  parts.forEach(pt => {
    const c = core(pt.t); if (c.length < 3) return;
    const pool = l0.concat(all.filter(x => !l0.includes(x)));
    for (const sent of pool) {
      const idx = sent.t.toLowerCase().indexOf(c.toLowerCase());
      if (idx < 0) continue;
      const rest = (sent.t.slice(0, idx) + sent.t.slice(idx + c.length)).replace(/[\s?!.,]/g, "");
      if (!rest) continue;
      const wrong = pickN(parts.filter(x => x !== pt).map(x => core(x.t)).filter(x => x && x.toLowerCase() !== c.toLowerCase()).sort((a, b) => Math.abs(a.length - c.length) - Math.abs(b.length - c.length)).slice(0, 4), 2);
      if (wrong.length < 2) continue;
      cz.push({ type: "pcloze", shown: sent.t.slice(0, idx) + "_____" + sent.t.slice(idx + c.length), tr: sent.tr, full: sent.t, opts: shuffle([sent.t.substr(idx, c.length), ...wrong]), answer: sent.t.substr(idx, c.length) });
      break;
    }
  });
  const queue = q.concat(shuffle(cz));
  newPlayer({ ref: { lang, key: r.key, lv: r.lv }, review: false, lang, sents: parts, queue, parts: true });
  P.exTotal = cz.length;
  renderStep();
}
function openPlayer(sents, ref, review) {
  if (typeof checkOfflineAccess === "function" && !checkOfflineAccess()) return;
  newPlayer({ ref, review, lang: ref.lang, sents, queue: buildQueue(sents, ref.lang, review) });
  P.exTotal = P.queue.filter(x => x.type !== "intro" && x.type !== "speak").length;
  renderStep();
}
function closePlayer() { P = null; lessonEl.hidden = true; lessonEl.replaceChildren(); try { stopSpeech(); } catch (e) {} updateChips(); renderTab(); }

function spkBtn(text, lang, cls, mult) {
  if (!TTS) return null;
  return h("button", { class: "spk " + (cls || ""), type: "button", "aria-label": "Dinle", onclick: () => speak(text, lang, mult) }, ico("speaker", cls === "big" ? 28 : 20));
}
function sentBlock(s, withSpk) {
  return h("div", { class: "sentcard" },
    h("div", { class: "grow" }, h("div", { class: "sent", text: s.t }), (S.rom && s.rom) ? h("div", { class: "rom", text: s.rom }) : null),
    withSpk ? spkBtn(s.t, s.lang) : null);
}
function tilesUI(tiles, onChange) {
  const placed = []; let locked = false;
  const zone = h("div", { class: "zone" }), bank = h("div", { class: "bank" });
  const mk = (i, inZone) => h("button", { class: "tile", type: "button", text: tiles[i], onclick: () => {
    if (locked) return;
    if (inZone) placed.splice(placed.indexOf(i), 1); else placed.push(i);
    draw(); onChange(placed.length);
  } });
  function draw() {
    zone.replaceChildren(...placed.map(i => mk(i, true)));
    bank.replaceChildren(...tiles.map((w, i) => placed.includes(i) ? h("span", { class: "tile ghost", text: w }) : mk(i, false)));
  }
  draw();
  return { clear: () => { if (locked) return; placed.length = 0; draw(); onChange(0); }, zone, bank, answer: () => placed.map(i => tiles[i]).join(" "), lock: () => { locked = true; } };
}
const PRAISE = ["Doğru!", "Harika!", "Tam isabet!", "Aynen öyle!", "Çok iyi!"];

function renderStep() {
  const st = P.queue[P.i];
  if (!st || (P.mode === "test" && P.tdone)) return P.mode === "test" ? finishTest() : P.mode === "rd" ? finishRD() : finish();
  const lang = P.lang, D = DATA[lang];
  P.bar.style.width = (P.i / P.queue.length * 100) + "%";
  P.body.replaceChildren(); P.foot.replaceChildren(); P.body.scrollTop = 0;
  const fb = h("div", { class: "fb", hidden: true, role: "status" });
  const btn = h("button", { class: "btn", type: "button" });
  P.foot.append(fb, btn);
  const next = () => { P.i++; renderStep(); };
  const judge = (ok, correctText, trEl) => {
    if (st.s && st.s.id && !P.mode && P.review) srsNote(P, st.s.id, ok, st.retry);
    if (st.s && st.s.id && !P.mode) { if (!ok) addMistake(lang, st.s.id); else if (P.review && !st.retry) delMistake(lang, st.s.id); }
    if (!ok && st.s && st.s.id) (P.missed = P.missed || new Set()).add(st.s.id);
    if (ok) { if (!st.retry && !st.peeked) P.firstOk++; } else if (!st.retry) P.queue.push(Object.assign({}, st, { retry: true }));
    fb.className = "fb " + (ok ? "good" : "bad"); fb.hidden = false;
    fb.replaceChildren(h("b", { text: ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : t("lesson.correct") }));
    if (!ok) fb.append(h("div", { class: "fbans", text: correctText }));
    /* Yanlış cevapta Türkçe ipucunu göster (cloze) */
    if (!ok && trEl) trEl.hidden = false;
    btn.textContent = t("lesson.continue"); btn.disabled = false; btn.onclick = next;
    btn.classList.toggle("bad", !ok);
  };
  const mcq = (opts, answer, onCheck, skip) => {
    let sel = null, locked = false; const els = [];
    opts.forEach(o => {
      const b = h("button", { class: "opt", type: "button", text: o, onclick: () => { if (locked) return; sel = o; els.forEach(x => x.el.classList.toggle("sel", x.o === o)); btn.disabled = false; } });
      els.push({ o, el: b }); P.body.append(b);
    });
    if (skip) P.body.append(h("button", { class: "opt skip", type: "button", text: t("lesson.idk"), onclick: () => { if (locked) return; locked = true; onCheck(null, els); } }));
    btn.textContent = skip ? t("lesson.continue") : t("lesson.check"); btn.disabled = true;
    btn.onclick = () => { locked = true; onCheck(sel, els); };
  };

  if (st.type === "intro") {
    const s = st.s;
    put(P.body, h("div", { class: "kicker", text: (P.parts ? t("lesson.new_part") : t("lesson.new_sentence")) + " " + st.n + " / " + st.of }), h("div", { style: "height:10px" }), sentBlock(s, true), h("div", { class: "tr", text: s.tr }), s.note ? h("div", { class: "note" }, h("b", { text: "Not" }), s.note) : null,
      TTS ? h("p", { class: "muted", style: "font-size:13px;margin-top:14px", text: (P.parts ? t("lesson.intro_listen_parts") : t("lesson.intro_listen")) }) : null);
    btn.textContent = t("lesson.continue"); btn.onclick = next;
    setTimeout(() => P && P.queue[P.i] === st && speak(s.t, lang), 250);
  } else if (st.type === "choose") {
    const s = st.s;
    P.body.append(h("p", { class: "prompt", text: t("lesson.meaning_question") }), sentBlock(s, true));
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      judge(sel === st.answer, s.t + "\n" + st.answer);
    });
  } else if (st.type === "precap") {
    put(P.body, h("h2", { style: "font:700 22px/1.2 var(--font-display);margin:6px 0 12px", text: t("lesson.saw_sentences") }),
      st.sents.map(s => [sentBlock(s, true), h("div", { class: "tr", style: "margin-top:8px", text: s.tr })]),
      h("p", { class: "muted", text: t("lesson.building_blocks_intro") }));
    btn.textContent = t("lesson.continue"); btn.onclick = next;
  } else if (st.type === "pcloze") {
    P.body.append(h("p", { class: "prompt", text: t("lesson.which_part_missing") }), h("div", { class: "sentcard" }, h("div", { class: "grow" }, h("div", { class: "sent", text: st.shown }))), h("div", { class: "tr", text: st.tr }));
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      judge(sel === st.answer, st.full);
      if (sel === st.answer && TTS) speak(st.full, lang);
    });
  } else if (st.type === "rchoose") {
    const s = st.s;
    P.body.append(h("p", { class: "prompt", text: t("lesson.reverse_question", { lang: D.name }) }), h("div", { class: "sentcard" }, h("div", { class: "sent", text: s.tr })));
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      judge(sel === st.answer, st.answer);
      if (sel === st.answer && TTS) speak(s.t, lang);
    });
  } else if (st.type === "cloze") {
    const s = st.s, toks = s.t.split(" ");
    const shown = toks.map((w, i) => i === st.idx ? "_____" + st.punct : w).join(" ");
    const trEl = h("div", { class: "tr", hidden: true, text: s.tr });
    const hintBtn = h("button", { class: "opt skip", type: "button", text: t("lesson.hint"), onclick: () => { trEl.hidden = false; st.peeked = true; } });
    P.body.append(h("p", { class: "prompt", text: t("lesson.fill_blank") }), h("div", { class: "sentcard" }, h("div", { class: "grow" }, h("div", { class: "sent", text: shown }))), trEl, hintBtn);
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      judge(sel === st.answer, s.t, trEl);
    });
  } else if (st.type === "rdtext") {
    const ps = st.ps, listen = P.rd.kind === "l", txt = h("div", { class: "rdtext", hidden: listen }), trEl = h("div", { class: "rdtr", hidden: true });
    put(txt, h("div", { text: ps.text }), (S.rom && ps.rom) ? h("div", { class: "rom", text: ps.rom }) : null); trEl.textContent = ps.tr;
    put(P.body, h("div", { class: "kicker", text: (listen ? "Dinleme" : "Okuma") + " · " + ps.title }), h("div", { style: "height:8px" }),
      h("p", { class: "prompt", text: listen ? t("lesson.listen_text") : t("lesson.read_text") }),
      h("div", { class: "listenrow" }, spkBtn("x", lang, "big") && h("button", { class: "spk big", type: "button", "aria-label": "Dinle", onclick: () => speakLong(ps.text, lang) }, ico("speaker", 28)), h("button", { class: "spk", type: "button", "aria-label": t("lesson.slow_listen"), onclick: () => speakLong(ps.text, lang, 0.7) }, ico("speaker", 20)), h("span", { class: "muted", text: t("lesson.normal_slow") })),
      txt,
      h("button", { class: "linkbtn", type: "button", text: listen ? t("lesson.show_text") : t("lesson.show_tr"), onclick: e => { if (listen) { txt.hidden = !txt.hidden; e.target.textContent = txt.hidden ? t("lesson.show_text") : t("lesson.hide_text"); } else { trEl.hidden = !trEl.hidden; e.target.textContent = trEl.hidden ? t("lesson.show_tr") : t("lesson.hide_tr"); } } }),
      trEl);
    btn.textContent = t("lesson.skip_to_questions"); btn.onclick = () => { try { stopSpeech(); } catch (e) {} next(); };
    if (listen) setTimeout(() => P && P.queue[P.i] === st && speakLong(ps.text, lang), 300);
  } else if (st.type === "rdq") {
    const listen = P.rd.kind === "l", ps = st.ps;
    const body = [h("div", { class: "kicker", text: t("lesson.question_n", { n: st.n }) + " / " + st.of }), h("div", { style: "height:8px" }), h("p", { class: "prompt", text: st.q })];
    if (listen) body.push(h("div", { class: "listenrow" }, h("button", { class: "spk", type: "button", "aria-label": t("lesson.listen_again"), onclick: () => speakLong(ps.text, lang) }, ico("speaker", 20)), h("button", { class: "spk", type: "button", "aria-label": t("lesson.slow_listen"), onclick: () => speakLong(ps.text, lang, 0.7) }, ico("speaker", 20)), h("span", { class: "muted", text: t("lesson.listen_again") })));
    else body.push(h("details", { class: "rdpeek" }, h("summary", { text: t("lesson.peek_text") }), h("div", { class: "rdtext" }, ps.text)));
    put(P.body, body);
    mcq(st.opts, st.answer, (sel, els) => {
      els.forEach(x => { x.el.classList.remove("sel"); if (x.o === st.answer) x.el.classList.add("good"); else if (x.o === sel) x.el.classList.add("bad"); });
      const ok = sel === st.answer; if (ok) P.right++;
      fb.className = "fb " + (ok ? "good" : "bad"); fb.hidden = false;
      fb.replaceChildren(h("b", { text: ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : t("lesson.correct") })); if (!ok) fb.append(h("div", { class: "fbans", text: st.answer }));
      btn.textContent = t("lesson.continue"); btn.disabled = false; btn.onclick = next; btn.classList.toggle("bad", !ok);
    }, true);
  } else if (st.type === "speak") {
    const s = st.s;
    const res = h("div", { class: "spres" }), status = h("div", { class: "muted", style: "text-align:center;font-size:14px", text: t("lesson.tap_mic") });
    const mic = h("button", { class: "speakmic", type: "button", "aria-label": "Konuş" }, ico("mic", 30));
    P.body.append(h("p", { class: "prompt", text: t("lesson.now_you_say") }), sentBlock(s, true), h("div", { class: "tr", text: s.tr }),
      h("div", { class: "listenrow", style: "margin-top:6px" }, spkBtn(s.t, lang, "", 0.65), h("span", { class: "muted", text: t("lesson.slow_listen") })),
      h("div", { style: "display:flex;justify-content:center;margin:14px 0 8px" }, mic), status, res);
    btn.textContent = t("lesson.skip_speak"); btn.classList.add("ghost"); btn.disabled = false; btn.onclick = next;
    const show = (heard, cmp, conf) => {
      const sc = cmp.score;
      res.replaceChildren(h("div", { class: "spwords" }, cmp.words.map(w => h("span", { class: "wd " + (w.ok ? "ok" : "no"), text: w.w + " " }))),
        h("div", { class: "muted", style: "font-size:13px", text: t("lesson.heard") + " " + (heard || "—") + (conf ? " · " + t("lesson.confidence", { n: Math.round(conf * 100) }) : "") }),
        h("p", { style: "font-weight:700;color:var(--" + (sc >= 70 ? "good" : "bad") + ")", text: sc >= 85 ? t("lesson.great_speak") : sc >= 60 ? t("lesson.good_speak") : t("lesson.retry_speak") }),
        h("p", { class: "muted", style: "font-size:12px", text: t("lesson.speech_note") }));
      if (sc >= 60) { btn.textContent = t("lesson.continue"); btn.classList.remove("ghost"); }
    };
    mic.onclick = () => {
      if (st.rec) { try { st.rec.stop(); } catch (e) {} return; }
      if (!SR || MIC.blocked) { status.textContent = t("lesson.mic_blocked"); return; }
      let got = false, err = "";
      try {
        const r = new SR(); r.lang = D.tts; r.interimResults = false; r.maxAlternatives = 3; r.continuous = false;
        r.onresult = e => {
          got = true; let best = null;
          Array.from(e.results[0]).forEach(a => { const c = speakCompare(s.t, a.transcript); if (!best || c.score > best.c.score) best = { a, c }; });
          show(best.a.transcript, best.c, best.a.confidence);
        };
        r.onerror = e => { err = e.error; if (err === "not-allowed" || err === "service-not-allowed") { MIC.blocked = true; status.textContent = t("lesson.mic_blocked_short"); } else if (err === "no-speech") status.textContent = t("lesson.no_sound"); else if (err !== "aborted") status.textContent = t("lesson.no_sound_detected"); };
        r.onend = () => { st.rec = null; mic.classList.remove("on"); if (got) status.textContent = t("lesson.try_again_mic"); else if (!err) status.textContent = t("lesson.no_sound"); };
        st.rec = r; mic.classList.add("on"); status.textContent = t("lesson.listening"); r.start();
      } catch (e) { st.rec = null; mic.classList.remove("on"); status.textContent = t("lesson.mic_failed"); }
    };
  } else if (st.type === "tchoose" || st.type === "trev" || st.type === "tcloze") {
    const s = st.s, tb = P.tb;
    P.bar.style.width = Math.min(95, (tb.li * TEST_BLOCK + tb.asked) / TEST_EST * 100) + "%";
    const head = [h("div", { class: "kicker", text: t("lesson.question_n", { n: P.answers.length + 1 }) }), h("div", { style: "height:8px" })];
    if (st.type === "tchoose") {
      const lis = st.kind === "listen";
      put(P.body, head, h("p", { class: "prompt", text: lis ? t("lesson.listen_heard") : t("lesson.meaning_question") }), lis ? h("div", { class: "listenrow" }, spkBtn(s.t, lang, "big"), spkBtn(s.t, lang, "", 0.65), h("span", { class: "muted", text: t("lesson.slow_listen") })) : sentBlock(s, true));
      if (lis) setTimeout(() => P && P.queue[P.i] === st && speak(s.t, lang), 250);
    } else if (st.type === "trev") {
      put(P.body, head, h("p", { class: "prompt", text: t("lesson.reverse_question", { lang: D.name }) }), h("div", { class: "sentcard" }, h("div", { class: "sent", text: s.tr })));
    } else {
      const toks = s.t.split(" ");
      put(P.body, head, h("p", { class: "prompt", text: t("lesson.fill_blank") }), h("div", { class: "sentcard" }, h("div", { class: "grow" }, h("div", { class: "sent", text: toks.map((w, i) => i === st.idx ? "_____" + st.punct : w).join(" ") }))), h("div", { class: "tr", text: s.tr }));
    }
    mcq(st.opts, st.answer, sel => { testAnswer(st, sel === st.answer); next(); }, true);
  } else {
    const s = st.s, listen = st.type === "listen";
    const ui = tilesUI(st.tiles, n => { btn.disabled = n === 0; });
    if (listen) {
      const shown = h("div", { class: "sent", style: "margin-top:12px" });
      P.body.append(h("p", { class: "prompt", text: t("lesson.listen_build") }),
        h("div", { class: "listenrow" }, spkBtn(s.t, lang, "big"), spkBtn(s.t, lang, "", 0.65), h("span", { class: "muted", text: t("lesson.slow_listen") })),
        h("button", { class: "linkbtn", type: "button", text: t("lesson.cant_hear"), onclick: () => { st.peeked = true; shown.textContent = s.t; } }), shown);
      setTimeout(() => P && P.queue[P.i] === st && speak(s.t, lang), 250);
    } else {
      P.body.append(h("p", { class: "prompt", text: t("lesson.build_sentence", { lang: D.name }) }), h("div", { class: "sentcard" }, h("div", { class: "sent", text: s.tr })));
    }
    P.body.append(ui.zone, ui.bank, h("button", { class: "linkbtn", type: "button", text: t("lesson.clear"), onclick: () => ui.clear() }));
    btn.textContent = t("lesson.check"); btn.disabled = true;
    btn.onclick = () => { ui.lock(); const norm = x => x.replace(/\s+/g, " ").trim(); const ok = norm(ui.answer()) === norm(s.t); judge(ok, s.t + (S.rom && s.rom ? "\n" + s.rom : "") + "\n" + s.tr); if (ok && TTS) speak(s.t, lang); };
  }
}
const MIL = { 1: "İlk gün tamam. Güzel bir başlangıç!", 2: "İki gün üst üste. Alışkanlık başlıyor!", 3: "Üç gün! Ritmi yakaladın.", 5: "Beş gün! Durmak yok.", 7: "Bir hafta aralıksız! Alışkanlık oturdu.", 14: "İki hafta! Gerçek bir istikrar.", 21: "Üç hafta! Bu artık rutinin.", 30: "Bir ay! Muhteşem.", 50: "50 gün! Efsane gidiyorsun.", 100: "100 gün! Sen artık bir dil insanısın." };
function showStreak(info, cb) {
  P.bar.style.width = "100%";
  P.body.replaceChildren(); P.foot.replaceChildren();
  const n = S.streak, msg = MIL[n] || (n + ". gün! Seriyi sürdürüyorsun.");
  put(P.body, h("div", { class: "streakscr" },
    h("div", { class: "sk-flame" }, ico("flame", 72, 1.8)),
    h("div", { class: "sk-num", text: String(n) }),
    h("div", { class: "sk-lab", text: t("lesson.day_streak") }),
    h("p", { class: "sk-msg", text: msg }),
    weekRow(),
    info.usedFreeze ? h("div", { class: "note", style: "margin-top:14px", text: "Bir günü kaçırmıştın; seri kalkanın serini kurtardı." }) : null,
    info.earned ? h("div", { class: "note", style: "margin-top:14px" }, h("b", { text: "Yeni!" }), "Seri kalkanı kazandın. Bir günü kaçırırsan serin bozulmaz.") : null));
  P.foot.append(h("button", { class: "btn", type: "button", text: t("lesson.continue"), onclick: cb }));
}
function finish() {
  const lang = P.lang, review = P.review, ref = P.ref;
  const acc = P.exTotal ? Math.round(P.firstOk / P.exTotal * 100) : 100;
  const first = !review && ref.key && !isDone(lang, ref.key);
  /* XP dengesi: yeni ders = 2 XP/doğru + 10 bitirme + 5 mükemmel (≈25-40 XP).
     Tekrar ve daha önce bitirilmiş dersler = 1 XP/doğru, günlük toplam 30 XP ile sınırlı. */
  let xp = first ? P.firstOk * 2 + 10 + (acc >= 90 ? 5 : 0) : P.firstOk;
  let capped = false;
  if (!first) {
    if (!S.prac || S.prac.d !== today()) S.prac = { d: today(), n: 0 };
    const room = Math.max(0, XP_PRACTICE_CAP - S.prac.n);
    if (xp > room) { xp = room; capped = true; }
    S.prac.n += xp;
  }
  addXP(xp, ref ? ref.key : "lesson"); const info = markActive();
  if (review && P.srsRes) for (const id in P.srsRes) if (S.srs[lang][id] || SIDX[lang][id]) srsApply(lang, id, P.srsRes[id]);
  if (first) { S.done[lang].push(ref.key); P.sents.forEach(x => { if (!x.id) return; const miss = P.missed && P.missed.has(x.id); S.srs[lang][x.id] = miss ? [0, dayNum() + 1] : [1, dayNum() + SRS_INT[1]]; }); }
  persist(); updateChips();
  if (typeof checkAchievements === "function") {
    checkAchievements({ completedLesson: true, perfect: P.firstOk === P.exTotal && P.exTotal > 0, acc });
  }
  const showResult = () => {
    P.bar.style.width = "100%";
    P.body.replaceChildren(); P.foot.replaceChildren();
    put(P.body, h("div", { class: "result" },
      mascot(84),
      h("div", { class: "kicker", text: review ? t("lesson.review_done") : t("lesson.lesson_done") }),
      h("h2", { text: acc >= 80 ? t("lesson.sentences_placed") : t("lesson.needs_practice") }),
      h("div", { class: "rstats" }, h("div", { class: "rstat" }, h("b", { text: "+" + xp }), h("span", { class: "muted", text: "XP" })), h("div", { class: "rstat" }, h("b", { text: acc + "%" }), h("span", { class: "muted", text: t("lesson.first_try_correct") }))),
      capped ? h("p", { class: "muted", style: "font-size:13px;margin:0 0 10px", text: t("lesson.practice_cap_note") }) : null,
      review ? null : h("div", { class: "learned" }, P.sents.map(s => h("div", { class: "lrw" }, h("div", { class: "grow" }, h("b", { text: s.t }), h("small", { text: s.tr })), spkBtn(s.t, lang, "sm")))),
      review ? null : lessonPromoCard()));
    P.foot.append(h("button", { class: "btn", type: "button", text: t("lesson.continue"), onclick: closePlayer }));
  };
  if (info.up) showStreak(info, showResult); else showResult();
}
