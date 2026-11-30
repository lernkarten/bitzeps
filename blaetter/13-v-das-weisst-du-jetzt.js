/*
 * Modul 13-V – Cybermobbing: Das weißt du jetzt (Abschluss des Moduls)
 *
 * Alles noch einmal allgemein, ohne Chat: kurze neue Fälle statt Wiederholung der Geschichten.
 * Themen: Formen erkennen, sich selbst schützen, als Zuschauer eingreifen (Schweigen hilft der
 * Person, die gemein ist), Regeln („Nur Spaß“, Smiley, nicht schuld, früh Hilfe holen).
 * Abschluss: die drei wichtigsten Botschaften.
 *
 * TODO Lehrkraft prüfen: Fälle zu den Formen, Abschlussbotschaften. „Melden“ bewusst weggelassen (wie 13-II/III).
 */
registerBlatt({
  id: "cybermobbing-das-weisst-du-jetzt",
  nummer: "13-V",
  titel: "Cybermobbing – Das weißt du jetzt",
  beschreibung: "Alles zum Thema Cybermobbing noch einmal zum Üben",

  tipps: [
    "Du bist nicht schuld.",
    "Sag klar: „Hör auf, das geht nicht!“ Beleidige nicht zurück.",
    "Bleib nicht still, wenn du Cybermobbing mitbekommst. Wer schweigt, hilft der Person, die gemein ist.",
    "Hol dir Hilfe, gern schon ganz am Anfang."
  ],

  seiten: [

    // 1. Einleitung
    {
      typ: "info",
      titel: "Das weißt du jetzt",
      text: "Du hast viel über Cybermobbing gelernt. Jetzt kannst du zeigen, was du weißt. Dieses Mal gibt es keinen Chat, nur kurze Fälle."
    },

    // 2. Formen erkennen
    {
      typ: "zuordnen", thema: "Cybermobbing erkennen", stufe: 2,
      anweisung: "Welche Form von Cybermobbing ist das? Sortiere.",
      gruppen: ["Schikane", "Verleumdung", "Bloßstellen", "Ausschluss"],
      karten: [
        { text: "Sara bekommt jeden Tag böse Nachrichten von demselben Kind.", gruppe: 0,
          hinweis: "Immer wieder böse Nachrichten: Das ist Schikane." },
        { text: "Im Klassenchat wird erzählt, Mia habe geklaut. Das stimmt aber nicht.", gruppe: 1,
          hinweis: "Eine Lüge wird verbreitet: Das ist Verleumdung." },
        { text: "Ein peinliches Video von Emil wird an viele Kinder weitergeschickt.", gruppe: 2,
          hinweis: "Etwas Peinliches wird weitergeschickt: Das ist Bloßstellen." },
        { text: "Immer wenn die Klasse online spielt, sagen alle zu Leo: „Du nicht!“", gruppe: 3,
          hinweis: "Leo darf absichtlich nicht mitmachen: Das ist Ausschluss." }
      ],
      erklaerung: "Schikane: immer wieder böse Nachrichten. Verleumdung: Lügen verbreiten. Bloßstellen: Peinliches weiterschicken. Ausschluss: jemanden absichtlich nicht mitmachen lassen."
    },

    // 3. Selbst betroffen
    {
      typ: "ja-nein", thema: "Cybermobbing: richtig reagieren", stufe: 1,
      frage: "Dich selbst ärgert jemand im Internet. Was ist eine gute Idee?",
      antworten: ["Gute Idee", "Keine gute Idee"],
      aussagen: [
        { text: "Ich sage klar: „Hör auf, das geht nicht!“", richtig: true,
          erklaerung: "Ruhig und klar Stopp sagen ist der erste Schritt." },
        { text: "Ich beleidige die Person zurück.", richtig: false,
          erklaerung: "Dann wird der Streit nur größer, und du bist selbst gemein." },
        { text: "Hört die Person nicht auf, blockiere ich sie.", richtig: true,
          erklaerung: "Dann kann sie dir keine Nachrichten mehr schicken." },
        { text: "Ich erzähle es jemandem, dem ich vertraue.", richtig: true,
          erklaerung: "Du musst das nicht allein schaffen. Hilfe holen ist mutig." },
        { text: "Ich behalte alles für mich. Ich bin ja selbst schuld.", richtig: false,
          erklaerung: "Du bist nicht schuld. Niemand darf so mit dir umgehen." }
      ],
      erklaerung: "Sag klar Stopp, beleidige nicht zurück, blockiere, wenn nötig, und hol dir Hilfe."
    },

    // 4. Als Zuschauer
    {
      typ: "ja-nein", thema: "Cybermobbing: anderen helfen", stufe: 1,
      frage: "Du bekommst mit, wie jemand anderes gemobbt wird. Was ist eine gute Idee?",
      antworten: ["Gute Idee", "Keine gute Idee"],
      aussagen: [
        { text: "Ich leite die gemeine Nachricht an Freunde weiter.", richtig: false,
          erklaerung: "Dann sehen es noch mehr Leute. Wer weiterleitet, macht mit." },
        { text: "Ich schicke ein 😂, dann gehöre ich dazu.", richtig: false,
          erklaerung: "Wer mitlacht, macht mit und unterstützt die Person, die gemein ist." },
        { text: "Ich schreibe, dass ich das, was gerade passiert, nicht in Ordnung finde.", richtig: true,
          erklaerung: "So zeigst du allen: Das ist nicht okay. Oft trauen sich dann auch andere." },
        { text: "Ich erinnere alle in der Gruppe an unsere Chatregeln.", richtig: true,
          erklaerung: "So zeigst du: In unserer Gruppe gehen wir nett miteinander um. Dafür musst du niemanden direkt ansprechen." },
        { text: "Ich schreibe dem Kind privat: „Hey, mach dir nichts draus. Das ist nicht in Ordnung, was die anderen machen.“", richtig: true,
          erklaerung: "Das hilft sehr. Das Kind merkt: Ich bin nicht allein." },
        { text: "Ich sage nichts. Das geht mich nichts an.", richtig: false,
          erklaerung: "Doch, es geht dich etwas an. Wer schweigt, hilft der Person, die gemein ist." }
      ],
      erklaerung: "Wer schweigt oder mitlacht, unterstützt die Person, die gemein ist. Deshalb: Bleib nicht still!"
    },

    // 5. Warum eingreifen?
    {
      typ: "multiple-choice", thema: "Cybermobbing: anderen helfen", stufe: 2,
      frage: "Warum ist es wichtig, etwas zu sagen, wenn du Cybermobbing mitbekommst?",
      optionen: [
        "Wer schweigt, hilft der Person, die gemein ist. Sie denkt dann, alle finden es okay.",
        "Damit ich selbst im Mittelpunkt stehe.",
        "Weil ich sonst Ärger mit der Lehrerin bekomme."
      ],
      richtig: 0,
      erklaerung: "Wenn alle zuschauen und nichts sagen, fühlt sich die Person, die gemein ist, bestärkt. Sie macht dann oft weiter. Schon ein Satz wie „Das geht gar nicht!“ kann das ändern."
    },

    // 6. Kurzes Quiz
    {
      typ: "quiz", thema: "Cybermobbing: Regeln", stufe: 1,
      titel: "Kurzes Quiz",
      aufgaben: [
        { typ: "wahr-falsch",
          aussage: "Spaß ist es nur, wenn alle darüber lachen können.",
          richtig: true,
          erklaerung: "Stimmt. Wenn sich jemand verletzt fühlt, ist es kein Spaß mehr." },
        { typ: "wahr-falsch",
          aussage: "Ein lachender Smiley macht eine gemeine Nachricht nett.",
          richtig: false,
          erklaerung: "Nein. Gemein bleibt gemein, auch mit 😂." },
        { typ: "wahr-falsch",
          aussage: "Wer gemobbt wird, ist selbst schuld.",
          richtig: false,
          erklaerung: "Nein. Niemand ist schuld daran, gemobbt zu werden." },
        { typ: "wahr-falsch",
          aussage: "Wenn ich bei Cybermobbing nur zuschaue und nichts sage, bin ich nicht beteiligt.",
          richtig: false,
          erklaerung: "Doch. Wer zuschaut und schweigt, hilft der Person, die gemein ist." },
        { typ: "wahr-falsch",
          aussage: "Ich darf mir jederzeit Hilfe holen, auch schon ganz am Anfang.",
          richtig: true,
          erklaerung: "Stimmt. Du musst nicht warten, bis es schlimm wird." }
      ]
    },

    // 7. Das Wichtigste
    {
      typ: "info",
      titel: "Das Wichtigste",
      abschnitte: [
        { symbol: "💛", titel: "Du bist nicht schuld.", farbe: "gruen",
          text: "Niemand darf so mit dir umgehen." },
        { symbol: "📣", titel: "Bleib nicht still.", farbe: "gelb",
          text: "Wenn du Cybermobbing mitbekommst, sag klar: „Das geht gar nicht!“ Wer schweigt, hilft der Person, die gemein ist." },
        { symbol: "🤝", titel: "Hol dir Hilfe.", farbe: "blau",
          text: "Bei jemandem, dem du vertraust, oder von außen, zum Beispiel bei der Nummer gegen Kummer." }
      ]
    }
  ]
});
