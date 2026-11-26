"use strict";
/* Plan tanımları. Fiyat/kota burada tek yerde tutulur; istemci bu değerleri yalnızca GÖSTERİR, karar sunucudadır. */

function buildPlans(env = process.env) {
  // Yıllık fiyat projede tanımlı değil: uydurulmaz. Ortam değişkeniyle verilirse gösterilir ve satın alma açılır.
  const yearlyRaw = env.CUMLE_YEARLY_PRICE_TRY;
  const yearly = yearlyRaw && Number.isFinite(Number(yearlyRaw)) && Number(yearlyRaw) > 0 ? Number(yearlyRaw) : null;
  const fmt = n => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " TL";
  return {
    monthly: {
      id: "monthly", title: "Aylık Premium", priceTRY: 99.9, priceLabel: "99,90 TL", priceUnit: "ay",
      quotaPerWindow: 1000, windowMonths: 1, termMonths: 1, purchasable: true,
      quotaLabel: "Her abonelik döneminde 1.000 AI mesajı"
    },
    yearly: {
      id: "yearly", title: "Yıllık Premium", priceTRY: yearly, priceLabel: yearly ? fmt(yearly) : null, priceUnit: "yıl",
      quotaPerWindow: 1500, windowMonths: 1, termMonths: 12, purchasable: yearly !== null,
      quotaLabel: "Her abonelik ayında 1.500 AI mesajı"
    }
  };
}
module.exports = { buildPlans };
