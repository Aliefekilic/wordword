"use strict";
/* YALNIZCA YEREL GELİŞTİRME: ödeme olmadan test aboneliği verir. Sunucu uçlarından erişilemez; veritabanı dosyasına erişim gerektirir.
   Kullanım: node scripts/dev-grant.js <uid> <monthly|yearly> */
const path = require("path");
const { Store } = require("../lib/store"), { buildPlans } = require("../lib/plans");
const [uid, plan] = process.argv.slice(2);
if (!uid || !["monthly", "yearly"].includes(plan)) { console.error("Kullanım: node scripts/dev-grant.js <uid> <monthly|yearly>"); process.exit(1); }
const plans = buildPlans(Object.assign({}, process.env, { CUMLE_YEARLY_PRICE_TRY: process.env.CUMLE_YEARLY_PRICE_TRY || "1" }));
const s = new Store(process.env.CUMLE_DB_FILE || path.join(__dirname, "..", "data.sqlite"), { plans });
console.log(s.applyPaymentEvent({ provider: "dev", eventId: "dev-" + Date.now(), type: "payment_succeeded", uid, plan, providerRef: "dev-" + uid + "-" + Date.now() }));
console.log(s.status(uid));
