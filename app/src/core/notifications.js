"use strict";

/* ---------- Bildirimler ve Hatırlatıcılar (Hesapsız & Yerel) ---------- */

const Notif = {
  isSupported: () => typeof Notification !== "undefined",
  getPermission: () => (typeof Notification !== "undefined" ? Notification.permission : "denied"),
  requestPermission: async () => {
    if (typeof Notification === "undefined") return false;
    try {
      const res = await Notification.requestPermission();
      return res === "granted";
    } catch (e) {
      return false;
    }
  },
  send: (title, options = {}) => {
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return null;
    try {
      const n = new Notification(title, {
        body: options.body || "",
        tag: options.tag || "cumle-cumle",
        renotify: true
      });
      n.onclick = () => {
        if (typeof window !== "undefined" && typeof window.focus === "function") window.focus();
        try { n.close(); } catch (e) {}
      };
      return n;
    } catch (e) {
      return null;
    }
  },
  checkAndNotify: () => {
    if (!S || !S.notifications || !S.notifications.enabled) return;
    if (Notif.getPermission() !== "granted") return;
    const now = new Date();
    const today = (typeof dayStr === "function") ? dayStr(now) : "";
    const hour = now.getHours();
    let lastNotified = "";
    try { lastNotified = localStorage.getItem("cumle_last_notif_day") || ""; } catch (e) {}
    const todayXP = (S.days && S.days[today]) || 0;
    const streak = (typeof curStreak === "function") ? curStreak() : 0;

    // 1. Seri Koruma Uyarısı: Akşam saat 19:00 - 23:00 arası, bugün henüz XP kazanılmamışsa ve serisi varsa
    if (S.notifications.streakWarning !== false && streak > 0 && todayXP === 0 && hour >= 19 && lastNotified !== today) {
      Notif.send("🔥 Serin Tehlikede!", {
        body: streak + " günlük serin sönmek üzere! Serini kaybetmemek için gün bitmeden bir ders tamamla.",
        tag: "streak-warning"
      });
      try { localStorage.setItem("cumle_last_notif_day", today); } catch (e) {}
      return;
    }

    // 2. Günlük Hatırlatıcı: Kullanıcının belirlediği saatte, hedef tamamlanmamışsa
    const targetHour = S.notifications.reminderHour || 20;
    if (S.notifications.dailyReminder !== false && hour >= targetHour && todayXP < (S.goal || 30) && lastNotified !== today) {
      Notif.send("🎯 Günlük Pratik Vakti!", {
        body: "Bugünkü hedefine ulaşmak ve yeni cümleler keşfetmek için hemen pratik yap!",
        tag: "daily-reminder"
      });
      try { localStorage.setItem("cumle_last_notif_day", today); } catch (e) {}
    }
  },
  sendTest: () => {
    if (Notif.getPermission() !== "granted") {
      Notif.requestPermission().then(granted => {
        if (granted) {
          if (!S.notifications) S.notifications = { enabled: true, dailyReminder: true, streakWarning: true, reminderHour: 20 };
          S.notifications.enabled = true;
          if (typeof persist === "function") persist();
          Notif.send("🎉 Bildirimler Aktif!", {
            body: "Cümle Cümle hatırlatıcıları başarıyla bağlandı. Serini korumak için sana haber vereceğiz!",
            tag: "test"
          });
          if (typeof toast === "function") toast("Test bildirimi gönderildi!");
        } else {
          if (typeof toast === "function") toast("Bildirim izni verilmedi. Tarayıcı ayarlarından izin vermelisiniz.");
        }
      });
      return;
    }
    Notif.send("🎉 Bildirimler Aktif!", {
      body: "Cümle Cümle hatırlatıcıları başarıyla çalışıyor. Serini korumak için sana haber vereceğiz! 🔥",
      tag: "test"
    });
    if (typeof toast === "function") toast("Test bildirimi gönderildi!");
  }
};

// Arka plan kontrolü (her 60 saniyede bir)
if (typeof setInterval === "function") {
  setInterval(() => {
    try { Notif.checkAndNotify(); } catch (e) {}
  }, 60000);
}

/* ---------- Çevrimdışı Mod Sadece Premium İçin Koruma ---------- */

function isDeviceOnline() {
  if (typeof navigator !== "undefined" && typeof navigator.onLine === "boolean") {
    return navigator.onLine;
  }
  return true;
}

function checkOfflineAccess() {
  const online = isDeviceOnline();
  const isPrem = typeof premActive === "function" ? premActive() : false;
  if (!online && !isPrem) {
    openOfflineBarrier();
    return false;
  }
  return true;
}

function openOfflineBarrier() {
  closeOfflineBarrier();
  const modal = h("div", { class: "modal-overlay", id: "offlineBarrierModal", role: "dialog", "aria-modal": "true" },
    h("div", { class: "offline-barrier-card" },
      h("div", { class: "offline-icon" }, "📡"),
      h("h2", { class: "offline-title", text: "Çevrimdışı Mod" }),
      h("p", { class: "offline-desc", text: "İnternet bağlantın bulunmuyor. Ücretsiz planda ders çalışabilmek için internet bağlantısı şarttır." }),
      h("div", { class: "offline-box" },
        h("b", { class: "offline-box-title", text: "⚡ Premium ile Sınırsız Çevrimdışı" }),
        h("span", { class: "offline-box-desc", text: "Metroda, uçakta veya internetinin çekmediği her yerde dersleri, kelimeleri ve egzersizleri kesintisiz çalış." })
      ),
      h("div", { class: "offline-pricing" }, "Yıllık Plan: ", h("b", { text: "999 TL / yıl" }), h("small", { text: " (Sınırsız Çevrimdışı + Tüm Diller)" })),
      h("div", { class: "offline-actions" },
        h("button", {
          class: "btn",
          type: "button",
          text: "Premium'a Geç (999 TL)",
          onclick: () => {
            closeOfflineBarrier();
            if (typeof openPremium === "function") openPremium("offline");
          }
        }),
        h("button", {
          class: "btn ghost sm",
          type: "button",
          text: "Kapat",
          onclick: closeOfflineBarrier
        })
      )
    )
  );
  if (typeof document !== "undefined" && document.body) {
    document.body.append(modal);
  }
}

function closeOfflineBarrier() {
  if (typeof document !== "undefined") {
    const modal = document.getElementById("offlineBarrierModal");
    if (modal) modal.remove();
  }
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("online", () => {
    closeOfflineBarrier();
    if (typeof toast === "function") toast("İnternet bağlantısı yeniden kuruldu.");
  });
  window.addEventListener("offline", () => {
    if (typeof premActive === "function" && !premActive()) {
      if (typeof toast === "function") toast("İnternet bağlantısı kesildi. Çevrimdışı çalışmak için Premium gereklidir.");
    }
  });
}
