/*
 * Modul 13-I – Cybermobbing: Was ist Cybermobbing?
 *
 * Teil 1: Einleitung ins Thema (Texte nach Vorlage der Lehrkraft, 24.11.2026).
 * Teil 2: Chat zwischen Ben und Emma – Cybermobbing erkennen (eigene Geschichte).
 * Teil 3: Chat zwischen Jonas und Mila (Folie „Schikanieren I“) – richtig reagieren, in zwei Abschnitten.
 *
 * TODO Lehrkraft prüfen: Modulnummer (Folgen von Cybermobbing jetzt in 13-IV),
 *                        Übung zum Chat und Tipps (erster Wurf).
 */
(function () {
  // Der Chat aus der Folie, aufgeteilt in zwei Abschnitte
  var CHAT_TITEL = "Privater Chat zwischen Jonas und Mila";
  var teilA = [
    { von: "Jonas", text: "Warum bist du eigentlich so langsam im Sport? 🙄" },
    { von: "Mila", text: "Ich geb mir Mühe…" },
    { von: "Jonas", text: "Sieht man nicht 😂" }
  ];
  var teilB = [
    { von: "Mila", text: "Ey, hör bitte auf…" },
    { von: "Jonas", text: "Dann streng dich halt mehr an 😜" },
    { von: "Mila", text: "Bitte hör auf, das ist gemein." }
  ];
  function chat(nachrichten) { return { titel: CHAT_TITEL, rechts: "Mila", nachrichten: nachrichten }; }

  // Zweite, unabhängige Geschichte (kommt zuerst): Ben und Emma – Cybermobbing erkennen
  var chatBenEmma = {
    titel: "Privater Chat zwischen Ben und Emma",
    rechts: "Emma",
    nachrichten: [
      { von: "Ben", text: "Hast du das Bild in Kunst gemalt? Sieht aus wie von einem Baby 😂" },
      { von: "Emma", text: "Ich finde es schön…" },
      { von: "Ben", text: "Echt jetzt? Mein kleiner Bruder malt besser 😂" },
      { von: "Emma", text: "Lass das bitte." },
      { von: "Ben", text: "Dann mal halt mal was Richtiges 😜" },
      { von: "Emma", text: "Hör auf, das ist gemein." }
    ]
  };

  registerBlatt({
    id: "cybermobbing-einleitung",
    nummer: "13-I",
    titel: "Cybermobbing – Was ist Cybermobbing?",
    beschreibung: "Was Cybermobbing ist und wie Mila sich gegen gemeine Nachrichten wehrt",

    tipps: [
      "Sag deutlich, dass du das nicht willst.",
      "Schreib nicht gemein zurück.",
      "Hört die Person nicht auf, blockiere sie.",
      "Hol dir Hilfe bei einem Erwachsenen, dem du vertraust.",
      "„Nur Spaß“ ist es nur, wenn alle lachen können."
    ],

    seiten: [

      // ---------- Teil 1: Einleitung ----------

      // 1. Begriff
      {
        typ: "info",
        titel: "Was ist Cybermobbing?",
        text: "Mobbing kennst du wahrscheinlich. Das ist, wenn jemand immer wieder bewusst gemein zu einer anderen Person ist.\nPassiert das im Internet, nennt man es Cybermobbing. Zum Beispiel im Chat, im Klassenchat oder in einem Online-Spiel.",
        merksatz: {
          symbol: "💬",
          begriff: "Cybermobbing",
          text: "Jemand ist im Internet immer wieder bewusst gemein zu einer anderen Person."
        }
      },

      // 2. Formen
      {
        typ: "info",
        titel: "Formen von Cybermobbing",
        text: "Cybermobbing kann ganz unterschiedlich aussehen. Diese vier Formen gibt es oft:",
        abschnitte: [
          { symbol: "📩", titel: "Schikane", farbe: "blau",
            text: "Dir werden immer wieder böse Nachrichten geschrieben." },
          { symbol: "🤥", titel: "Verleumdung", farbe: "gelb",
            text: "Über dich werden Lügen verbreitet." },
          { symbol: "📸", titel: "Bloßstellen", farbe: "rot",
            text: "Private Infos oder peinliche Fotos und Videos von dir werden weitergeschickt." },
          { symbol: "🚫", titel: "Ausschluss", farbe: "gruen",
            text: "Jemand lässt dich absichtlich nicht mitmachen, zum Beispiel in einer Chatgruppe." }
        ]
      },
      // ---------- Teil 2: Ben und Emma – Cybermobbing erkennen ----------

      // 3. Chat Ben und Emma. „Seit einer Woche jeden Tag“ macht klar: es passiert immer wieder.
      {
        typ: "info",
        titel: "Ein Chat zwischen Ben und Emma",
        text: "Ben und Emma gehen in dieselbe Klasse. Ben schreibt Emma seit einer Woche jeden Tag gemeine Nachrichten über ihre Bilder. Lies den Chat.",
        chat: chatBenEmma
      },

      // 4. Ist das Cybermobbing? Welche Form?
      {
        typ: "quiz", thema: "Cybermobbing erkennen", stufe: 1,
        titel: "Was passiert hier?",
        chat: chatBenEmma,
        aufgaben: [
          { typ: "wahr-falsch",
            aussage: "Was Ben macht, ist Cybermobbing.",
            richtig: true,
            erklaerung: "Ben ist immer wieder bewusst gemein zu Emma, und zwar im Chat. Er hört nicht auf, obwohl Emma ihn darum bittet. Das ist Cybermobbing." },
          { typ: "multiple-choice",
            frage: "Welche Form von Cybermobbing ist das?",
            optionen: ["Schikane", "Verleumdung", "Bloßstellen", "Ausschluss"],
            richtig: 0,
            erklaerung: "Ben schreibt Emma immer wieder böse Nachrichten. Das ist Schikane. Er verbreitet keine Lügen (Verleumdung), schickt nichts Peinliches weiter (Bloßstellen) und lässt Emma nicht absichtlich außen vor (Ausschluss)." }
        ]
      },

      // ---------- Teil 3: Jonas und Mila – richtig reagieren ----------

      // 5. Chat, Abschnitt A. „Seit ein paar Tagen“ macht klar: es passiert immer wieder (sonst wäre
      //    „Ist das Cybermobbing?“ bei einem einzelnen Chat nicht eindeutig).
      {
        typ: "info",
        titel: "Ein Chat zwischen Jonas und Mila",
        text: "Jonas und Mila gehen in dieselbe Klasse. Seit ein paar Tagen schreibt Jonas Mila immer wieder solche Nachrichten. Lies, was heute im Chat passiert.",
        chat: chat(teilA)
      },

      // 6. Was antwortet Mila?
      {
        typ: "multiple-choice", thema: "Cybermobbing: richtig reagieren", stufe: 1,
        // Mehrere gute Antworten. „Stimmt, ich bin echt schlecht in Sport“ bewusst NICHT als Option:
        // gelassen/selbstironisch reagieren ist nicht falsch (Absprache Lehrkraft 24.11.2026).
        frage: "Mila ist das unangenehm. Wie könnte sie antworten?",
        chat: chat(teilA),
        optionen: [
          "„Schau dich doch erst mal selbst an! Du bist total schlecht in Mathe.“",
          "„Hey, lass das. Das ist nicht in Ordnung.“",
          "„Du bist doch selber total unsportlich!“",
          "„Ich gebe mir Mühe, und das reicht. Bitte hör auf damit.“"
        ],
        richtig: [1, 3],
        erklaerung: "Gut sind die Antworten, mit denen Mila ruhig und klar sagt, dass sie das nicht will. „Ich gebe mir Mühe, und das reicht“ zeigt außerdem: Mila lässt sich nicht kleinmachen.\nWer gemein zurückschreibt, macht es nur schlimmer. Dann wird der Streit größer, und am Ende sind beide gemein."
      },

      // 7. Chat geht weiter (Abschnitt A + B) + Was kann Mila tun? (eine Seite)
      {
        typ: "ja-nein", thema: "Cybermobbing: richtig reagieren", stufe: 1,
        frage: "Jonas hört nicht auf. Was kann Mila jetzt tun?",
        chat: chat(teilA.concat(teilB)),
        antworten: ["Gute Idee", "Keine gute Idee"],
        aussagen: [
          { text: "Sie schreibt zurück, dass er selbst total unsportlich ist.", richtig: false,
            erklaerung: "Dann ist Mila auch gemein, und der Streit wird schlimmer. Besser: nicht gemein zurückschreiben." },
          { text: "Sie blockiert Jonas. Blockieren heißt: Jonas kann ihr dann keine Nachrichten mehr schicken.", richtig: true,
            erklaerung: "Jonas hört nicht auf, obwohl Mila ihn darum bittet. Blockieren schützt sie davor." },
          { text: "Sie erzählt es einem Erwachsenen, dem sie vertraut.", richtig: true,
            erklaerung: "Erwachsene können helfen, zum Beispiel mit Jonas oder seinen Eltern sprechen." },
          { text: "Sie sagt niemandem etwas. Das geht schon vorbei.", richtig: false,
            erklaerung: "Cybermobbing hört oft nicht von allein auf. Mila muss das nicht allein schaffen. Hilfe holen ist mutig." }
        ],
        erklaerung: "Mila kann sich wehren, ohne selbst gemein zu werden: blockieren und Hilfe holen."
      },

      // 8. Quiz zu den Tipps
      {
        typ: "quiz", thema: "Cybermobbing: richtig reagieren", stufe: 1,
        titel: "Kurzes Quiz",
        aufgaben: [
          // zu Tipp 1 und 2
          { typ: "multiple-choice",
            frage: "Jemand schreibt dir immer wieder gemeine Nachrichten. Was ist eine gute Reaktion?",
            optionen: [
              "Ich schreibe deutlich, dass ich das nicht will.",
              "Ich schreibe noch gemeiner zurück.",
              "Ich lache einfach mit, damit es aufhört."
            ],
            richtig: 0,
            erklaerung: "Sag deutlich, dass du das nicht willst. Gemein zurückschreiben oder mitlachen hilft nicht." },
          // zu Tipp 3
          { typ: "wahr-falsch",
            aussage: "Wenn jemand nicht aufhört, darf ich ihn blockieren.",
            richtig: true,
            erklaerung: "Ja. Blockieren schützt dich. Dann kann dir die Person nicht mehr schreiben." },
          // zu Tipp 4
          { typ: "wahr-falsch",
            aussage: "Bei Cybermobbing muss ich allein klarkommen. Erwachsene können da nicht helfen.",
            richtig: false,
            erklaerung: "Erwachsene können helfen. Zeig ihnen am besten die Nachrichten." },
          // zu Tipp 5
          { typ: "wahr-falsch",
            aussage: "Wenn jemand „Ist doch nur Spaß“ schreibt, dann ist es kein Cybermobbing.",
            richtig: false,
            erklaerung: "Witzig ist etwas nur, wenn alle darüber lachen können. Wenn sich jemand verletzt fühlt und der andere trotzdem weitermacht, ist das gemein, auch wenn er „nur Spaß“ dazu schreibt." }
        ]
      }
    ]
  });
})();
