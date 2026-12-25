/* Los errores que más escribe un hispanohablante de B1 para arriba, uno por
 * oración, y el corrector propio de cada idioma tiene que ver todos (5.0).
 * Antes de medirlo veía 14 de 24 en italiano, 13 en portugués, 4 en alemán y 2
 * en griego (auditorias/2026-12-version-5.0.md).  Las falsas alarmas se miden
 * aparte: test_corrector.js (de, el), tools/it y tools/pt test_scrivi.js.
 *
 *   node tools/lib/test_corrector_c1.js [idioma] */
"use strict";
var P = require("./pack.js"), mal = 0, n = 0;
var E = {it:["Penso che è una buona idea.",
    "Se avrei tempo, verrei.",
    "Sebbene è tardi, resto.",
    "Voglio che tu vieni.",
    "È stato un anno che non lo vedo.",
    "Mi piacciono molto leggere libri.",
    "Ho molta fame e ho andato a casa.",
    "La gente sono gentili.",
    "Non ho mai stato a Roma.",
    "Domani vado a lavorare al ufficio.",
    "Questo è il libro che ti ho parlato.",
    "Lo problema è grave.",
    "Ha detto che verrebbe ieri.",
    "Sono d'accordo con te che è necessario di cambiare.",
    "Bisogna di studiare.",
    "Cerco a mio fratello.",
    "I problemi sono stati risolto.",
    "Nonostante piove, usciamo.",
    "Prima che arrivi, dobbiamo pulire e dopo di mangiare usciamo.",
    "Qualche persone pensano così.",
    "È meglio che parliamo dopo, pero non oggi.",
    "Il più grande problema del mondo attuale es la fame.",
    "Gli studenti che ho parlato con loro sono contenti.",
    "Gentile Signora, ti scrivo per chiederLe un favore."],
  
pt:["Espero que você vem amanhã.",
    "Se eu teria tempo, viajaria.",
    "Embora é tarde, fico.",
    "Quando eu vou a São Paulo amanhã, te ligo quando chego.",
    "Eu gosto de este livro.",
    "A gente vamos sair.",
    "Faz dois anos que eu não vejo ele, pero tudo bem.",
    "O problema é que a viagem foi longo.",
    "Eu estou de acordo com isso, sem embargo tenho dúvidas.",
    "Preciso de que você me ajuda.",
    "Ele me disse que gostaria ir.",
    "Obrigado por tu ajuda.",
    "É necessário que a cidade muda.",
    "Eu quero que ele vai.",
    "Os pessoas são simpáticas.",
    "A leite está fria.",
    "Vou a comprar pão.",
    "Tenho que ir no médico em segunda-feira.",
    "Fui no mercado e comprei a o pão.",
    "Há muitos anos atrás que eu moro aqui.",
    "Prezado senhor, você pode me ajudar? Um beijo.",
    "As informações foi enviadas ontem.",
    "Eles tem razão."],
  
de:["Obwohl es ist spät, bleibe ich.",
    "Ich denke, dass die Idee ist gut.",
    "Wenn ich hätte Zeit, würde ich kommen.",
    "Ich interessiere mich für der Geschichte.",
    "Trotz dem Regen gehen wir.",
    "Er hat mir gesagt, dass er kommt morgen.",
    "Ich bin einverstanden mit dir weil es stimmt.",
    "Ich habe vergessen das Buch.",
    "Die Leute ist freundlich.",
    "Das ist der Mann, der ich kenne.",
    "Um zu lernen Deutsch, lese ich.",
    "Ich warte für den Bus.",
    "Er ist größer als mir.",
    "Es gibt ein Mann.",
    "Wegen den Problemen bleibe ich.",
    "Ich muss zu gehen.",
    "Seit drei Jahren ich lerne Deutsch.",
    "Meiner Meinung nach es ist gut.",
    "Sehr geehrte Frau Klein, kannst du mir helfen?",
    "Ich habe viel arbeit.",
    "Er kommt mit seiner Bruder.",
    "Ich will dass du kommst.",
    "Die Stadt wurde gebaut von die Römer."],
  
el:["Θέλω να πηγαίνω αύριο στο σπίτι.",
    "Νομίζω να είναι καλή ιδέα.",
    "Οι άνθρωποι είναι καλός.",
    "Μου αρέσει τα βιβλία.",
    "Αν θα έχω χρόνο, θα έρθω.",
    "Δεν μιλάω με ο Γιάννης.",
    "Βλέπω ο Νίκος.",
    "Χθες θα πάω σινεμά.",
    "Είμαι είκοσι χρόνια.",
    "Έχω δεν χρόνο.",
    "Μη ξέρω.",
    "Να δεν πας.",
    "Περιμένω για το λεωφορείο.",
    "Το πρόβλημα είναι μεγάλος.",
    "Η πόλη είναι ωραίο.",
    "Ευχαριστώ για η βοήθεια.",
    "Είναι πιο καλός από εγώ.",
    "Πρέπει πάω.",
    "Ο κόσμος είναι χαρούμενοι.",
    "Αγαπητέ κύριε, σου γράφω για την αίτηση.",
    "Κάθε μέρα πήγα στο σχολείο.",
    "Πέρυσι ταξιδεύω στην Ελλάδα."]};
(process.argv[2] ? [process.argv[2]] : Object.keys(E)).forEach(function (l) {
  var x = P(l), c = P.data(l, "course.json");
  try { x.Banca.load(P.data(l, "bank.json")); x.Freq.load(P.data(l, "frequenza.json")); } catch (e) { /* de y el no tienen banco */ }
  x.Scrivi.learnCourse({ items: c.items, readings: x.Letture.EPISODI, weeks: c.weeks, genders: c.genders });
  E[l].forEach(function (t) {
    n++;
    var f = x.Scrivi.check(t, 45).findings;
    if (!f.length) { mal++; console.log("  ✗ " + l + ": no ve el error de «" + t + "»"); }
    else if (!f[0].msg) { mal++; console.log("  ✗ " + l + ": «" + t + "» sin su porqué"); }
  });
});
console.log("errores de un hispanohablante avanzado   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
