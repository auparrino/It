/* Los significados de los casos y los enigmas, en Chromium: en estas pantallas
   hay varios textos a la vez, y cada palabra subrayada tiene que decir lo suyo
   (en la 5.2 el segundo texto borraba los significados del primero: el cartel
   salía vacío, o con el de otra palabra).  Toca todas, en los cuatro idiomas.
     node tools/lib/smoke_glosas.js [it pt de el]    (necesita Playwright; ~40 s)
     PORT=8748   puerto del servidor local */
"use strict";
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs"), path = require("path");
const PORT = +process.env.PORT || 8748, LANGS = process.argv.length > 2 ? process.argv.slice(2) : ["it", "pt", "de", "el"];
const EXE = "/opt/pw-browsers/chromium";

async function toca() {
  const s = __test.state(); s.unlocked = 52; s.onboard = { step: 3, at: 1 };
  let n = 0; const bad = [], wait = ms => new Promise(r => setTimeout(r, ms));
  const letras = t => Letture.bare(t).replace(/[^\p{L}]/gu, "");
  const prueba = donde => document.querySelectorAll("#app [data-gl]").forEach(w => {
    s.looked = {}; w.onclick(); n++;
    const t = (document.querySelector("#glossbox") || {}).textContent || "";
    if (t.indexOf(" — ") < 0 || letras(t.split(" — ")[0]) !== letras(w.textContent)) bad.push(donde + " «" + w.textContent + "» → «" + t.slice(0, 60) + "»");
  });
  const click = async q => { const e = document.querySelector(q); if (e) { e.click(); await wait(90); } };
  const abre = async (k, c, b) => { __test.mission(k, c.id, c.week); await wait(300); await click(b); };
  for (const c of window.Enigmas ? Enigmas.DATA : []) {
    s.enigmas = {}; await abre("enigma", c, "#engo"); prueba(c.id);
    if (c.tipo === "camino") for (let i = 0; i < c.cruces.length; i++) {
      const m = c.cruces[i].o.findIndex(o => !o.ok), k = c.cruces[i].o.findIndex(o => o.ok);
      if (m >= 0) { await click(`[data-enc="${m}"]`); prueba(c.id + " " + i + " desvío"); await click("#ensigue"); prueba(c.id + " " + i + " desvío 2"); await click("#envuelve"); }
      await click(`[data-enc="${k}"]`); prueba(c.id + " " + i + " sigue"); await click("#ensigue"); prueba(c.id + " " + (i + 1));
    }
    if (c.tipo === "interprete") for (let i = 0; i < c.frases.length; i++) { await click("#enpasa"); prueba(c.id + " " + i); }
  }
  for (const c of window.Expediente ? Expediente.DATA : []) {
    s.casos = {}; await abre("expediente", c, "#exgo");
    for (let i = 0; i < c.docs.length; i++) { prueba(c.id + " papel " + (i + 1)); await click(`[data-exo="${c.docs[i].a}"]`); await wait(60); }
    prueba(c.id + " libreta");
  }
  return { n, bad };
}

(async () => {
  const srv = spawn("python3", ["-m", "http.server", String(PORT), "--directory", path.join(__dirname, "..", "..", "docs")], { stdio: "ignore" });
  await new Promise(r => setTimeout(r, 1200));
  let mal = 0, browser;
  try {
    browser = await chromium.launch(fs.existsSync(EXE) ? { executablePath: EXE } : {});
    await Promise.all(LANGS.map(async l => {
      const p = await (await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", serviceWorkers: "block" })).newPage();
      p.on("pageerror", e => { mal++; console.log("ERROR " + l + ": " + e.message); });
      await p.goto("http://localhost:" + PORT + "/?lang=" + l + "&test");
      await p.waitForFunction(() => window.__test && document.querySelector("#app .btn"), null, { timeout: 30000 });
      const r = await p.evaluate(toca);
      // a run that touches nothing proves nothing
      if (r.n < 200) { mal++; console.log("FAIL " + l + ": tocó " + r.n + " palabras, esperaba cientos"); }
      mal += r.bad.length;
      console.log(l + ": " + r.n + " palabras tocadas, " + r.bad.length + " mal");
      r.bad.slice(0, 10).forEach(x => console.log("  " + x));
    }));
  } catch (e) { mal++; console.log("FAIL " + e.message.slice(0, 400)); }
  if (browser) await browser.close();
  srv.kill();
  process.exit(mal ? 1 : 0);
})();
