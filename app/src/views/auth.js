"use strict";

/* ---------- Cümle Cümle — Giriş, Kayıt ve Şifre Sıfırlama Arayüzü (Auth Views) ---------- */

let authEl = null;
const AV = {
  mode: "signin", // "signin" | "signup" | "forgot"
  busy: false,
  error: "",
  success: "",
  rememberMe: true,
  showPass: false,
  showConfirmPass: false,
  fullName: "",
  email: "",
  termsAccepted: false
};

function getAuthOverlay() {
  if (!authEl) {
    authEl = $("#authOverlay");
    if (!authEl) {
      authEl = h("div", { class: "auth-ov", id: "authOverlay" });
      const appEl = $("#app") || document.body;
      appEl.prepend(authEl);
    }
  }
  return authEl;
}

function showAuthScreen(mode) {
  if (mode) AV.mode = mode;
  AV.error = "";
  AV.success = "";
  AV.busy = false;

  const ov = getAuthOverlay();
  ov.hidden = false;
  ov.classList.remove("fade-out");
  ov.classList.add("fade-in");

  // Ana uygulama düzenini gizle (Giriş yapılmadan erişilemez!)
  const topBar = $(".top");
  const mainEl = $("#main");
  const tabsNav = $("#tabs");
  if (topBar) topBar.hidden = true;
  if (mainEl) mainEl.hidden = true;
  if (tabsNav) tabsNav.hidden = true;

  renderAuthView();
}

function hideAuthScreen() {
  const ov = getAuthOverlay();
  ov.classList.remove("fade-in");
  ov.classList.add("fade-out");
  ov.hidden = true;
  ov.replaceChildren();

  // Ana uygulama düzenini görünür yap
  const topBar = $(".top");
  const mainEl = $("#main");
  const tabsNav = $("#tabs");
  if (topBar) topBar.hidden = false;
  if (mainEl) mainEl.hidden = false;
  if (tabsNav) tabsNav.hidden = false;

  if (typeof updateChips === "function") updateChips();
  if (typeof renderLangSeg === "function") renderLangSeg();
  if (typeof renderTabs === "function") renderTabs();
  if (typeof renderTab === "function") renderTab();
}

function showTermsModal() {
  const m = h("div", { class: "modal-backdrop", style: "position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;" },
    h("div", { class: "card", style: "max-width:520px;max-height:80vh;overflow-y:auto;background:var(--bg);padding:24px;border-radius:16px;text-align:left;" },
      h("h3", { text: "Gizlilik Politikası ve Kullanım Koşulları (Taslak)" }),
      h("p", { style: "color:var(--bad);font-size:12px;font-weight:700;margin:8px 0;", text: "ÖNEMLİ: Bu metin bir taslaktır. Canlıya çıkış öncesi hukuk uzmanı/avukat tarafından incelenmelidir." }),
      h("div", { style: "font-size:13px;line-height:1.6;color:var(--muted);margin:12px 0;" },
        h("p", { text: "1. Kişisel Veriler: Kayıt olurken sağladığınız ad, soyad ve e-posta adresi kimlik doğrulama için saklanır." }),
        h("p", { text: "2. Mesajlaşma Güvenliği: Arkadaşlar arası mesajlar sunucuda düz metin saklanır; uçtan uca şifrelenmez. Hassas kişisel bilgilerinizi mesajlaşmada paylaşmayınız." }),
        h("p", { text: "3. Öğrenme ve Rekabet: Dersler ve haftalık lig XP puanları hile koruması amacıyla sunucuda denetlenir." }),
        h("p", { text: "4. Hesap Silme: Profil sekmesinden istediğiniz zaman hesabınızı ve tüm verilerinizi kalıcı olarak silebilirsiniz." })
      ),
      h("button", { class: "btn sm", style: "margin-top:12px;width:100%", text: "Kapat", onclick: () => m.remove() })
    )
  );
  document.body.append(m);
}

function renderAuthView() {
  const ov = getAuthOverlay();
  if (ov.hidden) return;

  const isSignup = AV.mode === "signup";
  const isForgot = AV.mode === "forgot";

  // Şifre göster/gizle ikonu
  const eyeIcon = (show) => {
    return show
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
  };

  // Form elemanları
  let nameInput = null;
  let confirmPassInput = null;

  if (isSignup) {
    nameInput = h("input", {
      class: "auth-input",
      type: "text",
      autocomplete: "name",
      placeholder: "Ad Soyad (Örn: Ali Efe Kılıç)",
      "aria-label": "Ad Soyad",
      required: true,
      value: AV.fullName || "",
      disabled: AV.busy,
      oninput: e => { AV.fullName = e.target.value; }
    });
  }

  const emailInput = h("input", {
    class: "auth-input",
    type: "email",
    autocomplete: "email",
    placeholder: "E-posta Adresi",
    "aria-label": "E-posta Adresi",
    required: true,
    value: AV.email || "",
    disabled: AV.busy,
    oninput: e => { AV.email = e.target.value; }
  });

  let passInput = null;
  let passWrap = null;
  if (!isForgot) {
    passInput = h("input", {
      class: "auth-input",
      type: AV.showPass ? "text" : "password",
      autocomplete: isSignup ? "new-password" : "current-password",
      placeholder: isSignup ? "Şifre (En az 8 karakter, harf ve rakam)" : "Şifre",
      "aria-label": "Şifre",
      required: true,
      disabled: AV.busy
    });

    const passEyeBtn = h("button", {
      class: "auth-eye-btn",
      type: "button",
      "aria-label": AV.showPass ? "Şifreyi gizle" : "Şifreyi göster",
      onclick: () => {
        AV.showPass = !AV.showPass;
        passInput.type = AV.showPass ? "text" : "password";
        passEyeBtn.innerHTML = eyeIcon(AV.showPass);
      }
    });
    passEyeBtn.innerHTML = eyeIcon(AV.showPass);
    passWrap = h("div", { class: "auth-input-wrap" }, passInput, passEyeBtn);
  }

  let confirmWrap = null;
  if (isSignup) {
    confirmPassInput = h("input", {
      class: "auth-input",
      type: AV.showConfirmPass ? "text" : "password",
      autocomplete: "new-password",
      placeholder: "Şifre Tekrar",
      "aria-label": "Şifre Tekrar",
      required: true,
      disabled: AV.busy
    });

    const confirmEyeBtn = h("button", {
      class: "auth-eye-btn",
      type: "button",
      "aria-label": AV.showConfirmPass ? "Şifreyi gizle" : "Şifreyi göster",
      onclick: () => {
        AV.showConfirmPass = !AV.showConfirmPass;
        confirmPassInput.type = AV.showConfirmPass ? "text" : "password";
        confirmEyeBtn.innerHTML = eyeIcon(AV.showConfirmPass);
      }
    });
    confirmEyeBtn.innerHTML = eyeIcon(AV.showConfirmPass);
    confirmWrap = h("div", { class: "auth-input-wrap" }, confirmPassInput, confirmEyeBtn);
  }

  // Zorunlu Gizlilik ve Koşullar Onay Kutusu (Kayıt ekranında)
  let termsRow = null;
  if (isSignup) {
    const termsCheckbox = h("input", {
      type: "checkbox",
      id: "authTermsCheck",
      checked: AV.termsAccepted,
      disabled: AV.busy,
      onchange: e => { AV.termsAccepted = e.target.checked; }
    });
    termsRow = h("div", { class: "auth-rem-row", style: "text-align:left;font-size:12px;margin:8px 0" },
      h("label", { class: "auth-checkbox-label", for: "authTermsCheck", style: "display:flex;align-items:flex-start;gap:8px;cursor:pointer" },
        termsCheckbox,
        h("span", {},
          h("a", {
            href: "#",
            style: "color:var(--accent);text-decoration:underline",
            onclick: e => { e.preventDefault(); showTermsModal(); }
          }, "Gizlilik Politikası ve Kullanım Koşulları'nı"),
          " okudum ve kabul ediyorum."
        )
      )
    );
  }

  // Beni Hatırla ve Şifremi Unuttum (Giriş ekranında)
  let loginExtraRow = null;
  if (!isSignup && !isForgot) {
    const rememberCheckbox = h("input", {
      type: "checkbox",
      id: "authRememberMe",
      checked: AV.rememberMe,
      disabled: AV.busy,
      onchange: e => { AV.rememberMe = e.target.checked; }
    });
    const forgotBtn = h("button", {
      type: "button",
      class: "linkbtn",
      style: "font-size:12px;color:var(--accent);padding:0;",
      onclick: () => {
        AV.mode = "forgot";
        AV.error = "";
        AV.success = "";
        renderAuthView();
      }
    }, "Şifremi unuttum");

    loginExtraRow = h("div", { class: "auth-rem-row", style: "display:flex;justify-content:space-between;align-items:center;margin:6px 0;" },
      h("label", { class: "auth-checkbox-label", for: "authRememberMe", style: "display:flex;align-items:center;gap:6px;cursor:pointer" },
        rememberCheckbox,
        h("span", { text: "Beni Hatırla" })
      ),
      forgotBtn
    );
  }

  // Hata Mesajı Alanı
  const errBox = AV.error
    ? h("div", { class: "auth-err-banner", role: "alert" },
        h("span", { class: "auth-err-icon" }, "⚠️"),
        h("span", { class: "auth-err-text", text: AV.error })
      )
    : null;

  // Başarı Mesajı Alanı (Şifre sıfırlama vb.)
  const successBox = AV.success
    ? h("div", { class: "auth-success-banner", role: "status", style: "background:rgba(88,204,2,0.15);border:1px solid #58cc02;color:#58cc02;padding:12px;border-radius:10px;font-size:13px;margin:8px 0;text-align:left;" },
        h("span", { style: "font-weight:700;margin-right:6px;" }, "✓"),
        h("span", { text: AV.success })
      )
    : null;

  // Submit butonu
  let submitBtnText = isSignup ? "Hesap Oluştur" : isForgot ? "Sıfırlama Bağlantısı Gönder" : "Giriş Yap";
  if (AV.busy) {
    submitBtnText = isSignup ? "Hesap Oluşturuluyor…" : isForgot ? "Gönderiliyor…" : "Giriş Yapılıyor…";
  }

  const submitBtn = h("button", {
    class: "btn auth-submit-btn",
    type: "submit",
    disabled: AV.busy
  }, AV.busy ? h("span", { class: "auth-spinner" }) : null, h("span", { text: submitBtnText }));

  // Mod Değiştirme Linki
  let switchRow = null;
  if (isForgot) {
    switchRow = h("div", { class: "auth-switch-row", style: "margin-top:12px;" },
      h("button", {
        class: "linkbtn auth-switch-link",
        type: "button",
        disabled: AV.busy,
        onclick: () => {
          AV.mode = "signin";
          AV.error = "";
          AV.success = "";
          renderAuthView();
        }
      }, h("b", { text: "‹ Giriş Ekranına Dön" }))
    );
  } else if (isSignup) {
    switchRow = h("div", { class: "auth-switch-row" },
      h("span", { class: "muted", text: "Zaten bir hesabın var mı? " }),
      h("button", {
        class: "linkbtn auth-switch-link",
        type: "button",
        disabled: AV.busy,
        onclick: () => {
          AV.mode = "signin";
          AV.error = "";
          AV.success = "";
          renderAuthView();
        }
      }, h("b", { text: "Giriş Yap" }))
    );
  } else {
    switchRow = h("div", { class: "auth-switch-row" },
      h("span", { class: "muted", text: "Henüz bir hesabın yok mu? " }),
      h("button", {
        class: "linkbtn auth-switch-link",
        type: "button",
        disabled: AV.busy,
        onclick: () => {
          AV.mode = "signup";
          AV.error = "";
          AV.success = "";
          renderAuthView();
        }
      }, h("b", { text: "Yeni Hesap Oluştur" }))
    );
  }

  // Form submit işlemi
  const form = h("form", { class: "auth-form", novalidate: true },
    isSignup ? nameInput : null,
    emailInput,
    passWrap,
    isSignup ? confirmWrap : null,
    termsRow,
    loginExtraRow,
    errBox,
    successBox,
    submitBtn,
    switchRow
  );

  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    AV.error = "";
    AV.success = "";

    const emailVal = emailInput.value.trim();
    AV.email = emailVal;

    // A) Şifremi Unuttum Akışı
    if (isForgot) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        AV.error = AUTH_ERR_MESSAGES.INVALID_EMAIL;
        renderAuthView();
        return;
      }
      AV.busy = true;
      renderAuthView();
      try {
        await authResetPassword(emailVal);
      } catch (_) {
        // Güvenlik kuralı: Kullanıcı var mı yok mu belli etmeyen nötr mesaj!
      } finally {
        AV.busy = false;
        AV.success = "Bu e-posta adresi sistemde kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Lütfen gelen kutunuzu (ve spam klasörünü) kontrol edin.";
        renderAuthView();
      }
      return;
    }

    const passVal = passInput ? passInput.value : "";

    // B) Kayıt Akışı
    if (isSignup) {
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const confirmVal = confirmPassInput ? confirmPassInput.value : "";
      AV.fullName = nameVal;

      if (!AV.termsAccepted) {
        AV.error = AUTH_ERR_MESSAGES.TERMS_REQUIRED;
        renderAuthView();
        return;
      }
      if (nameVal.length < 2) {
        AV.error = AUTH_ERR_MESSAGES.NAME_REQUIRED;
        renderAuthView();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        AV.error = AUTH_ERR_MESSAGES.INVALID_EMAIL;
        renderAuthView();
        return;
      }

      // Şifre gücü kontrolleri
      if (passVal.length < 8) {
        AV.error = AUTH_ERR_MESSAGES.PASSWORD_TOO_SHORT;
        renderAuthView();
        return;
      }
      if (!/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(passVal) || !/[0-9]/.test(passVal)) {
        AV.error = AUTH_ERR_MESSAGES.PASSWORD_NEEDS_LETTER_AND_NUMBER;
        renderAuthView();
        return;
      }
      const commons = new Set(["123456", "password", "12345678", "123456789", "qwerty", "111111", "123123"]);
      if (commons.has(passVal.toLowerCase())) {
        AV.error = AUTH_ERR_MESSAGES.PASSWORD_TOO_COMMON;
        renderAuthView();
        return;
      }
      if (passVal !== confirmVal) {
        AV.error = AUTH_ERR_MESSAGES.PASSWORDS_DONT_MATCH;
        renderAuthView();
        return;
      }

      AV.busy = true;
      renderAuthView();

      try {
        await authSignUp({ fullName: nameVal, email: emailVal, password: passVal, termsAccepted: true });
        if (typeof toast === "function") toast("Hesabınız oluşturuldu. Doğrulama bağlantısı e-postanıza iletildi.");
        hideAuthScreen();
      } catch (err) {
        AV.busy = false;
        AV.error = AUTH_ERR_MESSAGES[err.code] || (err.message && AUTH_ERR_MESSAGES[err.message]) || "Kayıt işlemi başarısız oldu. Lütfen tekrar deneyin.";
        renderAuthView();
      }
      return;
    }

    // C) Giriş Akışı
    if (!emailVal) {
      AV.error = AUTH_ERR_MESSAGES.EMAIL_REQUIRED;
      renderAuthView();
      return;
    }
    if (!passVal) {
      AV.error = AUTH_ERR_MESSAGES.PASSWORD_REQUIRED;
      renderAuthView();
      return;
    }

    AV.busy = true;
    renderAuthView();

    try {
      await authSignIn({ email: emailVal, password: passVal, rememberMe: AV.rememberMe });
      if (typeof toast === "function") toast("Giriş yapıldı. Hoş geldiniz!");
      hideAuthScreen();
    } catch (err) {
      AV.busy = false;
      AV.error = AUTH_ERR_MESSAGES[err.code] || (err.message && AUTH_ERR_MESSAGES[err.message]) || "Giriş yapılamadı. E-posta veya şifrenizi kontrol edin.";
      // Hatalı girişte e-posta silinmez (AV.email korunur), sadece şifre sıfırlanır
      renderAuthView();
    }
  });

  let titleText = isForgot ? "Şifre Sıfırlama" : isSignup ? "Yeni Hesap Oluştur" : "Cümle Cümle'ye Giriş Yap";
  let subText = isForgot ? "Kayıtlı e-posta adresine güvenli şifre sıfırlama bağlantısı göndereceğiz." : isSignup ? "Dil öğrenme yolculuğuna başlamak için kaydol." : "Kaldığın yerden derslerine ve seriye devam et.";

  const card = h("div", { class: "auth-card" },
    h("div", { class: "auth-brand" },
      h("div", { class: "auth-logo-badge" }, ico("sparkle", 32, 2)),
      h("h1", { class: "auth-title", text: titleText }),
      h("p", { class: "auth-sub", text: subText })
    ),
    form
  );

  ov.replaceChildren(card);
}

if (typeof globalThis !== "undefined") {
  globalThis.showAuthScreen = showAuthScreen;
  globalThis.hideAuthScreen = hideAuthScreen;
  globalThis.showTermsModal = showTermsModal;
}
