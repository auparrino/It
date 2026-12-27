/* «Taller» (docs/js/taller.js) en el navegador, en los cuatro idiomas: se toca
   el lugar bueno y el malo, la sílaba buena y la mala, y se escribe una frase
   que crece hasta el final; la corrección dice qué se eligió y por qué, y con
   el botón «Explicame».  Además, la ronda de elegir trae dos.
     NODE_PATH=$(npm root -g) node tools/lib/smoke_taller.js
     SHOTS=dir   capturas a 390×844 */
"use strict";
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs"), path = require("path");

(async () => {
  const port = +(process.env.PORT || 8783), shots = process.env.SHOTS || "", errors = [];
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const srv = spawn("python3", ["-m", "http.server", String(port)], { cwd: path.join(__dirname, "..", "..", "docs"), stdio: "ignore" });
  await require("./esperar.js")(port);
  const browser = await chromium.launch();
  async function lengua(code) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: "block" });
    await ctx.addInitScript((c) => localStorage.setItem("c1.lang", c), code);
    const page = await ctx.newPage();
    page.on("pageerror", e => errors.push(code + ": " + e.message));
    await page.goto("http://localhost:" + port + "/?test", { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.__test && window.__test.plan && window.Taller, null, { timeout: 15000 });
    await page.evaluate(() => { window.__test.fast = true; if (window.speechSynthesis) speechSynthesis.speak = function () {}; const s = window.__test.state(); s.unlocked = 30; for (let k = 1; k <= 30; k++) (s.lessons = s.lessons || {})[k] = 1; });
    const snap = async (n) => { if (shots) { await page.waitForTimeout(450); await page.screenshot({ path: path.join(shots, code + "-" + n + ".png") }); } };
    // one of each, touched right and touched wrong
    for (const tipo of ["LUGAR", "FUERZA"]) for (const bien of [true, false]) {
      await page.evaluate(([t]) => { const T = window.Taller, l = T[t], x = l.filter(y => y.week >= 11)[2] || l[2]; window.__test.play([T.item(x)], x.week); }, [tipo]);
      await page.waitForSelector("[data-op]");
      if (bien) {
        await snap(tipo.toLowerCase());
        const ancho = await page.evaluate(() => document.documentElement.scrollWidth); if (ancho > 392) errors.push(code + " " + tipo + ": se sale de la pantalla (" + ancho + ")");
        const chicos = await page.$$eval("[data-op]", bs => bs.filter(b => { const r = b.getBoundingClientRect(); return r.width < 28 || r.height < 40; }).length); if (chicos) errors.push(code + " " + tipo + ": " + chicos + " lugares demasiado chicos para el dedo");
      }
      await page.evaluate((b) => { const it = window.__test.item(), l = [...document.querySelectorAll("[data-op]")]; l.filter(x => (it.accept.indexOf(x.dataset.op) >= 0) === b)[0].click(); }, bien);
      await page.waitForTimeout(150);
      const v = await page.evaluate(() => ({ t: document.querySelector("#fb").textContent, bien: document.querySelectorAll("[data-op].bien").length, mal: document.querySelectorAll("[data-op].mal").length, nota: window.__test.item().note.replace(/\*/g, "").slice(0, 18) }));
      if (!v.bien || (bien ? v.mal : !v.mal)) errors.push(code + " " + tipo + ": no marca lo elegido");
      if (!bien && v.t.indexOf(v.nota) < 0) errors.push(code + " " + tipo + ": al fallar no dice por qué (" + v.t.slice(0, 120) + ")");
      if (!bien && !/Explicame/.test(v.t)) errors.push(code + " " + tipo + ": falta «Explicame este error»");
      if (!bien) await snap(tipo.toLowerCase() + "-mal");
    }
    // the sign and the long word
    for (const t of ["CARTEL", "CORTE", "MAYUS"]) {
      if (!(await page.evaluate((k) => { const x = window.Taller[k][2]; if (x) window.__test.play([window.Taller.item(x)], x.week); return !!x; }, t))) continue;
      await page.waitForTimeout(80); await snap(t.toLowerCase());
      await page.evaluate(() => { const it = window.__test.item(); const l = [...document.querySelectorAll("[data-op], [data-opt]")]; l.filter(b => (b.dataset.op || b.textContent) !== it.answer)[0].click(); });
      await page.waitForTimeout(150); await snap(t.toLowerCase() + "-mal");
      if (!/Explicame/.test(await page.textContent("#fb"))) errors.push(code + " " + t + ": al fallar falta «Explicame»");
    }
    // a sentence that grows, written to the end
    const id = await page.evaluate(() => { const x = window.Taller.CRECE[3]; window.__test.start("crece", x.id, x.week); return x.id; });
    let pasos = 0;
    for (let k = 0; k < 8; k++) {
      const it = await page.evaluate(() => window.__test.item()); if (!it) break;
      await page.waitForSelector("#ans"); if (k === 1) await snap("crece");
      await page.fill("#ans", it.answer); await page.click("#send"); await page.waitForTimeout(100);
      if (!(await page.$("#next"))) { errors.push(code + " " + id + ": no se puede seguir"); break; }
      await page.waitForTimeout(500); await page.click("#next"); await page.waitForTimeout(80); pasos++;
    }
    const st = await page.evaluate((i) => (window.__test.state().crece || {})[i], id);
    if (!st || st.pct !== 100) errors.push(code + " " + id + ": no queda hecha (" + JSON.stringify(st) + ")");
    // one piece at a time: answered wrong once, and then to the end
    const pz = await page.evaluate(() => { const x = window.Taller.PIEZA[0]; if (x) window.__test.start("pieza", x.id, x.week); return x ? x.id : ""; });
    if (pz) {
      await page.waitForSelector("[data-opt]"); await snap("pieza");
      await page.evaluate(() => { const it = window.__test.item(); [...document.querySelectorAll("[data-opt]")].filter(b => b.textContent !== it.answer)[0].click(); });
      await page.waitForTimeout(150); await snap("pieza-mal");
      if (!/Explicame/.test(await page.textContent("#fb"))) errors.push(code + " " + pz + ": al fallar falta «Explicame»");
      for (let k = 0; k < 60; k++) { if ((await page.evaluate(() => window.__test.solve())) === "none") break; await page.waitForTimeout(12); }
      if (!(await page.evaluate((i) => (window.__test.state().pieza || {})[i], pz))) errors.push(code + " " + pz + ": no queda hecha");
    }
    // the short answers, written: the first one wrong on purpose
    await page.evaluate(() => window.__test.start("contesta", "", 27)); await page.waitForSelector("#ans"); await snap("contesta");
    await page.fill("#ans", "xx"); await page.click("#send"); await page.waitForTimeout(200); await snap("contesta-mal");
    for (let k = 0; k < 80; k++) { if ((await page.evaluate(() => window.__test.solve())) === "none") break; await page.waitForTimeout(12); }
    if (!(await page.evaluate(() => (window.__test.state().contesta || {}).s27))) errors.push(code + ": contestar no queda hecha");
    const n = await page.evaluate(() => { window.__test.start("practica", "elegir", 20); return window.__test.round().items.filter(x => x.src === "taller").length; });
    if (n !== 2) errors.push(code + ": la ronda de elegir trae " + n + " del taller");
    console.log("· " + code + ": lugar y sílaba, bien y mal · " + id + " en " + pasos + " pasos · " + n + " en la ronda de elegir");
    await ctx.close();
  }
  await Promise.all((process.env.LANGS || "it,pt,de,el").split(",").map(lengua));
  await browser.close(); srv.kill();
  errors.forEach(e => console.log("FAIL " + e));
  console.log(errors.length ? errors.length + " errores" : "\nsin errores · taller");
  process.exit(errors.length ? 1 : 0);
})();
