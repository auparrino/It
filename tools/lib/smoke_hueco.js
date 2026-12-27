/* Contestado un hueco, la oración se lee entera con lo que iba en su lugar, y nada
   más (6.0: en las frases salía la oración entera adentro del hueco: «Tra l'altro,
   lo Tra l'altro, lo conosco.»).  En el navegador, en los cuatro idiomas: las frases
   con hueco y uno de cada tantos ejercicios del curso.
     NODE_PATH=$(npm root -g) node tools/lib/smoke_hueco.js [it|pt|de|el] */
"use strict";
const { chromium } = require("playwright"), { spawn } = require("child_process"), path = require("path");
(async () => {
  const solo = /^(it|pt|de|el)$/.test(process.argv[2] || "") ? [process.argv[2]] : ["it", "pt", "de", "el"], port = +(process.env.PORT || 8786), errores = []; let n = 0;
  const srv = spawn("python3", ["-m", "http.server", String(port)], { cwd: path.join(__dirname, "..", "..", "docs"), stdio: "ignore" });
  await require("./esperar.js")(port);
  const browser = await chromium.launch();
  await Promise.all(solo.map(async (code) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
    await ctx.addInitScript((c) => localStorage.setItem("c1.lang", c), code);
    const p = await ctx.newPage(); p.on("pageerror", (e) => errores.push(code + ": " + e.message));
    await p.goto("http://localhost:" + port + "/?test", { waitUntil: "networkidle" });
    await p.waitForFunction(() => window.__test && window.__test.play, null, { timeout: 15000 });
    const r = await p.evaluate(async () => {
      const T = window.__test, s = T.state(); T.fast = true; if (window.speechSynthesis) speechSynthesis.speak = function () {};
      s.unlocked = 52; s.onboarded = true; s.estrategia = { off: true };
      const pl = (x) => String(x).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim(), L = [];
      Frasi.ALL.forEach((f, i) => { if (i % 4 === 0) { const c = Frasi.clozeItem(f); if (c.type === "cloze") L.push(c); } });
      const co = await (await fetch("lang/" + localStorage.getItem("c1.lang") + "/data/course.json")).json();
      co.items.filter((i) => i.type === "cloze" && !i.multi && i.stem.split("___").length === 2 && i.answer.length <= 40).forEach((i, k) => { if (k % 45 === 0) L.push(i); });
      const out = { n: 0, frases: 0, mal: [] };
      for (const it of L) {
        T.play([it], 52); await new Promise((r) => setTimeout(r, 30));
        T.solve(); await new Promise((r) => setTimeout(r, 30));
        const e = document.querySelector("#app .card .stem"), g = e && e.querySelector(".gap.lleno"); if (!g) continue;
        out.n++; if (it.frase) out.frases++;
        const va = pl(g.textContent), ok = [it.answer].concat(it.accept || []).map(pl);
        if (ok.indexOf(va) < 0) out.mal.push((it.id || "") + ": en el hueco de «" + it.stem + "» quedó «" + g.textContent + "»");
      }
      return out;
    });
    n += r.n; r.mal.forEach((m) => errores.push(code + " " + m));
    if (r.frases < 20) errores.push(code + ": se miraron solo " + r.frases + " frases con hueco");
    console.log("· " + code + " · " + r.n + " huecos llenos, " + r.frases + " de frases");
    await ctx.close();
  }));
  await browser.close(); srv.kill();
  errores.slice(0, 30).forEach((e) => console.log("  ✗ " + e));
  console.log("el hueco lleno   controles: " + n + "   errores: " + errores.length);
  process.exit(errores.length ? 1 : 0);
})();
