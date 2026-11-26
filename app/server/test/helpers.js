"use strict";
const { Store } = require("../lib/store");
const { buildPlans } = require("../lib/plans");
const { addMonths } = require("../lib/timeutil");
const DAY = 864e5;
const T0 = Date.UTC(2026, 0, 15, 10, 0, 0); // 15 Ocak 2026
function mkStore(env = { CUMLE_YEARLY_PRICE_TRY: "999" }, t = { now: T0 }) {
  const plans = buildPlans(env);
  const store = new Store(":memory:", { plans, clock: () => t.now });
  return { store, plans, t };
}
let n = 0;
const pay = (uid, plan, extra = {}) => Object.assign({ provider: "test", eventId: "e" + (++n), type: "payment_succeeded", uid, plan, providerRef: "r" + n }, extra);
module.exports = { mkStore, pay, DAY, T0, addMonths };
