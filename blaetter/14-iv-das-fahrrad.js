/*
 * Modul 14-IV – Urheberrecht: Das Fahrrad
 *
 * Eigene Geschichte (Absprache Lehrkraft 01.12.2026): Eva (Linas große Schwester, erwachsen,
 * weil man bei Kleinanzeigen volljährig sein muss) nimmt aus Bequemlichkeit ein Foto aus
 * einem Online-Shop für ihre Anzeige.
 * Bewusst das GLEICHE Fahrrad (Modell, Farbe): Es soll nicht um Täuschung des Käufers gehen,
 * sondern nur um die Frage „Wem gehört das Foto?“.
 * Seite „Das kann teuer werden“ (Abmahnung) bewusst weggelassen.
 */
registerBlatt({
  id: "urheberrecht-das-fahrrad",
  nummer: "14-IV",
  titel: "Urheberrecht – Das Fahrrad",
  beschreibung: "Eva verkauft ihr Fahrrad. Darf sie dafür ein Foto aus dem Internet nehmen?",

  tipps: [
    "Fotos im Internet gehören der Person, die sie gemacht hat.",
    "Auch wenn auf dem Foto das gleiche Fahrrad ist wie deins: Das Foto gehört dir nicht.",
    "Ein eigenes Foto ist schnell gemacht.",
    "Willst du ein fremdes Foto benutzen, frag vorher."
  ],

  seiten: [

    // 1. Szene
    {
      typ: "info",
      titel: "Eva verkauft ihr Fahrrad",
      text: "Eva ist Linas große Schwester. Sie ist schon erwachsen.\nEva hat ein neues Fahrrad. Ihr altes will sie im Internet verkaufen, über Kleinanzeigen. Dafür braucht sie ein Foto von dem Fahrrad.\nAber das alte Fahrrad steht im Keller. Eva hat keine Lust, es hochzutragen.\nIm Internet findet sie bei einem Fahrrad-Laden genau ihr Fahrrad. Gleiches Modell, gleiche Farbe. Das Foto sieht sogar viel schöner aus!"
    },

    // 2. Kernfrage
    {
      typ: "multiple-choice", thema: "Urheberrecht: Fotos aus dem Internet", stufe: 1,
      frage: "Darf Eva das Foto aus dem Fahrrad-Laden für ihre Anzeige nehmen?",
      optionen: [
        "Nein. Das Foto gehört der Person, die es gemacht hat.",
        "Ja. Auf dem Foto ist ja genau dasselbe Fahrrad.",
        "Ja. Das Foto steht doch für alle sichtbar im Internet."
      ],
      richtig: 0,
      erklaerung: "Das Fahrrad auf dem Foto sieht genauso aus wie Evas Fahrrad. Aber das Foto hat jemand anderes gemacht. Es gehört nicht Eva. Darum darf sie es nicht einfach für ihre Anzeige nehmen."
    },

    // 3. Was kann Eva stattdessen tun?
    {
      typ: "ja-nein", thema: "Urheberrecht: Fotos aus dem Internet", stufe: 2,
      frage: "Eva braucht ein Foto für ihre Anzeige. Ist das in Ordnung?",
      antworten: ["In Ordnung", "Nicht in Ordnung"],
      aussagen: [
        { text: "Eva trägt das Fahrrad hoch und macht selbst ein Foto.",
          richtig: true,
          erklaerung: "Genau! Das Foto hat Eva selbst gemacht. Es gehört ihr. Sie darf es für ihre Anzeige nehmen." },
        { text: "Eva nimmt das Foto aus dem Fahrrad-Laden, ohne zu fragen.",
          richtig: false,
          erklaerung: "Das Foto gehört nicht Eva. Sie darf es nicht einfach nehmen." },
        { text: "Eva nimmt das Foto aus der Anzeige von jemand anderem, der das gleiche Fahrrad verkauft.",
          richtig: false,
          erklaerung: "Auch dieses Foto gehört nicht Eva. Es gehört der Person, die es gemacht hat." },
        { text: "Lina macht ein Foto von Evas Fahrrad. Eva fragt Lina, ob sie das Foto nehmen darf. Lina sagt Ja.",
          richtig: true,
          erklaerung: "Das Foto hat Lina gemacht. Lina hat Ja gesagt. Dann darf Eva es benutzen." },
        { text: "Eva schreibt dem Fahrrad-Laden, ob sie das Foto benutzen darf. Der Laden sagt Ja.",
          richtig: true,
          erklaerung: "Wenn der Laden Ja sagt, darf Eva das Foto benutzen. Fragen lohnt sich!" }
      ]
    },

    // 4. Merke
    {
      typ: "info",
      titel: "Merke dir",
      merksatz: { symbol: "📷", begriff: "Fotos aus dem Internet", text: "Ein eigenes Foto ist schnell gemacht.\nUnd es gehört dir!" },
      tippsAnzeigen: true
    }
  ]
});
