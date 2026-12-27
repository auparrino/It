/* «Más ejercicios» (docs/js/bloques.js) en el navegador, en los cuatro
   idiomas: al terminar una ronda de la semana se puede seguir, de un toque,
   con diez más del mismo bloque o de otro; los que quedan sin hacer vienen
   primero y la cuenta baja.
     NODE_PATH=$(npm root -g) node tools/lib/smoke_bloques.js
     SHOTS=dir   capturas a 390×844 */
"use strict";
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs"), path = require("path");
const W = +(process.env.WEEK || 10);

(async () => {
  const port = +(process.env.PORT || 8779), shots = process.env.SHOTS || "", errors = [];
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const srv = spawn("python3", ["-m", "http.server", String(port)], { cwd: path.join(__dirname, "..", "..", "docs"), stdio: "ignore" });
  await require("./esperar.js")(port);
  const browser = await chromium.launch();
  async function lengua(code) {
    const prefix = { it: "laviac1", pt: "c1pt", de: "c1de", el: "c1el" }[code];
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    await ctx.addInitScript(([c]) => { localStorage.setItem("c1.lang", c); }, [code, prefix]);
    const page = await ctx.newPage();
    page.on("pageerror", e => errors.push(code + ": " + e.message));
    await page.goto("http://localhost:" + port + "/?test", { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.__test && window.__test.plan && window.Bloques, null, { timeout: 15000 });
    await page.evaluate((w) => {
      window.__test.fast = true; if (window.speechSynthesis) speechSynthesis.speak = function () {};
      const s = window.__test.state(); s.unlocked = w; s.onboarded = true; s.read = s.read || {};
      for (let k = 1; k <= w; k++) { (s.lessons = s.lessons || {})[k] = 1; s.read[k] = 1; }
    }, W);
    const jugar = async () => { for (let k = 0; k < 200; k++) { const r = await page.evaluate(() => window.__test.solve()); if (r === "none") return; if (/^stuck/.test(r)) { errors.push(code + ": " + r); return; } await page.waitForTimeout(12); } };
    const botones = () => page.$$eval("[data-mas]", bs => bs.map(b => ({ i: b.dataset.mas, t: b.textContent.replace(/\s+/g, " ").trim() })));
    const quedan = (t) => +((/(\d+) sin hacer/.exec(t) || [0, 0])[1]);
    await page.evaluate((w) => window.__test.start("practica", "elegir", w), W);
    await jugar();
    await page.waitForTimeout(150);
    let bs = await botones();
    if (!bs.length) { errors.push(code + ": al terminar la ronda no se ofrece seguir con el bloque"); return ctx.close(); }
    if (shots) await page.screenshot({ path: path.join(shots, code + "-final.png"), fullPage: true });
    // a block, twice in a row: other exercises, all of that block
    const uno = bs.filter(b => b.i !== "")[0], vistos = {};
    if (!uno) errors.push(code + ": no hay ningún bloque para elegir");
    else for (let vez = 0; vez < 2; vez++) {
      const antes = quedan((await botones()).filter(b => b.i === uno.i)[0].t);
      await page.evaluate((i) => document.querySelector('[data-mas="' + i + '"]').click(), uno.i);
      await page.waitForTimeout(60);
      const r = await page.evaluate((w) => { const R = window.__test.round(); return { kind: R.kind, arg: R.arg, n: R.n, ids: R.items.map(x => x.id), rule: R.items.map(x => x.src === "taller" ? "r:" + x.bl.replace(".", ":") : window.Reglas.ruleOf(x)), taller: R.items.filter(x => x.src === "taller").length }; }, W);
      if (r.kind !== "mas" || r.arg !== uno.i) errors.push(code + ": el botón abrió otra ronda (" + r.kind + " " + r.arg + ")");
      if (r.rule.some(x => x && x !== "r:" + W + ":" + uno.i)) errors.push(code + ": entraron ejercicios de otro bloque");
      const rep = r.ids.filter(x => vistos[x]).length; r.ids.forEach(x => { vistos[x] = 1; });
      if (rep && antes >= 10) errors.push(code + ": repitió " + rep + " habiendo " + antes + " sin hacer");
      await jugar(); await page.waitForTimeout(150);
      const ahora = (await botones()).filter(b => b.i === uno.i)[0];
      if (!ahora) errors.push(code + ": al terminar «más», el bloque ya no se ofrece");
      else if (antes && quedan(ahora.t) >= antes) errors.push(code + ": quedaban " + antes + " y siguen quedando " + quedan(ahora.t));
      if (shots) await page.screenshot({ path: path.join(shots, code + "-mas" + vez + ".png"), fullPage: true });
      console.log("· " + code + " · bloque " + uno.i + ": " + r.n + " ejercicios, " + r.taller + " del Taller · " + antes + " → " + (ahora ? quedan(ahora.t) : "?") + " sin hacer");
    }
    // and the whole week
    await page.evaluate(() => document.querySelector('[data-mas=""]').click()); await page.waitForTimeout(60);
    if ((await page.evaluate(() => window.__test.round().n)) < 10) errors.push(code + ": «de toda la semana» trae menos de diez");
    await ctx.close();
  }
  await Promise.all((process.env.LANGS || "it,pt,de,el").split(",").map(lengua));
  await browser.close(); srv.kill();
  errors.forEach(e => console.log("FAIL " + e));
  console.log(errors.length ? errors.length + " errores" : "\nsin errores · más ejercicios del mismo bloque");
  process.exit(errors.length ? 1 : 0);
})();
