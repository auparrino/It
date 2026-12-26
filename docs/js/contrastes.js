/*
 * Contrastes: lo que el castellano hace de otra manera, como enredo (enredos.js).
 *
 * El dueño: «en alemán me complicaba cuándo era Konjunktiv I o el otro parecido»; «en
 * italiano, las diferencias con el español en cuándo usar o no preposiciones».  No son
 * formas que se parezcan: es elegir entre pocas cosas, y siempre por la misma pregunta.
 * Por eso cada grupo tiene su dibujo (vinetas.js) y su pregunta, y la ronda va del
 * sentido a la forma: qué quiere decir, cuál va, escribila.
 *
 * Datos: docs/lang/<código>/contrastes_data.js → window.CONTRASTES_DATA = [{
 *   id, week, tipo: "modo" | "con", t: título, sub, por, pide: la pregunta del primer paso,
 *   g: [{ n: nombre, es: qué quiere decir, vin: viñeta, week }],
 *   claves: [[semana, texto, letra?]],
 *   items: [[semana, oración con ___, respuesta, castellano, grupo, [[rival, grupo]…] | 0, porqué, [también vale]]],
 *   -- modo:  tabla: [[infinitivo, forma del grupo 0, del 1…]], leer: [[semana, oración, grupo, castellano]]
 *   -- con:   verbos: [[verbo, castellano con la **preposición**, grupo, "sin"|"con"|"otra"|"igual", semana, complemento]],
 *             pareja: { verbo: en qué se distingue de otro verbo con el mismo castellano },
 *             items[4] es el verbo, y el grupo sale de él; lengua: "el italiano" }]
 */
(function (root) {
  "use strict";
  var D = root.CONTRASTES_DATA || [], llano = function (s) { return String(s == null ? "" : s); }, H = { esc: llano, mk: llano, lang: llano };
  D.forEach(function (e) { e.c = true; e.v = e.g.map(function (g) { return g.n; }); e.es = e.g.map(function (g) { return g.es; }); });

  function baja(s) { return String(s == null ? "" : s).toLowerCase().trim(); }
  function mezcla(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // a preposition says it better than a scheme of it
  function vin(g, clase) { return root.Vinetas && g && !/^p-/.test(g.vin) ? root.Vinetas.verbo(g.vin, clase) : ""; }
  function fila(e, v) { return e.verbos.filter(function (r) { return r[0] === v; })[0] || null; }
  // What the Spanish puts there: one group may stand for two («a» and «en»).
  function es1(g, cast) { return !!g.cast && !!cast && g.cast.split("|").indexOf(cast.split(" ")[0]) >= 0; }
  function limpia(s) { return String(s).replace(/\*\*/g, ""); }

  /* The group of a form: in «modo», its column in the table; in «con», the preposition it begins with. */
  function grupo(e, forma, x) {
    var f = baja(forma), r = -1;
    if (x) { if (f === baja(x[2])) return de(e, x); (x[5] || []).forEach(function (y) { if (baja(y[0]) === f) r = y[1]; }); if (r >= 0) return r; }
    if (e.tipo === "modo") { e.tabla.forEach(function (t) { t.slice(1).forEach(function (c, k) { if (r < 0 && c.split(" / ").some(function (y) { return baja(y) === f; })) r = k; }); }); return r; }
    var p = prep(e, f.split(/\s+/)[0]);
    e.g.forEach(function (g, k) { if (r < 0 && baja(g.p || "") === p) r = k; });
    return r;
  }
  function de(e, x) { return e.tipo === "con" ? (fila(e, x[4]) || [])[2] : x[4]; }
  // The preposition of a word, alone or joined to its article (alla → a); "" if it is none.
  function prep(e, w) {
    w = baja(w); if (e.junta && e.junta[w]) return e.junta[w];
    var j = root.Prep && root.Prep.partes ? root.Prep.partes(w) : null, p = j ? j.p : w;
    return e.g.some(function (g) { return g.p && baja(g.p) === p; }) ? p : "";
  }

  /* The other ways to go wrong.  modo: the same verb in the other modes; con: written in the data. */
  function rivales(e, x, week) {
    if (x[5]) return x[5].filter(function (y) { return (e.g[y[1]].week || 1) <= Math.max(week || 1, x[0]); }).map(function (y) { return y[0]; });
    var t = e.tabla.filter(function (r) { return r.slice(1).some(function (c) { return baja(c) === baja(x[2]); }); })[0], out = [];
    (t || []).slice(1).forEach(function (c, k) { if (c && c.indexOf(" ") < 0 && baja(c) !== baja(x[2]) && (e.g[k].week || 1) <= Math.max(week || 1, x[0]) && out.indexOf(c) < 0) out.push(c); });
    var may = x[2].charAt(0) !== baja(x[2]).charAt(0);
    return out.slice(0, 3).map(function (f) { return may ? f.charAt(0).toUpperCase() + f.slice(1) : f; });
  }
  // What a verb asks for, against the Spanish.
  function regla(e, r) {
    var g = e.g[r[2]], su = "«" + r[1] + "», *" + junta(e, r) + "*.";
    return r[3] === "sin" ? "*" + r[0] + "* va sin " + (g.marca ? "preposición, con " + g.n : "nada") + ": " + su : r[3] === "con" ? "*" + r[0] + "* pide *" + g.n + "*, y el castellano no pone nada: " + su
      : r[3] === "otra" ? "*" + r[0] + "* pide *" + g.n + "*, no la del castellano: " + su : "*" + r[0] + "* va como en castellano: " + su;
  }
  function junta(e, r) { var g = e.g[r[2]]; return e.frase ? r[5] : r[0] + (g.p ? " " + g.p : "") + (r[5] ? " " + r[5] : ""); }
  function porque(e, x) {
    if (e.tipo === "con") { var r = fila(e, x[4]); return (r ? regla(e, r) : "") + (x[6] ? " " + x[6] : ""); }
    var g = e.g[x[4]]; return (x[6] ? x[6] + " " : "") + "*" + x[2].toLowerCase() + "* es " + g.n + ": " + g.es + ".";
  }

  function oracion(e, k, escribe, week) {
    var x = e.items[k], o = escribe ? null : rivales(e, x, week), it = {
      id: "enr:" + e.id + ":" + k, src: "enredo", topic: "enredo", enredo: e.id, type: escribe ? "cloze" : "choice", week: x[0], level: "",
      prompt: "«" + x[3] + "»", stem: escribe ? x[1] : x[1].replace(/\s*\([^)]*\)\s*$/, ""), answer: x[2], accept: [x[2]].concat(x[7] || []), note: porque(e, x) };
    if (!escribe && o.length > 1) { it.options = mezcla(o.concat([x[2]])); it.recog = true; }
    else if (!escribe) { it.type = "cloze"; it.stem = x[1]; }
    // «ist», «a te»: too short for a first letter as a hint, it comes back to be chosen
    if (escribe && x[2].length <= 3 && rivales(e, x, week || x[0]).length > 1) it.retryAs = oracion(e, k, false, week);
    return it;
  }
  /* First step.  modo: a sentence, and what the one who says it is doing; con: a verb with its
     Spanish, and what it asks for. */
  function primera(e, week, mal, rnd) {
    if (e.tipo === "modo") {
      var ab = e.g.filter(function (g) { return (g.week || 1) <= week; }), por = {};
      return mezcla(e.leer.map(function (l, k) { return { l: l, k: k }; }).filter(function (y) { return y.l[0] <= week; }), rnd).sort(function (a, b) { return b.l[0] - a.l[0]; })
        .filter(function (y) { por[y.l[2]] = (por[y.l[2]] || 0) + 1; return por[y.l[2]] === 1; }).slice(0, 4).map(function (y) {
          var g = e.g[y.l[2]];
          return pregunta(e, "l" + y.k, e.pide, y.l[1], g, ab, "«" + y.l[3] + "» " + g.n + ": " + g.es + ".");
        });
    }
    var vs = mezcla(e.verbos.map(function (r, k) { return { r: r, k: k }; }).filter(function (y) { return y.r[4] <= week; }), rnd).sort(function (a, b) { return (mal[b.r[0]] || 0) - (mal[a.r[0]] || 0) || (a.r[3] === "igual") - (b.r[3] === "igual"); }), out = [], sec = {};
    vs.forEach(function (y) { if (out.length < 4 && !sec[y.r[3]]) { sec[y.r[3]] = 1; out.push(y); } });
    return mezcla(out, rnd).map(function (y) {
      var r = y.r, g = e.g[r[2]], cast = (/\*\*([^*]+)\*\*/.exec(r[1]) || [])[1], op = [g];
      // what the Spanish would put, «sin nada», and another
      e.g.forEach(function (z) { if (op.length < 3 && op.indexOf(z) < 0 && cast && es1(z, cast)) op.push(z); });
      e.g.forEach(function (z) { if (op.length < 3 && op.indexOf(z) < 0) op.push(z); });
      return pregunta(e, "v" + y.k, "«" + limpia(r[1]) + "»", e.frase ? r[0] : r[0] + " ___" + (r[5] ? " " + r[5] : ""), g, op, regla(e, r));
    });
  }
  function pregunta(e, k, pide, stem, g, gs, note) {
    return { id: "enr:" + e.id + ":q:" + k, src: "enredo", topic: "enredo", enredo: e.id, nocard: true, type: "choice", prompt: pide, stem: stem, answer: g.op || g.n, accept: [g.op || g.n],
      options: gs.map(function (y) { return y.op || y.n; }), vin: gs.reduce(function (m, y) { m[y.op || y.n] = y.vin; return m; }, {}), note: note };
  }

  /* The round: up to four to place, five to choose, four to write. */
  function sesion(e, state, week, rnd) {
    var r = (state.enredos || {})[e.id] || {}, mal = r.mal || {}, cards = state.cards || {}, clave = function (x) { return e.tipo === "con" ? x[4] : baja(x[2]); };
    var ks = e.items.map(function (x, k) {
      var c = cards["enr:" + e.id + ":" + k], n = 0; Object.keys(mal).forEach(function (m) { if (m.split(">").indexOf(clave(x)) >= 0) n += mal[m]; });
      return { x: x, k: k, w: (n ? -2 - n : 0) + (!c ? 0 : !c.reps ? -1 : 1 + c.reps) + rnd() * 1.4 - x[0] / 60 };
    }).filter(function (y) { return y.x[0] <= week; }).sort(function (a, b) { return a.w - b.w; });
    // no verb twice, and no group taking over the round
    var vis = {}, por = {}, uso = [], q = primera(e, week, mal, rnd), n = 12 - q.length;
    ks.forEach(function (y) { var v = clave(y.x), g = e.tipo === "con" ? (fila(e, y.x[4]) || [])[3] : y.x[4]; if (uso.length >= n || vis[v] || (por[g] || 0) >= 3) return; vis[v] = 1; por[g] = (por[g] || 0) + 1; uso.push(y); });
    ks.forEach(function (y) { if (uso.length < n && uso.indexOf(y) < 0) uso.push(y); });
    var el = Math.ceil(uso.length / 2);
    return q.concat(mezcla(uso.slice(0, el), rnd).map(function (y) { return oracion(e, y.k, false, week); }), mezcla(uso.slice(el), rnd).map(function (y) { return oracion(e, y.k, true, week); }));
  }
  function reviewItem(e, k) { return e.items[k] ? oracion(e, k, true) : null; }

  /* ------------------------------------------------ la pista y los dibujos */
  function figura(e, k, forma, clase) {
    var g = e.g[k]; if (!g) return "";
    return '<figure class="' + clase + '">' + vin(g) + "<figcaption><b>" + H.lang(forma) + "</b>" + (e.tipo === "modo" ? " " + H.esc(g.corto || g.es) : "") + "</figcaption></figure>";
  }
  function pares(e, it, given) {
    var q = /:q:/.test(it.id), x = q ? null : e.items[+it.id.split(":")[2]], ga = -1, gb = -1;
    if (q) e.g.forEach(function (g, k) { if ((g.op || g.n) === given) ga = k; if ((g.op || g.n) === it.answer) gb = k; });
    else { ga = grupo(e, given, x); gb = de(e, x); }
    if (ga < 0 || gb == null || gb < 0 || ga === gb) return "";
    if (q) return '<div class="enr-par">' + [[ga, "no"], [gb, "si"]].map(function (y) { return '<figure class="' + y[1] + '">' + vin(e.g[y[0]]) + "<figcaption><b>" + H.esc(e.g[y[0]].op || e.g[y[0]].n) + "</b></figcaption></figure>"; }).join("") + "</div>";
    return '<div class="enr-par">' + figura(e, ga, baja(given) === baja(x[2]) ? given : String(given).trim(), "no") + figura(e, gb, x[2], "si") + "</div>";
  }
  function pista(e, it, given) {
    var x = e.items[+it.id.split(":")[2]], a = x ? grupo(e, given, x) : -1, b = x ? de(e, x) : -1; if (a < 0 || a === b) return "";
    if (e.tipo === "con") return ojo(e, fila(e, x[4]), a);
    return "*" + baja(given) + "* es " + e.g[a].n + ": " + e.g[a].es + ". Acá " + e.g[b].aca + ".";
  }
  // The hint does not say the answer: it says where to look.
  function ojo(e, r, a) {
    var cast = (/\*\*([^*]+)\*\*/.exec(r[1]) || [])[1], calco = cast && es1(e.g[a], cast);
    return r[3] === "igual" ? "Acá " + e.lengua + " hace lo mismo que el castellano: «" + r[1] + "»." : calco ? "Eso es lo que hace el castellano: «" + r[1] + "». Con *" + r[0] + "*, " + e.lengua + " no."
      : r[3] === "con" ? "El castellano no pone nada: «" + r[1] + "». Con *" + r[0] + "*, " + e.lengua + " sí." : "Mirá qué pide *" + r[0] + "*: no es lo del castellano, «" + r[1] + "».";
  }
  // The picture for the hint: the one of what was put.
  function vineta(e, forma) { var k = grupo(e, forma); return k >= 0 ? vin(e.g[k]) : ""; }

  /* In any exercise.  modo: the same verb in another mode; con: the preposition after a verb of
     the list, put, left out or changed.  → { e, k (what to note), a, b, hint, exp, par } or null */
  function entre(given, answer, week) {
    var c = root.Hoja ? root.Hoja.compara(given, answer) : null, out = null;
    if (!c || c.mal.length > 2 || c.bien.length > 2 || !c.mal.length && !c.bien.length) return null;
    var uno = c.mal.length < 2 && c.bien.length < 2;
    var pela = function (w) { return String(w || "").replace(/^[«"(¿¡]+|[.,;:!?»")…]+$/g, ""); }, m = pela(c.mal[0]), b = pela(c.bien[0]), N = root.Engine.normalise;
    D.forEach(function (e) {
      if (out || (week || 52) < e.week || !uno && !e.frase) return;
      if (e.frase) { out = conCaso(e, c.mal.map(pela), c.bien.map(pela), answer, week); return; }
      if (e.tipo === "modo") {
        if (!m || !b) return;
        // ich habe, du kannst: by the subject; er, sie and es, the table
        var su = Object.keys(e.mas || {}).filter(function (s) { return new RegExp("(^|\\s)" + s + "(\\s|$)", "i").test(answer); })[0];
        var t = (su ? e.mas[su] : e.tabla).filter(function (r) { var l = r.slice(1).map(baja); return l.indexOf(baja(m)) >= 0 && l.indexOf(baja(b)) >= 0; })[0]; if (!t || baja(m) === baja(b)) return;
        var l = t.slice(1).map(baja), x = l.indexOf(baja(m)), y = l.indexOf(baja(b));
        // a form of two columns (sollte) says nothing by itself
        // and between today and yesterday it is a tense, not a mood
        if (l.lastIndexOf(baja(m)) !== x || l.lastIndexOf(baja(b)) !== y || x < 2 && y < 2 && e.g[x].tiempo !== e.g[y].tiempo || (e.g[y].week || 1) > (week || 52)) return;
        out = { e: e, k: baja(m) + ">" + baja(b), a: x, b: y, hint: "*" + baja(m) + "* es " + e.g[x].n + ": " + e.g[x].es + ". Acá " + e.g[y].aca + ".",
          exp: "*" + baja(m) + "* es " + e.g[x].n + ", " + e.g[x].es + "; *" + baja(b) + "*, " + e.g[y].n + ": " + e.g[y].es + ".", par: '<div class="enr-par">' + figura(e, x, baja(m), "no") + figura(e, y, baja(b), "si") + "</div>" };
        // *benché*, *embora*: the word asks for it, whatever is thought; and «the most… that»
        var dp = y >= 1 && e.g[y].disp ? e.disp.filter(function (z) { return z[0].test(String(answer)); })[0] : null, pa = dp && (dp[0].exec(String(answer))[1] || "").toLowerCase();
        if (dp) { out.hint = "*" + baja(m) + "* es " + e.g[x].n + ". " + dp[1].replace("{p}", pa); out.exp = dp[2].replace("{p}", pa) + ": *" + baja(b) + "*, no *" + baja(m) + "*."; }
        return;
      }
      var pm = prep(e, m), pb = prep(e, b); if (pm === pb || !pm && m && !art(m) || !pb && b && !art(b)) return;
      // the verb before the change, at most three words back
      var ws = String(answer).split(/\s+/).map(function (w) { return w.replace(/^[«"(¿¡]+|[.,;:!?»")…]+$/g, ""); }), at = -1, gs = String(given).split(/\s+/);
      if (b) ws.forEach(function (w, i) { if (at < 0 && N(w) === N(b)) at = i; }); else gs.forEach(function (w, i) { if (at < 0 && N(w) === N(m)) at = i; });
      for (var i = at - 1; i >= 0 && i >= at - 3 && !out; i--) {
        var r = e.verbos.filter(function (z) { return z[4] <= (week || 52) && baja(e.g[z[2]].p || "") === pb && (esDe(ws[i], z[0]) || z[6] && new RegExp("^(" + z[6] + ")$", "i").test(ws[i])); })[0];
        if (!r) continue;
        var gm = -1; e.g.forEach(function (g, k) { if (gm < 0 && baja(g.p || "") === pm) gm = k; });
        out = { e: e, k: r[0], a: gm, b: r[2], hint: ojo(e, r, gm), exp: regla(e, r), par: gm < 0 ? "" : '<div class="enr-par">' + figura(e, gm, trozo(gs, at, m), "no") + figura(e, r[2], trozo(ws, at, b), "si") + "</div>" };
      }
    });
    return out;
  }
  /* German: the preposition and the case of what follows (den Arzt / dem Arzt, mit meiner Freundin
     / meine Freundin), with the verb anywhere in the sentence. */
  var DET = /^(d(er|ie|as|en|em|es)|(k|m|d|s)?ein(e|en|em|er|es)?|(ihr|unser|eur|euer|dies|jed)(e|en|em|er|es)?|mich|mir|dich|dir|ihn|ihm|sie|ihnen|uns|euch|vom|zum|zur|im|am|ins|ans|beim)$/;
  var DATIVO = /^(dem|(k|m|d|s)?einem|(ihr|unser|eur|dies|jed)em|mir|dir|ihm|ihr|ihnen|den|der|(k|m|d|s)?einer|(ihr|unser|eur|dies|jed)er)$/;
  function conCaso(e, mal, bien, answer, week) {
    var P = function (l) { return l.map(function (w) { return prep(e, w); }).filter(Boolean)[0] || ""; }, pm = P(mal), pb = P(bien);
    if (!mal.concat(bien).every(function (w) { return prep(e, w) || DET.test(baja(w)); })) return null;
    var ws = String(answer).split(/\s+/).map(function (w) { return w.replace(/^[«"(¿¡]+|[.,;:!?»")…]+$/g, ""); });
    // only the clause of the change, and never a noun (*die Frage* is not *fragen*)
    var N = root.Engine.normalise, at = ws.findIndex(function (w) { return bien.some(function (b) { return N(b) === N(w); }); }), raw = String(answer).split(/\s+/), de = 0, a = ws.length;
    if (at >= 0) { for (var q = at - 1; q >= 0; q--) if (/[,;:.!?]$/.test(raw[q])) { de = q + 1; break; } for (q = at; q < raw.length; q++) if (/[,;:.!?]$/.test(raw[q])) { a = q + 1; break; } }
    ws = ws.slice(de, a).filter(function (w, i) { return !/^[A-ZÄÖÜ]/.test(w) || de + i === 0; });
    // with no preposition in either, «a alguien» is a dative for an accusative (or the other way), not a nominative
    if (!pm && !pb && !(DATIVO.test(baja(mal[0] || "")) || DATIVO.test(baja(bien[0] || "")))) return null;
    var r = e.verbos.filter(function (z) { var g = e.g[z[2]]; return z[4] <= (week || 52) && baja(g.p || "") === pb && ws.some(function (w) { return z[6] ? new RegExp("^(" + z[6] + ")$", "i").test(w) : esDe(w, z[0]); }); })[0];
    if (!r || pm === pb && (pb || r[2] > 1)) return null;
    var g = -1; if (pm) e.g.forEach(function (y, k) { if (g < 0 && baja(y.p || "") === pm) g = k; }); else g = pb ? -1 : 1 - r[2];
    var par = g < 0 ? "" : '<div class="enr-par">' + figura(e, g, mal.join(" ") || "—", "no") + figura(e, r[2], bien.join(" ") || "—", "si") + "</div>";
    return { e: e, k: r[0], a: g, b: r[2], hint: g < 0 ? "Mirá qué pide *" + r[0] + "*: «" + r[1] + "»." : ojo(e, r, g), exp: regla(e, r), par: par };
  }
  // An article: what is left when «ai nonni» loses its preposition.
  function art(w) { w = baja(w); return ((root.PREP_DATA || {}).preps || []).some(function (d) { return (d.junta || []).some(function (j) { return baja(j[0]) === w; }); }) || /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|ο|η|το|οι|τα|τον|την|τη|τους|τις|του|της|των|il|lo|la|i|gli|le|o|a|os|as|l')$/.test(w); }
  function trozo(ws, at, w) { return ws.slice(at, at + 2).join(" ").replace(/[.,;:!?»")…]+$/, "") || w; }
  // Is this word a form of that verb?  By the conjugator, or by its stem (the participles).
  function esDe(w, v) {
    var l = root.Devolucion && root.Devolucion.verbo ? root.Devolucion.verbo(w) || [] : [];
    if (l.some(function (y) { return y.v === v || y.v + "si" === v; })) return true;
    if (l.length) return false;                                          // *parece* is of *parecer*, not of *parar*
    var s = baja(v).split(" ")[0].replace(/(ar|er|ir|r)si$/, "$1e").replace(/(are|ere|ire|ar|er|ir|en|ομαι|άμαι|ούμαι|ώ|ω|άω)$/, ""); return s.length > 2 && baja(w).indexOf(s) === 0;
  }

  /* --------------------------------------------------------------- la hoja */
  var SEC = { sin: ["El castellano pone algo; acá, nada", "sin"], con: ["El castellano no pone nada; acá, sí", "con"], otra: ["Los dos ponen, pero otra", "otra"], igual: ["Igual que en castellano", "igual"] };
  function mapa(e, wk) {
    var esc = H.esc, mk = H.mk;
    if (e.tipo === "modo") return '<div class="enr-g">' + e.g.map(function (g) { return "<div>" + vin(g) + "<b>" + H.lang(g.n) + "</b><small>" + esc(g.es) + ((g.week || 1) > wk ? " · se practica desde la semana " + g.week : "") + "</small></div>"; }).join("") + "</div>" +
      '<div class="enr-t enr-m"><table><thead><tr><th></th>' + e.g.map(function (g) { return "<th><small>" + esc(g.corto || g.n) + "</small></th>"; }).join("") + "</tr></thead><tbody>" + e.tabla.map(function (t) { return "<tr><td><small>" + H.lang(t[0]) + "</small></td>" + t.slice(1).map(function (c) { return "<td><b>" + H.lang(c) + "</b></td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" + (e.nota ? '<p class="muted small">' + mk(e.nota) + "</p>" : "");
    return ["sin", "con", "otra", "igual"].map(function (s) {
      var l = e.verbos.filter(function (r) { return r[3] === s; }); if (!l.length) return "";
      return '<details class="enr-d"' + (s === "igual" ? "" : " open") + '><summary>' + "<span>" + SEC[s][0] + "</span></summary><ul class=\"enr-r\">" + l.map(function (r) {
        var g = e.g[r[2]]; return "<li><span>" + mk(r[1]) + "</span><span><i>" + H.lang(r[0]) + "</i>" + (g.p ? " <b>" + H.lang(g.p) + "</b>" : g.marca ? ' <b class="nada">' + esc(g.marca) + "</b>" : ' <b class="nada" aria-label="sin nada">∅</b>') + (r[5] && !e.frase ? " " + H.lang(r[5]) : "") + "</span>" + ((e.pareja || {})[r[0]] ? "<small>" + mk(e.pareja[r[0]]) + "</small>" : "") + "</li>"; }).join("") + "</ul></details>";
    }).join("");
  }

  // The keys in sight: the ones marked, then in order.
  function claves(e, wk) { return (e.claves || []).map(function (k, i) { return { k: k, i: i, s: (k[3] ? 50 : 0) - i }; }).filter(function (y) { return y.k[0] <= wk; }); }

  var api = { claves: claves, DATA: D, sesion: sesion, reviewItem: reviewItem, pares: pares, pista: pista, entre: entre, vineta: vineta, mapa: mapa, rivales: rivales, grupo: grupo, de: de, fila: fila, regla: regla, porque: porque, primera: primera,
    init: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Contrastes = api;
})(typeof window !== "undefined" ? window : globalThis);
