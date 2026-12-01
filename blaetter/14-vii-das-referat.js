/*
 * Modul 14-VII – Urheberrecht: Das Referat (Unterrichtsschranke, Quellen angeben)
 *
 * Absprache Lehrkraft 01.12.2026:
 * - Im Unterricht dürfen fremde Bilder gezeigt werden (§ 60a UrhG), nur in der Klasse, mit Quelle (§ 63 UrhG).
 * - Kernbotschaft: Eine Quellenangabe ist KEINE Erlaubnis, das Bild zu veröffentlichen.
 * - Als gute Quellenangabe gelten: Website, Website mit Abrufdatum, vollständiger Link (am genauesten).
 *   Name des Fotografen und Abrufdatum sind für Klasse 4 bewusst kein Muss.
 * - Bewusst weggelassen (nicht eindeutig): Plakat im Schulflur, Präsentation an kranken Mitschüler schicken.
 *
 * Bild: Pferd von Magnific (Quellenangaben nach Folie der Lehrkraft).
 */
(function () {
  var LINK = "https://www.magnific.com/de/fotos-kostenlos/schoenes-braunes-pferd-nahaufnahme-der-schnauze-suesser-look-maehne-hintergrund-des-lauffeldes-corral-baeume-pferde-sind-wunderbare-tiere_27212528.htm";

  registerBlatt({
    id: "urheberrecht-das-referat",
    nummer: "14-VII",
    titel: "Urheberrecht – Das Referat",
    beschreibung: "Fremde Bilder im Unterricht: richtig zeigen und Quellen angeben",

    tipps: [
      "Im Unterricht darfst du fremde Bilder zeigen, zum Beispiel in einem Referat.",
      "Das gilt nur in der Klasse. Ins Internet darf das Bild nicht.",
      "Du musst immer die Quelle angeben: Woher hast du das Bild?",
      "„Google“ oder der Name der Datei sind keine Quelle.",
      "Eine Quellenangabe ist keine Erlaubnis."
    ],

    seiten: [

      // 1. Die Ausnahme für die Schule
      {
        typ: "info",
        titel: "Eine Ausnahme für die Schule",
        text: "Du weißt schon: Fremde Bilder darfst du nur mit Erlaubnis benutzen.\nFür die Schule gibt es aber eine Ausnahme. Im Unterricht darfst du fremde Bilder, Texte und Videos zeigen. Zum Beispiel in einem Referat oder auf einem Plakat.",
        abschnitte: [
          { symbol: "🏫", titel: "Nur in der Klasse", text: "Das Bild darf nur im Unterricht gezeigt werden. Ins Internet darf es nicht.", farbe: "blau" },
          { symbol: "🔎", titel: "Mit Quellenangabe", text: "Du musst dazuschreiben, woher das Bild kommt. Das nennt man Quellenangabe.", farbe: "gruen" }
        ]
      },

      // 2. Szene
      {
        typ: "info",
        titel: "Tims Referat",
        text: "Tim macht ein Referat über Pferde. Im Internet findet er ein schönes Foto von einem Pferd. Das Foto nimmt er für sein Referat.\nJetzt muss er noch die Quelle dazuschreiben. Aber wie?",
        bild: "bilder/pferd.jpg",
        bildQuelle: "Designed by Magnific"
      },

      // 3. Gute und schlechte Quellenangaben (nach Folie der Lehrkraft)
      {
        typ: "zuordnen", thema: "Urheberrecht: Quellen angeben", stufe: 2, stil: "gruen-rot",
        anweisung: "Tim hat das Foto auf der Seite magnific.com gefunden. Welche Quellenangabe ist gut? Zieh jede Karte in das passende Feld.",
        bild: "bilder/pferd.jpg",
        bildQuelle: "Designed by Magnific",
        gruppen: ["Gute Quellenangabe", "Keine gute Quellenangabe"],
        karten: [
          { text: "Quelle: magnific.com", gruppe: 0,
            hinweis: "Hier steht, auf welcher Seite Tim das Foto gefunden hat. Das ist in Ordnung." },
          { text: "Quelle: magnific.com (zuletzt abgerufen am 10.05.2026)", gruppe: 0,
            hinweis: "Hier steht die Seite und sogar der Tag, an dem Tim das Foto gefunden hat. Das ist gut." },
          { text: "Quelle: " + LINK, gruppe: 0,
            hinweis: "Mit dem genauen Link findet man genau dieses Foto wieder. Das ist sehr gut." },
          { text: "Quelle: Google", gruppe: 1,
            hinweis: "Google hat das Foto nur gefunden. Gemacht hat es jemand anderes, und es steht auf einer anderen Seite." },
          { text: "Quelle: pferd_1121.jpg", gruppe: 1,
            hinweis: "Das ist nur der Name der Datei. Daran sieht niemand, woher das Foto kommt." },
          { text: "Keine Quellenangabe", gruppe: 1,
            hinweis: "Die Quelle muss immer dabeistehen." }
        ],
        erklaerung: "Eine gute Quellenangabe sagt, wo das Foto herkommt. Also die Seite im Internet, auf der es steht. Google und der Name der Datei sagen das nicht."
      },

      // 4. Welche ist am genauesten?
      {
        typ: "multiple-choice", thema: "Urheberrecht: Quellen angeben", stufe: 2,
        frage: "Alle drei Quellenangaben sind in Ordnung. Welche ist am genauesten?",
        optionen: [
          "Quelle: " + LINK,
          "Quelle: magnific.com (zuletzt abgerufen am 10.05.2026)",
          "Quelle: magnific.com"
        ],
        richtig: 0,
        erklaerung: "„magnific.com“ allein ist in Ordnung. Mit dem Datum ist es besser, denn Bilder verschwinden manchmal wieder aus dem Internet. Am genauesten ist der vollständige Link: Damit findet jeder genau dieses Foto wieder."
      },

      // 5. Kernfrage: Quellenangabe ist keine Erlaubnis
      {
        typ: "multiple-choice", thema: "Urheberrecht: Quellen angeben", stufe: 2,
        frage: "Tims Referat ist super! Seine Lehrerin möchte es auf die Internetseite der Schule stellen. Die Quelle steht ja dabei. Darf sie das?",
        optionen: [
          "Nein. Eine Quellenangabe ist keine Erlaubnis.",
          "Ja. Die Quelle steht ja dabei.",
          "Ja. Das Referat war ja für die Schule."
        ],
        richtig: 0,
        erklaerung: "Im Unterricht darf Tim das Foto zeigen. Aber die Internetseite der Schule kann jeder sehen. Das ist kein Unterricht mehr. Dafür braucht man die Erlaubnis des Fotografen. Auch wenn die Quelle dabeisteht."
      },

      // 6. Fälle
      {
        typ: "ja-nein", thema: "Urheberrecht: Quellen angeben", stufe: 2,
        frage: "Tims Referat mit dem Pferde-Foto: Ist das in Ordnung?",
        antworten: ["In Ordnung", "Nicht in Ordnung"],
        aussagen: [
          { text: "Tim zeigt sein Referat in der Klasse. Die Quelle steht dabei.",
            richtig: true,
            erklaerung: "Genau so ist es richtig: im Unterricht und mit Quellenangabe." },
          { text: "Tim zeigt sein Referat in der Klasse. Eine Quelle steht nicht dabei.",
            richtig: false,
            erklaerung: "Im Unterricht darf Tim das Foto zeigen. Aber die Quelle muss dabeistehen." },
          { text: "Tim stellt sein Referat auf seinen eigenen Kanal im Internet. Die Quelle steht dabei.",
            richtig: false,
            erklaerung: "Im Internet kann es jeder sehen. Das ist kein Unterricht. Die Quellenangabe ist keine Erlaubnis." },
          { text: "Die Lehrerin stellt Tims Referat auf die Internetseite der Schule. Die Quelle steht dabei.",
            richtig: false,
            erklaerung: "Auch die Internetseite der Schule kann jeder sehen. Dafür braucht die Schule die Erlaubnis des Fotografen." },
          { text: "Tim fotografiert selbst ein Pferd im Reitstall und nimmt nur sein eigenes Foto. Die Lehrerin fragt Tim, und er sagt Ja. Dann stellt sie das Referat auf die Internetseite der Schule.",
            richtig: true,
            erklaerung: "Das Foto hat Tim selbst gemacht. Es gehört ihm. Er hat Ja gesagt. Dann ist das in Ordnung." }
        ]
      },

      // 7. Merke
      {
        typ: "info",
        titel: "Merke dir",
        merksatz: { symbol: "🔎", begriff: "Quellenangabe", text: "Eine Quellenangabe ist keine Erlaubnis." },
        textDanach: "Im Unterricht darfst du fremde Bilder zeigen, wenn die Quelle dabeisteht. Aber nur in der Klasse.",
        tippsAnzeigen: true
      }
    ]
  });
})();
