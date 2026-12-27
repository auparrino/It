/* «Cuánto de cuántos» en todo ejercicio, en el navegador y en los cuatro idiomas:
     - cada misión lo dice antes de abrirla («0 de 12»), y en el camino también;
     - adentro, la pantalla dice en cuál va y cuántas son («3 de 12», «3/12»);
     - una ronda dejada a medias dice cuántas van («5 de 12»).
   Abre una misión de cada tipo por idioma.
     NODE_PATH=$(npm root -g) node tools/lib/smoke_cuenta.js [it|pt|de|el]
     SHOTS=dir   capturas a 390×844 de cada una */
"use strict";
const { chromium } = require("playwright"), { spawn } = require("child_process"), fs = require("fs"), path = require("path");
const CUENTA = /\d+\s*(de|di|von|από)\s+\d+|\d+\s*\/\s*\d+/i;
// what is one single text to write, a card to read, or a talk: how much is asked is said in its own words
const TEXTO = { scrivi: /\d+[^.]{0,20}(palabras|parole|palavras)/i, "tr-scr": /\d+[^.]{0,30}(palabras|parole|palavras)/i, debate: /./, parla: /./ };
(async () => {
  const solo = /^(it|pt|de|el)$/.test(process.argv[2] || "") ? [process.argv[2]] : ["it", "pt", "de", "el"];
  const port = +(process.env.PORT || 8783), shots = process.env.SHOTS || "", errores = []; let n = 0;
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const srv = spawn("python3", ["-m", "http.server", String(port)], { cwd: path.join(__dirname, "..", "..", "docs"), stdio: "ignore" });
  await require("./esperar.js")(port);
  const browser = await chromium.launch();
  await Promise.all(solo.map(async (code) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
    await ctx.addInitScript((c) => localStorage.setItem("c1.lang", c), code);
    const page = await ctx.newPage(); page.on("pageerror", (e) => errores.push(code + ": " + e.message));
    await page.goto("http://localhost:" + port + "/?test", { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.__test && window.__test.plan, null, { timeout: 15000 });
    const plan = await page.evaluate(() => {
      window.__test.fast = true; if (window.speechSynthesis) speechSynthesis.speak = function () {};
      const s = window.__test.state(), N = 52; s.unlocked = N; s.onboarded = true; s.read = {}; s.lessons = {}; s.estrategia = { off: true };
      for (let k = 1; k <= N; k++) { s.lessons[k] = 1; s.read[k] = 1; }
      const o = []; for (let w = 1; w <= N; w++) window.__test.plan(w).forEach((x) => o.push(Object.assign({ w: w }, x))); return o;
    });
    plan.forEach((x) => { n++; if (!/\d+ de \d+/.test(x.cuanto) && !/sin hacer|te falta escribir/.test(x.cuanto) && !/sin preguntas ni ejercicios/.test(x.sub)) errores.push(code + " semana " + x.w + ": la misión «" + x.title + "» (" + x.kind + ") no dice cuántos son"); });
    const visto = {};
    for (const x of plan) {
      if (visto[x.kind] || /sin preguntas ni ejercicios/.test(x.sub || "")) continue; visto[x.kind] = 1;
      await page.evaluate((x) => window.__test.mission(x.kind, x.arg, x.w), x);
      await page.waitForTimeout(350);
      // the strategy of the week, or a card before the exercise: go on
      let t = "", ok = false;
      for (let k = 0; k < 4 && !ok; k++) {
        t = (await page.evaluate(() => (document.querySelector("#app") || document.body).innerText)).replace(/\s+/g, " ");
        ok = CUENTA.test(t) || (TEXTO[x.kind] && TEXTO[x.kind].test(t));
        if (!ok) { const b = await page.$("#enrgo, #start, #empezar, .btn.wide"); if (!b) break; await b.click().catch(() => {}); await page.waitForTimeout(300); }
      }
      if (process.env.VER) console.log(code, x.kind, "→", (CUENTA.exec(t) || [""])[0], "|", x.cuanto);
      n++; if (!ok) errores.push(code + " semana " + x.w + ": adentro de «" + x.title + "» (" + x.kind + ") no se ve en cuál va ni cuántas son: " + t.slice(0, 160));
      if (shots) await page.screenshot({ path: path.join(shots, code + "-" + x.kind + ".png") });
    }
    // left halfway: the mission says how many are done
    const med = await page.evaluate(() => { window.__test.mission("duello", window.__test.plan(10).filter((x) => x.kind === "duello")[0].arg, 10); for (let k = 0; k < 6; k++) window.__test.solve(); return window.__test.round().i; });
    const di = await page.evaluate(() => window.__test.plan(10).filter((x) => x.kind === "duello")[0].cuanto);
    n++; if (parseInt(di, 10) !== med) errores.push(code + ": un duelo dejado en " + med + " dice «" + di + "»");
    console.log("· " + code + " · " + plan.length + " misiones, " + Object.keys(visto).length + " tipos abiertos");
    await ctx.close();
  }));
  await browser.close(); srv.kill();
  errores.slice(0, 60).forEach((e) => console.log("  ✗ " + e));
  console.log("cuánto de cuántos   controles: " + n + "   errores: " + errores.length);
  process.exit(errores.length ? 1 : 0);
})();
