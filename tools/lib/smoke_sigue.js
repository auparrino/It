/* Al terminar algo de la semana se entiende qué sigue y se vuelve a donde se estaba, en
   el navegador y en los cuatro idiomas:
     - al final de una ronda, «¿Cómo seguís?» con tres salidas que dicen qué son: lo que
       sigue (y si es más de lo mismo u otra cosa), lo mismo otra vez, y volver a la semana;
     - desde una semana anterior, volver (o cortar con ✕) deja en esa semana, no en la actual;
     - lo que no tiene pantalla final (un caso, una escucha) lo dice en el camino.
     NODE_PATH=$(npm root -g) node tools/lib/smoke_sigue.js [it|pt|de|el]
     SHOTS=dir   capturas a 390×844 */
"use strict";
const { chromium } = require("playwright"), { spawn } = require("child_process"), fs = require("fs"), path = require("path");
(async () => {
  const solo = /^(it|pt|de|el)$/.test(process.argv[2] || "") ? [process.argv[2]] : ["it", "pt", "de", "el"];
  const port = +(process.env.PORT || 8784), shots = process.env.SHOTS || "", errores = []; let n = 0;
  const ok = (c, m) => { n++; if (!c) errores.push(m); };
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const srv = spawn("python3", ["-m", "http.server", String(port)], { cwd: path.join(__dirname, "..", "..", "docs"), stdio: "ignore" });
  await require("./esperar.js")(port);
  const browser = await chromium.launch();
  await Promise.all(solo.map(async (code) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
    await ctx.addInitScript((c) => localStorage.setItem("c1.lang", c), code);
    const p = await ctx.newPage(); p.on("pageerror", (e) => errores.push(code + ": " + e.message));
    await p.goto("http://localhost:" + port + "/?test", { waitUntil: "networkidle" });
    await p.waitForFunction(() => window.__test && window.__test.plan, null, { timeout: 15000 });
    await p.evaluate(() => {
      window.__test.fast = true; if (window.speechSynthesis) speechSynthesis.speak = function () {};
      const s = window.__test.state(); s.unlocked = 10; s.onboarded = true; s.read = {}; s.lessons = {}; s.estrategia = { off: true };
      for (let k = 1; k <= 10; k++) { s.lessons[k] = 1; s.read[k] = 1; }
    });
    const semana = () => p.evaluate(() => { const k = document.querySelector(".kick"); return k ? +(/\d+/.exec(k.textContent) || [0])[0] : 0; });
    // into the round, through the screen that explains it if there is one
    const abrir = async (x) => {
      await p.evaluate((x) => window.__test.mission(x.kind, x.arg, x.w), x); await p.waitForTimeout(250);
      if (await p.evaluate(() => window.__test.screen()) !== "gioco") { const b = await p.$("#enrgo, #prgo, #vbgo, .btn.wide"); if (b) { await b.click().catch(() => {}); await p.waitForTimeout(250); } }
      return await p.evaluate(() => window.__test.screen()) === "gioco";
    };
    const misiones = await p.evaluate(() => {
      const o = [], v = {}; for (const w of [10, 9, 8, 7, 6, 5, 4]) window.__test.plan(w).forEach((x) => {
        const g = (w === 10 ? "hoy:" : "antes:") + x.kind; if (v[g] || /^(play2|tappa|esame|scrivi)$/.test(x.kind)) return; v[g] = 1; o.push(Object.assign({ w: w }, x)); });
      return o;
    });
    let jugadas = 0;
    for (const x of misiones) {
      const de = code + " semana " + x.w + " «" + x.title + "» (" + x.kind + ")";
      if (!(await abrir(x))) continue;
      // ✕: back to the week it was opened from (a scene of the work route, to its scene)
      await p.evaluate(() => { const q = document.querySelector("#quit"); if (q) q.click(); }); await p.waitForTimeout(120);
      if (x.kind !== "trabajo") ok(await semana() === x.w, de + ": al cerrar con ✕ quedó en la semana " + (await semana()));
      if (!(await abrir(x))) continue;
      for (let k = 0; k < 160; k++) if (await p.evaluate(() => window.__test.solve()) === "none") break;
      await p.waitForTimeout(150); jugadas++;
      const t = await p.evaluate(() => { const e = document.querySelector(".sigue"); return e ? e.innerText.replace(/\s+/g, " ") : ""; });
      ok(/¿Cómo seguís\?/.test(t), de + ": al terminar no dice cómo seguir");
      ok(/Lo que sigue · (otra cosa|más de lo mismo|la misma práctica|otra lección)/.test(t) || /está completo/.test(t) || /Repetir/.test(t), de + ": no dice si lo que sigue es lo mismo u otra cosa: " + t.slice(0, 160));
      ok(new RegExp("Semana " + x.w + ": todo lo que tiene").test(t), de + ": no ofrece volver a la semana " + x.w);
      if (x.w < 10) ok(/una anterior/.test(t) && /Ir a tu semana, la 10/.test(t), de + ": no dice que es una semana anterior");
      if (shots && jugadas < 5) await p.screenshot({ path: path.join(shots, code + "-" + x.w + "-" + x.kind + ".png"), fullPage: true });
      await p.evaluate(() => { const b = document.querySelector("#backweek"); if (b) b.click(); }); await p.waitForTimeout(120);
      ok(await semana() === x.w, de + ": «Volver» dejó en la semana " + (await semana()));
    }
    console.log("· " + code + " · " + jugadas + " ejercicios jugados hasta el final");
    await ctx.close();
  }));
  await browser.close(); srv.kill();
  errores.slice(0, 50).forEach((e) => console.log("  ✗ " + e));
  console.log("qué sigue   controles: " + n + "   errores: " + errores.length);
  process.exit(errores.length ? 1 : 0);
})();
