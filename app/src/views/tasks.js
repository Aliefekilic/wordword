/* ---------- konuşma görevi ---------- */
function startTask(li, u) {
  const lang = S.lang;
  if (AI.busy && AI.ctl) AI.ctl.abort();
  /* Konuşma görevleri gerçek AI kullanır: yalnızca Premium. Ücretsiz kullanıcıda AI çağrısı yapılmaz. */
  if (!premActive()) { openPremium("task"); return; }
  Object.assign(AI, { lang, mode: "task", task: { lang, lv: li, u, title: levelData(lang, li).units[u].title, need: 5 }, turns: [], scenario: "", error: "", result: null, evaluating: false });
  go("ai"); sendAI(null, true);
}
function exitTask() {
  if (AI.busy && AI.ctl) AI.ctl.abort();
  AI.req = (AI.req || 0) + 1; AI.busy = false; AI.ctl = null;
  Object.assign(AI, { mode: "free", task: null, turns: [], result: null, error: "", evaluating: false });
  renderAI();
}
async function finishTask() {
  const task = AI.task; if (!task || AI.busy || userCount() < task.need) return;
  const D = DATA[task.lang];
  AI.evaluating = true; AI.busy = true; AI.error = ""; drawAIMsgs(); drawBanner(); AIV.setBtn && AIV.setBtn();
  const vt = AI.turns.filter(t => t.role === "user" && t.conf), pron = vt.length ? Math.round(vt.reduce((a, t) => a + t.conf, 0) / vt.length * 100) : null;
  try {
    const raw = await premAI("task_eval", { lang: task.lang, level: task.lv === 6 ? "G" : lvInfo(task.lv).id, taskTitle: task.title }, AI.turns.map(t => ({ role: t.role, content: t.content })));
    const jm = raw.match(/\{[\s\S]*\}/); if (!jm) throw { code: "bad_json" };
    const r = JSON.parse(jm[0]);
    const score = Math.max(0, Math.min(100, Math.round(Number(r && r.score) || 0)));
    const res = { score, summary: String((r && r.summary) || ""), strengths: Array.isArray(r && r.strengths) ? r.strengths.slice(0, 2).map(String) : [], fixes: Array.isArray(r && r.fixes) ? r.fixes.slice(0, 3).map(f => ({ yours: String(f.yours || ""), better: String(f.better || ""), why: String(f.why || "") })) : [], next: String((r && r.next) || ""), xp: 0, passed: score >= 60, lv: task.lv, u: task.u, sub: [["Dilbilgisi", r && r.grammar], ["Kelime", r && r.vocab], ["Akıcılık", r && r.fluency]].filter(x => Number.isFinite(+x[1])).map(x => [x[0], Math.max(0, Math.min(100, Math.round(+x[1])))]), pron };
    const k = taskKey(task.lv, task.u);
    if (res.passed && !S.tasks[task.lang].includes(k)) { S.tasks[task.lang].push(k); res.xp = XP_TASK; addXP(XP_TASK); markActive(); }
    persist(); updateChips();
    AI.result = res;
  } catch (e) { AI.error = premErr(e); }
  finally { AI.evaluating = false; AI.busy = false; if (V.tab === "ai") { drawAIMsgs(); drawBanner(); AIV.setBtn && AIV.setBtn(); } }
}
function taskResultCard(r) {
  return h("section", { class: "card tres" },
    h("div", { class: "kicker", text: "Görev sonucu" }),
    h("div", { class: "score", text: String(r.score) }),
    (r.sub && r.sub.length) || r.pron != null ? h("div", { class: "subs" }, (r.sub || []).concat(r.pron != null ? [["Telaffuz (tanıma)", r.pron]] : []).map(x => h("div", { class: "sub" }, h("span", { text: x[0] }), h("div", { class: "meter" }, h("i", { style: "width:" + x[1] + "%" })), h("b", { text: String(x[1]) })))) : null,
    h("p", { text: r.summary }),
    r.passed ? h("p", { style: "color:var(--good);font-weight:700", text: r.xp ? "Görev geçildi · +" + r.xp + " XP" : "Görev geçildi" }) : h("p", { style: "color:var(--bad);font-weight:700", text: "Geçmek için en az 60 puan gerekir. Tekrar dene." }),
    r.strengths.length ? [h("h3", { text: "İyi giden" }), h("ul", {}, r.strengths.map(x => h("li", { text: x })))] : null,
    r.fixes.length ? [h("h3", { text: "Düzeltmeler" }), r.fixes.map(f => h("div", { class: "fx" }, f.yours ? h("div", { style: "text-decoration:line-through;color:var(--bad)", text: f.yours }) : null, h("div", { style: "color:var(--good);font-weight:700", text: f.better }), f.why ? h("div", { class: "muted", style: "font-size:14px", text: f.why }) : null))] : null,
    r.next ? h("p", { class: "muted", style: "margin-top:10px", text: r.next }) : null,
    h("div", { class: "actions" },
      h("button", { class: "btn sm", type: "button", text: "Tekrar dene", onclick: () => startTask(r.lv, r.u) }),
      h("button", { class: "btn ghost sm", type: "button", text: "Yola dön", onclick: () => { exitTask(); go("path"); } })));
}
