"use strict";
/* Dinamik dil testi: kaynak koda DOKUNMADAN yalnızca manifest + içerik dosyası ekleyerek yeni dil eklenebiliyor mu?
   Ayrıca mevcut İngilizce/Rusça içeriğin eskisiyle birebir aynı kaldığını doğrular. */
const fs = require("fs"), path = require("path"), os = require("os"), cp = require("child_process"), crypto = require("crypto");
let pass = 0, total = 0;
const ok = (c, m) => { total++; if (c) { pass++; console.log("✅ [PASS] " + m); } else console.log("❌ [FAIL] " + m); };
const root = __dirname, tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cc-lang-"));
for (const f of fs.readdirSync(root)) {
  if (["node_modules", "server", "rules-test", ".git"].includes(f)) continue;
  fs.cpSync(path.join(root, f), path.join(tmp, f), { recursive: true });
}
const build = () => cp.execFileSync(process.execPath, ["build.js"], { cwd: tmp, stdio: "pipe" });
const read = f => fs.readFileSync(path.join(tmp, f), "utf8");
const bundleContent = html => JSON.parse(html.match(/const CONTENT = (\{.*?\});\nconst LANGUAGES/s)[1]);
const hash = o => crypto.createHash("sha256").update(JSON.stringify(o)).digest("hex");

build(); const before = bundleContent(read("index.html"));
ok(Object.keys(before).sort().join() === "en,ru", "Başlangıçta yalnızca en ve ru var");

// Yeni dil: yalnızca 1 manifest + içerik dosyaları
const unit = (t) => [{ title: "Birim", lessons: [[[t, "çeviri", "not", ""]]] }];
fs.writeFileSync(path.join(tmp, "languages", "xx.json"), JSON.stringify({ code: "xx", name: "Test Dili", nativeName: "Testish", flag: "🏳️", short: "XX", tts: "xx-XX", rtl: false, romanization: false, sampleLine: "Test.", introLine: "Hi {name}.", persona: { name: "Tess", role: "Test koçun", hello: "Cümle: Test!\nTürkçesi: Deneme!" }, aliases: ["testish"] }));
const w = (f, o) => fs.writeFileSync(path.join(tmp, "content", f), JSON.stringify(o));
w("xx-A1A2.json", { A1: unit("Alpha"), A2: unit("Beta") }); w("xx-B1B2.json", { B1: unit("Gamma"), B2: unit("Delta") }); w("xx-C1C2.json", { C1: unit("Eps"), C2: unit("Zeta") }); w("xx-G.json", { G: unit("Eta") });
w("xx-chat.json", { intro: { initialNode: "a", nodes: { a: { botMessage: "Cümle: Hi\nTürkçesi: Selam", matchers: [{ pattern: "(?:my name is)\\s+(\\p{L}+)", extract: "userName", nextNode: "b", reply: "Cümle: Hello {userName}!\nTürkçesi: Merhaba {userName}!" }], fallback: "Cümle: ?\nTürkçesi: ?" }, b: { isEnd: true, botMessage: "Not: bitti" } } } });
build();
const html = read("index.html"), after = bundleContent(html);
ok(Object.keys(after).sort().join() === "en,ru,xx", "Yeni dil yalnızca dosya eklenerek pakete girdi");
ok(hash(after.en) === hash(before.en) && hash(after.ru) === hash(before.ru), "Mevcut İngilizce ve Rusça içerik birebir aynı (kayıpsız)");
ok(/"xx":\{"code":"xx"/.test(html), "Dil manifesti pakete gömüldü");
ok(html.includes('"xx":{"intro"'), "Veri tabanlı sohbet senaryosu pakete gömüldü");

// Eksik zorunlu dosya açık hata vermeli
fs.rmSync(path.join(tmp, "content", "xx-G.json"));
let failed = false; try { build(); } catch (e) { failed = /Zorunlu içerik dosyası yok/.test(String(e.stderr)); }
ok(failed, "Eksik zorunlu içerik dosyası net hatayla reddedilir");
w("xx-G.json", { G: unit("Eta") }); build();

// Üç dilli paketle mevcut testler (içerik + arayüz) hâlâ geçiyor mu?
for (const t of ["test-content.js", "test-multilingual.js", "test-chat-engine.js"]) {
  let out = ""; try { out = cp.execFileSync(process.execPath, [t], { cwd: tmp, encoding: "utf8" }); } catch (e) { out = String(e.stdout) + String(e.stderr); }
  const m = out.match(/TEST SONUCU: (\d+) \/ (\d+)/);
  ok(m && m[1] === m[2], `3 dilli pakette ${t} geçiyor (${m ? m[1] + "/" + m[2] : "çalışmadı"})`);
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n--- TEST SONUCU: ${pass} / ${total} dinamik dil testi başarılı ---`);
process.exit(pass === total ? 0 : 1);
