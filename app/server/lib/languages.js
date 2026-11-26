"use strict";
/* Dil kaydı: kök dizindeki languages/*.json dosyaları TEK kaynaktır (istemci build'i de bunları kullanır). */
const fs = require("fs"), path = require("path");
function loadLanguages(dir = process.env.CUMLE_LANG_DIR || path.join(__dirname, "..", "..", "languages")) {
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith(".json")) continue;
    const m = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    if (m && /^[a-z]{2,3}(-[A-Za-z0-9]+)?$/.test(m.code)) out[m.code] = m;
  }
  return out;
}
module.exports = { loadLanguages };
