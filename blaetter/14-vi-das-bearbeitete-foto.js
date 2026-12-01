/*
 * Modul 14-VI – Urheberrecht: Das bearbeitete Foto
 *
 * Absprache Lehrkraft 01.12.2026: Botschaft ist NICHT „Man darf nichts verändern“
 * (für sich allein darf man das; Memes/Parodien sind rechtlich eine Grauzone),
 * sondern „Wenn du ein fremdes Bild veränderst, wird es nicht deins.“
 *
 * Bilder: Leuchtturm von Magnific. Die Comic-Version (leuchtturm-bearbeitet.jpg) haben wir
 * selbst mit einem Filter erstellt; die Magnific-Lizenz erlaubt Veränderungen.
 */
registerBlatt({
  id: "urheberrecht-das-bearbeitete-foto",
  nummer: "14-VI",
  titel: "Urheberrecht – Das bearbeitete Foto",
  beschreibung: "Lina verändert ein Foto aus dem Internet. Gehört es jetzt ihr?",

  tipps: [
    "Wenn du ein fremdes Bild veränderst, wird es nicht deins.",
    "Für dich allein darfst du ein Bild ausprobieren und verändern.",
    "Willst du das veränderte Bild zeigen, brauchst du eine Erlaubnis.",
    "Erlaubt eine Lizenz das Verändern, halte dich an ihre Bedingungen."
  ],

  seiten: [

    // 1. Das Original
    {
      typ: "info",
      titel: "Das Leuchtturm-Foto",
      text: "Lina findet im Internet ein wunderschönes Foto von einem Leuchtturm im Sonnenuntergang. Ein Fotograf hat es gemacht.",
      bild: "bilder/leuchtturm.jpg",
      bildQuelle: "Designed by Magnific"
    },

    // 2. Linas Version
    {
      typ: "info",
      titel: "Lina bearbeitet das Foto",
      text: "Lina lädt das Foto herunter. Mit einer App macht sie daraus ein Comic-Bild. Jetzt sieht es ganz anders aus!\nLina denkt: „Das ist jetzt mein Bild. Das stelle ich online!“",
      bild: "bilder/leuchtturm-bearbeitet.jpg",
      bildQuelle: "Designed by Magnific"
    },

    // 3. Kernfrage
    {
      typ: "multiple-choice", thema: "Urheberrecht: Bilder verändern", stufe: 1,
      frage: "Lina denkt: „Das ist jetzt mein Bild.“ Hat sie recht?",
      bild: "bilder/leuchtturm-bearbeitet.jpg",
      bildQuelle: "Designed by Magnific",
      optionen: [
        "Nein. Auch das veränderte Bild ist noch das Foto des Fotografen.",
        "Ja. Das Bild sieht ja ganz anders aus.",
        "Ja. Lina hat sich mit der App viel Mühe gegeben."
      ],
      richtig: 0,
      erklaerung: "Der Leuchtturm, der Himmel, das Meer: Das alles hat der Fotograf fotografiert. Lina hat nur einen Filter darübergelegt. Darum ist es immer noch sein Foto. Lina darf es nicht einfach online stellen."
    },

    // 4. Fälle
    {
      typ: "ja-nein", thema: "Urheberrecht: Bilder verändern", stufe: 2,
      frage: "Das Leuchtturm-Foto: Ist das in Ordnung?",
      antworten: ["In Ordnung", "Nicht in Ordnung"],
      aussagen: [
        { text: "Lina macht aus dem Foto ein Comic-Bild und behält es nur auf ihrem Tablet.",
          richtig: true,
          erklaerung: "Für sich allein darf Lina ausprobieren und verändern. Sie zeigt es ja niemandem." },
        { text: "Lina stellt ihr Comic-Bild für alle sichtbar online.",
          richtig: false,
          erklaerung: "Auch das Comic-Bild ist noch das Foto des Fotografen. Lina muss ihn vorher fragen." },
        { text: "Unter dem Foto steht: „Jeder darf das Foto verändern und benutzen, wenn mein Name dabeisteht.“ Lina stellt ihr Comic-Bild online und schreibt den Namen des Fotografen dazu.",
          richtig: true,
          erklaerung: "Der Fotograf erlaubt das mit einer Lizenz. Lina hält sich an die Bedingung. Das ist in Ordnung." },
        { text: "Unter dem Foto steht: „Jeder darf das Foto verändern und benutzen, wenn mein Name dabeisteht.“ Lina stellt ihr Comic-Bild online, aber ohne seinen Namen.",
          richtig: false,
          erklaerung: "Die Lizenz gilt nur, wenn der Name dabeisteht. Ohne Namen darf Lina das Bild nicht zeigen." },
        { text: "Lina fotografiert im Urlaub selbst einen Leuchtturm. Mit der App macht sie ein Comic-Bild daraus und stellt es online.",
          richtig: true,
          erklaerung: "Das Foto hat Lina selbst gemacht. Es gehört ihr. Sie darf es verändern und zeigen, wie sie will." }
      ]
    },

    // 5. Merke
    {
      typ: "info",
      titel: "Merke dir",
      merksatz: { symbol: "🎨", begriff: "Bilder verändern", text: "Wenn du ein fremdes Bild veränderst,\nwird es nicht deins." },
      tippsAnzeigen: true
    }
  ]
});
