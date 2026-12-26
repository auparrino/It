/* Enredos del alemán (docs/js/enredos.js; los controla tools/lib/check_enredos.js).
   Cada oración: [semana, oración con ___, forma, castellano, (cuál verbo, tiempo)]. */
(function (root) {
  "use strict";
  root.ENREDOS_DATA = {
    tiempos: { pres: "pres", part: "part", praet: "perf", k2: "cond" },
    semanas: { pres: 7, part: 12, praet: 21, k2: 25 },
    nombres: { pres: "Hoy (Präsens)", part: "Con haben o sein (participio)", praet: "Contar algo que pasó (Präteritum)", k2: "Sería, podría (Konjunktiv II)" },
    lista: [
      { id: "kennenkoennen", week: 7, v: ["kennen", "können", "wissen"], es: ["conocer", "poder", "saber"],
        por: "*Kennt* y *kann*, *kannte* y *konnte*: una vocal de diferencia. Y «saber» son dos: *wissen*, un dato; *können*, saber hacer algo.",
        claves: [
          [7, "*Ich kenne*, conozco; *ich kann*, puedo. La **e** es de *kennen*."],
          [7, "*Können* y *wissen* no llevan -t en *er*: *er kann*, *er weiß*. *Er kennt* sí."],
          [7, "A una persona o un lugar se los conoce: *kennen*. Un dato se sabe: *wissen*, casi siempre con *dass*, *wo*, *wie*…"],
          [21, "*Kannte*, conocía, guarda las dos **n** y cambia a **a**; *konnte*, podía, tiene la **o** de *können*."],
          [25, "*Konnte*, podía (pasó); *könnte*, podría (no pasó). Los dos puntos son lo que uno se imagina.", "koennte"]
        ],
        items: [
          [7, "Ich ___ deinen Bruder nicht.", "kenne", "No conozco a tu hermano."],
          [7, "Ich ___ heute nicht kommen.", "kann", "Hoy no puedo ir."],
          [7, "Ich ___ nicht, wo er wohnt.", "weiß", "No sé dónde vive."],
          [7, "___ du Berlin?", "Kennst", "¿Conocés Berlín?"],
          [7, "___ du mir helfen?", "Kannst", "¿Me podés ayudar?"],
          [7, "___ du, wie spät es ist?", "Weißt", "¿Sabés qué hora es?"],
          [7, "Anna ___ sehr gut schwimmen.", "kann", "Anna sabe nadar muy bien."],
          [7, "Er ___ hier alle Leute.", "kennt", "Conoce a toda la gente de acá."],
          [7, "Das ___ niemand.", "weiß", "Eso no lo sabe nadie."],
          [7, "Wir ___ das Restaurant gut.", "kennen", "Conocemos bien el restaurante."],
          [7, "Hier ___ wir nicht parken.", "können", "Acá no podemos estacionar."],
          [21, "Ich ___ gestern nicht schlafen.", "konnte", "Ayer no pude dormir."],
          [21, "Ich ___ sie schon als Kind.", "kannte", "La conocía ya de chico."],
          [21, "Niemand ___ die Antwort.", "wusste", "Nadie sabía la respuesta."],
          [21, "Meine Großeltern ___ das ganze Dorf.", "kannten", "Mis abuelos conocían a todo el pueblo."],
          [21, "Früher ___ man hier baden.", "konnte", "Antes uno podía bañarse acá.", 1, "praet"],
          [25, "___ Sie mir bitte helfen?", "Könnten", "¿Me podría ayudar, por favor?", 1, "k2", ["Konnten", "Kannten"]],
          [25, "Wir ___ morgen ins Kino gehen.", "könnten", "Podríamos ir al cine mañana.", 1, "k2", ["konnten", "kannten"]]
        ] },
      { id: "gehengebensehen", week: 9, v: ["gehen", "geben", "sehen"], es: ["ir", "dar", "ver"],
        extra: { gehen: { part: "gegangen" }, geben: { part: "gegeben" }, sehen: { part: "gesehen" } },
        por: "*Geht*, *gibt*, *sieht*; *ging*, *gab*, *sah*: tres verbos cortos con el mismo molde. Dos cambian la vocal con *du* y *er*; *gehen*, no.",
        claves: [
          [9, "*Er geht*, va; *er gibt*, da; *er sieht*, ve. Con **i**, dar; con **ie**, ver."],
          [9, "*Es gibt* es «hay»; *es geht*, «se puede, va bien»."],
          [9, "*Ihr geht*, *ihr gebt*, *ihr seht*: con *ihr* no cambia ninguna vocal."],
          [12, "*Gegangen* (con *sein*), ido; *gegeben*, dado; *gesehen*, visto."],
          [21, "*Ging*, fue; *gab*, dio; *sah*, vio. *Ga**b*** guarda la **b** de *ge**b**en*, y ***s**ah*, la **s** de ***s**ehen*. El que queda, *ging*, es de *gehen*."]
        ],
        items: [
          [9, "Er ___ jeden Tag zu Fuß zur Arbeit.", "geht", "Va todos los días a pie al trabajo."],
          [9, "In der Nähe ___ es einen Supermarkt.", "gibt", "Cerca hay un supermercado.", 1, "pres"],
          [9, "Oma ___ ohne Brille nichts.", "sieht", "La abuela no ve nada sin anteojos."],
          [9, "___ du mir bitte das Salz?", "Gibst", "¿Me das la sal, por favor?"],
          [9, "___ du das rote Haus dort?", "Siehst", "¿Ves la casa roja, allá?"],
          [9, "Wohin ___ du?", "gehst", "¿A dónde vas?"],
          [9, "Ich ___ dir meine Nummer.", "gebe", "Te doy mi número."],
          [9, "Ich ___ heute ins Kino.", "gehe", "Hoy voy al cine."],
          [9, "Von hier ___ ich den Dom.", "sehe", "Desde acá veo la catedral."],
          [9, "Ihr ___ uns den Schlüssel, ja?", "gebt", "Nos dan la llave, ¿no?"],
          [9, "___ ihr heute Abend aus?", "Geht", "¿Salen esta noche?", 0, "pres"],
          [12, "Sie ist schon nach Hause ___.", "gegangen", "Ya se fue a su casa."],
          [12, "Wer hat dir das ___?", "gegeben", "¿Quién te dio eso?"],
          [12, "Hast du den Film schon ___?", "gesehen", "¿Ya viste la película?"],
          [21, "Der König ___ dem Bauern ein Pferd.", "gab", "El rey le dio un caballo al campesino."],
          [21, "Dann ___ sie allein in den Wald.", "ging", "Después fue sola al bosque."],
          [21, "Plötzlich ___ er einen Wolf.", "sah", "De pronto vio un lobo."],
          [21, "Früher ___ es hier ein Kino.", "gab", "Antes había un cine acá.", 1, "praet"],
          [21, "Die Kinder ___ um acht ins Bett.", "gingen", "Los chicos se fueron a la cama a las ocho."],
          [21, "Von oben ___ wir das Meer.", "sahen", "Desde arriba vimos el mar."]
        ] },
      { id: "seinwerdenwollen", week: 23, v: ["sein", "werden", "wollen"], es: ["ser", "volverse", "querer"],
        por: "*War*, *wurde*, *wollte*; *ist*, *wird*, *will*. *Will* parece el futuro del inglés, pero es «quiere». El futuro es *wird*.",
        claves: [
          [23, "*Er will*, quiere; *er wird*, se pone, se vuelve, o «va a» con un infinitivo al final."],
          [23, "*Es ist kalt*, hace frío; *es wird kalt*, se está poniendo frío."],
          [23, "*War*, era o estaba: una foto. *Wurde*, se puso, se volvió: un cambio. *Wollte*, quería."]
        ],
        items: [
          [23, "Es ___ kalt, mach bitte das Fenster zu.", "wird", "Se está poniendo frío, cerrá la ventana, por favor."],
          [23, "Mein Sohn ___ Pilot werden.", "will", "Mi hijo quiere ser piloto."],
          [23, "Das Wasser ___ sehr kalt, brrr!", "ist", "El agua está muy fría, ¡brrr!"],
          [23, "Morgen ___ es regnen.", "wird", "Mañana va a llover.", 1, "pres"],
          [23, "Sie ___ nicht mehr hier wohnen.", "will", "No quiere vivir más acá."],
          [23, "Ich ___ müde, ich gehe ins Bett.", "werde", "Me está dando sueño, me voy a la cama.", 1, "pres"],
          [23, "Gestern ___ ich krank.", "war", "Ayer estaba enfermo."],
          [23, "Als er das hörte, ___ er ganz rot.", "wurde", "Cuando oyó eso, se puso todo colorado."],
          [23, "Ich ___ dich gestern anrufen.", "wollte", "Ayer te quería llamar.", 2, "praet"],
          [23, "Früher ___ das Dorf sehr klein.", "war", "Antes el pueblo era muy chico."],
          [23, "Um sechs ___ es dunkel.", "wurde", "A las seis se hizo de noche."],
          [23, "Als Kind ___ sie Ärztin werden.", "wollte", "De chica quería ser médica.", 2, "praet"],
          [23, "Nach dem Spiel ___ wir alle müde.", "waren", "Después del partido estábamos todos cansados."],
          [23, "Meine Eltern ___ nicht mitkommen.", "wollten", "Mis padres no querían venir con nosotros.", 2, "praet"]
        ] }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
