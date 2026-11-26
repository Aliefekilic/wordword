/* ---------- alıştırma üretimi ---------- */
function tilesFor(s) {
  const tokens = s.t.split(" ");
  const have = new Set(tokens.map(w => strip(w).toLowerCase()));
  const unit = unitSents(s).filter(x => x.id !== s.id);
  const pool = [...new Set(unit.flatMap(x => x.t.split(" ")).map(strip).filter(w => w && !have.has(w.toLowerCase())))];
  return shuffle(tokens.concat(pickN(pool, 2)));
}
function chooseFor(s) {
  /* Çeldiriciler: önce aynı ünite, eksikse aynı seviyeden tamamla */
  const unitOthers = unitSents(s).filter(x => x.id !== s.id).map(x => x.tr).filter(x => x !== s.tr);
  const lvAll = levelSents(s.lang, s.lv).filter(x => x.id !== s.id);
  const lvOthers = lvAll.filter(x => !unitSents(s).includes(x)).map(x => x.tr).filter(x => x !== s.tr);
  const pool = [...new Set([...unitOthers, ...lvOthers])];
  return { opts: shuffle([s.tr, ...pickN(pool, 2)]), answer: s.tr };
}
function clozeFor(s) {
  const toks = s.t.split(" ");
  let cand = toks.map((w, i) => i).filter(i => strip(toks[i]).replace(/[^\p{L}]/gu, "").length >= 3);
  if (!cand.length) cand = toks.map((w, i) => i);
  const idx = cand[Math.floor(Math.random() * cand.length)];
  const word = strip(toks[idx]), punct = toks[idx].slice(word.length);
  /* Çeldiriciler: aynı üniteden + aynı seviyeden genişlet */
  const unitPool = unitSents(s).filter(x => x.id !== s.id).flatMap(x => x.t.split(" ")).map(strip);
  const lvPool = levelSents(s.lang, s.lv).filter(x => x.id !== s.id).flatMap(x => x.t.split(" ")).map(strip);
  const pool = [...new Set([...unitPool, ...lvPool].filter(w => w && w.toLowerCase() !== word.toLowerCase() && !toks.map(strip).includes(w)))];
  if (pool.length < 2) return null;
  return { type: "cloze", s, idx, punct, opts: shuffle([word, ...pickN(pool, 2)]), answer: word };
}
/* ---------- konuşma karşılaştırma ---------- */
/* Platform soyutlaması üzerinden ses tanıma alınır; Electron'da veya desteklenmeyen WebView'da null döner */
const SR = (typeof Platform !== "undefined" && typeof Platform.getSpeechRecognition === "function")
  ? Platform.getSpeechRecognition()
  : (typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition || null) : null);
const MIC = { blocked: false };
const normW = t => t.toLowerCase().replace(/ё/g, "е").replace(/[’]/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, " ").split(/\s+/).filter(Boolean);
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
const wordEq = (a, b) => { if (a === b) return true; const L = Math.max(a.length, b.length); return L >= 5 && lev(a, b) <= Math.floor(L / 4); };
function speakCompare(target, heard) {
  const T = target.split(/\s+/).filter(Boolean), tn = T.map(w => normW(w).join("")), H = normW(heard);
  const n = T.length, m = H.length, dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) dp[i][j] = tn[i - 1] && wordEq(tn[i - 1], H[j - 1]) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  const ok = new Array(n).fill(false); let i = n, j = m;
  while (i > 0 && j > 0) {
    if (tn[i - 1] && wordEq(tn[i - 1], H[j - 1]) && dp[i][j] === dp[i - 1][j - 1] + 1) { ok[i - 1] = true; i--; j--; }
    else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
  }
  const real = tn.filter(Boolean).length || 1;
  return { words: T.map((w, k) => ({ w, ok: ok[k] || !tn[k] })), score: Math.round(ok.filter(Boolean).length / real * 100) };
}
function buildQueue(sents, lang, review) {
  const q = [];
  /* Tekrar önleme: oturumda already-missed olan cümleler hariç (sadece yanlış yapılanlar tekrar edilir) */
  const missedIds = (typeof P !== "undefined" && P && P.missed) ? P.missed : new Set();
  const freshSents = review ? sents : sents.filter(s => !s.id || !missedIds.has(s.id) || review);
  const workSents = freshSents.length > 0 ? freshSents : sents;
  const ch = workSents.map(s => Object.assign({ type: "choose", s }, chooseFor(s)));
  const bd = workSents.map(s => ({ type: "build", s, tiles: tilesFor(s) }));
  if (review) return shuffle(ch.concat(bd));
  sents.forEach((s, i) => q.push({ type: "intro", s, n: i + 1, of: sents.length }));
  const cl = pickN(workSents, 2).map(clozeFor).filter(Boolean);
  const ls = canListen(lang) ? pickN(workSents, 2).map(s => ({ type: "listen", s, tiles: tilesFor(s) })) : [];
  const sp = SR && !MIC.blocked && workSents.length ? [{ type: "speak", s: workSents[Math.floor(Math.random() * workSents.length)] }] : [];
  return q.concat(shuffle(ch), cl, shuffle(bd), ls, sp);
}
