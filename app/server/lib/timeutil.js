"use strict";
/* UTC'de ay ekleme; ayın sonu taşmalarını (31 Ocak + 1 ay) ayın son gününe sıkıştırır. Her zaman başlangıçtan hesaplanır, sapma birikmez. */
function addMonths(ms, n) {
  const d = new Date(ms);
  const y = d.getUTCFullYear(), m = d.getUTCMonth() + n;
  const dim = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const day = Math.min(d.getUTCDate(), dim);
  return Date.UTC(y, m, day, d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds(), d.getUTCMilliseconds());
}
module.exports = { addMonths };
