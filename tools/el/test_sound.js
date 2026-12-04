/* Δρόμος C1 — cómo suena una palabra griega escrita con las letras del
   castellano (docs/lang/el/rules.js: sound), la ayuda de lectura de las
   primeras semanas.  Una lista fija de palabra → lectura: las letras, los
   dígrafos de vocales y de consonantes, αυ / ευ, la γ, el acento y las
   palabras de una sílaba.  Las lecturas escritas a mano en las lecciones las
   compara con esta misma función tools/el/check_semana.py.
   Corre: node tools/el/test_sound.js */
"use strict";
var pack = require("../lib/pack.js");
var ctx = pack("el");
var sound = ctx.LANG.rules.sound.of;

var CASES = [
  // las letras y el acento
  ["καλημέρα", "kaliméra"], ["καλησπέρα", "kalispéra"], ["καληνύχτα", "kaliníjta"], ["ευχαριστώ", "efjaristó"],
  ["παρακαλώ", "parakaló"], ["όχι", "óji"], ["νερό", "neró"], ["ψωμί", "psomí"], ["ξενοδοχείο", "xenodojío"],
  ["θάλασσα", "thálasa"], ["δρόμος", "drómos"], ["ζάχαρη", "zájari"], ["βιβλίο", "vivlío"], ["φίλος", "fílos"],
  // dígrafos de vocales; con el acento en la primera o con diéresis no hay dígrafo
  ["ούζο", "úzo"], ["και", "ke"], ["ναι", "ne"], ["είμαι", "íme"], ["οικογένεια", "ikoyénia"], ["τσάι", "tsái"],
  ["Μάιος", "máios"], ["παϊδάκια", "paidákia"], ["Ουρουγουάη", "uruguái"], ["Μπουένος Άιρες", "buénos áires"],
  // αυ / ευ
  ["αυτός", "aftós"], ["αύριο", "ávrio"], ["Ευρώπη", "evrópi"], ["ευθεία", "efthía"], ["δουλεύω", "dulévo"], ["Παρασκευή", "paraskeví"],
  // la γ: g suave, «y» delante de e, i; γι + vocal
  ["γάλα", "gála"], ["εγώ", "egó"], ["γυναίκα", "yinéka"], ["γέρος", "yéros"], ["γεια", "ya"], ["γιατί", "yatí"],
  ["Γιώργος", "yórgos"], ["Γιάννης", "yánis"], ["γάιδαρος", "gáidaros"], ["Αργεντινή", "aryendiní"],
  // μπ, ντ, γκ: al principio, adentro, después de consonante y delante de consonante sorda
  ["μπίρα", "bíra"], ["μπαμπάς", "babás"], ["ντομάτα", "domáta"], ["πέντε", "pénde"], ["άντρας", "ándras"], ["Αντίο", "andío"],
  ["έμπορος", "émboros"], ["αγκαλιά", "angaliá"], ["γκρι", "gri"], ["καρμπόν", "karbón"], ["Πέμπτη", "pémti"],
  ["πέμπτος", "pémtos"], ["κοντσέρτο", "kontsérto"],
  // γκ, γγ delante de e, i: «gue», «gui»
  ["γκέτο", "guéto"], ["αγκινάρα", "anguinára"], ["άγγελος", "ánguelos"], ["Αγγελική", "anguelikí"], ["Αγγλία", "anglía"],
  ["αγγλικά", "angliká"], ["εγγονός", "engonós"], ["συγγνώμη", "signómi"],
  // otros pares de consonantes
  ["τζατζίκι", "dzadzíki"], ["πίτσα", "pítsa"], ["κόσμος", "kózmos"], ["Ελλάδα", "eláda"], ["άγχος", "ánjos"],
  // una sílaba: sin tilde, como en castellano
  ["πού", "pu"], ["πώς", "pos"], ["ή", "i"], ["Πού είναι;", "pu íne?"], ["Πώς σε λένε;", "pos se léne?"],
  ["μία", "mía"], ["μια", "mia"], ["δύο", "dío"], ["πιο", "pio"],
  // frases
  ["Τον λένε Μαρτίν.", "ton léne martín."], ["Γεια σου!", "ya su!"], ["Είμαι από την Αργεντινή.", "íme apó tin aryendiní."]
];

var bad = 0;
CASES.forEach(function (c) {
  var got = sound(c[0]);
  if (got !== c[1]) { bad++; console.log("  ✗ " + c[0] + " → «" + got + "», debería ser «" + c[1] + "»"); }
});
console.log("cómo suena (sound)   controles: " + CASES.length + "   errores: " + bad);
process.exit(bad ? 1 : 0);
