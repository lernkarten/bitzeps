/*
 * Modul 13-II – Cybermobbing: So schützt du dich
 *
 * Teil 1: Einleitung nach der Karte „Cybermobbing (2) – So schützt du dich und andere“
 *         (Abschnitt „Wenn du betroffen bist“).
 * Teil 2: Chat in der Klassengruppe (Folie „Schikanieren II“) aus Peters Sicht, in zwei Abschnitten.
 *
 * TODO Lehrkraft prüfen: Screenshots bewusst weggelassen
 *                        (Chat bleibt ja erhalten). Melden bewusst weggelassen (bei Cybermobbing kaum wirksam).
 *                        Bewusst keine Frage „Ist das Cybermobbing?“ (einzelner Streit, nicht eindeutig)
 *                        und kein Blockieren im Gruppenchat (Nachrichten bleiben dort meist sichtbar).
 */
(function () {
  var CHAT_TITEL = "Chatgruppe der Klasse";
  var teilA = [
    { von: "Bernd", text: "Hey, wer macht heute die Mathe-Hausaufgaben?" },
    { von: "Lina", text: "Ich hab schon angefangen 😊" },
    { von: "Peter", text: "Ich nicht… viel zu schwer 😅" },
    { von: "Sophie", text: "Peter, du hast doch eh wieder alles falsch 🙄" },
    { von: "Peter", text: "Hä? Warum?" },
    { von: "Sophie", text: "Letztes Mal war alles falsch, du checkst das einfach nicht 😂" }
  ];
  var teilB = [
    { von: "Peter", text: "Ey Sophie, das ist nicht cool." },
    { von: "Lina", text: "Gut, dass du was sagst, Peter 💪" },
    { von: "Tim", text: "Ja, jeder hat mal Fehler." },
    { von: "Sophie", text: "…okay, sorry." },
    { von: "Peter", text: "Danke 😊" }
  ];
  // Peters Blasen stehen rechts: Die Übung erzählt aus seiner Sicht.
  function chat(nachrichten) { return { titel: CHAT_TITEL, rechts: "Peter", nachrichten: nachrichten }; }

  registerBlatt({
    id: "cybermobbing-schuetzen",
    nummer: "13-II",
    titel: "Cybermobbing – So schützt du dich",
    beschreibung: "Was du tun kannst, wenn du betroffen bist",

    tipps: [
      "Du bist nicht schuld!",
      "Nicht zurückbeleidigen. Sag klar: „Lass das!“",
      "Hört die Person nicht auf, blockiere sie.",
      "Hilfe holen bei Menschen, denen du vertraust."
    ],

    seiten: [

      // ---------- Teil 1: Einleitung ----------

      // 1. Wenn du betroffen bist
      {
        typ: "info",
        titel: "So schützt du dich",
        text: "Cybermobbing kann jeden treffen. Hier erfährst du, was du tun kannst, wenn du selbst betroffen bist.",
        abschnitte: [
          { symbol: "💛", titel: "Du bist nicht schuld!", farbe: "gruen",
            text: "Niemand darf dich so behandeln." },
          { symbol: "✋", titel: "Nicht zurückbeleidigen", farbe: "blau",
            text: "Gemeine Antworten machen den Streit oft schlimmer. Sag lieber klar: „Lass das!“" },
          { symbol: "🚫", titel: "Blockieren", farbe: "rot",
            text: "Blockiere die Person. Dann kann sie dir keine Nachrichten mehr schicken." },
          { symbol: "🤝", titel: "Hilfe holen", farbe: "gruen",
            text: "Sprich mit Menschen, denen du vertraust. Zum Beispiel mit deinen Eltern, einer Lehrerin oder einem Lehrer." }
        ]
      },

      // ---------- Teil 2: Chat in der Klassengruppe ----------

      // 2. Chat, Abschnitt A
      {
        typ: "info",
        titel: "Ein Chat in der Klassengruppe",
        text: "Peter, Sophie, Lina, Bernd und Tim sind zusammen in einer Chatgruppe ihrer Klasse. Lies, was heute passiert.",
        chat: chat(teilA)
      },

      // 3. Wie könnte Peter antworten?
      {
        typ: "multiple-choice", thema: "Cybermobbing: richtig reagieren", stufe: 1,
        frage: "Peter ist das unangenehm. Wie könnte er antworten?",
        chat: chat(teilA),
        optionen: [
          "„Ey Sophie, das ist nicht cool.“",
          "„Und du bist voll schlecht in Deutsch!“",
          "„Jeder macht mal Fehler. Lass das bitte.“",
          "„Halt die Klappe, du checkst doch selber nichts!“"
        ],
        richtig: [0, 2],
        erklaerung: "Gut sind die Antworten, mit denen Peter ruhig und klar sagt: Das ist nicht in Ordnung.\nWer zurückbeleidigt, macht den Streit nur größer."
      },

      // 4. Wie geht es weiter? (ganzer Chat)
      {
        typ: "quiz", thema: "Cybermobbing: richtig reagieren", stufe: 1,
        titel: "Wie geht es weiter?",
        chat: chat(teilA.concat(teilB)),
        aufgaben: [
          { typ: "multiple-choice",
            frage: "Warum hört Sophie auf?",
            optionen: [
              "Peter sagt klar, dass es nicht okay ist, und andere halten zu ihm.",
              "Peter beleidigt Sophie zurück.",
              "Bernd wirft Sophie aus der Gruppe."
            ],
            richtig: 0,
            erklaerung: "Peter bleibt ruhig und sagt klar Stopp. Lina und Tim halten zu ihm. Da merkt Sophie, dass sie zu weit gegangen ist." },
          { typ: "wahr-falsch",
            aussage: "Sophie hat 😂 dazu geschrieben. Dann ist es nicht gemein.",
            richtig: false,
            erklaerung: "Ein lachender Smiley macht eine gemeine Nachricht nicht nett. Witzig ist etwas nur, wenn alle darüber lachen können." }
        ]
      },

      // 5. Was, wenn Sophie nicht aufgehört hätte?
      {
        typ: "ja-nein", thema: "Cybermobbing: richtig reagieren", stufe: 2,
        frage: "Was wäre, wenn Sophie nicht aufgehört hätte? Was kann Peter dann tun?",
        antworten: ["Gute Idee", "Keine gute Idee"],
        aussagen: [
          { text: "Er zeigt die Nachrichten seinen Eltern oder seiner Lehrerin.", richtig: true,
            erklaerung: "Erwachsene können helfen, zum Beispiel mit Sophie oder der Klasse sprechen." },
          { text: "Er schreibt etwas Peinliches über Sophie in die Gruppe.", richtig: false,
            erklaerung: "Dann würde Peter Sophie bloßstellen. Das wäre auch Cybermobbing." },
          { text: "Er sagt nichts und denkt: „Ich bin selbst schuld, ich bin halt schlecht in Mathe.“", richtig: false,
            erklaerung: "Peter ist nicht schuld. Niemand darf so gemein zu ihm sein, egal wie gut er in Mathe ist." }
        ],
        erklaerung: "Peter muss das nicht allein schaffen. Er kann sich Hilfe holen, ohne selbst gemein zu werden."
      },

      // 6. Quiz zu den Tipps
      {
        typ: "quiz", thema: "Cybermobbing: richtig reagieren", stufe: 1,
        titel: "Kurzes Quiz",
        aufgaben: [
          // zu Tipp 2
          { typ: "multiple-choice",
            frage: "Jemand schreibt dir etwas Gemeines. Was ist eine gute Antwort?",
            optionen: [
              "„Lass das!“",
              "„Du bist doch selber doof!“",
              "Ich schreibe etwas noch Gemeineres zurück."
            ],
            richtig: 0,
            erklaerung: "Sag klar Stopp. Zurückbeleidigen macht den Streit nur schlimmer." },
          // zu Tipp 3
          { typ: "wahr-falsch",
            aussage: "Wenn mir jemand immer wieder gemeine Nachrichten schickt und nicht aufhört, darf ich ihn blockieren.",
            richtig: true,
            erklaerung: "Ja. Dann kann dir die Person keine Nachrichten mehr schicken." },
          // zu Tipp 4
          { typ: "wahr-falsch",
            aussage: "Wenn ich einem Erwachsenen davon erzähle, ist das Petzen. Das sollte ich nicht tun.",
            richtig: false,
            erklaerung: "Hilfe holen ist kein Petzen, sondern mutig. Erwachsene, denen du vertraust, können dir helfen." }
        ]
      }
    ]
  });
})();
