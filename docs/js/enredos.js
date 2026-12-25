/*
 * Enredos: los verbos cortos que se pisan (vai / vem / vê, foi / veio / viu).
 *
 * El dueño: «En portugués me confundo el vai, ver, vir y esos verbos».  No es
 * una regla que falte: son formas parecidas que compiten (las «synforms» de Laufer
 * 1988), y se separan contrastándolas.  Tres cosas:
 *   1. El mapa: los verbos en columnas, con el castellano debajo, que tiene el mismo
 *      trío (fue / vino / vio), y dos o tres claves para distinguirlos.
 *   2. Una ronda corta que pregunta el sentido y no el nombre del tiempo: de qué verbo
 *      es esta forma, cuál va, escribila.  Las opciones son siempre las de los otros
 *      verbos del enredo en el mismo tiempo y persona, y la que más se le parece.
 *   3. Vuelve otro día: mezclar formas parecidas rinde cuando se reparte en varias
 *      sesiones (Pan, Lovelett, Phun y Rickard 2019, con verbos del español); lo que se
 *      confundió va primero.
 * Y se fija solo: si en cualquier ejercicio se puso una forma de un verbo por la de
 * otro, lo anota (nota) y ofrece su enredo (aviso).
 *
 * Datos: docs/lang/<código>/enredos_data.js → window.ENREDOS_DATA = {
 *   tiempos: { id del conjugador: clave del castellano (ES), en el orden en que se enseñan },
 *   lista: [{ id, week, v: [verbos], es: [ellos en castellano], extra: { verbo: { tiempo: forma } },
 *             por, claves: [[semana, texto]], items: [[semana, oración con ___, forma, castellano, (verbo, tiempo)]] }] }
 *
 *   state.enredos = { id: { n, pct, last, at, mal: { "viu>veio": veces } }, _: { "ver|vir": { n, at } } }
 */
(function (root) {
  "use strict";
  var DATA = root.ENREDOS_DATA || { tiempos: {}, lista: [] }, X = root.Contrastes || null, H = null, CACHE = {};
  // with the contrasts with Spanish (contrastes.js): another way of asking, the same life
  var D = DATA.lista.concat(X ? X.DATA : []);
  function contraste(it) { var m = /^enr:([^:]+):/.exec((it && it.id) || ""), e = m && byId(m[1]); return e && e.c ? e : null; }
  // yo, vos, él, nosotros, ustedes, ellos
  var ES = {
    ir: { pres: "voy vas va vamos van van", perf: "fui fuiste fue fuimos fueron fueron", impf: "iba ibas iba íbamos iban iban", fut: "voy a ir|vas a ir|va a ir|vamos a ir|van a ir|van a ir", cond: "iría irías iría iríamos irían irían", subj: "vaya vayas vaya vayamos vayan vayan", subi: "fuera fueras fuera fuéramos fueran fueran", ger: "yendo", part: "ido", inf: "ir" },
    venir: { pres: "vengo venís viene venimos vienen vienen", perf: "vine viniste vino vinimos vinieron vinieron", impf: "venía venías venía veníamos venían venían", fut: "voy a venir|vas a venir|va a venir|vamos a venir|van a venir|van a venir", cond: "vendría vendrías vendría vendríamos vendrían vendrían", subj: "venga vengas venga vengamos vengan vengan", subi: "viniera vinieras viniera viniéramos vinieran vinieran", ger: "viniendo", part: "venido", inf: "venir" },
    ver: { pres: "veo ves ve vemos ven ven", perf: "vi viste vio vimos vieron vieron", impf: "veía veías veía veíamos veían veían", fut: "voy a ver|vas a ver|va a ver|vamos a ver|van a ver|van a ver", cond: "vería verías vería veríamos verían verían", subj: "vea veas vea veamos vean vean", subi: "viera vieras viera viéramos vieran vieran", ger: "viendo", part: "visto", inf: "ver" },
    querer: { pres: "quiero querés quiere queremos quieren quieren", perf: "quise quisiste quiso quisimos quisieron quisieron", impf: "quería querías quería queríamos querían querían", fut: "voy a querer|vas a querer|va a querer|vamos a querer|van a querer|van a querer", cond: "querría querrías querría querríamos querrían querrían", subj: "quiera quieras quiera queramos quieran quieran", subi: "quisiera quisieras quisiera quisiéramos quisieran quisieran", part: "querido", inf: "querer" },
    poder: { pres: "puedo podés puede podemos pueden pueden", perf: "pude pudiste pudo pudimos pudieron pudieron", impf: "podía podías podía podíamos podían podían", fut: "voy a poder|vas a poder|va a poder|vamos a poder|van a poder|van a poder", cond: "podría podrías podría podríamos podrían podrían", subj: "pueda puedas pueda podamos puedan puedan", subi: "pudiera pudieras pudiera pudiéramos pudieran pudieran", part: "podido", inf: "poder" },
    poner: { pres: "pongo ponés pone ponemos ponen ponen", perf: "puse pusiste puso pusimos pusieron pusieron", impf: "ponía ponías ponía poníamos ponían ponían", fut: "voy a poner|vas a poner|va a poner|vamos a poner|van a poner|van a poner", cond: "pondría pondrías pondría pondríamos pondrían pondrían", subj: "ponga pongas ponga pongamos pongan pongan", subi: "pusiera pusieras pusiera pusiéramos pusieran pusieran", ger: "poniendo", part: "puesto", inf: "poner" },
    dar: { pres: "doy das da damos dan dan", perf: "di diste dio dimos dieron dieron", impf: "daba dabas daba dábamos daban daban", fut: "voy a dar|vas a dar|va a dar|vamos a dar|van a dar|van a dar", cond: "daría darías daría daríamos darían darían", subj: "dé des dé demos den den", subi: "diera dieras diera diéramos dieran dieran", part: "dado", inf: "dar" },
    decir: { pres: "digo decís dice decimos dicen dicen", perf: "dije dijiste dijo dijimos dijeron dijeron", impf: "decía decías decía decíamos decían decían", fut: "voy a decir|vas a decir|va a decir|vamos a decir|van a decir|van a decir", cond: "diría dirías diría diríamos dirían dirían", subj: "diga digas diga digamos digan digan", subi: "dijera dijeras dijera dijéramos dijeran dijeran", part: "dicho", inf: "decir" },
    "tener que": { pres: "tengo que|tenés que|tiene que|tenemos que|tienen que|tienen que", perf: "tuve que|tuviste que|tuvo que|tuvimos que|tuvieron que|tuvieron que", impf: "tenía que|tenías que|tenía que|teníamos que|tenían que|tenían que", fut: "voy a tener que|vas a tener que|va a tener que|vamos a tener que|van a tener que|van a tener que", cond: "tendría que|tendrías que|tendría que|tendríamos que|tendrían que|tendrían que", subj: "tenga que|tengas que|tenga que|tengamos que|tengan que|tengan que", subi: "tuviera que|tuvieras que|tuviera que|tuviéramos que|tuvieran que|tuvieran que", part: "tenido que", inf: "tener que" },
    conocer: { pres: "conozco conocés conoce conocemos conocen conocen", perf: "conocí conociste conoció conocimos conocieron conocieron", part: "conocido", inf: "conocer" },
    saber: { pres: "sé sabés sabe sabemos saben saben", perf: "sabía sabías sabía sabíamos sabían sabían", part: "sabido", inf: "saber" },
    ser: { pres: "soy sos es somos son son", perf: "era eras era éramos eran eran", cond: "sería serías sería seríamos serían serían", part: "sido", inf: "ser" },
    volverse: { pres: "me pongo|te ponés|se pone|nos ponemos|se ponen|se ponen", perf: "me puse|te pusiste|se puso|nos pusimos|se pusieron|se pusieron", part: "puesto", inf: "ponerse" },
    beber: { pres: "tomo tomás toma tomamos toman toman", perf: "tomé tomaste tomó tomamos tomaron tomaron", fut: "voy a tomar|vas a tomar|va a tomar|vamos a tomar|van a tomar|van a tomar", subj: "tome tomes tome tomemos tomen tomen", inf: "tomar" },
    entrar: { pres: "entro entrás entra entramos entran entran", perf: "entré entraste entró entramos entraron entraron", fut: "voy a entrar|vas a entrar|va a entrar|vamos a entrar|van a entrar|van a entrar", subj: "entre entres entre entremos entren entren", inf: "entrar" },
    salir: { pres: "salgo salís sale salimos salen salen", perf: "salí saliste salió salimos salieron salieron", fut: "voy a salir|vas a salir|va a salir|vamos a salir|van a salir|van a salir", subj: "salga salgas salga salgamos salgan salgan", inf: "salir" },
    encontrar: { pres: "encuentro encontrás encuentra encontramos encuentran encuentran", perf: "encontré encontraste encontró encontramos encontraron encontraron", fut: "voy a encontrar|vas a encontrar|va a encontrar|vamos a encontrar|van a encontrar|van a encontrar", subj: "encuentre encuentres encuentre encontremos encuentren encuentren", inf: "encontrar" }
  };
  function byId(id) { return D.filter(function (e) { return e.id === id; })[0] || null; }
  function lista(s) { return String(s || "").indexOf("|") >= 0 ? s.split("|") : String(s || "").split(" "); }
  // «Se vocês forem»: si van, and not «vayan»
  function dicho(e, c, x) { var t = c.t; if (t === "subjFuturo" && /(^|\s)se\s/i.test(x[1].split("___")[0])) t = "presente"; return castellano(e, c.v, t, c.p); }
  function castellano(e, k, t, p) { var f = (ES[e.es[k]] || {})[DATA.tiempos[t] || t]; if (!f) return ""; var l = lista(f); return l.length > 1 ? l[p] || "" : f; }

  /* The forms of the enredo: [{ f, v (which verb), t, p }], from the conjugator
     (it, pt) or the verb cards (de, el), and the loose ones of the data. */
  function formas(e) {
    if (e.c) return [];
    if (CACHE[e.id]) return CACHE[e.id];
    var out = [], C = root.Conj, V = root.VERBOS_DATA;
    e.v.forEach(function (v, k) {
      var pone = function (t, l) { (l || []).forEach(function (f, p) { if (!f || p === 1 && (DATA.sinTu || salta(1)) || p === 4 && salta(4)) return; f = String(f).replace(/^(να|θα)\s+/, ""); if (f.indexOf(" ") < 0) out.push({ f: f, v: k, t: t, p: p }); }); };
      Object.keys(DATA.tiempos).forEach(function (t) {
        var x = (e.extra || {})[v], suelta = x && x[t];
        if (suelta) { if (Array.isArray(suelta)) pone(t, suelta); else out.push({ f: suelta, v: k, t: t, p: -1 }); return; }
        if (C && C.conjugate) { try { var l = C.conjugate(v, t); if (l && l.length === 6) pone(t, l); } catch (err) { /* it has not that tense */ } }
        else { var y = V && V.verbos.filter(function (z) { return z.v === v; })[0]; if (y && y.f[t]) pone(t, y.f[t].length === 6 ? y.f[t] : null); }
      });
    });
    return (CACHE[e.id] = out);
  }
  function salta(p) { var s = (((root.LANG || {}).rules || {}).persons || {}).skip || []; return s.indexOf(p) >= 0; }
  function semanaT(t) {
    var W = DATA.semanas || {}; if (W[t]) return W[t];
    var T = root.VERBOS_DATA && root.VERBOS_DATA.tiempos.filter(function (x) { return x.id === t; })[0];
    return T ? T.week : 99;
  }
  function baja(s) { return String(s).toLowerCase(); }
  function llana(s) { return baja(s).normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function lev(a, b) { return root.Engine.editDistance(llana(a), llana(b)); }
  function mezcla(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // Which form is the answer of an item: its verb, tense and person.
  function cual(e, x) {
    var l = formas(e).filter(function (f) { return baja(f.f) === baja(x[2]) && (x[4] == null || f.v === x[4]) && (!x[5] || f.t === x[5]); });
    // of two readings (vimos: ver yesterday, vir today), the tense last taught that the week allows; of two
    // persons (er geht, ihr geht), the one the Spanish says
    l = l.filter(function (f) { return semanaT(f.t) <= x[0]; }).length ? l.filter(function (f) { return semanaT(f.t) <= x[0]; }) : l;
    var es = " " + baja(x[3]).replace(/[^a-záéíóúñü ]/g, " ") + " ", u = l[l.length - 1];
    return l.filter(function (f) { var c = castellano(e, f.v, f.t, f.p); return u && f.t === u.t && f.v === u.v && c && es.indexOf(" " + c + " ") >= 0; })[0] || u || null;
  }
  /* The other ways to go wrong: the other verbs in the same tense and person, and the
     form of the enredo that looks most like it. */
  function rivales(e, x, week) {
    var c = cual(e, x), all = formas(e), out = [], bien = baja(x[2]);
    var push = function (f) { if (f && baja(f) !== bien && !out.some(function (y) { return baja(y) === baja(f); })) out.push(f); };
    if (c) e.v.forEach(function (_, k) { if (k !== c.v) all.forEach(function (f) { if (f.v === k && f.t === c.t && f.p === c.p) push(f.f); }); });
    var cerca = all.filter(function (f) { return semanaT(f.t) <= Math.max(week || 1, x[0]) && c && f.v !== c.v && f.f.indexOf(" ") < 0; })
      .map(function (f) { return { f: f.f, d: lev(f.f, x[2]) }; }).filter(function (f) { return f.d <= 2; }).sort(function (a, b) { return a.d - b.d; });
    (x[6] || []).forEach(push);
    cerca.forEach(function (f) { if (out.length < 3) push(f.f); });
    var may = x[2].charAt(0) !== baja(x[2]).charAt(0);
    return out.slice(0, 3).map(function (f) { return may ? f.charAt(0).toUpperCase() + f.slice(1) : f; });
  }
  // «*Veio* es de *vir*: vino. De *ver* sería *viu* (vio); de *ir*, *foi* (fue).»
  function porque(e, x) {
    var c = cual(e, x); if (!c) return "";
    var es = dicho(e, c, x), otros = [];
    e.v.forEach(function (v, k) {
      if (k === c.v) return;
      var f = formas(e).filter(function (y) { return y.v === k && y.t === c.t && y.p === c.p; })[0], s = f && dicho(e, f, x);
      if (f && baja(f.f) !== baja(x[2])) otros.push("*" + f.f + "*" + (s ? ", «" + s + "»" : "") + ", de *" + v + "*");
    });
    // the key that speaks of the form (not the one that only says «es de *vir*»)
    var clave = (e.claves || []).filter(function (k) {
      return k[0] <= Math.max(x[0], semanaT(c.t)) && (k[1].replace(/\*\*/g, "").replace(/\b(de|es) \*[^*]+\*/g, "").match(/\*[^*]+\*/g) || []).some(function (m) { return (" " + baja(m).replace(/[*,.;:]/g, " ") + " ").indexOf(" " + baja(x[2]) + " ") >= 0; });
    }).pop();
    return "*" + baja(x[2]) + "*" + (es ? " es «" + es + "»" : "") + ", de *" + e.v[c.v] + "*" + (otros.length ? "; " + otros.join("; ") : "") + "." + (clave ? " " + clave[1] : "");
  }

  function oracion(e, k, escribe, week) {
    var x = e.items[k], o = escribe ? null : rivales(e, x, week), it = {
      id: "enr:" + e.id + ":" + k, src: "enredo", topic: "enredo", enredo: e.id, type: escribe ? "cloze" : "choice", week: x[0], level: "",
      prompt: "«" + x[3] + "»", stem: x[1], answer: x[2], accept: [x[2]], note: porque(e, x) };
    if (!escribe && o.length > 1) { it.options = mezcla(o.concat([x[2]])); it.recog = true; }
    else if (!escribe) it.type = "cloze";
    if (escribe && x[2].length <= 3 && rivales(e, x, week).length > 1) it.retryAs = oracion(e, k, false, week);      // too short for a hint by its first letter
    return it;
  }
  /* The hint of a written one: what the form put says, and what is needed, in Spanish. */
  function pista(it, given) {
    var ec = contraste(it); if (ec) return X.pista(ec, it, given);
    var m = /^enr:([^:]+):(\d+)$/.exec(it.id || ""), e = m && byId(m[1]), x = e && e.items[+m[2]], c = x && cual(e, x); if (!c) return "";
    var g = baja(given).trim(), es = dicho(e, c, x), l = formas(e).filter(function (f) { return baja(f.f) === g; }), f = l.filter(function (y) { return y.t === c.t; })[0] || l[0];
    // the accent is what tells them apart (*dà* / *da*): the exact form was not found, and without it, it is
    if (!f && (f = formas(e).filter(function (y) { return llana(y.f) === llana(g) && y.t === c.t; })[0])) { var ot = dicho(e, f, x); return "*" + f.f + "*, con tilde, es " + (ot ? "«" + ot + "», " : "") + "de *" + e.v[f.v] + "*. Necesitás «" + es + "»."; }
    if (!f) return "";
    if (f.v === c.v && f.t === c.t && f.p !== c.p) return "*" + g + "* es el verbo, pero de otra persona. Mirá quién lo hace.";
    var suyo = dicho(e, f, x);
    return "*" + g + "* es " + (suyo ? "«" + suyo + "», " : "") + "de *" + e.v[f.v] + "*. " + (es && es !== suyo ? "Necesitás «" + es + "»." : "Acá va otra.");
  }
  /* In any exercise: a form of one of these verbs where one of another was asked.
     → { hint, exp } in the same words as the enredo, or null */
  function entre(a, b, es) {
    if (!a || !b) return null;
    var N = root.Engine.normalise, x = N(a), y = N(b), best = null;
    D.forEach(function (e) {
      var F = formas(e), fa = F.filter(function (f) { return N(f.f) === x; }), fb = F.filter(function (f) { return N(f.f) === y; });
      if (best || !fa.length || !fb.length) return;
      // of several readings, the one the Spanish of the exercise says; then, the same tense and person
      var dice = function (q) { var c = castellano(e, q.v, q.t, q.p); return es && c && (" " + baja(es).replace(/[^a-záéíóúñü ]/g, " ") + " ").indexOf(" " + c + " ") >= 0 ? 4 : 0; };
      fa.forEach(function (p) { fb.forEach(function (q) { var s = dice(q) + (p.t === q.t ? 2 : 0) + (p.p === q.p ? 1 : 0); if (!best || s > best.s) best = { s: s, p: p, q: q, e: e }; }); });
    });
    // the same verb, in another tense or person: that is not a tangle
    if (!best || best.p.v === best.q.v) return null;
    var e = best.e, sa = castellano(e, best.p.v, best.p.t, best.p.p), sb = castellano(e, best.q.v, best.q.t, best.q.p), va = e.v[best.p.v], vb = e.v[best.q.v];
    if (!sa || !sb) return null;
    // the Spanish of the exercise says the one that was put («voy a tu casa» = *vengo da te*)
    var calco = es && (" " + baja(es).replace(/[^a-záéíóúñü ]/g, " ") + " ").indexOf(" " + sa + " ") >= 0 && (" " + baja(es) + " ").indexOf(" " + sb + " ") < 0;
    return { hint: calco ? "«" + sa + "» es *" + x + "*, sí; pero acá no se dice con *" + va + "* sino con *" + vb + "*." : "*" + x + "* es «" + sa + "», de *" + va + "*. Necesitás " + (sa === sb ? "*" + vb + "*." : "«" + sb + "»."), exp: "*" + x + "* es «" + sa + "», de *" + va + "*; acá va *" + y + "*, «" + sb + "», de *" + vb + "*.", id: e.id, vin: e.es[best.p.v],
             par: '<div class="enr-par">' + [[best.p, x, sa, "no"], [best.q, y, sb, "si"]].map(function (z) { return '<figure class="' + z[3] + '">' + dibujo(e, z[0].v) + "<figcaption><b>" + lang(z[1]) + "</b> " + esc(z[2]) + "</figcaption></figure>"; }).join("") + "</div>" };
  }
  // The picture of the verb a form belongs to: for the hint.
  function vineta(id, forma) {
    var e = byId(id); if (e && e.c) return X.vineta(e, forma);
    var N = root.Engine.normalise, f = e && formas(e).filter(function (y) { return N(y.f) === N(forma || ""); })[0];
    return f ? dibujo(e, f.v) : "";
  }
  // «¿De qué verbo es *vieram*?»  Not the ones that belong to two.
  function deQuien(e, f, week) {
    var es = castellano(e, f.v, f.t, f.p), op = e.v.map(function (v, k) { return v === e.es[k] ? v : v + " (" + e.es[k] + ")"; });
    var otra = formas(e).filter(function (y) { return y.v !== f.v && semanaT(y.t) <= week && baja(y.f) !== baja(f.f); }).map(function (y) { return { y: y, d: lev(y.f, f.f) }; }).sort(function (a, b) { return (a.d - (a.y.t === f.t && a.y.p === f.p ? 1.5 : 0)) - (b.d - (b.y.t === f.t && b.y.p === f.p ? 1.5 : 0)); })[0];
    var s2 = otra && otra.d <= 2 ? castellano(e, otra.y.v, otra.y.t, otra.y.p) : "";
    return { id: "enr:" + e.id + ":q:" + f.f, src: "enredo", topic: "enredo", enredo: e.id, nocard: true, type: "choice", prompt: "¿De qué verbo es?", stem: f.f, answer: op[f.v], accept: [op[f.v]], options: op, vin: op.reduce(function (m, o, k) { m[o] = e.es[k]; return m; }, {}),
      note: "*" + f.f + "*" + (es ? " es «" + es + "»" : "") + ", de *" + e.v[f.v] + "*" + (s2 ? "; la que se le parece, *" + otra.y.f + "*, es «" + s2 + "», de *" + e.v[otra.y.v] + "*" : "") + "." };
  }

  /* The round: three forms to place, five sentences to choose, four to write.  First
     what was mistaken, then what was not seen, and no form twice. */
  function sesion(id, state, rnd) {
    var e = id.indexOf("auto:") === 0 ? auto(id) : byId(id); if (!e) return [];
    rnd = rnd || Math.random;
    if (e.c) return X.sesion(e, state, Math.max(e.week, Math.min(state.unlocked || 1, 52)), rnd);
    var week = Math.max(e.week, Math.min(state.unlocked || 1, 52)), r = (state.enredos || {})[id] || {}, mal = r.mal || {}, cards = state.cards || {};
    var peso = function (x, k) {
      var c = cards["enr:" + id + ":" + k], n = 0; Object.keys(mal).forEach(function (m) { if (m.split(">").indexOf(baja(x[2])) >= 0) n += mal[m]; });
      return (n ? -2 - n : 0) + (!c ? 0 : !c.reps ? -1 : 1 + c.reps) + rnd() * 0.9 - x[0] / 60;
    };
    var ks = e.items.map(function (x, k) { return { x: x, k: k }; }).filter(function (y) { return y.x[0] <= week; }).map(function (y) { y.w = peso(y.x, y.k); return y; }).sort(function (a, b) { return a.w - b.w; });
    var vis = {}, por = {}, uso = [];
    ks.forEach(function (y) { var c = cual(e, y.x), v = c ? c.v : 0; if (uso.length >= 9 || vis[baja(y.x[2])] || (por[v] || 0) >= 4) return; vis[baja(y.x[2])] = 1; por[v] = (por[v] || 0) + 1; uso.push(y); });
    ks.forEach(function (y) { if (uso.length < 9 && uso.indexOf(y) < 0) uso.push(y); });
    var elige = uso.slice(0, 5), escribe = uso.slice(5);
    // the ones to place: of forms already taught, short, of one verb only, not the answers that follow
    var fs = formas(e).filter(function (f) { return semanaT(f.t) <= week && f.f.indexOf(" ") < 0 && f.p !== 4; }), due = {};
    formas(e).forEach(function (f) { (due[baja(f.f)] = due[baja(f.f)] || {})[f.v] = 1; });       // (in any tense, also the ones not taught yet)
    var q = [], ya = {};
    if (e.v.length > 1) mezcla(fs.filter(function (f) { return Object.keys(due[baja(f.f)]).length === 1 && baja(f.f) !== baja(e.v[f.v]); }), rnd)
      .sort(function (a, b) { return semanaT(b.t) - semanaT(a.t) + (mal[baja(b.f)] || 0); }).forEach(function (f) { if (q.length < e.v.length && !ya[f.v] && !vis[baja(f.f)]) { ya[f.v] = 1; q.push(deQuien(e, f, week)); } });
    return mezcla(q, rnd).concat(mezcla(elige, rnd).map(function (y) { return oracion(e, y.k, false, week); }), mezcla(escribe, rnd).map(function (y) { return oracion(e, y.k, true, week); }));
  }
  function reviewItem(id) {
    var m = /^enr:([^:]+):(\d+)$/.exec(id || ""), e = m && byId(m[1]);
    if (e && e.c) return X.reviewItem(e, +m[2]);
    return e && e.items[+m[2]] ? oracion(e, +m[2], true) : null;
  }

  /* ------------------------------------------ lo que se confunde, solo */

  // The verb a form belongs to, among the ones of the language; "" if of several or none.
  function verboDe(w) {
    var v = root.Devolucion && root.Devolucion.verbo ? root.Devolucion.verbo(w) : null;
    return v && v.length ? v[0].v : "";
  }
  /* After an answer: was it the form of one verb for that of another?  Only when they
     look alike or belong to an enredo (comer for beber is vocabulary). */
  function nota(state, it, given, answer) {
    if (!state || !given || !answer || !root.Hoja) return "";
    var ec = contraste(it), y = ec ? falla(ec, it, given) : X ? X.entre(given, answer, state.unlocked || 1) : null;
    if (y) return apunta(state, y.e, y.k);
    if (ec) return "";
    var c = root.Hoja.compara(given, answer); if (c.mal.length !== 1 || c.bien.length !== 1) return "";
    var N = root.Engine.normalise, a = N(c.mal[0]), b = N(c.bien[0]), st = state.enredos = state.enredos || {}, now = Date.now();
    var va = "", vb = "", e = it && it.enredo ? byId(it.enredo) : null;
    if (e) { formas(e).forEach(function (f) { if (N(f.f) === a && !va) va = e.v[f.v]; }); formas(e).forEach(function (f) { if (N(f.f) === b && (!vb || e.v[f.v] !== va)) vb = e.v[f.v]; }); }
    else { va = verboDe(a); vb = verboDe(b); }
    if (!va || !vb || va === vb) return "";
    var par = [va, vb].sort().join("|"), propio = e || de(va, vb);
    if (!propio && lev(a, b) > 2) return "";
    var p = st._ = st._ || {}, r = p[par] = p[par] || { n: 0, at: 0 };
    if (now - r.at > 30 * 86400000) r.n = 0;
    r.n++; r.at = now;
    if (propio) { var m = st[propio.id] = st[propio.id] || { n: 0 }, k = a + ">" + b; m.mal = m.mal || {}; m.mal[k] = (m.mal[k] || 0) + 1; (m.hoy = m.hoy || {})[k] = 1; }
    return par;
  }
  // The mistake in a contrast of its own round: the verb, or the two forms.
  function falla(e, it, given) {
    var x = /:q:/.test(it.id) ? null : e.items[+it.id.split(":")[2]], a = x ? X.grupo(e, given, x) : -1;
    if (!x) { var r = e.tipo === "con" && e.verbos[+it.id.split(":")[3].slice(1)]; return r ? { e: e, k: r[0] } : null; }
    return a >= 0 && a !== X.de(e, x) ? { e: e, k: e.tipo === "con" ? x[4] : baja(given) + ">" + baja(x[2]) } : null;
  }
  function apunta(state, e, k) {
    var st = state.enredos = state.enredos || {}, p = st._ = st._ || {}, par = "c:" + e.id, r = p[par] = p[par] || { n: 0, at: 0 }, m = st[e.id] = st[e.id] || { n: 0 };
    if (Date.now() - r.at > 30 * 86400000) r.n = 0;
    r.n++; r.at = Date.now(); m.mal = m.mal || {}; m.mal[k] = (m.mal[k] || 0) + 1; (m.hoy = m.hoy || {})[k] = 1;
    return par;
  }
  // The enredo that has the two verbs.
  function de(a, b) { return D.filter(function (e) { return e.v.indexOf(a) >= 0 && e.v.indexOf(b) >= 0; })[0] || null; }
  /* What to offer: a pair mistaken twice in the last month and not practised since, or an
     enredo already begun that is due (3, 7 and 21 days after). */
  function aviso(state, week) {
    var st = (state && state.enredos) || {}, now = Date.now(), p = st._ || {}, out = null;
    Object.keys(p).sort(function (x, y) { return p[y].n - p[x].n; }).some(function (k) {
      var vs = k.split("|"), e = k.indexOf("c:") === 0 ? byId(k.slice(2)) : de(vs[0], vs[1]), id = e ? e.id : "auto:" + k, r = st[id] || {};
      if (!e && k.indexOf("c:") === 0) return false;
      if (p[k].n < (e ? 2 : 3) || (r.at || 0) >= p[k].at || now - p[k].at > 30 * 86400000 || e && e.week > week || !e && !auto(id)) return false;
      out = { id: id, v: e ? e.v : vs, por: "mal" }; return true;
    });
    if (!out) D.some(function (e) { var r = st[e.id]; if (!r || !r.at || r.n > 3 || now - r.at < [0, 2.6, 6.6, 20][r.n] * 86400000) return false; out = { id: e.id, v: e.v, por: "vuelve" }; return true; });
    return out;
  }
  /* Two verbs with no enredo written: the sentences of the course that have them. */
  function auto(id) {
    if (CACHE["d:" + id] !== undefined) return CACHE["d:" + id];
    var vs = String(id).replace(/^auto:/, "").split("|"), course = root.Juez && root.Juez.curso, e = null;
    if (course && vs.length === 2) {
      var its = [], vis = {};
      course.items.forEach(function (it) {
        if (it.type !== "translate" || it.dir === "it-es" || its.length > 40) return;
        var t = String(it.answer).split(/\s+/); if (t.length < 3 || t.length > 12) return;
        for (var i = 0; i < t.length; i++) {
          var w = t[i].replace(/^[«"(¿¡]+|[.,;:!?»")…]+$/g, ""), v = w && verboDe(w);
          if (vs.indexOf(v) < 0 || vis[it.id]) continue;
          vis[it.id] = 1; its.push([it.wk || it.week || 1, t.map(function (y, j) { return j === i ? y.replace(w, "___") : y; }).join(" "), w, String(it.stem).replace(/\s*\([^)]*\)/g, "")]);
        }
      });
      var hay = vs.every(function (v) { return its.filter(function (x) { return verboDe(x[2]) === v; }).length >= 3; });
      if (hay) e = { id: id, week: 1, v: vs, es: vs.map(function (v) { return glosa(v); }), claves: [], items: its, auto: true };
    }
    return (CACHE["d:" + id] = e);
  }
  function glosa(v) {
    var J = root.Juez, g = J && J.dic && (J.dic[v] || J.dic[baja(v)]), y = root.VERBOS_DATA && root.VERBOS_DATA.verbos.filter(function (z) { return z.v === v; })[0];
    return y ? y.es : g ? String(g[1]).split(/[;,]/)[0] : v;
  }
  // The end of a round: the best, the last, and one more time done.
  function hecha(state, id, pct) {
    var st = state.enredos = state.enredos || {}, r = st[id] = st[id] || { n: 0 };
    r.n = (r.n || 0) + 1; r.pct = Math.max(pct, r.pct || 0); r.last = pct; r.at = Date.now();
    // what was mistaken before, and not today, weighs half
    Object.keys(r.mal || {}).forEach(function (k) { if ((r.hoy || {})[k]) return; r.mal[k] = Math.floor(r.mal[k] / 2); if (!r.mal[k]) delete r.mal[k]; });
    delete r.hoy;
  }

  /* ------------------------------------------------------------ pantalla */

  function esc(s) { return H ? H.esc(s) : String(s == null ? "" : s); }
  function mk(s) { return H ? H.mk(s) : String(s == null ? "" : s); }
  function lang(s) { return '<span lang="' + esc(H && H.tts ? H.tts() : "") + '">' + mk(s) + "</span>"; }
  function semana() { return Math.min(H.state().unlocked || 1, 52); }
  // each verb in a sentence of every day, never a picture of it («saber», «querer» have none that is honest)
  var DICHO = { ir: "**voy** al cine", venir: "**vengo** para acá", ver: "**veo** el mar", poder: "**puedo** ir", poner: "**pongo** la mesa", dar: "**doy** las gracias", decir: "**digo** la verdad", "tener que": "**tengo que** ir",
    conocer: "**conozco** a Ana", saber: "**sé** dónde vive", ser: "**soy** de acá", volverse: "**se puso** nervioso", querer: "**quiero** un café", beber: "**tomo** agua", entrar: "**entro** a casa", salir: "**salgo** de casa", encontrar: "**encontré** la llave" };
  function dibujo(e, k, clase) { return root.Vinetas && DICHO[e.es[k]] ? root.Vinetas.verbo("=" + DICHO[e.es[k]], clase) : ""; }
  /* In the correction, the two verbs side by side: the one put and the one that goes,
     each with its picture, its form and its Spanish. */
  function pares(it, given) {
    if (!root.Vinetas) return "";
    var ec = contraste(it); if (ec) return X.pares(ec, it, given);
    var q = /^enr:([^:]+):q:(.+)$/.exec(it.id || ""), o = q && byId(q[1]);
    if (o) {
      var ks = o.v.map(function (v, k) { return k; }), kg = ks.filter(function (k) { return it.options[k] !== undefined && (o.v[k] === given || String(given).indexOf(o.v[k] + " (") === 0); })[0], kb = ks.filter(function (k) { return o.v[k] === it.answer || it.answer.indexOf(o.v[k] + " (") === 0; })[0];
      if (kg == null || kb == null || kg === kb) return "";
      return '<div class="enr-par">' + [[kg, "no"], [kb, "si"]].map(function (y) { return '<figure class="' + y[1] + '">' + dibujo(o, y[0]) + "<figcaption><b>" + lang(o.v[y[0]]) + "</b>" + (o.v[y[0]] === o.es[y[0]] ? "" : " " + esc(o.es[y[0]])) + "</figcaption></figure>"; }).join("") + "</div>";
    }
    var m = /^enr:([^:]+):(\d+)$/.exec(it.id || ""), e = m && byId(m[1]), x = e && e.items[+m[2]], c = x && cual(e, x);
    if (!c) {
      var h = root.Hoja && given && !(it.options && it.options.length < 3) ? root.Hoja.compara(given, it.answer) : null, en = h && h.mal.length === 1 && h.bien.length === 1 ? entre(h.mal[0], h.bien[0]) : null;
      if (!en && X && given) en = X.entre(given, it.answer, H ? semana() : 52);
      return en ? en.par : "";
    }
    var g = baja(String(given || "").trim()), l = formas(e).filter(function (f) { return baja(f.f) === g && f.v !== c.v; }), f = l.filter(function (y) { return y.t === c.t; })[0] || l[0]; if (!f) return "";
    var una = function (y, w, ok) { return '<figure class="' + (ok ? "si" : "no") + '">' + dibujo(e, y.v) + "<figcaption><b>" + lang(w) + "</b> " + esc(dicho(e, y, x) || e.es[y.v]) + "</figcaption></figure>"; };
    return '<div class="enr-par">' + una(f, g, false) + una(c, baja(x[2]), true) + "</div>";
  }
  function titulo(e) { return e.t || e.v.join(" · "); }
  // over the hint
  function rotulo(id, dada, buena) {
    var e = byId(id), de1 = function (w) { return e && !e.c ? formas(e).filter(function (f) { return baja(f.f) === baja(String(w || "").trim()); }) : []; }, a = de1(dada), b = de1(buena);
    if (a.length && b.length && !a.some(function (x) { return b.some(function (y) { return x.v !== y.v; }); })) return a.some(function (x) { return b.some(function (y) { return x.t === y.t; }); }) ? "🧶 Otra persona:" : "🧶 Es otro tiempo:";
    return !e || !e.c ? "🧶 Es otro verbo:" : e.tipo === "modo" ? "🧶 Es otro modo:" : "🧶 Mirá la preposición:"; }
  var PERS = [0, 1, 2, 3, 5];
  function tabla(e, t) {
    var all = formas(e), ps = PERS, uno = all.some(function (f) { return f.t === t && f.p === -1; });
    var fila = function (p) {
      return "<tr>" + e.v.map(function (_, k) {
        var f = all.filter(function (y) { return y.t === t && y.v === k && y.p === p; })[0], s = f && castellano(e, k, t, p);
        return "<td>" + (f ? "<b>" + lang(f.f) + "</b>" + (s ? "<small>" + esc(s) + "</small>" : "") : "") + "</td>";
      }).join("") + "</tr>";
    };
    return '<div class="enr-t"><table><tbody>' + (uno ? fila(-1) : ps.filter(function (p) { return all.some(function (f) { return f.t === t && f.p === p; }); }).map(fila).join("")) + "</tbody></table></div>";
  }
  function nombreT(t) {
    var C = root.Conj, T = root.VERBOS_DATA && root.VERBOS_DATA.tiempos.filter(function (x) { return x.id === t; })[0];
    return (DATA.nombres || {})[t] || (C && C.TENSE_LABELS && C.TENSE_LABELS[t]) || (T ? T.n + (T.es ? " · " + T.es : "") : t);
  }
  function render(id) {
    if (!id) return '<button class="btn ghost" id="enrback">← ' + esc(H.back()) + "</button><h1>Lo que se enreda</h1>" + list();
    var e = byId(id) || (String(id).indexOf("auto:") === 0 ? auto(id) : null); if (!e) return "";
    var wk = Math.max(semana(), e.week), r = (H.state().enredos || {})[id] || {}, mal = Object.keys(r.mal || {}).sort(function (a, b) { return r.mal[b] - r.mal[a]; }).slice(0, 4);
    var ts = Object.keys(DATA.tiempos).filter(function (t) { return formas(e).some(function (f) { return f.t === t; }); }), ab = ts.filter(function (t) { return semanaT(t) <= wk; }), luego = ts.filter(function (t) { return semanaT(t) > wk; });
    // the keys: first the ones of what was mistaken, then the last taught; three in sight
    var dice = function (k) { return mal.some(function (m) { return m.split(">").some(function (w) { return (" " + baja(k[1]).replace(/[*,.;:]/g, " ") + " ").indexOf(" " + w + " ") >= 0; }); }) ? 100 : 0; };
    var cl = (e.claves || []).map(function (k, i) { return { k: k, i: i, s: dice(k) + (k[2] ? 60 : 0) + (k[0] <= wk ? k[0] : 0) }; }).filter(function (y) { return y.k[0] <= wk; });
    if (e.c) cl = X.claves(e, wk).map(function (y) { y.s += dice(y.k); return y; });
    var ver = cl.slice().sort(function (a, b) { return b.s - a.s || a.i - b.i; }).slice(0, 3).map(function (y) { return y.i; }), li = function (y) { var d = y.k[2] && root.Vinetas ? root.Vinetas.letra(y.k[2]) : ""; return "<li" + (d ? ' class="con"' : "") + ">" + d + "<span>" + mk(y.k[1]) + "</span></li>"; };
    var c1 = cl.filter(function (y) { return ver.indexOf(y.i) >= 0; }), c2 = cl.filter(function (y) { return ver.indexOf(y.i) < 0; });
    return '<button class="btn ghost" id="enrback">← ' + esc(H.back()) + '</button><p class="muted small pu-kick">🧶 ' + (e.c ? e.tipo === "modo" ? "Los modos" : "Con o sin preposición" : "Verbos que se enredan") + '</p><h1>' + lang(titulo(e)) + "</h1>" +
      (e.por ? '<p class="lead">' + mk(e.por) + "</p>" : "") +
      (mal.length ? '<div class="card enr-mal"><p class="muted small">Los que confundiste</p>' + mal.map(function (m) { var p = m.split(">"); return p.length < 2 ? "<p>" + mk(X.regla(e, X.fila(e, m) || e.verbos[0])) + "</p>" : '<p><b class="bad">' + lang(p[0]) + "</b> por <b>" + lang(p[1]) + "</b></p>"; }).join("") + "</div>" : "") +
      (c1.length ? '<div class="card enr-claves"><h2>Las claves</h2><ul>' + c1.map(li).join("") + "</ul>" + (c2.length ? "<details><summary>Las otras " + c2.length + "</summary><ul>" + c2.map(li).join("") + "</ul></details>" : "") + "</div>" : "") +
      (e.week > semana() ? '<p class="note">Acá está la explicación. Las preguntas empiezan en la semana ' + e.week + ", cuando la lección lo enseña.</p>" : '<div class="row"><button class="btn wide" id="enrgo">Practicar · ' + sesion(e.id, { unlocked: wk, cards: {} }).length + " preguntas</button></div>") +
      (e.c ? "<h2>El mapa</h2>" + X.mapa(e, wk) : '<h2>El mapa</h2><p class="muted small">Debajo, el castellano: es el mismo juego de verbos.</p><div class="enr-h">' + e.v.map(function (v, k) { return "<div>" + dibujo(e, k) + "<b>" + lang(v) + "</b><small>" + esc(e.es[k]) + "</small></div>"; }).join("") + "</div>" +
      ab.map(function (t) { return '<details class="enr-d"' + (/^(pres|perf|inf)$/.test(DATA.tiempos[t]) || ab.length < 3 ? " open" : "") + "><summary>" + mk(nombreT(t)) + "</summary>" + tabla(e, t) + "</details>"; }).join("") +
      (luego.length ? '<p class="muted small">Se suman más adelante: ' + luego.map(function (t) { return esc(nombreT(t)) + " (semana " + semanaT(t) + ")"; }).join(", ") + ".</p>" : ""));
  }
  function wire(screen, id) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-enr]"), function (x) { x.onclick = function () { H.open(x.getAttribute("data-enr")); }; });
    if (screen !== "enredo") return;
    var b = document.getElementById("enrback"), g = document.getElementById("enrgo");
    if (b) b.onclick = function () { H.leave(); };
    if (g) g.onclick = function () { H.round(id); };
  }
  function card() {
    var a = H && aviso(H.state(), semana()); if (!a) return "";
    return '<div class="card weekcard enr-card"><span class="muted">🧶 ' + (a.por === "mal" ? "Se te enredan" : "Otra vuelta, para que quede") + "</span><b>" + lang(byId(a.id) ? titulo(byId(a.id)) : a.v.join(" · ")) + '</b><span class="muted">' + (a.por === "mal" ? "Las confundiste más de una vez. Cinco minutos para separarlas." : "Volver otro día es lo que las separa.") +
      '</span><span class="row" style="margin-top:10px"><button class="btn" data-enr="' + esc(a.id) + '">Desenredar</button></span></div>';
  }
  function list() {
    var st = H.state().enredos || {}, wk = semana();
    var fila = function (e) {
      var r = st[e.id] || {}, ok = e.week <= wk;
      return '<button class="ep' + (r.pct >= 80 && r.n > 1 ? " done" : "") + '" data-enr="' + e.id + '"><span class="e">' + (ok ? "🧶" : "📖") + "</span><span><b>" + lang(titulo(e)) + '</b><span class="muted">' + esc(e.sub || e.es.join(" · ")) + (r.n ? " · mejor: " + r.pct + " %" : "") + (ok ? "" : " · para leer ya; se practica desde la semana " + e.week) + "</span></span></button>";
    }, con = D.filter(function (e) { return e.c; });
    return (con.length ? '<h3>Distinto del castellano</h3><p class="muted">Lo que acá se dice de otra manera: una pregunta para decidir, un ejemplo por respuesta y una ronda.</p><div class="eps">' + con.map(fila).join("") + "</div>" : "") +
      '<h3>Verbos que se parecen</h3><p class="muted">Juntos, con el castellano debajo y dos o tres claves. Si la app nota que confundís otros dos, te arma el suyo.</p><div class="eps">' + D.filter(function (e) { return !e.c; }).map(fila).join("") + "</div>";
  }

  var api = { DATA: D, DICHO: DICHO, byId: byId, formas: formas, cual: cual, rivales: rivales, rotulo: rotulo, porque: porque, pista: pista, entre: entre, pares: pares, vineta: vineta, castellano: castellano, semanaT: semanaT, sesion: sesion, reviewItem: reviewItem, nota: nota, aviso: aviso, auto: auto, hecha: hecha, de: de,
    titulo: titulo, render: render, wire: wire, card: card, list: list, init: function (h) { H = h; if (X) X.init({ esc: esc, mk: mk, lang: lang }); } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Enredos = api;
})(typeof window !== "undefined" ? window : globalThis);
