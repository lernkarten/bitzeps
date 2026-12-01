/*
 * Modul 14-I – Urheberrecht: Was ist ein Werk?
 *
 * Einleitung ins Thema (nach Vorlage der Lehrkraft „Regeln im Netz – Urheberrecht“, 30.11.2026),
 * danach Sortieraufgabe „Werk oder kein Werk?“ und ein kurzes Quiz.
 */
registerBlatt({
  id: "urheberrecht-was-ist-ein-werk",
  nummer: "14-I",
  titel: "Urheberrecht – Was ist ein Werk?",
  beschreibung: "Warum deine Bilder, Texte und Lieder dir gehören",

  tipps: [
    "Was du selbst machst, gehört dir.",
    "Was andere machen, gehört ihnen.",
    "Bilder, Videos, Texte und Lieder sind Werke.",
    "Gib nie das Werk von jemand anderem als dein eigenes aus."
  ],

  seiten: [

    // 1. Einleitung
    {
      typ: "info",
      titel: "Schutz für deine Ideen",
      text: "Stell dir vor: Du malst ein tolles Bild. Plötzlich malt es jemand ab und sagt: „Das habe ich gemacht!“ Er gibt es als sein eigenes Bild aus.\nDamit das nicht passiert, gibt es das Urheberrecht. Es ist wie ein Schutzschild für deine Ideen. Niemand darf dein Werk einfach benutzen.",
      abschnitte: [
        { symbol: "🎨", titel: "Was ist ein Werk?", text: "Ein Bild, ein Video, ein Text oder ein Lied. Solche kreativen Sachen, die du selbst machst, nennt man auch geistiges Eigentum.", farbe: "blau" },
        { symbol: "🛡️", titel: "Urheberrecht", text: "Wer etwas erschafft, ist der Urheber oder die Urheberin. Das Urheberrecht sagt: Nur du bestimmst, was mit deinem Werk passiert.", farbe: "gruen" }
      ],
      merksatz: { symbol: "💡", begriff: "Urheberrecht", text: "Was du selbst machst, gehört dir.\nWas andere machen, gehört ihnen." }
    },

    // 2. Sortieren: Werk oder kein Werk? Paare aus Natur und Werk.
    // Bewusst weggelassen (nicht eindeutig): Idee im Kopf, Lego nach Anleitung, abgemaltes Bild, Rezept.
    {
      typ: "zuordnen", thema: "Urheberrecht: Was ist ein Werk?", stufe: 1, stil: "gruen-rot",
      anweisung: "Ist das ein Werk? Zieh jede Karte in das passende Feld.",
      gruppen: ["Ein Werk", "Kein Werk"],
      karten: [
        { text: "Ein Sonnenuntergang", gruppe: 1,
          hinweis: "Den Sonnenuntergang hat kein Mensch gemacht. Er ist einfach da." },
        { text: "Ein Foto vom Sonnenuntergang", gruppe: 0,
          hinweis: "Das Foto hat ein Mensch gemacht. Er hat den Moment ausgesucht und abgedrückt." },
        { text: "Ein Eichhörnchen im Park", gruppe: 1,
          hinweis: "Ein Tier hat kein Mensch gestaltet. Es ist kein Werk." },
        { text: "Ein Bild, auf das jemand ein Eichhörnchen gemalt hat", gruppe: 0,
          hinweis: "Das Bild hat ein Mensch gemalt. Darum ist es ein Werk." },
        { text: "Vögel, die zwitschern", gruppe: 1,
          hinweis: "Das Zwitschern kommt aus der Natur. Kein Mensch hat es sich ausgedacht." },
        { text: "Ein Lied, das sich jemand ausgedacht hat", gruppe: 0,
          hinweis: "Ein Mensch hat sich das Lied ausgedacht. Darum ist es ein Werk." },
        { text: "Ein Stein am Strand", gruppe: 1,
          hinweis: "Den Stein hat kein Mensch gemacht. Er ist kein Werk." },
        { text: "Eine Figur, die jemand aus Ton geformt hat", gruppe: 0,
          hinweis: "Die Figur hat ein Mensch geformt. Darum ist sie ein Werk." },
        { text: "Eine Geschichte, die du schreibst", gruppe: 0,
          hinweis: "Die Geschichte hast du dir ausgedacht. Sie ist dein Werk." },
        { text: "Ein Video, das du drehst", gruppe: 0,
          hinweis: "Das Video hast du gemacht. Es ist dein Werk." }
      ],
      erklaerung: "Ein Werk hat ein Mensch gemacht. Er hat sich etwas ausgedacht und es gestaltet. Was einfach so in der Natur da ist, ist kein Werk."
    },

    // 3. Kurzes Quiz zum Abschluss
    {
      typ: "quiz", thema: "Urheberrecht: Was ist ein Werk?", stufe: 1,
      titel: "Hast du es verstanden?",
      aufgaben: [
        { typ: "wahr-falsch",
          aussage: "Wenn ich ein Bild von jemand anderem abmale, darf ich sagen: „Das habe ich mir ausgedacht.“",
          richtig: false,
          erklaerung: "Die Idee ist von jemand anderem. Gib das Werk von anderen nie als dein eigenes aus." },
        { typ: "multiple-choice",
          frage: "Was ist das Urheberrecht?",
          optionen: [
            "Ein Schutz für Bilder, Texte, Videos und Lieder",
            "Eine Regel, dass man im Internet alles benutzen darf",
            "Ein Spiel, bei dem man Bilder abmalt"
          ],
          richtig: 0,
          erklaerung: "Das Urheberrecht schützt Werke. Wer etwas erschafft, bestimmt, was damit passiert." }
      ]
    }
  ]
});
