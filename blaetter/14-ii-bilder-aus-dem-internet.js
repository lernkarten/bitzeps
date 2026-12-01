/*
 * Modul 14-II – Urheberrecht: Bilder aus dem Internet
 *
 * Quelle: Unterrichtsfolie „Lina findet ein lustiges Bild im Internet und stellt es
 * für jedermann sichtbar online.“ (30.11.2026)
 * Bild: Eichhörnchen-Foto von Magnific (statt des Lama-Bilds der Folie, das zu sehr nach KI aussah).
 *
 * ENTWURF: Die Fälle auf Seite 3 sind Vorschläge und
 * müssen von der Lehrkraft fachlich bestätigt werden.
 */
registerBlatt({
  id: "urheberrecht-bilder-aus-dem-internet",
  nummer: "14-II",
  titel: "Urheberrecht – Bilder aus dem Internet",
  beschreibung: "Darf ich ein Bild aus dem Internet einfach weiterverwenden?",

  tipps: [
    "Bilder im Internet gehören der Person, die sie gemacht hat.",
    "Anschauen ist immer erlaubt.",
    "Bevor ich ein fremdes Bild öffentlich zeige, frage ich die Person, der es gehört.",
    "Ich gebe nie ein fremdes Werk als mein eigenes aus."
  ],

  seiten: [

    // 1. Szene aus der Folie
    {
      typ: "info",
      titel: "Das lustige Eichhörnchen",
      text: "Lina findet im Internet ein lustiges Foto. Ein Eichhörnchen mit wilden Haarbüscheln an den Ohren!\nLina muss lachen. Sie will das Bild allen zeigen. Darum stellt sie es online, für alle sichtbar.\nDas Foto hat Lina nicht selbst gemacht. Jemand anderes hat es fotografiert.",
      bild: "bilder/eichhoernchen.jpg",
      bildQuelle: "Designed by Magnific"
    },

    // 2. Kernfrage der Folie
    {
      typ: "multiple-choice", thema: "Bilder aus dem Internet", stufe: 1,
      frage: "Darf Lina das Bild einfach für alle sichtbar online stellen?",
      bild: "bilder/eichhoernchen.jpg",
      bildQuelle: "Designed by Magnific",
      optionen: [
        "Nein. Das Bild gehört der Person, die es gemacht hat.",
        "Ja. Was im Internet steht, darf jeder benutzen.",
        "Ja. Das Bild ist ja lustig."
      ],
      richtig: 0,
      erklaerung: "Auch ein Foto ist ein Werk. Es gehört der Person, die es gemacht hat. Auch wenn es im Internet steht, darf Lina es nicht einfach für alle sichtbar online stellen. Sie muss vorher fragen."
    },

    // 3. Varianten (Entwurf)
    {
      typ: "ja-nein", thema: "Bilder aus dem Internet", stufe: 2,
      frage: "Lina und das Eichhörnchen-Foto: Ist das in Ordnung?",
      antworten: ["In Ordnung", "Nicht in Ordnung"],
      aussagen: [
        { text: "Lina zeigt ihrem Bruder das Bild auf ihrem Tablet.",
          richtig: true,
          erklaerung: "Das ist in Ordnung. Lina zeigt es nur ihrem Bruder und stellt es nicht online." },
        { text: "Lina stellt das Bild für alle sichtbar online, ohne zu fragen.",
          richtig: false,
          erklaerung: "Das Bild gehört nicht Lina. Nur die Person, die es gemacht hat, bestimmt, wer es online zeigen darf." },
        { text: "Lina malt selbst ein Eichhörnchen und stellt ihr eigenes Bild online.",
          richtig: true,
          erklaerung: "Das Bild hat Lina selbst gemalt. Es gehört ihr. Sie darf selbst bestimmen, was damit passiert." },
        { text: "Lina fragt die Person, der das Bild gehört. Die Person sagt: „Ja, das darfst du.“ Dann stellt Lina es online.",
          richtig: true,
          erklaerung: "Genau richtig! Wenn die Person, der das Bild gehört, Ja sagt, darf Lina es zeigen." }
      ]
    },

    // 4. Zum Schluss: Merke
    {
      typ: "info",
      titel: "Merke dir",
      merksatz: { symbol: "🖼️", begriff: "Bilder aus dem Internet", text: "Was im Internet steht, gehört nicht allen.\nErst fragen, dann zeigen." },
      tippsAnzeigen: true
    }
  ]
});
