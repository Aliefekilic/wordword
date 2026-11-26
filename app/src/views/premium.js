"use strict";

/* ---------- Premium sayfası ve ders sonrası tanıtım ---------- */
const premEl = $("#premium");
const PV = { open: false, plan: "monthly", authMode: "signin", msg: "", from: "", pending: false };

const FEATURES = [
  ["Sınırsız Çevrimdışı Mod", "İnternet bağlantın olmasa bile tüm dersleri, egzersizleri ve okuma metinlerini kesintisiz çalış."],
  ["Gerçek yapay zekâ ile sohbet", "Her yanıt o an üretilir; hazır cevap değildir. Doğal, bağlama uygun ve öğretici."],
  ["Seviyene ve dersine göre", "Öğrendiğin dili, A1–C2 seviyeni, konuştuğun senaryoyu ve yeni öğrendiğin cümleleri bilir."],
  ["İsteğe bağlı düzeltme", "Hatanı sohbeti bozmadan düzeltir. İstediğin zaman kapatabilirsin."],
  ["Konuşma görevleri", "Rol yapma sahneleri ve puanlı değerlendirme: dilbilgisi, kelime, akıcılık."]
];
const FREE_NOTE = "Yerel sohbet, dersler, egzersizler ve kelime çalışması ücretsiz ve sınırsız kalır.";

function premPlanInfo(id) {
  const p = PREM.plans && PREM.plans.plans && PREM.plans.plans.find(x => x.id === id);
  if (p) return p;
  // Sunucudan alınamadıysa yalnızca iş kuralındaki sabitler gösterilir; yıllık fiyat uydurulmaz.
  return id === "monthly" ? { id, title: "Aylık Premium", priceLabel: "99,90 TL", priceUnit: "ay", quota: 1000, purchasable: false } : { id, title: "Yıllık Premium", priceLabel: "999 TL", priceUnit: "yıl", quota: 1500, purchasable: true };
}
const premQuotaLine = id => id === "monthly" ? "Her abonelik döneminde 1.000 AI mesajı" : "Her abonelik ayında 1.500 AI mesajı";

function openPremium(from) {
  PV.open = true; PV.from = from || ""; PV.msg = "";
  premEl.hidden = false; premEl.classList.remove("out");
  premEl.classList.add("in");
  renderPremium();
  premLoadPlans().then(() => { if (PV.open) renderPremium(); });
  if (premSignedIn()) premRefreshStatus();
  const f = premEl.querySelector("[data-focus]"); if (f) f.focus({ preventScroll: true });
}
function closePremium() {
  if (!PV.open) return;
  PV.open = false;
  const done = () => { premEl.hidden = true; premEl.classList.remove("in", "out"); premEl.replaceChildren(); };
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); return; }
  premEl.classList.add("out"); setTimeout(done, 200);
}

function premStatusCard() {
  const st = PREM.status; if (!st || !st.premium) return null;
  const pct = st.limit ? Math.min(100, st.used / st.limit * 100) : 0;
  return h("section", { class: "card pstatus" },
    h("div", { class: "kicker", text: "Aboneliğin" }),
    h("b", { class: "pst-t", text: premPlanInfo(st.plan).title }),
    h("div", { class: "pst-n" }, h("span", { class: "pst-big", text: String(st.remaining) }), h("span", { class: "muted", text: " / " + st.limit + " AI mesajı kaldı" })),
    h("div", { class: "bar" }, h("i", { style: "width:" + pct + "%" })),
    h("div", { class: "pst-row muted" }, h("span", {}, "Haklar yenilenir: ", h("b", { text: fmtDate(st.nextResetAt) })), h("span", {}, "Üyelik bitişi: ", h("b", { text: fmtDate(st.subscriptionEndsAt) }))),
    st.cancelAtPeriodEnd ? h("p", { class: "pst-warn", text: "Abonelik iptal edildi; dönem sonuna kadar kullanabilirsin." }) : null,
    st.remaining === 0 ? h("p", { class: "pst-warn", text: "Bu dönemki hakların bitti. Yerel sohbet ve dersler açık; AI hakların " + fmtDate(st.nextResetAt) + " tarihinde yenilenir." }) : null);
}

function premAuthBlock() {
  const user = (typeof AUTH !== "undefined" && AUTH.user) ? AUTH.user : null;
  if (user) {
    return h("div", { class: "pacct" }, h("span", { class: "muted", text: "Bağlı hesap: " + (user.displayName ? user.displayName + " (" + user.email + ")" : user.email) }));
  }
  return null;
}

function premBuyBlock() {
  if (premActive()) return null;
  const info = premPlanInfo(PV.plan), plans = PREM.plans;
  let label = "Premium'a geç", disabled = false, note = "";
  if (!PREM.cfg || !premConfigured()) { label = "Premium henüz etkin değil"; disabled = true; }
  else if (!premSignedIn()) { label = "Önce giriş yap"; disabled = true; note = "Satın almak için yukarıdan giriş yapmalısın."; }
  else if (!plans) { label = "Bilgiler yükleniyor…"; disabled = true; }
  else if (!plans.paymentsConfigured) { label = "Ödeme sistemi henüz etkin değil"; disabled = true; note = "Ödeme altyapısı bağlanana kadar Premium satın alınamaz. Ücretsiz özelliklerin etkilenmez."; }
  else if (!info.purchasable) { label = "Bu plan için fiyat yakında"; disabled = true; }
  else label = info.title + " — " + info.priceLabel + " / " + info.priceUnit + " · Satın al";
  const btn = h("button", {
    class: "btn pbuy", type: "button", text: PV.pending ? "Ödeme sayfası açılıyor…" : label, disabled: disabled || PV.pending, onclick: async () => {
      PV.pending = true; renderPremium();
      try { await premCheckout(PV.plan); PV.msg = "Ödeme sayfası tarayıcında açıldı. Ödemeyi tamamlayınca aşağıdan durumu yenile."; }
      catch (e) { PV.msg = premErr(e); }
      PV.pending = false; if (PV.open) renderPremium();
    }
  });
  return h("div", {}, btn, note ? h("p", { class: "muted pnote", text: note }) : null,
    premSignedIn() && plans && plans.paymentsConfigured ? h("button", { class: "linkbtn", type: "button", text: "Ödemeyi yaptım, durumu yenile", onclick: async () => { await premRefreshStatus(); PV.msg = premActive() ? "Premium etkinleştirildi." : "Henüz bir ödeme görünmüyor. Birkaç saniye sonra tekrar dene."; renderPremium(); } }) : null);
}

function renderPremium() {
  if (!PV.open) return;
  const prev = premEl.querySelector(".prem-body"), top = prev ? prev.scrollTop : 0;
  const active = premActive();
  const planCard = id => {
    const p = premPlanInfo(id), sel = PV.plan === id;
    return h("button", { class: "plan" + (sel ? " sel" : ""), type: "button", role: "radio", "aria-checked": String(sel), onclick: () => { PV.plan = id; renderPremium(); } },
      h("span", { class: "plan-radio", "aria-hidden": "true" }),
      h("span", { class: "plan-main" },
        h("b", { text: p.title }),
        h("span", { class: "plan-price" }, p.priceLabel ? h("b", { text: p.priceLabel }) : h("b", { class: "soon", text: "Fiyat yakında" }), p.priceLabel ? " / " + p.priceUnit : "", id === "yearly" ? h("span", { class: "plan-save", text: "%16 daha ucuz" }) : null),
        h("small", { text: premQuotaLine(id) })),
      id === "yearly" ? h("em", { class: "plan-tag", text: "Aylık yenilenen 1.500 hak" }) : null);
  };
  const body = h("div", { class: "prem-body" },
    h("section", { class: "phero" },
      h("span", { class: "pstar" }, ico("sparkle", 30, 1.8)),
      h("h1", {}, "Yapay zekâ ile ", h("em", { text: "konuş," }), h("br"), "akıcı ol."),
      h("p", { text: "Öğrendiğin dilde gerçek bir yapay zekâ ile konuş. Seviyene, dersine ve hatalarına göre yanıt verir." })),
    PREM.error ? h("div", { class: "hint", text: PREM.error }) : null,
    premStatusCard(),
    premAuthBlock(),
    active ? null : h("div", { class: "plans", role: "radiogroup", "aria-label": "Plan seç" }, planCard("monthly"), planCard("yearly")),
    premBuyBlock(),
    h("ul", { class: "pfeats" }, FEATURES.map((f, i) => h("li", { class: "pfeat", style: "--i:" + i }, h("span", { class: "pf-i" }, ico("check", 16, 2.4)), h("div", {}, h("b", { text: f[0] }), h("small", { text: f[1] }))))),
    h("p", { class: "pfree", text: FREE_NOTE }),
    PV.msg ? h("div", { class: "pmsg", role: "status", text: PV.msg }) : null,
    h("p", { class: "pfine", text: "Yalnızca Premium AI mesajları sayılır; yerel sohbet sayılmaz. Kullanılmayan haklar sonraki döneme aktarılmaz. AI servisi hata verirse hakkın düşmez." }));
  const head = h("div", { class: "lhead" }, h("button", { class: "xbtn", type: "button", "aria-label": "Kapat", onclick: closePremium }, ico("back", 18)), h("b", { class: "prem-title", text: "Cümle Cümle Premium" }));
  premEl.replaceChildren(head, body);
  body.scrollTop = top;
}
PREM_LISTENERS.add(() => {
  if (PV.open) renderPremium();
  document.querySelectorAll(".pentry[data-from]").forEach(el => el.replaceWith(premEntryCard({ from: el.dataset.from, compact: el.dataset.compact === "1" })));
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && PV.open) closePremium(); });

/* ----- giriş noktaları için küçük bileşenler ----- */
function premEntryCard(opts) {
  const compact = opts && opts.compact, st = PREM.status;
  /* Ödeme yapılandırılmamışsa ve premium aktif değilse kart gizlenir */
  if (!premActive() && (!PREM.plans || !PREM.plans.paymentsConfigured) && !premConfigured()) return h("span", { hidden: true });
  const line = premActive()
    ? "Kalan " + st.remaining + " / " + st.limit + " AI mesajı · yenilenme " + fmtDate(st.nextResetAt)
    : "Gerçek yapay zekâ ile konuş · yakında";
  return h("button", { class: "pentry" + (compact ? " compact" : ""), type: "button", "data-from": (opts && opts.from) || "", "data-compact": compact ? "1" : null, onclick: () => openPremium((opts && opts.from) || "") },
    h("span", { class: "pstar sm" }, ico("sparkle", 20, 1.8)),
    h("span", { class: "pe-t" }, h("b", { text: premActive() ? "Premium aktif" : "Cümle Cümle Premium" }), h("small", { text: line })),
    h("span", { class: "pe-go" }, ico("back", 16)));
}

/* ----- ders sonrası tanıtım (reklam değil: sonuç ekranının altında, ders akışını kesmeyen yumuşak bir kart) ----- */
function lessonPromoCard() {
  const p = promoLoad(), now = Date.now();
  if (!promoEligible(p, { premium: premActive(), lessons: totalLessonsDone(), now })) return null;
  promoMarkShown(p, now);
  const card = h("section", { class: "promo", "aria-label": "Premium tanıtımı" },
    h("div", { class: "promo-top" }, h("span", { class: "pstar sm" }, ico("sparkle", 20, 1.8)), h("div", {}, h("div", { class: "kicker", text: "Cümle Cümle Premium" }), h("h3", { text: "Öğrendiklerini bir yapay zekâyla konuşarak pekiştir" }))),
    h("ul", { class: "promo-list" },
      h("li", { text: "Gerçek AI: her yanıt o an üretilir, seviyene ve bu derse göre" }),
      h("li", { text: "İstersen hatalarını düzeltir; istersen kapatırsın" }),
      h("li", { text: "Ders ve yerel sohbet ücretsiz ve sınırsız kalır" })),
    h("div", { class: "promo-price" },
      h("span", {}, h("b", { text: "Aylık 99,90 TL" }), " · her dönem 1.000 AI mesajı"),
      h("span", {}, h("b", { text: "Yıllık 999 TL" }), " · 1.500 AI mesajı/ay + Sınırsız Çevrimdışı Mod")),
    h("div", { class: "promo-act" },
      h("button", { class: "btn sm", type: "button", text: "Premium'u incele", onclick: () => openPremium("lesson") }),
      h("button", { class: "linkbtn", type: "button", text: "Şimdi değil", onclick: () => { promoDismiss(p, Date.now(), false); card.classList.add("gone"); setTimeout(() => card.remove(), 220); } })),
    h("button", { class: "promo-never linkbtn", type: "button", text: "Bunu bir daha gösterme", onclick: () => { promoDismiss(p, Date.now(), true); card.classList.add("gone"); setTimeout(() => card.remove(), 220); } }));
  return card;
}
