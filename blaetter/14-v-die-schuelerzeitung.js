/*
 * Modul 14-V – Urheberrecht: Die Schülerzeitung (Lizenzen)
 *
 * Text der Info-Seite „Was ist eine Lizenz?“ nach Vorlage der Lehrkraft (01.12.2026).
 * Geschichte: Noah fotografiert beim Schulfest das Kuchenbuffet, Mia will das Foto für die
 * Schülerzeitung. Bewusst ein Foto OHNE Menschen, damit es nicht um das Recht am eigenen
 * Bild (Modul 12) geht.
 * Zweiter Teil: andere Lizenz im Internet (Rollschuh-Foto: nur unter 18, kein Geld verdienen).
 *
 * Bild: Kuchenbuffet von Magnific (steht in der Geschichte für Noahs Foto).
 */
registerBlatt({
  id: "urheberrecht-die-schuelerzeitung",
  nummer: "14-V",
  titel: "Urheberrecht – Die Schülerzeitung",
  beschreibung: "Was eine Lizenz ist und wie man sie richtig benutzt",

  tipps: [
    "Eine Lizenz ist eine Erlaubnis vom Urheber.",
    "Der Urheber bestimmt, wer sein Werk benutzen darf und wie.",
    "Halte dich genau an die Lizenz. Steht da „Name dazuschreiben“, schreibst du den Namen dazu.",
    "Die Lizenz gilt nur für das, was der Urheber erlaubt hat."
  ],

  seiten: [

    // 1. Was ist eine Lizenz? (Text der Lehrkraft)
    {
      typ: "info",
      titel: "Was ist eine Lizenz?",
      text: "Manchmal erlaubt der Urheber, dass andere sein Werk benutzen. Er bestimmt dabei, wer es benutzen darf und wie es benutzt werden darf. Diese Erlaubnis heißt Lizenz.",
      merksatz: { symbol: "📜", begriff: "Lizenz", text: "Eine Lizenz ist eine Erlaubnis vom Urheber." },
      abschnitte: [
        { symbol: "✍️", titel: "Beispiel 1", text: "Eine Fotografin sagt: „Jeder darf meine Fotos benutzen. Aber mein Name muss dabeistehen.“", farbe: "blau" },
        { symbol: "💰", titel: "Beispiel 2", text: "Ein Fotograf sagt: „Jeder darf meine Fotos benutzen. Aber niemand darf damit Geld verdienen.“", farbe: "gruen" },
        { symbol: "🏫", titel: "Beispiel 3", text: "Eine Zeichnerin sagt: „Schulen dürfen meine Bilder im Unterricht benutzen.“", farbe: "gelb" }
      ]
    },

    // 2. Szene
    {
      typ: "info",
      titel: "Das Schulfest",
      text: "Beim Schulfest gibt es ein großes Kuchenbuffet. Noah fotografiert es. Das Foto ist richtig schön geworden!\nMia schreibt für die Schülerzeitung einen Bericht über das Schulfest. Sie fragt Noah, ob sie sein Foto benutzen darf.\nNoah sagt: „Ja, die Schülerzeitung darf mein Foto benutzen. Aber mein Name muss drunterstehen.“",
      bild: "bilder/kuchenbuffet.jpg",
      bildQuelle: "Designed by Magnific"
    },

    // 3. Was ist das?
    {
      typ: "multiple-choice", thema: "Urheberrecht: Lizenzen", stufe: 1,
      frage: "Noah sagt: „Die Schülerzeitung darf mein Foto benutzen. Aber mein Name muss drunterstehen.“ Was ist das?",
      bild: "bilder/kuchenbuffet.jpg",
      bildQuelle: "Designed by Magnific",
      optionen: [
        "Eine Lizenz: eine Erlaubnis mit einer Bedingung",
        "Ein Verbot: Niemand darf das Foto benutzen",
        "Egal: Das Foto ist ja vom Schulfest, da darf es jeder benutzen"
      ],
      richtig: 0,
      erklaerung: "Noah hat das Foto gemacht. Er ist der Urheber. Er erlaubt der Schülerzeitung, das Foto zu benutzen. Seine Bedingung: Sein Name muss dabeistehen. So eine Erlaubnis heißt Lizenz."
    },

    // 4. Wer und wie?
    {
      typ: "ja-nein", thema: "Urheberrecht: Lizenzen", stufe: 2,
      frage: "Noahs Foto vom Kuchenbuffet: Ist das in Ordnung?",
      antworten: ["In Ordnung", "Nicht in Ordnung"],
      aussagen: [
        { text: "Das Foto ist in der Schülerzeitung. Darunter steht: „Foto: Noah“.",
          richtig: true,
          erklaerung: "Genau so hat Noah es erlaubt. Sein Name steht dabei." },
        { text: "Das Foto ist in der Schülerzeitung, aber ohne Noahs Namen.",
          richtig: false,
          erklaerung: "Noah hat eine Bedingung gestellt: Sein Name muss dabeistehen. Ohne Namen gilt die Erlaubnis nicht." },
        { text: "Die Schule stellt das Foto auf ihre Internetseite. Dort kann es jeder sehen.",
          richtig: false,
          erklaerung: "Noah hat das Foto nur für die Schülerzeitung erlaubt. Für die Internetseite muss die Schule ihn erst fragen." },
        { text: "Mia stellt das Foto auch auf ihren eigenen Social-Media-Kanal.",
          richtig: false,
          erklaerung: "Noah hat das Foto nur für die Schülerzeitung erlaubt. Für Mias Kanal muss sie ihn extra fragen." }
      ]
    },

    // 5. Andere Lizenz im Internet: nur unter 18 Jahren, nicht zum Geldverdienen.
    // „Geld verdienen“ bewusst mit „etwas verkaufen“ erklärt, damit der Kleinanzeigen-Fall eindeutig ist.
    // Kleinanzeigen nur mit Mama, weil man dort erwachsen sein muss.
    {
      typ: "info",
      titel: "Ein Foto aus dem Internet",
      text: "Lina findet im Internet ein tolles Foto von Rollschuhen. Darunter hat der Fotograf eine Lizenz geschrieben. Da steht:",
      bild: "bilder/rollschuhe.jpg",
      bildQuelle: "Designed by Magnific",
      kasten: "Kinder und Jugendliche unter 18 Jahren dürfen dieses Foto frei benutzen.\nAber niemand darf damit Geld verdienen. Zum Beispiel, um etwas zu verkaufen."
    },

    {
      typ: "ja-nein", thema: "Urheberrecht: Lizenzen", stufe: 2,
      frage: "Das Rollschuh-Foto: Ist das in Ordnung?",
      bild: "bilder/rollschuhe.jpg",
      bildQuelle: "Designed by Magnific",
      antworten: ["In Ordnung", "Nicht in Ordnung"],
      aussagen: [
        { text: "Lina klebt das Foto auf ihr Plakat für das Referat „Mein Lieblingssport“.",
          richtig: true,
          erklaerung: "Lina ist noch keine 18 und verdient damit kein Geld. Das erlaubt die Lizenz." },
        { text: "Lina will ihre alten Rollschuhe verkaufen. Mama hilft ihr bei einer Anzeige bei Kleinanzeigen. Lina nimmt dafür das Foto.",
          richtig: false,
          erklaerung: "Mit der Anzeige will Lina etwas verkaufen und Geld verdienen. Das erlaubt die Lizenz nicht. Für die Anzeige macht sie besser selbst ein Foto von ihren Rollschuhen." },
        { text: "Lina druckt das Foto auf eine Geburtstagskarte für ihre Freundin.",
          richtig: true,
          erklaerung: "Lina ist noch keine 18 und verdient damit kein Geld. Das erlaubt die Lizenz." },
        { text: "Linas Mama nimmt das Foto für eine Einladung zum Sportfest im Verein.",
          richtig: false,
          erklaerung: "Die Lizenz gilt nur für Kinder und Jugendliche unter 18 Jahren. Linas Mama ist erwachsen. Sie muss den Fotografen fragen." },
        { text: "Ein Sportgeschäft nimmt das Foto für seine Werbung.",
          richtig: false,
          erklaerung: "Mit Werbung will das Geschäft Geld verdienen. Das erlaubt die Lizenz nicht." }
      ]
    },

    // 6. Merke
    {
      typ: "info",
      titel: "Merke dir",
      merksatz: { symbol: "📜", begriff: "Lizenz", text: "Mit einer Lizenz darfst du ein Werk benutzen.\nAber nur so, wie der Urheber es erlaubt." },
      tippsAnzeigen: true
    }
  ]
});
