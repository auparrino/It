/* Que esté todo: lo que se podía abrir en una versión se puede abrir en otra.
   Abre las dos en Chromium con el curso entero desbloqueado, recorre las
   pantallas (cada semana, leer, practicar, consultar, el perfil) y compara
   todo lo que tiene un botón: misiones, lecturas, duelos, escenas, escuchas…
     NODE_PATH=$(npm root -g) node tools/lib/compara_acceso.js <url vieja> <url nueva> [it,pt,de,el]
   Sale con 1 si algo de la vieja no está en la nueva. */
"use strict";
const { chromium } = require("playwright");
const [, , OLD, NEW, langs = "it,pt,de,el"] = process.argv;

// What opens something: the attributes and the ids that the app wires.
const recoge = () => {
  const out = new Set(), A = ["ep", "pu", "scene", "duel", "bank", "lab", "trasc", "radio", "re", "bxread", "trabajo", "db", "tres", "fgo", "lbgo", "esc", "pumore"];
  document.querySelectorAll("#app button, #app a[href], #app [role=button], #app input, #app select").forEach(b => {
    if (b.dataset.m) out.add("misión " + b.dataset.m + " " + (b.dataset.arg || "") + " s" + window.__w);
    A.forEach(k => { if (b.dataset[k] != null) out.add(k + " " + b.dataset[k]); });
    if (b.id) out.add("#" + b.id);
  });
  return [...out];
};
async function todo(b, url, l) {
  const c = await b.newContext({ serviceWorkers: "block" }), p = await c.newPage(), S = new Set();
  p.on("pageerror", e => { console.log(l, url, "ERROR", e.message); process.exitCode = 1; });
  await p.goto(url + "/?lang=" + l + "&test", { waitUntil: "domcontentloaded" });
  await p.waitForFunction(() => window.__test && document.querySelector("#hdr .brand") && document.querySelector("#app h1, #app h2"), null, { timeout: 40000 });
  await p.waitForTimeout(1500);
  const N = await p.evaluate(() => {
    __test.fast = true;
    const s = __test.state(); s.onboard = { step: 3, at: 1 }; s.sobrio = true; s.totals.attempts = 900; s.lastPlayed = Engine.dayKey();
    // everything open and read: the serials, the readings, the phrases
    s.unlocked = 52; s.letture = {}; Letture.EPISODI.forEach(e => { s.letture[e.id] = { pct: 90, at: 1, n: 1 }; });
    s.puntate = {}; Puntate.eps().forEach(e => { s.puntate[e.id] = { at: 1, q: 3 }; });
    if (window.Frasi) Frasi.ALL.forEach(f => { s.cards[f.id] = { box: 3, due: 9e15, at: 1, n: 3, S: 30 }; });
    return document.querySelectorAll("#nav [data-tab]").length && __test.plan ? (window.__N = 52) : 52;
  });
  const go = async f => { await p.evaluate(f); (await p.evaluate(recoge)).forEach(x => S.add(x)); };
  const tab = t => `(() => { window.__w = 0; const n = document.querySelector("#nav"); n.hidden = false; const b = document.querySelector('#nav [data-tab="${t}"], #app [data-tab="${t}"]'); if (b) b.click(); })()`;
  const to = t => `(() => { const b = document.querySelector('[data-goto="${t}"]'); if (b) b.click(); })()`;
  await go(tab("oggi"));
  for (const s of ["frasi", "leggi", "consultar", "leggi"]) { await p.evaluate(tab("io")); await p.evaluate(to(s)); if (!(await p.$('#app [data-goto="' + s + '"], h1'))) continue; await p.evaluate(tab("biblio")); await go(to(s)); if (s === "consultar" || !(await p.$("[data-tab=biblio]"))) { await p.evaluate(tab("io")); await go(to(s)); } }
  await go(tab("io"));
  const weeks = await p.evaluate(() => { let n = 0; for (let w = 1; w <= 52; w++) { try { if (__test.plan(w)) n = w; } catch (e) { break; } } return n; });
  for (let w = 1; w <= weeks; w++) {
    await p.evaluate(tab("oggi")); await p.evaluate(tab("percorso"));
    await go(`(() => { window.__w = ${w}; document.querySelector('[data-week="${w}"]').click(); })()`);
  }
  await c.close();
  return { S, weeks };
}
(async () => {
  const b = await chromium.launch();
  await Promise.all(langs.split(",").map(async l => {
    const [a, z] = await Promise.all([todo(b, OLD, l), todo(b, NEW, l)]);
    const faltan = [...a.S].filter(x => !z.S.has(x) && x !== "#toio"), nuevos = [...z.S].filter(x => !a.S.has(x));
    console.log(l + ": " + a.weeks + " semanas · antes " + a.S.size + " cosas, ahora " + z.S.size + " · faltan " + faltan.length + " · nuevas " + nuevos.length);
    if (faltan.length) { console.log("   faltan: " + faltan.slice(0, 40).join(" | ")); process.exitCode = 1; }
  }));
  await b.close();
})();
