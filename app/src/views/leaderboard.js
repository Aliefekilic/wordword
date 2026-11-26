"use strict";

/* ---------- Cümle Cümle — Arkadaşlar Arası Haftalık Liderlik Tablosu & Rekabet ---------- */

let lbTimer = null;

async function renderLeaderboard() {
  if (V.tab !== "leaderboard") return;
  if (lbTimer) { clearInterval(lbTimer); lbTimer = null; }

  const wrap = h("div", { class: "lb-wrap" });
  main.replaceChildren(wrap);

  // Yükleniyor durumu
  wrap.append(
    h("div", { class: "chat-h" }, h("h2", { text: "Haftalık Rekabet" })),
    h("div", { class: "empty", text: "Liderlik tablosu yükleniyor…" })
  );

  const data = await socialLoadLeaderboard();
  if (V.tab !== "leaderboard") return;
  wrap.replaceChildren();

  // Kalan süre hesaplayıcı
  const formatRemaining = ms => {
    if (ms <= 0) return "Yeni dönem başlıyor…";
    const totalSec = Math.floor(ms / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (d > 0) return `${d} gün ${h} saat kaldı`;
    return `${h}s ${m}d ${s}sn kaldı`;
  };

  // Üst Başlık & Kalan Süre
  const headerCard = h("div", { class: "lb-header-card" },
    h("div", { class: "lb-header-top" },
      h("div", {},
        h("div", { class: "kicker", text: data.yearWeek ? "HAFTALIK LİG · " + data.yearWeek : "HAFTALIK LİG" }),
        h("h1", { class: "lb-title", text: "Arkadaş Ligi" })
      ),
      h("div", { class: "lb-time-badge" },
        ico("trophy", 16),
        h("span", { id: "lbTimeLeft", text: formatRemaining(data.remainingMs) })
      )
    ),
    h("p", { class: "muted", style: "font-size:13px;margin:6px 0 0", text: "Her Pazar gece yarısı sıfırlanır. Yalnızca arkadaşlarınla yarıştığın haftalık XP tablosu." })
  );

  // Sayacı her saniye güncelle
  let currentMs = data.remainingMs;
  lbTimer = setInterval(() => {
    currentMs = Math.max(0, currentMs - 1000);
    const timeEl = $("#lbTimeLeft");
    if (timeEl) timeEl.textContent = formatRemaining(currentMs);
    else { clearInterval(lbTimer); lbTimer = null; }
  }, 1000);

  wrap.append(headerCard);

  const list = data.list || [];

  if (list.length === 0) {
    if (typeof SOCIAL !== "undefined" && SOCIAL.lastLeaderboardError) {
      wrap.append(
        h("div", { class: "card empty", style: "margin-top:16px" },
          mascot(64),
          h("h3", { text: "Bağlantı Gerekli", style: "margin:8px 0 4px" }),
          h("p", { class: "muted", text: "Haftalık liderlik tablosu için internet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz." }),
          h("button", { class: "btn sm", type: "button", style: "margin-top:10px", text: "Yeniden Dene", onclick: () => renderLeaderboard() })
        )
      );
      return;
    }
    wrap.append(
      h("div", { class: "card empty", style: "margin-top:16px" },
        mascot(64),
        h("h3", { text: "Yarışacak kimse yok", style: "margin:8px 0 4px" }),
        h("p", { class: "muted", text: "Henüz arkadaş eklemedin. Arkadaşlar sekmesinden arkadaşlarını ekleyerek haftalık yarışa katıl!" }),
        h("button", { class: "btn sm", type: "button", style: "margin-top:10px", text: "Arkadaş Ekle", onclick: () => go("friends") })
      )
    );
    return;
  }

  // İlk 3 Podyumu (Podium)
  if (list.length >= 1) {
    const top1 = list[0];
    const top2 = list[1] || null;
    const top3 = list[2] || null;

    const mkPodiumCol = (item, place, heightCls) => {
      if (!item) return h("div", { class: "podium-col empty-podium" });
      const initial = (item.displayName || "Ö").charAt(0).toUpperCase();
      return h("div", {
        class: `podium-col place-${place}`,
        style: "cursor:pointer",
        title: "Profili Görüntüle",
        onclick: () => typeof showUserProfileDialog === "function" && showUserProfileDialog(item.uid)
      },
        h("div", { class: "podium-crown" }, place === 1 ? "👑" : place === 2 ? "🥈" : "🥉"),
        h("div", { class: `podium-av av-${place}` },
          item.avatarUrl ? h("img", { src: item.avatarUrl, class: "av" }) : h("div", { class: "av placeholder-av", text: initial })
        ),
        h("b", { class: "podium-name", text: item.displayName || item.username }),
        h("div", { class: "podium-xp" }, h("b", { text: item.weeklyXp }), " XP"),
        h("div", { class: `podium-step step-${place} ${heightCls}` },
          h("span", { class: "step-number", text: String(place) })
        )
      );
    };

    const podium = h("div", { class: "podium-row" },
      mkPodiumCol(top2, 2, "h-2"),
      mkPodiumCol(top1, 1, "h-1"),
      mkPodiumCol(top3, 3, "h-3")
    );

    wrap.append(podium);
  }

  // Kullanıcının Kendi Sırası Göstergesi
  const myItem = list.find(x => x.isMe);
  if (myItem) {
    const myRankCard = h("div", { class: "my-rank-banner" },
      h("div", { class: "my-rank-badge", text: "#" + myItem.rank }),
      h("div", { class: "grow" },
        h("div", { style: "font-weight:700", text: "Senin Sıran" }),
        h("div", { class: "muted", style: "font-size:12px", text: `${list.length} arkadaş arasında ${myItem.rank}. sıradasın` })
      ),
      h("div", { style: "text-align:right" },
        h("div", { style: "font-weight:700;color:var(--accent);font-size:16px", text: myItem.weeklyXp + " XP" }),
        h("small", { class: "muted", text: "bu hafta" })
      )
    );
    wrap.append(myRankCard);
  }

  // Tam Sıralama Listesi
  const listCard = h("div", { class: "lb-list card" });
  wrap.append(h("div", { class: "sec-h", text: "Tüm Sıralama" }), listCard);

  list.forEach(item => {
    const initial = (item.displayName || "Ö").charAt(0).toUpperCase();
    const isMe = item.isMe;

    const row = h("div", {
      class: "lb-row " + (isMe ? "me" : ""),
      style: "cursor:pointer",
      title: "Profili Görüntüle",
      onclick: () => typeof showUserProfileDialog === "function" && showUserProfileDialog(item.uid)
    },
      h("div", { class: "lb-rank-num", text: String(item.rank) }),
      h("div", { class: "av lb-av", text: initial }),
      h("div", { class: "grow lb-user-info" },
        h("b", { class: "lb-name", text: item.displayName + (isMe ? " (Sen)" : "") }),
        h("small", { class: "muted", text: "@" + item.username + " · Toplam: " + item.totalXp + " XP" })
      ),
      h("div", { class: "lb-xp-col" },
        h("b", { text: String(item.weeklyXp) }),
        h("span", { class: "muted", text: " XP" })
      )
    );
    listCard.append(row);
  });
}

if (typeof globalThis !== "undefined") {
  globalThis.renderLeaderboard = renderLeaderboard;
}

