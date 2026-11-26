/* ---------- yardımcılar ---------- */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  if (props) for (const k in props) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k === "value") e.value = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, "");
    else e.setAttribute(k, v);
  }
  for (const c of kids.flat(Infinity)) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return e;
}
const put = (el, ...k) => { for (const c of k.flat(Infinity)) if (c != null && c !== false) el.append(c); return el; };
const IC = {
  path: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  friends: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.2.7 3.5 2.6 3.5 5.7"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  speaker: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.2 1.2.8 2 1.6 2.4C10.2 8 10.6 5.4 12 3z"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  send: '<path d="M4 12l16-8-6 16-3-7z"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  book: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  trophy: '<path d="M8 21h8M12 17v4M6 4h12v4a6 6 0 0 1-12 0V4z"/><path d="M6 6H4a2 2 0 0 0-2 2v1a4 4 0 0 0 4 4h0M18 6h2a2 2 0 0 1 2 2v1a4 4 0 0 1-4 4h0"/>'
};
function ico(name, size = 20, sw = 2) {
  const s = document.createElement("span"); s.className = "ico";
  s.innerHTML = '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[name] + "</svg>";
  return s;
}
function mascot(size) {
  const s = document.createElement("span"); s.className = "ico mascot";
  s.innerHTML = '<svg viewBox="0 0 120 120" width="' + size + '" height="' + size + '" aria-hidden="true"><path d="M20 30a18 18 0 0 1 18-18h44a18 18 0 0 1 18 18v38a18 18 0 0 1-18 18H58L38 106V86a18 18 0 0 1-18-18z" fill="var(--mark)"/><circle cx="46" cy="50" r="6.5" fill="#1B1B2F"/><circle cx="74" cy="50" r="6.5" fill="#1B1B2F"/><circle cx="48" cy="48" r="2" fill="#fff"/><circle cx="76" cy="48" r="2" fill="#fff"/><circle cx="36" cy="62" r="5" fill="#FF8F6B" opacity=".55"/><circle cx="84" cy="62" r="5" fill="#FF8F6B" opacity=".55"/><path d="M50 64q10 9 20 0" stroke="#1B1B2F" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  return s;
}
let avN = 0;
function avatar(lang, size) {
  const id = "av" + (++avN), av = (PERSONA[lang] && PERSONA[lang].avatar) || {};
  const hair = av.hair || "#4A2F22", bg = av.bg || "#FFE08A", shirt = av.shirt || "#2447F5";
  const s = document.createElement("span"); s.className = "ico avatar";
  s.innerHTML = '<svg viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true"><defs><clipPath id="' + id + '"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect width="64" height="64" fill="' + bg + '"/><path d="M10 64c1-12 9-17 22-17s21 5 22 17z" fill="' + shirt + '"/><path d="M12 40c-3-20 9-30 20-30s23 10 20 30c-1 6-3 9-5 11H17c-2-2-4-5-5-11z" fill="' + hair + '"/><rect x="28" y="40" width="8" height="10" rx="3" fill="#EFC3A2"/><ellipse cx="32" cy="32" rx="13" ry="15" fill="#F7D2B5"/><path d="M18 30c1-11 8-15 14-15s13 4 14 15c-4-5-8-7-14-7s-10 2-14 7z" fill="' + hair + '"/><circle cx="26.5" cy="34" r="1.9" fill="#2A2233"/><circle cx="37.5" cy="34" r="1.9" fill="#2A2233"/><path d="M27 40.5q5 4.5 10 0" stroke="#B5524A" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="23.5" cy="39" r="2.2" fill="#F4A39A" opacity=".6"/><circle cx="40.5" cy="39" r="2.2" fill="#F4A39A" opacity=".6"/></g></svg>';
  return s;
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);
const dayStr = d => d.toLocaleDateString("sv-SE");
const today = () => dayStr(new Date());
const dd = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
const strip = w => w.replace(/[.,?!;:]+$/, "");
let toastEl = null, toastT = 0;
function toast(msg) {
  if (toastEl) toastEl.remove();
  toastEl = h("div", { class: "toast", text: msg, role: "status" });
  $("#app").append(toastEl);
  clearTimeout(toastT); toastT = setTimeout(() => { toastEl && toastEl.remove(); toastEl = null; }, 3200);
}
