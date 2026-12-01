/*
 * Modul 14-III – Urheberrecht: Das Kunstbild
 *
 * Eigene Geschichte (Absprache Lehrkraft 01.12.2026): Paul stellt Linas Kunstbild in den
 * Klassenchat. Er meint es nett und lügt nicht – es geht nur um die Frage „Wer bestimmt
 * über das Bild?“, nicht um Lüge oder Gemeinheit (sonst wird es Cybermobbing-Thema).
 * Formulierung bewusst „Nur, wenn Lina Ja sagt“ statt „verboten“: Ob schon das Posten in
 * einen Klassenchat rechtlich eine Verletzung ist, ist nicht eindeutig.
 *
 * Bild: Wasserfarben-Bild von Magnific (steht für Linas Kunstbild).
 */
registerBlatt({
  id: "urheberrecht-das-kunstbild",
  nummer: "14-III",
  titel: "Urheberrecht – Das Kunstbild",
  beschreibung: "Paul findet Linas Bild toll. Darf er es einfach zeigen?",

  tipps: [
    "Was du malst, gehört dir. Du bestimmst, wer es sehen darf.",
    "Bevor ich das Werk von jemand anderem zeige, frage ich.",
    "Sagt die Person Nein, gilt das. Auch wenn ich es nett meine."
  ],

  seiten: [

    // 1. Szene
    {
      typ: "info",
      titel: "Linas Kunstbild",
      text: "Im Kunstunterricht malt Lina mit Wasserfarben. Sie gibt sich viel Mühe. Am Ende ist sie richtig stolz auf ihr Bild.\nPaul sitzt neben Lina. Er findet das Bild super. Er macht mit seinem Handy ein Foto davon.",
      bild: "bilder/wasserfarben-bild.jpg",
      bildQuelle: "Designed by Magnific"
    },

    // 2. Kernfrage mit Chat
    {
      typ: "multiple-choice", thema: "Urheberrecht: Eigene Werke", stufe: 1,
      frage: "Am Nachmittag stellt Paul das Foto in den Klassenchat. Lina hat er nicht gefragt. Durfte Paul das?",
      chat: {
        titel: "Klassenchat 4b",
        rechts: "Lina",
        nachrichten: [
          { von: "Paul", text: "📷 Foto" },
          { von: "Paul", text: "Schaut mal, wie toll Lina malen kann! 🎨" },
          { von: "Mia", text: "Wow, voll schön! 😍" },
          { von: "Noah", text: "Cool 👍" },
          { von: "Lina", text: "Hey, das ist mein Bild! Warum hast du mich nicht gefragt? 😕" }
        ]
      },
      optionen: [
        "Nein. Er hätte Lina vorher fragen müssen.",
        "Ja. Er meint es ja nett.",
        "Ja. Im Klassenchat kennen sich doch alle."
      ],
      richtig: 0,
      erklaerung: "Das Bild hat Lina gemalt. Es ist ihr Werk. Darum bestimmt Lina, wer es sehen darf. Paul meint es nett, aber er hätte Lina vorher fragen müssen."
    },

    // 3. Varianten
    {
      typ: "ja-nein", thema: "Urheberrecht: Eigene Werke", stufe: 2,
      frage: "Paul und Linas Bild: Ist das in Ordnung?",
      antworten: ["In Ordnung", "Nicht in Ordnung"],
      aussagen: [
        { text: "Paul findet das Bild toll und sagt es Lina.",
          richtig: true,
          erklaerung: "Das ist in Ordnung. Lina freut sich bestimmt darüber." },
        { text: "Paul fotografiert das Bild und stellt es in den Klassenchat, ohne Lina zu fragen.",
          richtig: false,
          erklaerung: "Das Bild gehört Lina. Sie bestimmt, wer es sehen darf. Paul muss sie vorher fragen." },
        { text: "Paul fragt Lina vorher. Sie sagt: „Ja, klar!“ Dann stellt er das Foto in den Klassenchat.",
          richtig: true,
          erklaerung: "Genau richtig! Lina hat Ja gesagt. Dann darf Paul das Bild zeigen." },
        { text: "Lina sagt Nein. Paul stellt das Foto trotzdem in den Klassenchat. Er meint es ja nur nett.",
          richtig: false,
          erklaerung: "Lina hat Nein gesagt. Das gilt, auch wenn Paul es nett meint." },
        { text: "Lina stellt ein Foto von ihrem Bild selbst in den Klassenchat.",
          richtig: true,
          erklaerung: "Das ist Linas eigenes Werk. Sie darf selbst bestimmen, wer es sehen darf." }
      ]
    },

    // 4. Merke
    {
      typ: "info",
      titel: "Merke dir",
      merksatz: { symbol: "🎨", begriff: "Dein Werk", text: "Was du malst, gehört dir.\nDu bestimmst, wer es sehen darf." },
      tippsAnzeigen: true
    }
  ]
});
