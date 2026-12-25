/*
 * Por qué va esa palabra en el hueco de un texto (C-test y cloze, escritos.js;
 * italiano y portugués).  Hasta la 4.6 la corrección decía cuál era y nada más.
 *
 * Una preposición tiene dos partes, y se explican aparte: cuál es (el verbo que
 * la pide, la expresión hecha, lo que viene después: una ciudad, una hora, un
 * infinitivo; si no, la idea de su ficha, prep_data.js) y con qué artículo se
 * junta.  Un conector, qué relación marca.  Y siempre, qué diría lo que se puso.
 * Media palabra (C-test): de qué palabra es forma y qué forma.
 *
 *   PorqueHueco.dice(gap, puesto, antes, después, { dic })  → texto con *marcas*
 *   PorqueHueco.pista(gap, puesto)                          → sin decir la buena
 */
(function (root) {
  "use strict";
  function L() { return (root.LANG || {}).code; }
  function P() { return root.Prep; }
  function up(s) { return /^[A-ZÀ-ÖØ-Þ]/.test(s); }
  // [preposition, what is before (its last words), what is after, why]
  var R = {
    it: [
      ["da", "", /^\S+(\s+\S+){0,3}\s+(a|ad|al|alla|alle|all)\b/, "De un punto a otro: *da… a…*.", null, 1],
      ["in", "", /^(Italia|Sicilia|Sardegna|Toscana|Calabria|Puglia|Campania|Lombardia|Piemonte|Veneto|Umbria|Liguria|Lucania|Basilicata|Francia|Spagna|Germania|Inghilterra|Argentina|Europa|America|Svizzera|Austria|Grecia|Russia|Africa|Asia|Brasile|Messico|Belgio)\b/, "Países, regiones e islas grandes van con *in*, estés ahí o vayas."],
      ["in", "", /^(\d{4}|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|estate|inverno|autunno|primavera)\b/, "Los años, los meses y las estaciones van con *in*."],
      ["in", "", /^(un|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|venti|trenta|pochi|poche|\d+)\s+(ann|mes|giorn|settiman|or[ae]|minut|second)/, "Lo que se tarda en hacer algo entero va con *in*."],
      ["in", "", /^(treno|macchina|autobus|aereo|bici|bicicletta|nave|metro|moto|barca|taxi)\b/, "El medio en que se viaja va con *in*, sin artículo."],
      ["a", "", /^(mezzogiorno|mezzanotte|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici|\d)\b.*/, "Dice a qué hora o a qué edad: un punto justo va con *a*.", /^alle$/],
      ["da", /(^|\s)(ven\w+|vien\w+|part\w+|arriv\w+|torn\w+|usc\w+|esc\w+|scapp\w+|scend\w+|cad\w+)(\s+\w+)?$/i, "", "Es el punto de partida: de dónde viene o sale va con *da*."],
      ["da", "", /^(un|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|venti|trenta|cento|molti|tanti|anni|mesi|\d+)\b.*\b(ann|mes|giorn|settiman|or[ae]|secol|minut|temp)/i, "Algo que empezó antes y todavía sigue: *da* + el tiempo que lleva."],
      ["per", "", /^(un|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|venti|trenta|cento|molti|tanti|molto|tutta|tutto|anni|mesi|\d+)\b.*\b(ann|mes|giorn|settiman|or[ae]|secol|minut|temp|nott|vit)/i, "Cuánto duró, con principio y final: *per*."],
      ["per", "", /^[a-zà-ù]+(are|ere|ire|rre|arsi|ersi|irsi|rlo|rla|rli|rle)\b/, "Para qué se hace: *per* + infinitivo."],
      ["a", /\b(comincia|inizi|continu|riesc|riusc|impar|aiut|prov|and|va|vado|vanno|torn|corr|vien|ven|costring|obblig|prepar|mett|si mise|abitu)\w*(\s+\w+)?$/i, /^[a-zà-ù]+(are|ere|ire|rre|arsi|ersi|irsi)\b/, "Los verbos de empezar, seguir, lograr, aprender o ir llevan *a* antes del infinitivo."],
      ["di", "", /^[a-zà-ù]+(are|ere|ire|rre|arsi|ersi|irsi|rlo|rla)\b/, "Este verbo (o esta expresión) lleva *di* antes del infinitivo."],
      ["da", "", /^[a-zà-ù]+(are|ere|ire|rre)\b/, "Algo que hay que hacer, o para qué sirve: *da* + infinitivo."],
      ["a", "", /^[A-ZÀ-Ý][a-zà-ù]+/, "Un punto en el mapa o una persona que recibe algo: *a*. (Los países y las regiones llevan *in*.)"],
      ["di", "", /^[A-ZÀ-Ý]/, "De quién es, de qué lugar es o de qué se habla: *di* une las dos cosas."],
      ["di", /\b(più|meno)\b[^.,;]*$/i, "", "Después de *più* o *meno*, el «que» de comparar dos cosas es *di*."],
      ["da", /\w+(ato|ata|ati|ate|uto|uta|uti|ute|ito|ita|iti|ite|tto|tta|tti|tte|so|sa|si|se)$/i, "", "Quién lo hizo, después de un participio: el «por» del castellano es *da*."]
    ],
    pt: [
      ["de", "", /^\S+(\s+\S+){0,3}\s+(a|à|ao|às|aos|até)\b/, "De un punto a otro: *de… a…*.", null, 1],
      ["em", "", /^(\d{4}|janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\b/, "Los años y los meses van con *em*."],
      ["em", "", /^(domingo|segunda|terça|quarta|quinta|sexta|sábado|dia|semana|fim|ano|mês|verão|inverno|século)\b/i, "El día o el momento en que pasa algo va con *em*, casi siempre con su artículo: *no*, *na*."],
      ["de", "", /^(ônibus|carro|metrô|trem|avião|bicicleta|bike|táxi|barco|navio)\b/, "El medio en que se viaja va con *de*: *de ônibus*."],
      ["por", /\w+(ado|ada|ados|adas|ido|ida|idos|idas|to|ta|tos|tas)$/i, "", "Quién lo hizo, después de un participio: *por*."],
      ["por", "", /^(um|uma|dois|duas|três|quatro|cinco|seis|dez|vinte|muitos|muito|anos|\d+)\b.*\b(ano|mes|mês|dia|seman|hora|sécul|minut|temp)/i, "Cuánto duró: *por* + el tiempo."],
      ["para", "", /^[a-zà-ú]+(ar|er|ir|or|ar-se|er-se)\b/, "Para qué se hace: *para* + infinitivo."],
      ["a", /\b(começ|volt|aprend|ensin|pass|continu|ajud|torn|obrig|convid)\w*(\s+\w+)?$/i, /^[a-zà-ú]+(ar|er|ir|or)\b/, "Este verbo lleva *a* antes del infinitivo."],
      ["de", "", /^[a-zà-ú]+(ar|er|ir|or)\b/, "Este verbo (o esta expresión) lleva *de* antes del infinitivo."],
      ["de", /\b(mais|menos)\b[^.,;]*$/i, "", "Para comparar, después de *mais* o *menos*: *do que*."],
      ["em", "", /^[A-ZÀ-Ý]/, "El lugar o el marco donde pasa algo va con *em* (también con los nombres de ciudades y países)."],
      ["para", "", /^[A-ZÀ-Ý]/, "Hacia dónde o para quién: *para*."],
      ["de", "", /^[A-ZÀ-Ý]/, "De quién es, de qué lugar es o de qué se habla: *de* une las dos cosas."]
    ]
  };

  function cabeza(w) { var j = P() && P().partes(w); return j ? { p: j.p, art: j.art, w: j.w } : { p: String(w || "").toLowerCase().replace(/^ad$/, "a") }; }
  function ficha(p) {
    if (!P()) return null;
    return P().byId(p) || P().LISTA.filter(function (d) { return d.p.split(/\s*[\/,]\s*/).indexOf(p) >= 0; })[0] || null;
  }
  function clue(w) {
    var c = ((root.ESCRITOS_DATA || {}).clues || []).filter(function (x) { return x[0] === w; })[0];
    return c ? c[1] : EXTRA[L()] && EXTRA[L()][w] || "";
  }
  // the connectors that are not a clue for ordering a text
  var EXTRA = {
    it: { e: "y: suma", ed: "y: suma (delante de vocal)", "perché": "porque / por qué: da la causa", quando: "cuando: sitúa en el tiempo", mentre: "mientras: dos cosas a la vez", oppure: "o bien: elige", o: "o: elige", se: "si: condición", "così": "así: consecuencia o manera", anzi: "es más / al contrario: corrige lo anterior", "cioè": "o sea: aclara", dunque: "por lo tanto: consecuencia", tuttavia: "sin embargo: contrasta", "finché": "hasta que / mientras", siccome: "como (causa), al principio de la oración", neanche: "ni siquiera, tampoco: suma una negación", nemmeno: "ni siquiera, tampoco: suma una negación", pure: "también / incluso: suma" },
    pt: { e: "y: suma", porque: "porque: da la causa", quando: "cuando: sitúa en el tiempo", ou: "o: elige", se: "si (condición) o «se» (con el verbo)", enquanto: "mientras: dos cosas a la vez", assim: "así: consecuencia o manera", pois: "pues, ya que: da la causa", embora: "aunque: un obstáculo que no frena", contudo: "sin embargo: contrasta", entretanto: "sin embargo: contrasta", todavia: "sin embargo: contrasta (no es «todavía», que es *ainda*)", portanto: "por lo tanto: consecuencia", nem: "ni: suma una negación", "até": "hasta / incluso" }
  };
  function minus(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  // Why this preposition here
  function porque(p, antes, desp, dic, w) {
    var b = String(antes || "").replace(/\s+$/, ""), a = String(desp || "").replace(/^\s+/, ""), f = ficha(p), frase = (b.split(/\s+/).slice(-3).join(" ") + " " + w + " " + a.split(/\s+/).slice(0, 4).join(" ")).toLowerCase().replace(/[.,;:!?«»"]/g, "");
    var out = "";
    if (P()) P().LISTA.some(function (d) {
      if (d !== f && !new RegExp("(^|\\s)" + p + "$").test(d.p)) return false;
      (d.fijas || []).some(function (x) { var k = x[0].toLowerCase().replace(/[?…]/g, ""); if (k.indexOf(" ") > 0 && (" " + frase + " ").indexOf(" " + k + " ") >= 0) out = "Es una expresión hecha: *" + x[0] + "*, «" + x[1] + "»."; return out; });
      return !!out;
    });
    var dos = (R[L()] || []).filter(function (r) { return r[5] && r[0] === p && r[2].test(a) && /\d|^(lun|mar|mer|gio|ven|sab|dom|seg|ter|qua|qui|sex|gen|feb|jan|fev|[A-Z])/.test(a.split(/\s+/)[0]); })[0];
    if (out || dos) return out || dos[3];
    var last = b.split(/\s+/).slice(-2).map(function (x) { x = x.toLowerCase().replace(/[^\p{L}]/gu, ""); var g = dic && dic[x]; return g ? String(g[0]).toLowerCase() : x; });
    if (f) (f.verbos || []).some(function (v) {
      var h = v[0].toLowerCase().replace(new RegExp("\\s+(se\\s+)?" + p + "(\\s.*)?$"), "").replace(/-se$/, "").split(/\s+/), k = h[h.length - 1];
      if (last.indexOf(k) >= 0 && k.length > 3) out = "La pide la palabra de antes: *" + v[0] + "* es «" + v[1] + "».";
      return out;
    });
    if (out) return out;
    // «vicino a», «prima di», «fino a»: the card of the two words together
    if (P()) P().LISTA.some(function (d) { return d.p.split(/\s*\/\s*/).some(function (k) { var m = k.split(" "); if (m.length === 2 && m[1] === p && last[1] === m[0]) out = "Van juntas: *" + k + "*, «" + d.es.split(/\s*\/\s*/)[d.p.split(/\s*\/\s*/).indexOf(k)] + "»."; return out; }); });
    if (out) return out;
    (R[L()] || []).some(function (r) {
      if (r[5] || r[0] !== p || /infinitivo/.test(r[3]) && w !== p || r[1] && !r[1].test(b) || r[2] && !r[2].test(a) || r[4] && !r[4].test(w)) return false;
      out = r[3]; return true;
    });
    return out || (f ? "*" + p + "*: " + minus(f.idea) : "");
  }

  function dice(gap, puesto, antes, desp, o) {
    o = o || {};
    var w = String(gap.full || gap.answer).toLowerCase(), g = String(puesto || "").toLowerCase().trim(), out = [];
    if (gap.cat === "ctest") {
      var d = o.dic && o.dic[w], t = root.Devolucion && root.Devolucion.queEs && g ? root.Devolucion.queEs(gap.shown + g, gap.full, o) : "";
      out.push(t || (d ? "*" + gap.full + "*" + (d[0] && String(d[0]).toLowerCase() !== w ? ", de *" + d[0] + "*" : "") + ": «" + d[1] + "»." : ""));
      var j0 = cabeza(w); if (!t && !d && j0.art) out.push("*" + j0.p + "* + *" + j0.art + "* = *" + w + "*.");
      return out.filter(Boolean).join(" ");
    }
    if (gap.cat === "conector") {
      var c = clue(w), e = g && g !== w ? clue(g) : "";
      if (c) out.push("*" + w + "* es «" + c + "».");
      if (e) out.push("*" + g + "* sería «" + e + "».");
      return out.join(" ");
    }
    var x = cabeza(w), y = g ? cabeza(g) : null, nom = (String(desp || "").match(/[\p{L}\d'’:.]*[\p{L}\d]/u) || [""])[0], fy = y && y.p !== x.p && ficha(y.p);
    if (y && y.p === x.p) out.push(x.art ? "La preposición está bien, *" + x.p + "*. Cambia el artículo: *" + x.art + " " + nom + "*, y *" + x.p + "* + *" + x.art + "* = *" + w + "*." : "La preposición está bien, *" + x.p + "*, pero acá va sola: *" + nom + "* no lleva artículo en este lugar.");
    else {
      out.push(porque(x.p, antes, desp, o.dic, w));
      if (x.art) out.push("Y con el artículo de *" + x.art + " " + nom + "*: *" + x.p + "* + *" + x.art + "* = *" + w + "*.");
      if (fy) out.push("*" + y.p + "*, en cambio, es otra cosa. " + fy.idea);
    }
    return out.filter(Boolean).join(" ");
  }
  // While it can still be corrected: what the one written says, without giving the good one
  function pista(gap, puesto) {
    var g = String(puesto || "").toLowerCase().trim(), w = String(gap.full || gap.answer).toLowerCase();
    if (!g) return "Quedó vacío.";
    if (gap.cat === "ctest") return "*" + gap.shown + g + "* no va acá: fijate en la terminación que pide la palabra de al lado.";
    if (gap.cat === "conector") { var e = clue(g); return e ? "*" + g + "* es «" + e + "». ¿Es ésa la relación entre las dos partes?" : "*" + g + "* no es el conector que une estas dos partes."; }
    var x = cabeza(w), y = cabeza(g), f = ficha(y.p);
    if (y.p === x.p) return "La preposición es ésa. Mirá el artículo: ¿la palabra que sigue lo lleva? ¿Es masculina o femenina, una o varias?";
    return f ? "*" + y.p + "* es otra cosa. " + f.idea + " Mirá la palabra de antes y la de después." : "*" + g + "* no es la que pide esta oración.";
  }
  var api = { dice: dice, pista: pista, porque: porque, cabeza: cabeza };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.PorqueHueco = api;
})(typeof window !== "undefined" ? window : globalThis);
