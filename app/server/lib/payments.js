"use strict";
/* Ödeme sağlayıcı arayüzü. Bu projede HENÜZ bir ödeme sağlayıcısı yapılandırılmamıştır; bu yüzden hiçbir sağlayıcı kayıtlı gelmez
   ve satın alma/webhook uçları "yapılandırılmadı" döner. Sağlayıcı eklemek için registerProvider ile aşağıdaki sözleşmeyi uygulayan nesne verin:
     { name, configured: true,
       async createCheckout({ uid, email, plan, plans }) -> { url },
       verifyWebhook(rawBody: Buffer, headers) -> Array<olay>   // imza geçersizse THROW etmeli
       async cancel({ uid, sub }) }
   olay = { provider, eventId, type: 'payment_succeeded'|'cancel_at_period_end'|'revoked', uid, plan, providerRef, renewal?, paidAt?, periodStart?, periodEnd? } */
function createPayments() {
  const providers = {};
  return {
    registerProvider(p) { if (p && p.name && p.configured) providers[p.name] = p; },
    get(name) { return providers[name] || null; },
    default() { const k = Object.keys(providers)[0]; return k ? providers[k] : null; },
    configured() { return Object.keys(providers).length > 0; }
  };
}
module.exports = { createPayments };
