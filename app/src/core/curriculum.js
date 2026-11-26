"use strict";

/* ---------- müfredat ---------- */
const LEVELS = [
  { id: "A1", name: "Başlangıç" }, { id: "A2", name: "Temel" }, { id: "B1", name: "Orta" },
  { id: "B2", name: "Orta üstü" }, { id: "C1", name: "İleri" }, { id: "C2", name: "Uzman" }
];
const GL = { id: "G", name: "Günlük kalıplar" };
const lvInfo = li => li === 6 ? GL : LEVELS[li];
const META = {}, PERSONA = {}, SIDX = {};
for (const code in LANGUAGES) {
  const m = LANGUAGES[code];
  META[code] = { name: m.name, short: m.short, tts: m.tts, flag: m.flag, rtl: !!m.rtl, romanization: !!m.romanization };
  PERSONA[code] = { name: m.persona.name, role: m.persona.role, hello: m.persona.hello, avatar: m.persona.avatar || null };
  SIDX[code] = {};
}
const DATA = {}, REFS = {}, GREFS = {}, REFIDX = {}, REFMAP = {};
function mapUnits(units, lang, li, id) {
  return units.map((u, ui) => ({ title: u.title, lessons: u.lessons.map((les, l) => les.map((a, si) => ({
    t: a[0], tr: a[1], note: a[2], rom: a[3] || "", lang, lv: li, u: ui, l, id: lang + ":" + id + ":" + ui + ":" + l + ":" + si
  }))) }));
}
for (const lang in META) {
  DATA[lang] = Object.assign({}, META[lang], {
    levels: LEVELS.map((lv, li) => ({ id: lv.id, name: lv.name, idx: li, units: mapUnits(CONTENT[lang][lv.id] || [], lang, li, lv.id) })),
    daily: { id: "G", name: GL.name, idx: 6, units: mapUnits(CONTENT[lang].G || [], lang, 6, "G") }
  });
  REFS[lang] = []; GREFS[lang] = []; REFIDX[lang] = {}; REFMAP[lang] = {};
  const reg = (lv, arr) => lv.units.forEach((u, ui) => {
    const pc = ((CONTENT[lang].P || {})[lv.id] || [])[ui];
    const addLesson = l => {
      const sents = u.lessons[l]; if (!sents) return;
      const key = lv.id + ":" + ui + ":" + l;
      const ref = { key, lv: lv.idx, u: ui, l, sents, unit: u, level: lv };
      sents.forEach(x => { SIDX[lang][x.id] = x; });
      REFIDX[lang][key] = arr.length; arr.push(ref); REFMAP[lang][key] = ref;
    };
    addLesson(0);
    if (pc && pc.length) {
      const key = lv.id + ":" + ui + ":p";
      const ref = { key, lv: lv.idx, u: ui, l: -1, parts: pc, sents: [], unit: u, level: lv };
      REFIDX[lang][key] = arr.length; arr.push(ref); REFMAP[lang][key] = ref;
    }
    for (let l = 1; l < u.lessons.length; l++) addLesson(l);
  });
  DATA[lang].levels.forEach(lv => reg(lv, REFS[lang]));
  reg(DATA[lang].daily, GREFS[lang]);
}
const levelData = (lang, li) => li === 6 ? DATA[lang].daily : DATA[lang].levels[li];
const unitSents = s => levelData(s.lang, s.lv).units[s.u].lessons.flat();
const levelSents = (lang, li) => levelData(lang, li).units.flatMap(u => u.lessons.flat());
const validKey = (lang, k) => Object.prototype.hasOwnProperty.call(REFMAP[lang], k);

if (typeof globalThis !== "undefined") {
  globalThis.DATA = DATA;
  globalThis.LEVELS = LEVELS;
  globalThis.META = META;
  globalThis.REFS = REFS;
  globalThis.validKey = validKey;
}
