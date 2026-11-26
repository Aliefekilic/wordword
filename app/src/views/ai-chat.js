"use strict";

/* ---------- Sohbet (Chat UI & Controller) ---------- */
const AI = { turns: [], busy: false, ctl: null, scenario: "", scenarioLabel: "", scenarioDesc: "", lang: null, partial: "", wrap: null, draft: "", error: "", mode: "free", task: null, result: null, evaluating: false, engine: "local" };
const ENGINE_KEY = "cumle-cumle.engine";
try { if (localStorage.getItem(ENGINE_KEY) === "premium") AI.engine = "premium"; } catch (e) {}
function setEngine(e) { AI.engine = e; try { localStorage.setItem(ENGINE_KEY, e); } catch (x) {} }
/* Premium AI mi kullanılıyor? Görevler her zaman Premium'dur. Ücretsiz yol hiçbir zaman ağ çağrısı yapmaz. */
const aiIsPremium = () => AI.engine === "premium" || AI.mode === "task";
const AIV = {};

function parseAI(text) {
  const blocks = []; let cur = null, raw = null;
  for (const ln of (text || "").split("\n")) {
    const line = ln.trim(); if (!line) { raw = null; continue; }
    const m = line.match(/^(Cümle|Okunuş|Türkçesi|Düzeltme|Neden|Not)\s*:\s*(.*)$/i);
    if (!m) { if (raw) raw.text += " " + line; else { raw = { k: "raw", text: line }; blocks.push(raw); } cur = null; continue; }
    raw = null;
    const tag = m[1].toLowerCase(), val = m[2].trim();
    if (tag === "cümle") { cur = { k: "say", t: val, rom: "", tr: "" }; blocks.push(cur); }
    else if (tag === "düzeltme") { cur = { k: "fix", t: val, why: "" }; blocks.push(cur); }
    else if (tag === "okunuş" && cur && cur.k === "say") cur.rom = val;
    else if (tag === "türkçesi" && cur && cur.k === "say") cur.tr = val;
    else if (tag === "neden" && cur && cur.k === "fix") cur.why = val;
    else { blocks.push({ k: "note", text: val }); cur = null; }
  }
  return blocks;
}

function useSentence(t) {
  if (!AIV.ta) return;
  AIV.ta.value = t; AIV.ta.dispatchEvent(new Event("input")); AIV.ta.focus();
}

function fillAI(box, text, prevUser) {
  const lang = S.lang, kids = [];
  for (const b of parseAI(text)) {
    if ((b.k === "say" || b.k === "fix") && !b.t) continue;
    if (b.k === "say") {
      kids.push(h("div", { class: "ac say" },
        h("div", { class: "ac-k", text: DATA[lang].name }),
        h("div", { class: "ac-main" }, h("div", { class: "ac-t", text: b.t })),
        (S.rom && b.rom) ? h("div", { class: "ac-rom", text: b.rom }) : null,
        b.tr ? h("div", { class: "ac-tr", text: b.tr }) : null,
        h("div", { class: "ac-act" },
          h("button", { class: "pill sm", type: "button", "aria-label": "Cümleyi dinle", onclick: () => speak(b.t, lang) }, ico("speaker", 15), h("span", { style: "margin-left:4px", text: "Dinle" })),
          h("button", { class: "pill sm acc", type: "button", text: "Tekrar et", onclick: () => useSentence(b.t) })
        )));
    } else if (b.k === "fix") {
      kids.push(h("div", { class: "ac fix" },
        h("div", { class: "ac-k", text: "Düzeltme" }),
        (prevUser && prevUser.trim() !== b.t) ? [h("div", { class: "lab", text: "Senin cümlen" }), h("div", { class: "old", text: prevUser })] : null,
        h("div", { class: "lab", text: "Doğrusu" }),
        h("div", { class: "ac-main" }, h("div", { class: "new", style: "flex:1;min-width:0", text: b.t })),
        b.why ? h("div", { class: "ac-why", text: b.why }) : null));
    } else if (b.k === "note") kids.push(h("div", { class: "ac note", text: b.text }));
    else kids.push(h("div", { class: "bub ai", text: b.text }));
  }
  box.replaceChildren(...kids);
}

/* Sistem istemi SUNUCUDA kurulur; istemci yalnızca bağlam gönderir (dil, seviye, senaryo, öğrenilen cümleler). */
function aiContext() {
  const lang = S.lang, task = AI.mode === "task" ? AI.task : null;
  const ctx = {
    lang, level: task ? (task.lv === 6 ? "G" : lvInfo(task.lv).id) : LEVELS[curLevelIdx(lang)].id,
    correction: S.correctionEnabled !== false, fast: !!S.aiFast, mode: task ? "task" : "free",
    learned: learnedSents(lang).slice(-6).map(x => x.t)
  };
  if (task) { ctx.taskTitle = task.title; ctx.structures = (task.lv === 6 ? GREFS : REFS)[lang].filter(r => r.lv === task.lv && r.u === task.u).flatMap(r => r.sents).map(x => x.t).slice(0, 8); }
  else if (AI.scenarioLabel) { ctx.scenarioLabel = AI.scenarioLabel; ctx.scenarioDesc = AI.scenarioDesc; }
  return ctx;
}

function msgRow(content) { return h("div", { class: "mrow" }, avatar(S.lang, 32), content); }

function drawAIMsgs() {
  const box = AIV.msgs; if (!box) return;
  box.replaceChildren();
  if (!AI.turns.length && !AI.busy && !AI.result) {
    if (AI.mode === "task") box.append(h("div", { class: "empty", text: "Sahne hazırlanıyor…" }));
    else if (AI.engine === "premium") box.append(h("div", { class: "empty", text: (AI.scenarioLabel ? "Konu: " + AI.scenarioLabel + ". " : "") + "Gerçek yapay zekâ yanıtlar. Bir mesaj yaz; her gönderim 1 Premium AI mesajı sayılır." }));
    else { const w = h("div", { class: "aimsg" }); fillAI(w, PERSONA[S.lang].hello, ""); box.append(msgRow(w)); }
  }
  AI.turns.forEach((t, i) => {
    if (t.role === "user") box.append(h("div", { class: "bub me", text: t.content }));
    else { const w = h("div", { class: "aimsg" }); const prev = AI.turns[i - 1]; fillAI(w, t.content, prev && prev.role === "user" ? prev.content : ""); box.append(msgRow(w)); }
  });
  if (AI.busy && !AI.evaluating) {
    AI.wrap = h("div", { class: "aimsg" });
    if (AI.partial) { const last = AI.turns[AI.turns.length - 1]; fillAI(AI.wrap, AI.partial, last && last.role === "user" ? last.content : ""); } else AI.wrap.append(h("div", { class: "bub ai typing", "aria-label": PERSONA[S.lang].name + " yazıyor" }, h("i"), h("i"), h("i")));
    box.append(msgRow(AI.wrap));
  } else AI.wrap = null;
  if (AI.evaluating) box.append(msgRow(h("div", { class: "aimsg" }, h("div", { class: "bub ai typing" }, h("i"), h("i"), h("i")))));
  if (AI.result) box.append(taskResultCard(AI.result));
  if (AI.error) box.append(h("div", { class: "bub ai err", text: AI.error }));
  box.scrollTop = box.scrollHeight;
}

function userCount() { return AI.turns.filter(t => t.role === "user").length; }

function drawBanner() {
  const b = AIV.banner; if (!b) return;
  if (AI.mode !== "task" || !AI.task) { b.hidden = true; return; }
  b.hidden = false;
  const n = userCount(), need = AI.task.need, ready = n >= need && !AI.busy && !AI.result;
  b.replaceChildren(
    h("div", { class: "kicker", text: "Konuşma görevi" }),
    h("b", { text: lvInfo(AI.task.lv).id + " · " + AI.task.title }),
    h("div", { class: "bar" }, h("i", { style: "width:" + Math.min(100, n / need * 100) + "%" })),
    h("div", { class: "row" }, h("span", { class: "muted", text: Math.min(n, need) + " / " + need + " mesaj yaz" }),
      h("div", { style: "display:flex;gap:6px" },
        h("button", { class: "btn sm", type: "button", text: "Görevi bitir", disabled: !ready, onclick: finishTask }),
        h("button", { class: "btn ghost sm", type: "button", text: "Çık", onclick: exitTask }))));
}

function renderAI() {
  if (AI.lang !== S.lang) {
    Object.assign(AI, { lang: S.lang, turns: [], scenario: "", scenarioLabel: "", scenarioDesc: "", mode: "free", task: null, result: null, error: "" });
    ChatProvider.reset();
  }
  const D = DATA[S.lang], pe = PERSONA[S.lang];
  const msgs = h("div", { class: "msgs", "aria-live": "polite" }); AIV.msgs = msgs;
  const banner = h("div", { class: "card tbanner", hidden: true }); AIV.banner = banner;
  const ta = h("textarea", { rows: "1", placeholder: D.name + " yaz ya da Türkçe sor…", "aria-label": "Mesajın", value: AI.draft }); AIV.ta = ta;
  const send = h("button", { class: "sendbtn", type: "button", "aria-label": "Gönder" });
  const engBox = h("div", { class: "eng" });
  const lock = h("div", { class: "pchatlock", hidden: true });
  const hintBox = h("div", {});
  const cost = h("div", { class: "pcost", hidden: true, text: "Her gönderim 1 Premium AI mesajı sayılır. Yerel sohbet sayılmaz." });
  const composer = h("div", { class: "composer" }, ta, send);

  const quotaOut = () => aiIsPremium() && premActive() && PREM.status.remaining <= 0;
  const setBtn = () => {
    const premBusy = AI.busy && aiIsPremium(); /* Premium yanıtı iptal edilemez: sunucu isteği işler */
    send.replaceChildren(ico(AI.busy && !premBusy ? "stop" : "send", 20));
    send.setAttribute("aria-label", premBusy ? "Yanıt bekleniyor" : AI.busy ? "Durdur" : "Gönder");
    send.disabled = AI.evaluating || premBusy || quotaOut() || (!AI.busy && !ta.value.trim());
  };
  AIV.setBtn = setBtn;

  /* Motor seçimi, kota ve kilit durumu */
  const drawEngine = () => {
    const free = AI.mode === "free", premOn = AI.engine === "premium";
    const locked = premOn && !premActive() && free;
    engBox.hidden = !free;
    const segBtn = (id, label) => h("button", { type: "button", text: label, "aria-pressed": String(AI.engine === id), onclick: () => { if (AI.busy) return; setEngine(id); AI.error = ""; renderAI(); } });
    const st = PREM.status;
    engBox.replaceChildren(
      h("div", { class: "seg", role: "group", "aria-label": "Sohbet türü" }, segBtn("local", "Yerel sohbet"), segBtn("premium", "Premium AI")),
      h("div", { class: "engq" }, premOn && premActive() ? [h("b", { text: String(st.remaining) }), " / " + st.limit + " mesaj", h("br"), "Yenilenme: " + fmtDate(st.nextResetAt)] : premOn ? "Premium gerekli" : "Sınırsız · ücretsiz"));
    lock.hidden = !locked; chips.hidden = locked; msgs.hidden = locked; composer.hidden = locked; cost.hidden = locked || !aiIsPremium();
    if (locked) {
      const signed = premSignedIn();
      lock.replaceChildren(h("span", { class: "pstar" }, ico("sparkle", 28, 1.8)), h("h3", { text: "Gerçek yapay zekâ ile konuş" }),
        h("p", { text: "Premium AI, seviyene ve öğrendiğin cümlelere göre her seferinde yeni yanıt üretir. Aylık 99,90 TL · 1.000 AI mesajı. Yıllık planda her ay 1.500 mesaj." }),
        h("button", { class: "btn sm", type: "button", text: signed ? "Premium'u incele" : "Giriş yap / Premium'u incele", onclick: () => openPremium("chat") }),
        h("button", { class: "linkbtn", type: "button", text: "Yerel sohbete dön (ücretsiz, sınırsız)", onclick: () => { setEngine("local"); renderAI(); } }));
    }
    hintBox.replaceChildren(quotaOut() ? h("div", { class: "hint", text: "Bu dönemki AI mesaj hakkın doldu. Haklar " + fmtDate(PREM.status.nextResetAt) + " tarihinde yenilenir. Yerel sohbet kullanmaya devam edebilirsin." }) : "");
    setBtn();
  };
  AIV.drawEngine = drawEngine;

  ta.addEventListener("input", () => {
    AI.draft = ta.value;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
    setBtn();
  });
  ta.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (!send.disabled && !AI.busy) doSend();
    }
  });

  const doSend = () => {
    const t = ta.value.trim();
    if (!t) return;
    ta.value = ""; AI.draft = ""; ta.style.height = "auto";
    sendAI(t, false);
    setBtn();
  };

  send.addEventListener("click", () => {
    if (AI.busy) { if (!aiIsPremium()) { AI.req = (AI.req || 0) + 1; AI.busy = false; AI.partial = ""; drawAIMsgs(); setBtn(); } } else doSend();
  });

  const chips = h("div", { class: "chips-row" }, CHAT_SCENARIOS.map(sc => h("button", {
    class: "pill", type: "button", text: sc.label, title: sc.desc, disabled: AI.busy, onclick: () => startScenario(sc)
  })));

  main.replaceChildren(h("div", { class: "chatwrap" },
    h("div", { class: "pheader" },
      avatar(S.lang, 46),
      h("div", { class: "pinfo" },
        h("b", { text: pe.name }),
        h("span", {}, h("i", { class: "dot" }), pe.role + " · " + (AI.mode === "task" && AI.task ? (AI.task.lv === 6 ? "Günlük kalıplar" : lvInfo(AI.task.lv).id) : LEVELS[curLevelIdx(S.lang)].id))),
      h("div", { class: "ptools" })),
    banner,
    engBox,
    AI.mode === "free" ? chips : null,
    msgs, lock, hintBox, cost, composer));

  drawEngine();
  drawAIMsgs();
  drawBanner();
  if (ta.value) { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 120) + "px"; }
}
PREM_LISTENERS.add(() => { if (V.tab === "ai" && !AI.busy && AIV.drawEngine && AIV.msgs && AIV.msgs.isConnected) AIV.drawEngine(); });

function startScenario(sc) {
  if (AI.busy) return;
  Object.assign(AI, { mode: "free", task: null, turns: [], scenario: sc.id, scenarioLabel: sc.label, scenarioDesc: sc.desc, error: "", result: null });
  if (AI.engine === "premium") { drawAIMsgs(); return; } /* Premium: konu bağlam olarak gider; ilk mesajı kullanıcı yazar (otomatik hak harcanmaz) */
  const opening = ChatProvider.startScenario(sc.id, S.lang);
  if (opening) {
    AI.turns.push({ role: "assistant", content: opening });
    drawAIMsgs();
  } else {
    sendAI(null);
  }
}

async function sendAI(userText, force) {
  if (AI.busy && !force) return;
  const premium = aiIsPremium();
  if (premium) {
    /* Ücretsiz kullanıcı Premium AI yoluna giremez: ağ çağrısı yapılmaz, Premium sayfası açılır. */
    if (!premActive()) { if (userText) { AI.draft = userText; } openPremium("chat"); return; }
    if (PREM.status.remaining <= 0) { AI.error = premErr({ code: "quota_exhausted", data: { nextResetAt: PREM.status.nextResetAt } }); if (userText) AI.draft = userText; drawAIMsgs(); return; }
  }
  const my = AI.req = (AI.req || 0) + 1;
  AI.error = ""; AI.partial = "";
  if (userText) AI.turns.push({ role: "user", content: userText });
  AI.busy = true;
  drawAIMsgs(); drawBanner(); AIV.setBtn && AIV.setBtn();

  try {
    if (premium) {
      const starting = !AI.turns.length && !userText;
      const text = await premAI("chat", aiContext(), (AI.mode === "task" ? AI.turns : AI.turns.slice(-20)).map(t => ({ role: t.role, content: t.content })), { starting });
      if (my !== AI.req) return;
      AI.turns.push({ role: "assistant", content: text });
    } else {
      // Yerel JS Sohbet Motoru (ücretsiz, sınırsız, ağ yok)
      const reply = await ChatProvider.sendMessage(userText, { lang: S.lang });
      if (my !== AI.req) return;
      if (reply) AI.turns.push({ role: "assistant", content: reply });
    }
  } catch (e) {
    if (my !== AI.req) return;
    AI.error = premErr(e);
    /* Başarısız Premium isteğinde sunucu hakkı iade eder; kullanıcının mesajı yazı alanına geri konur, çift baloncuk olmaz. */
    if (premium && userText && AI.turns.length && AI.turns[AI.turns.length - 1].role === "user") { AI.turns.pop(); AI.draft = userText; }
    if (e && e.code === "signed_out") openPremium("chat");
  } finally {
    if (my === AI.req) {
      AI.busy = false; AI.ctl = null; AI.partial = "";
      if (V.tab === "ai") {
        const keep = AI.draft; renderAI(); void keep;
      }
    }
  }
}
