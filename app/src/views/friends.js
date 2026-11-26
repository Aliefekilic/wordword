"use strict";

/* ---------- Cümle Cümle — Arkadaş Yönetimi Görünümü ---------- */

async function renderFriends() {
  if (typeof socialSyncProfile === "function" && (!SOCIAL.profile || !SOCIAL.initialized)) {
    socialSyncProfile().catch(() => {});
  }

  const wrap = h("div", { class: "friends-wrap" });
  main.replaceChildren(wrap);

  // Başlık
  wrap.append(
    h("div", { class: "chat-h" },
      h("h2", { text: "Arkadaşlar" }),
      h("button", {
        class: "btn ghost sm",
        type: "button",
        text: "Yenile",
        onclick: async () => {
          if (typeof socialSyncProfile === "function") await socialSyncProfile().catch(() => {});
          renderFriends();
        }
      })
    )
  );

  // Arama Alanı
  const searchInput = h("input", {
    class: "search",
    type: "search",
    id: "userSearchInput",
    placeholder: "Kullanıcı adı veya isim ile ara…",
    "aria-label": "Kullanıcı ara"
  });

  const searchResults = h("div", { class: "search-results", id: "userSearchResults" });
  wrap.append(searchInput, searchResults);

  let searchDebounce = null;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    const q = searchInput.value.trim();
    if (q.length < 2) {
      searchResults.replaceChildren();
      return;
    }
    searchDebounce = setTimeout(async () => {
      searchResults.replaceChildren(h("div", { class: "note-line", text: "Aranıyor…" }));
      const users = await socialSearchUsers(q);
      if (!users.length) {
        const msg = SOCIAL.lastSearchError || "Eşleşen kullanıcı bulunamadı.";
        searchResults.replaceChildren(h("div", { class: "note-line", text: msg }));
        return;
      }
      searchResults.replaceChildren(...users.map(u => {
        const initial = (u.displayName || "Ö").charAt(0).toUpperCase();
        let actionBtn = null;

        if (u.isSelf || u.friendshipStatus === "self") {
          actionBtn = h("span", {
            class: "friend-badge friend-badge-self",
            style: "font-size:12px;font-weight:700;color:#58cc02;background:rgba(88,204,2,0.12);padding:4px 10px;border-radius:12px;",
            text: "Sen (Kendi Hesabın)"
          });
        } else if (u.friendshipStatus === "accepted") {
          actionBtn = h("span", { class: "muted", style: "font-size:13px;font-weight:600", text: "✓ Arkadaşsınız" });
        } else if (u.friendshipStatus === "pending") {
          actionBtn = h("span", { class: "muted", style: "font-size:13px", text: u.isActionUser ? "İstek Gönderildi" : "İstek Geldi" });
        } else {
          actionBtn = h("button", {
            class: "btn sm",
            type: "button",
            text: "İstek Gönder",
            onclick: async () => {
              actionBtn.disabled = true;
              try {
                await socialSendRequest(u.uid);
                if (typeof toast === "function") toast("Arkadaşlık isteği gönderildi!");
                renderFriends();
              } catch (e) {
                if (typeof toast === "function") toast(e.message || "İstek gönderilemedi.");
                actionBtn.disabled = false;
              }
            }
          });
        }

        return h("div", {
          class: "frow",
          style: "cursor:pointer",
          onclick: () => showUserProfileDialog(u)
        },
          h("div", { class: "av placeholder-av", text: initial }),
          h("div", { class: "grow" },
            h("b", { text: u.displayName }),
            h("small", { class: "muted", text: "@" + u.username + (u.totalXp ? " · " + u.totalXp + " XP" : "") })
          ),
          h("div", { onclick: (e) => e.stopPropagation() }, actionBtn)
        );
      }));
    }, 350);
  });

  // Profil senkronizasyonu yap ve verileri çek
  await socialSyncProfile();
  const data = await socialLoadFriends();

  const contentArea = h("div", { class: "friends-content" });
  wrap.append(contentArea);

  // 1. Gelen İstekler
  if (data.incoming && data.incoming.length > 0) {
    contentArea.append(h("div", { class: "sec-h", text: `Gelen İstekler (${data.incoming.length})` }));
    const incList = h("div", { class: "requests-list" });
    data.incoming.forEach(req => {
      const initial = (req.displayName || "Ö").charAt(0).toUpperCase();
      incList.append(h("div", { class: "frow request-row" },
        h("div", { class: "av placeholder-av", text: initial }),
        h("div", { class: "grow" },
          h("b", { text: req.displayName }),
          h("small", { class: "muted", text: "@" + req.username })
        ),
        h("div", { style: "display:flex;gap:6px" },
          h("button", {
            class: "btn sm",
            type: "button",
            text: "Kabul Et",
            onclick: async () => {
              await socialRespondRequest(req.uid, "accept");
              if (typeof toast === "function") toast("Arkadaşlık kabul edildi!");
              renderFriends();
            }
          }),
          h("button", {
            class: "btn sm danger",
            type: "button",
            text: "Reddet",
            onclick: async () => {
              await socialRespondRequest(req.uid, "decline");
              renderFriends();
            }
          })
        )
      ));
    });
    contentArea.append(incList);
  }

  // 2. Giden İstekler
  if (data.outgoing && data.outgoing.length > 0) {
    contentArea.append(h("div", { class: "sec-h", text: `Gönderilen İstekler (${data.outgoing.length})` }));
    const outList = h("div", { class: "requests-list" });
    data.outgoing.forEach(req => {
      const initial = (req.displayName || "Ö").charAt(0).toUpperCase();
      outList.append(h("div", { class: "frow request-row" },
        h("div", { class: "av placeholder-av", text: initial }),
        h("div", { class: "grow" },
          h("b", { text: req.displayName }),
          h("small", { class: "muted", text: "@" + req.username + " · Yanıt bekleniyor" })
        ),
        h("button", {
          class: "btn sm ghost danger-text",
          type: "button",
          text: "İptal",
          onclick: async () => {
            await socialRespondRequest(req.uid, "cancel");
            renderFriends();
          }
        })
      ));
    });
    contentArea.append(outList);
  }

  // 3. Arkadaşlar Listesi
  contentArea.append(h("div", { class: "sec-h", text: `Arkadaşların (${(data.friends || []).length})` }));
  const friendsList = h("div", { class: "friends-list" });

  if (!data.friends || data.friends.length === 0) {
    if (typeof SOCIAL !== "undefined" && SOCIAL.lastFriendsError) {
      friendsList.append(h("div", { class: "empty card", style: "margin-top:8px" },
        mascot(56),
        h("h3", { text: "Bağlantı Gerekli", style: "margin:8px 0 4px" }),
        h("p", { class: "muted", text: "Arkadaşlar sekmesi için internet bağlantısı gerekli. Dersleri çevrimdışı çalışmaya devam edebilirsiniz." }),
        h("button", { class: "btn sm", type: "button", style: "margin-top:10px", text: "Yeniden Dene", onclick: () => renderFriends() })
      ));
    } else {
      friendsList.append(h("div", { class: "empty card", style: "margin-top:8px" },
        mascot(56),
        h("h3", { text: "Henüz arkadaşın yok", style: "margin:8px 0 4px" }),
        h("p", { class: "muted", text: "Yukarıdaki arama çubuğundan arkadaşlarını arayıp istek gönderebilirsin." })
      ));
    }
  } else {
    data.friends.forEach(f => {
      const initial = (f.displayName || "Ö").charAt(0).toUpperCase();
      const subInfo = f.bio ? f.bio : ("@" + f.username + (f.totalXp ? " · " + f.totalXp + " XP" : ""));

      const itemBtn = h("div", {
        class: "frow friend-card-btn",
        style: "cursor:pointer",
        onclick: () => showUserProfileDialog(f)
      },
        h("div", { class: "av placeholder-av", text: initial }),
        h("div", { class: "grow", style: "text-align:left;min-width:0" },
          h("div", { style: "display:flex;justify-content:space-between;align-items:center" },
            h("b", { class: "friend-name", text: f.displayName }),
            h("span", { class: "friend-xp-pill", text: (f.weeklyXp || 0) + " XP" })
          ),
          h("small", { class: "friend-sub-text muted", text: subInfo })
        ),
        h("div", { style: "display:flex;align-items:center;gap:6px", onclick: (e) => e.stopPropagation() },
          h("button", {
            class: "btn ghost sm",
            type: "button",
            text: "Profil",
            onclick: () => showUserProfileDialog(f)
          })
        )
      );
      friendsList.append(itemBtn);
    });
  }

  contentArea.append(friendsList);
}

/* Arkadaş Seçenekleri Diyaloğu (Arkadaşlıktan çıkar, Engelle, Şikayet et) */
function showFriendOptionsDialog(friend) {
  const overlay = h("div", { class: "auth-confirm-ov", role: "dialog", "aria-modal": "true" });
  const box = h("div", { class: "auth-confirm-box card", style: "max-width:320px;text-align:left" },
    h("h3", { text: friend.displayName }),
    h("p", { class: "muted", style: "font-size:13px;margin:4px 0 16px", text: "@" + friend.username }),
    h("div", { style: "display:flex;flex-direction:column;gap:8px" },
      h("button", {
        class: "btn ghost",
        type: "button",
        style: "color:var(--bad);text-align:left",
        text: "Arkadaşlıktan Çıkar",
        onclick: async () => {
          overlay.remove();
          if (confirm(`${friend.displayName} adlı kullanıcıyı arkadaşlıktan çıkarmak istediğine emin misin?`)) {
            await socialRemoveFriend(friend.uid);
            if (typeof toast === "function") toast("Arkadaşlıktan çıkarıldı.");
            renderFriends();
          }
        }
      }),
      h("button", {
        class: "btn ghost",
        type: "button",
        style: "color:var(--bad);text-align:left",
        text: "Kullanıcıyı Engelle",
        onclick: async () => {
          overlay.remove();
          if (confirm(`${friend.displayName} adlı kullanıcıyı engellemek istediğine emin misin?`)) {
            await socialBlockUser(friend.uid);
            if (typeof toast === "function") toast("Kullanıcı engellendi.");
            renderFriends();
          }
        }
      }),
      h("button", {
        class: "btn ghost",
        type: "button",
        style: "text-align:left",
        text: "Şikâyet Et",
        onclick: () => {
          overlay.remove();
          showReportModal(friend);
        }
      }),
      h("button", {
        class: "btn",
        type: "button",
        style: "margin-top:8px",
        text: "Kapat",
        onclick: () => overlay.remove()
      })
    )
  );
  overlay.append(box);
  document.body.appendChild(overlay);
}

/* Şikayet Modal Penceresi */
function showReportModal(friend) {
  const overlay = h("div", { class: "auth-confirm-ov", role: "dialog", "aria-modal": "true" });
  const reasonSelect = h("select", { class: "search", style: "width:100%;margin:10px 0" },
    h("option", { value: "spam", text: "İstenmeyen mesaj / Spam" }),
    h("option", { value: "harassment", text: "Taciz veya hakaret" }),
    h("option", { value: "inappropriate", text: "Uygunsuz profil içeriği" }),
    h("option", { value: "other", text: "Diğer nedenler" })
  );
  const detailInput = h("input", {
    class: "search",
    type: "text",
    placeholder: "Ek açıklama (isteğe bağlı)",
    maxlength: "200"
  });

  const box = h("div", { class: "auth-confirm-box card" },
    h("h3", { text: "Kullanıcıyı Şikâyet Et" }),
    h("p", { class: "muted", style: "font-size:13px", text: `${friend.displayName} (@${friend.username}) hakkında şikayet oluştur.` }),
    reasonSelect,
    detailInput,
    h("div", { class: "auth-confirm-btns", style: "margin-top:14px" },
      h("button", { class: "btn ghost", type: "button", text: "İptal", onclick: () => overlay.remove() }),
      h("button", {
        class: "btn danger",
        type: "button",
        text: "Şikâyeti Gönder",
        onclick: async () => {
          const reason = reasonSelect.value;
          const details = detailInput.value.trim();
          try {
            await socialReportUser(friend.uid, reason, details);
            overlay.remove();
            if (typeof toast === "function") toast("Şikayetiniz iletildi. İncelenecektir.");
          } catch (e) {
            if (typeof toast === "function") toast("Şikayet gönderilemedi.");
          }
        }
      })
    )
  );
  overlay.append(box);
  document.body.appendChild(overlay);
}

/* ---------- KULLANICI / ARKADAŞ PROFİL DETAYI PENCERESİ ---------- */

async function showUserProfileDialog(userOrUid) {
  const uid = typeof userOrUid === "object" ? userOrUid.uid : userOrUid;
  if (!uid) return;

  const overlay = h("div", { class: "modal-overlay", id: "userProfileModal" });
  const dialog = h("div", { class: "user-profile-dialog" });
  overlay.append(dialog);

  const closeDialog = () => overlay.remove();
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeDialog();
  });

  dialog.append(
    h("button", {
      class: "profile-modal-close",
      type: "button",
      "aria-label": "Kapat",
      text: "✕",
      onclick: closeDialog
    }),
    h("div", { class: "note-line", style: "padding:24px 0;text-align:center", text: "Profil yükleniyor…" })
  );

  document.body.appendChild(overlay);

  // Profil verisini sunucudan çek
  const prof = await socialGetUserProfile(uid);
  if (!prof) {
    dialog.replaceChildren(
      h("button", { class: "profile-modal-close", type: "button", text: "✕", onclick: closeDialog }),
      h("div", { class: "empty", style: "padding:20px 0;text-align:center" },
        h("h3", { text: "Profil Bilgisi Alınamadı", style: "margin-bottom:6px" }),
        h("p", { class: "muted", text: "Kullanıcı bulunamadı veya sunucuya ulaşılamadı." })
      )
    );
    return;
  }

  const initial = (prof.displayName || "Ö").charAt(0).toUpperCase();

  // Öğrendiği Diller Bölümü
  const langsList = h("div", { class: "user-lang-section" },
    h("div", { class: "user-lang-section-title", text: "Öğrendiği Diller" })
  );

  if (Array.isArray(prof.learningLanguages) && prof.learningLanguages.length > 0) {
    prof.learningLanguages.forEach(l => {
      langsList.append(h("div", { class: "user-lang-card" },
        h("span", { class: "flag", text: l.flag || "🌐" }),
        h("div", { class: "info" },
          h("div", { class: "name", text: l.name || l.code }),
          h("div", { class: "detail", text: (l.completedLessons || 0) > 0 ? (l.completedLessons + " ders tamamlandı") : "Yeni başladı" })
        ),
        h("span", { class: "badge", text: l.level || "A1" })
      ));
    });
  } else {
    langsList.append(h("div", { class: "muted", style: "font-size:13px;padding:8px 0;text-align:center", text: "Henüz öğrenilen dil bilgisi bulunmuyor." }));
  }

  // Aksiyon Butonları
  const actions = h("div", { class: "user-profile-actions" });
  if (prof.isSelf) {
    actions.append(h("div", { class: "friend-badge friend-badge-self", style: "text-align:center;padding:10px;font-size:13px;font-weight:700", text: "Bu senin kendi hesabın" }));
  } else if (prof.friendshipStatus === "accepted") {
    actions.append(
      h("button", {
        class: "btn ghost sm danger-text",
        type: "button",
        style: "width:100%",
        text: "✕ Arkadaşlıktan Çıkar",
        onclick: async () => {
          if (!confirm(`${prof.displayName} arkadaş listenizden çıkarılsın mı?`)) return;
          closeDialog();
          await socialRemoveFriend(prof.uid);
          renderFriends();
        }
      })
    );
  } else if (prof.friendshipStatus === "pending") {
    actions.append(h("div", { class: "muted", style: "text-align:center;font-size:13px;padding:8px;background:rgba(255,255,255,0.05);border-radius:12px", text: prof.isActionUser ? "✓ Arkadaşlık isteği gönderildi (Yanıt bekleniyor)" : "Bu kullanıcıdan sana bekleyen arkadaşlık isteği var" }));
  } else {
    actions.append(
      h("button", {
        class: "btn sm",
        type: "button",
        style: "width:100%;font-weight:700",
        text: "➕ Arkadaş Ekle",
        onclick: async () => {
          try {
            await socialSendRequest(prof.uid);
            if (typeof toast === "function") toast("Arkadaşlık isteği gönderildi!");
            closeDialog();
            renderFriends();
          } catch (e) {
            if (typeof toast === "function") toast(e.message || "İstek gönderilemedi.");
          }
        }
      })
    );
  }

  dialog.replaceChildren(
    h("button", { class: "profile-modal-close", type: "button", text: "✕", onclick: closeDialog }),
    h("div", { class: "user-profile-head" },
      h("div", { class: "user-profile-av", text: initial }),
      h("div", { class: "user-profile-name", text: prof.displayName }),
      h("div", { class: "user-profile-user", text: "@" + prof.username }),
      prof.bio ? h("div", { class: "user-profile-bio", text: prof.bio }) : null
    ),
    h("div", { class: "user-stats-row" },
      h("div", { class: "user-stat-card" },
        h("div", { class: "val" }, ico("bolt", 14), " " + (prof.totalXp || 0)),
        h("div", { class: "lbl", text: "Toplam XP" })
      ),
      h("div", { class: "user-stat-card" },
        h("div", { class: "val" }, ico("flame", 14), " " + (prof.streak || 0)),
        h("div", { class: "lbl", text: "Günlük Seri" })
      ),
      h("div", { class: "user-stat-card" },
        h("div", { class: "val" }, ico("trophy", 14), " " + (prof.weeklyXp || 0)),
        h("div", { class: "lbl", text: "Haftalık XP" })
      )
    ),
    langsList,
    actions
  );
}

if (typeof globalThis !== "undefined") {
  globalThis.renderFriends = renderFriends;
  globalThis.showUserProfileDialog = showUserProfileDialog;
}
