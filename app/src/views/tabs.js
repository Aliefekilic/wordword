/* ---------- sekmeler ---------- */
const TABS = [
  { id: "path", key: "tabs.path", icon: "path", defaultLabel: "Öğren" },
  { id: "ai", key: "tabs.chat", icon: "chat", defaultLabel: "AI Sohbet" },
  { id: "friends", key: "tabs.friends", icon: "friends", defaultLabel: "Arkadaşlar" },
  { id: "leaderboard", key: "tabs.leaderboard", icon: "trophy", defaultLabel: "Rekabet" },
  { id: "profile", key: "tabs.profile", icon: "user", defaultLabel: "Profil" }
];

function updateSocialTabsBadge() {
  const badgeEl = $("#friendsTabBadge");
  if (badgeEl) badgeEl.hidden = true;
}

function renderTabs() {
  const nav = $("#tabs"); if (!nav) return; nav.replaceChildren();
  for (const item of TABS) {
    let label = item.defaultLabel;
    try { if (typeof I18N !== "undefined" && I18N.t) { const v = I18N.t(item.key); if (v && v !== item.key) label = v; } } catch (e) {}
    const isFriends = item.id === "friends";
    const pill = h("span", { class: "pill-i", style: "position:relative" },
      ico(item.icon, 20),
      isFriends ? h("span", { class: "tab-badge", id: "friendsTabBadge", hidden: true }) : null
    );
    const lbl = h("span", { class: "tab-l" }, label);
    nav.append(h("button", {
      class: "tab " + (item.cls || ""),
      type: "button",
      role: "tab",
      "aria-selected": String(V.tab === item.id),
      onclick: () => go(item.id)
    }, pill, lbl));
  }
  updateSocialTabsBadge();
}

const main = $("#main");
function go(tab) {
  if (tab !== "ai" && typeof AI !== "undefined" && AI.listening && recog) { try { recog.stop(); } catch (e) {} }
  if (tab !== "profile") V.nb = false;
  V.tab = tab; renderTabs(); renderTab(); main.scrollTop = 0;
}

function renderTab() {
  main.classList.toggle("flex", V.tab === "ai");
  const renderers = {
    path: renderPath,
    friends: renderFriends,
    leaderboard: renderLeaderboard,
    ai: renderAI,
    profile: renderProfile
  };
  if (renderers[V.tab]) {
    renderers[V.tab]();
  } else {
    renderPath();
  }
}
