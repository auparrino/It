/* Las otras maneras de decir lo mismo, para la corrección exacta
   (Engine.grade) de las traducciones: build_course.py y build_bank.py las
   suman a lo que acepta cada una.  Son clases, no casos:

     pregunta   O que você faz? = O que é que você faz? = Você faz o quê?
     palabras   Acho que não = Creio que não; daqui a uma hora = dentro de
                uma hora; mais caro do que = mais caro que; no Rio = no Rio
                de Janeiro; tem muita gente = tem muitas pessoas; ele disse
                que ia = ele falou que ia
     futuro     Farei o possível = Vou fazer o possível
     ainda      Ainda não li = Não li ainda
     persona    Se eu pudesse, iria = Se ele pudesse, iria, si el castellano
                no dice quién («si pudiera, iría»)
     orden      Quando cheguei, chovia = Chovia quando cheguei
     tu         Tu falas = Tu fala (del habla: la s5 y la s16 lo cuentan)
     adverbio   Amanhã eu te ligo = Eu te ligo amanhã
     sujeto     Eu moro aqui = Moro aqui
     a gente    Nós moramos aqui = A gente mora aqui

   Lo que es del habla y no de todos los registros (pra, tô, vi ele) no va acá:
   lo acepta Diagnosi con una nota, y la nota enseña.  Una consigna que pide
   una forma («con «é que»», «a gente», «nós») no se amplía por ese lado, y
   en el sujeto, el adverbio y «a gente» solo entra lo que Diagnosi reconoce
   como la misma respuesta.

   Entra por stdin [{ id, accept, stem, prompt }] y sale { id: [las nuevas] }. */
"use strict";
var pack = require("../lib/pack.js");
var ctx = pack("pt"), D = ctx.Diagnosi, E = ctx.Engine;
if (ctx.Banca) ctx.Banca.load(pack.data("pt", "bank.json")); else D.init(pack.data("pt", "bank.json"));

function words(s) { return String(s).split(/\s+/).filter(Boolean); }
function core(t) { return t.replace(/^[«»"“”¿¡(\[—–-]+|[.,;:!?«»"“”()\]…—–]+$/g, ""); }
function low(t) { return core(t).toLowerCase(); }
function up(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function forms(w) { return D.verbForms(w) || []; }
function finite(w, p) { return forms(w).some(function (v) { return v.p === p && v.tense !== "infPessoal"; }); }
function conj(lemma, tense, p) { try { return String(ctx.Conj.conjugate(lemma, tense)[p]).split("/")[0].trim(); } catch (e) { return ""; } }
function end(s) { var m = /[.!?…]+$/.exec(s.trim()); return m ? m[0] : ""; }
function body(s) { return s.trim().replace(/[.!?…]+$/, ""); }
var CLOSED = /^(eu|você|vocês|tu|nós|ele|ela|eles|elas|a|o|as|os|um|uma|não|me|te|se|nos|meu|minha|meus|minhas|nosso|nossa|vou|vamos|já|sempre|só|este|esta|esse|essa|isso|isto|ninguém|todos|tudo)$/i;
// the first word in small letters, unless it is a name: one that some sentence
// of the course has with a capital in the middle (NOMBRES, filled by the main)
var NOMBRES = {};
function nombres(l) { l.forEach(function (s) { words(s).slice(1).forEach(function (t, k, a) { var w = core(t); if (/^[A-ZÀ-Ý]/.test(w) && !/[.!?…:—]$/.test(words(s)[k])) NOMBRES[w] = 1; }); }); }
function down(s) { var w = core(words(s)[0] || ""); return CLOSED.test(w) || forms(w.toLowerCase()).length || Object.keys(NOMBRES).length && !NOMBRES[w] ? s.charAt(0).toLowerCase() + s.slice(1) : s; }

var T1 = /^(hoje|ontem|amanhã|anteontem|ultimamente)$/i;
var T2 = /^(de manhã|à noite|à tarde|todo dia|todo (domingo|sábado|ano|mês)|no sábado|no domingo|amanhã cedo|esta semana|este ano|no verão|no inverno)$/i;
var T3 = /^todos os (dias|domingos|sábados|anos)$/i;
function tiempo(n) { return n === 1 ? T1 : n === 2 ? T2 : T3; }
var SUBJ = "(você|vocês|tu|a gente|nós|eu|ele|ela|eles|elas|o senhor|a senhora|os? [A-ZÀ-Ý][a-zà-ÿ]+|as? [A-ZÀ-Ý][a-zà-ÿ]+)";
function verbal(r) {
  return words(r).every(function (w) { w = low(w); return /^(não|já|se|me|te|nos)$/.test(w) || forms(w).length || D.util.isInfinitive(w) || /ndo$/.test(w); });
}
var VERB_THEN = new RegExp("^(.+?) (no sábado|no domingo|no fim de semana|hoje|ontem|amanhã|agora|aqui)$");

var FAM = {
  pregunta: function (s, o) {
    var m, out = [], R;
    if (!/\?$/.test(s.trim()) || /[.!—]\s/.test(s)) return out;
    if ((m = new RegExp("^(?:O que|Que)( é que)? " + SUBJ + " (.+)\\?$").exec(s))) {
      R = m[2] + " " + m[3];
      out.push("O que é que " + R + "?", "Que é que " + R + "?");
      if (!o.esque) {
        out.push("O que " + R + "?", "Que " + R + "?");
        var c = VERB_THEN.exec(m[3]), v = c ? c[1] : m[3];
        if (verbal(v)) out.push(up(m[2]) + " " + v + " o quê" + (c ? " " + c[2] : "") + "?");
      }
    } else if ((m = new RegExp("^(Onde|Aonde|De onde|Para onde|Quando|Como|Por que|Com quem|Quanto)( é que)? " + SUBJ + " (.+)\\?$").exec(s))) {
      R = m[3] + " " + m[4];
      out.push(m[1] + " é que " + R + "?");
      if (!o.esque) {
        out.push(m[1] + " " + R + "?");
        if (/^(Onde|De onde|Para onde|Quando|Com quem|Quanto|Por que)$/.test(m[1]) && verbal(m[4])) {
          out.push(up(m[3]) + " " + m[4] + " " + (m[1] === "Por que" ? "por quê" : m[1].toLowerCase()) + "?");
        }
      }
    }
    return out;
  },
  palabras: function (s, o) {
    var out = [], es = o.stem;
    var rep = function (re, to) { var x = s.replace(re, to); if (x !== s) out.push(up(x)); };
    if (/^(Eu )?[Aa]cho que /.test(s) && /\bcreo\b/i.test(es)) { rep(/\bacho que\b/i, "creio que"); if (/ que (não|sim)[.!]?$/.test(s)) rep(/\bacho que\b/i, "acredito que"); }
    if (/\bdentro de\b/i.test(es)) rep(/\bdaqui a\b/i, "dentro de");
    rep(/\b((?:mais|menos) [a-zà-ÿ-]+|maior|menor|melhor|pior) do que\b/, "$1 que");
    rep(/\b((?:mais|menos) (?!que\b|do\b)[a-zà-ÿ-]+|maior|menor|melhor|pior) que (?=(o|a|os|as|eu|você|ele|ela|ontem|hoje|em) ?)/, "$1 do que ");
    if (/\bR[íi]o\b/.test(es)) rep(/\b(no|ao|do|o|pelo|No|Ao|Do|O) Rio\b(?! de Janeiro| Branco| Grande|-)/, "$1 Rio de Janeiro");
    rep(/\b(tem|há|tinha|havia|Tem|Há|Tinha|Havia) muita gente\b/, "$1 muitas pessoas");
    if (!o.formal && /\b(dijo|dijeron) que\b/i.test(es)) { rep(/\bdisse que\b/, "falou que"); rep(/\bDisse que\b/, "Falou que"); rep(/\bdisseram que\b/i, "falaram que"); }
    return out;
  },
  futuro: function (s, o) {
    if (o.formal || /-/.test(s)) return [];
    var w = words(s), out = [];
    for (var i = 0; i < w.length; i++) {
      var f = forms(low(w[i])).filter(function (x) { return x.tense === "futuro"; });
      if (f.length !== 1 || forms(low(w[i])).length !== 1 || /^(ir|ter|haver)$/.test(f[0].lemma) || /-/.test(f[0].lemma) || low(w[i + 1] || "") === "que") continue;      // será que
      if (/^(o|a|os|as|me|te|se|lhe|lhes|nos|todo|cada|no|este|esse|neste|nesse|próximo)$/.test(low(w[i - 1] || ""))) return [];      // o jornal a publicará; todo verão
      var ir = ["vou", null, "vai", "vamos", null, "vão"][f[0].p];
      if (!ir) return [];
      var v = w[i].replace(core(w[i]), (i ? ir : up(ir)) + " " + f[0].lemma);
      out.push(w.slice(0, i).concat([v], w.slice(i + 1)).join(" "));
      return out;
    }
    return out;
  },
  ainda: function (s) {
    var m = /^((?:Eu|Ele|Ela|Eles|Elas|Você) )?ainda não ([^,;]+?)([.!?]*)$/i.exec(s);
    return m ? [up((m[1] || "") + "não " + m[2] + " ainda" + m[3])] : [];
  },
  // «si pudiera, iría»: puede ser yo, él o ella
  persona: function (s, o) {
    var w = words(s), t = w.map(low), hay = false;
    if (o.yo || t.indexOf("eu") < 0 || t.some(function (x) { return /^(me|mim|comigo|meu|minha|meus|minhas|você|te)$/.test(x) || /-(me|te|lhe|lhes)$/.test(x); })) return [];
    for (var i = 0; i < t.length; i++) {
      var f = forms(t[i]), p0 = f.filter(function (v) { return v.p === 0 && v.tense !== "infPessoal"; });
      if (!p0.length || (D.DATA.nouns[t[i]] && t[i - 1] !== "eu")) continue;
      var two = p0.filter(function (a) { return f.some(function (b) { return b.p === 2 && a.tense === b.tense && a.lemma === b.lemma; }); });
      if (!two.length || two.some(function (a) { return a.tense === "perfeito"; })) return [];   // moro, trouxe: es yo
      if (two.some(function (a) { return a.tense !== "subjFuturo"; })) hay = true;
    }
    // «cuando era chico» es él; «cuando era chica», ella; «si fuera vos» solo lo dice uno de sí mismo
    if (!hay || /\bfuera (vos|él|ella)(?![a-z])/i.test(o.stem)) return [];
    var el = /\bchico\b/i.test(o.stem) || /(^|\s)(menino|pequeno|cansado)(?=[\s,.]|$)/.test(s), ella = /\bchica\b/i.test(o.stem) || /(^|\s)(menina|pequena|cansada)(?=[\s,.]|$)/.test(s);
    return (el && ella ? [] : el ? ["Ele"] : ella ? ["Ela"] : ["Ele", "Ela"]).map(function (q) { return s.replace(/(^|\s)Eu(?=\s)/g, "$1" + q).replace(/(^|\s)eu(?=\s|$)/g, "$1" + q.toLowerCase()); });
  },
  orden: function (s, o) {
    var C = "quando|se|caso|enquanto|assim que|logo que|embora|mesmo que|a menos que|a não ser que|antes que|depois que", m;
    if (/\?/.test(s)) return [];
    if ((m = new RegExp("^(" + C + ") ([^,;]+), ([^,;]+?)([.!]*)$", "i").exec(s))) {
      if (words(m[3]).some(function (x) { return /^([nd]?el[ea]s?|isso|então)$/i.test(core(x)); }) && /\s[A-ZÀ-Ý]/.test(" " + m[2])) return [];
      return [up(down(m[3])) + " " + m[1].toLowerCase() + " " + m[2] + m[4]];
    }
    if ((m = new RegExp("^([^,;]+?) (" + C.replace("|embora", "") + ") ([^,;]+?)([.!]*)$").exec(s))) {
      if (words(m[1]).length < 2 || /(^|\s)(pergunt\S+|sab\S+|sei|di[zs]\S*|como|do|que|de|para|pra|por|sem|em|a|todo)$/i.test(m[1]) || /\sque\s/.test(m[1])) return [];
      // se, caso: la condición, no el reflexivo ni el sustantivo
      if (m[2] === "se" && !/(^|[\s¡¿,])si\s/i.test(o.stem)) return [];
      if (/^(se|caso)$/.test(m[2]) && !words(m[3]).slice(0, 5).some(function (x) { return forms(low(x)).some(function (v) { return /^subj/.test(v.tense); }); })) return [];
      return [up(m[2]) + " " + m[3] + ", " + down(m[1]) + m[4]];
    }
    return [];
  },
  // «tu fala», del habla de Río: la s5 lo cuenta, y vale donde vale «tu falas»
  tu: function (s, o) {
    if (o.formal || !/(^|\s)tu\s/i.test(s) || /-/.test(s)) return [];
    var hit = false, x = s.split(/(\s+)/).map(function (t) {
      var f = forms(low(t));
      if (!f.length || !f.every(function (v) { return v.p === 1; })) return t;
      var c = conj(f[0].lemma, f[0].tense, 2);
      if (!c) return t;
      hit = true;
      return t.replace(core(t), c);
    }).join("");
    return hit ? [x] : [];
  },
  adverbio: function (s, o) {
    var b = body(s), p = end(s), w = words(b), out = [];
    if (w.length < 3 || w.length > 11 || /[,;:—«]/.test(b) || /\?/.test(p)) return out;
    if (/^(de repente|talvez|tomara|oxalá|quem sabe|sei lá)(?=[\s,])/i.test(b) || /^\S+-\S/.test(b)) return out;
    if (/\b(que|se|quando|porque|mas|e|enquanto|como|onde|quem|embora|caso)\b/i.test(w.slice(1, -1).join(" "))) return out;
    [3, 2, 1].some(function (n) {
      var h = w.slice(0, n).join(" ");
      if (!tiempo(n).test(h)) return false;
      out.push(up(w.slice(n).join(" ")) + " " + h.toLowerCase() + p);
      return true;
    });
    [3, 2, 1].some(function (n) {
      var t = w.slice(-n).join(" ");
      if (!tiempo(n).test(t)) return false;
      if (n === 2 && /^(hoje|ontem|amanhã)$/i.test(w[w.length - 3] || "")) return true;   // hoje à noite: van juntas
      out.push(up(t) + " " + down(w.slice(0, -n).join(" ")) + p);
      return true;
    });
    return out;
  },
  sujeto: function (s, o) {
    var w = words(s), out = [], a = low(w[0] || ""), b = low(w[1] || "");
    if (o.sujeto || /^sei lá(?=[\s,.!]|$)/i.test(s) || /\bnão$/i.test(body(s))) return out;
    if (a === "eu" && (finite(b, 0) || /^(não|já|nunca|sempre)$/.test(b))) out.push(up(w.slice(1).join(" ")));
    else if (a === "nós" && finite(b, 3)) out.push(up(w.slice(1).join(" ")));
    else if (/^[A-ZÀ-Ý]/.test(w[0] || "") && !/^[A-ZÀ-Ý]/.test(w[1] || "") && finite(a, 0) && !finite(a, 2) && !D.DATA.nouns[a] && !/^(se|como)$/.test(a)) out.push("Eu " + s.charAt(0).toLowerCase() + s.slice(1));
    return out;
  },
  a_gente: function (s, o) {
    var w = words(s), out = [];
    if (o.nos) return out;
    for (var i = 0; i < w.length - 1; i++) {
      var here = low(w[i]), two = here === "a" && low(w[i + 1]) === "gente", k = two ? i + 2 : i + 1, v = low(w[k] || "");
      if (!two && here !== "nós") continue;
      if (/^(com|para|de|por|sem|entre|a|que nem|como)$/.test(low(w[i - 1] || ""))) return [];
      var from = two ? 2 : 3, to = two ? 3 : 2;
      var f = forms(v).filter(function (x) { return x.p === from && x.tense !== "infPessoal"; });
      var ts = {}; f.forEach(function (x) { ts[x.lemma + "|" + x.tense] = 1; });
      if (Object.keys(ts).length !== 1) return [];                  // falamos: hoy o ayer, no se sabe
      if (/^(ser|estar|ficar)$/.test(f[0].lemma)) return [];         // el adjetivo tendría que cambiar también
      var g;
      if (!(g = conj(f[0].lemma, f[0].tense, to))) return [];
      if (!g || /[\s-]/.test(g)) return [];
      // the rest of the sentence still in the first person plural: leave it
      if (/\b(nos|nosso|nossa|nossos|nossas|se)\b/i.test(w.slice(k + 1).join(" ")) || /mos\b/.test(w.slice(k + 1).join(" "))) return [];
      var c = w.slice(0, i).concat([two ? (i ? "nós" : "Nós") : (i ? "a gente" : "A gente")], [w[k].replace(core(w[k]), g)], w.slice(k + 1));
      out.push(c.join(" "));
      return out;
    }
    return out;
  }
};

function same(a, b) { return E.normalise(a) === E.normalise(b); }
function ampliar(it) {
  var pide = (it.prompt || "") + " " + (it.stem || "");
  var o = { stem: it.stem || "", formal: /formal|norma|escrit|cult|informe|acta|diario|jornal|cartel|cartaz|qué hora será/i.test(pide),
            yo: /por favor/i.test(it.stem || "") || /\b(yo|me|le|les|te|mi|mis|conmigo|nos|quisiera|hablás de vos|[a-z]+[aei]me)(?![a-záéíóú])/i.test(it.stem || ""),
            esque: /é que/i.test(pide), nos: /a gente|\bnós\b|formal|norma|escrit|cult|\bse (acepta|vive|puede|vende|dice|habla|alquila|come)/i.test(pide), sujeto: /sin (el )?pronombre|con (el )?pronombre|sem pronome/i.test(pide) };
  var base = (it.accept || []).filter(Boolean), sg = end(base[0] || ""), extra = [];
  // «O que você está fazendo» entre las variantes de una pregunta: es una pregunta
  if (/\?/.test(sg + (it.stem || ""))) base = base.map(function (b) { return end(b) || /[—,]/.test(b) ? b : b + "?"; });
  var list = base.slice(), PROPIA = { pregunta: 1, palabras: 1, futuro: 1, ainda: 1, persona: 1, orden: 1, tu: 1 };
  var add = function (v, ok) {
    if (extra.length >= 36 || list.some(function (x) { return same(x, v); })) return;
    // the same answer for the diagnosis too, and without a note to lose
    if (!ok) {
      var d = D.diagnose(v, base, { stem: it.stem, prompt: it.prompt, week: 52 });
      if (d.verdict !== "giusto" || d.note) return;
    }
    list.push(v); extra.push(v);
  };
  Object.keys(FAM).forEach(function (f) {
    list.slice(0, f === "orden" ? 10 : 16).forEach(function (s) { FAM[f](s, o).forEach(function (v) { add(v, PROPIA[f]); }); });
  });
  return extra;
}

if (require.main === module) {
  var inp = JSON.parse(require("fs").readFileSync(0, "utf8")), out = {};
  nombres([].concat.apply([], inp.map(function (it) { return (it.accept || []).concat(it.stem || ""); })));
  inp.forEach(function (it) { var x = ampliar(it); if (x.length) out[it.id] = x; });
  process.stdout.write(JSON.stringify(out));
}
module.exports = { ampliar: ampliar, FAM: FAM };
