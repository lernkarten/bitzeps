/*
 * Modul 13-III – Cybermobbing: So schützt du andere
 *
 * Thema: Ich bin nicht selbst betroffen, bekomme Cybermobbing aber im Gruppenchat mit.
 * Zentrale Botschaft am Ende: Bleib nicht still, sag klar etwas. Schweigen stärkt die Person, die gemein ist.
 *
 * Teil 1: Einleitung nach der Karte „Cybermobbing (2) – So schützt du dich und andere“
 *         (Abschnitt „Wenn du es mitbekommst“).
 * Teil 2: Gruppenchat nach der Folie „Bloßstellen“, in zwei Abschnitten.
 *         Korrigiert gegenüber der Folie: Max „stell sie (statt ihn) nicht so bloß“,
 *         Peter spricht Bernd an (statt „Tom“).
 *
 * TODO Lehrkraft prüfen: „Melden“ bewusst weggelassen (wie in 13-II). „Täter“ und „Opfer“ kindgerecht
 *                        umschrieben („die Person, die gemein ist“ / „die betroffene Person“).
 */
(function () {
  var CHAT_TITEL = "Chatgruppe der Klasse";
  var teilA = [
    { von: "Bernd", text: "Haha Leute 😂 Lina war heute Letzte beim Rennen!" },
    { von: "Lina", text: "Ey… das musst du nicht so schreiben 🙁" },
    { von: "Bernd", text: "Ist doch nur Spaß 😜" }
  ];
  var teilB = [
    { von: "Lea", text: "Ich glaube, das ist Lina echt unangenehm…" },
    { von: "Max", text: "Ja, stell sie nicht so bloß!" },
    { von: "Peter", text: "Bernd, jeder hat Dinge, die er nicht so gut kann!" },
    { von: "Bernd", text: "Ok, sorry Lina!" }
  ];
  // Gruppenchat: jede Person hat ihre eigene Farbe, die Seite wechselt bei jedem Sprecherwechsel (das Kind liest nur mit).
  function chat(nachrichten) { return { titel: CHAT_TITEL, nachrichten: nachrichten }; }

  registerBlatt({
    id: "cybermobbing-andere-schuetzen",
    nummer: "13-III",
    titel: "Cybermobbing – So schützt du andere",
    beschreibung: "Was du tun kannst, wenn du Cybermobbing mitbekommst",

    tipps: [
      "Schau nicht weg. Schweigen hilft der Person, die gemein ist.",
      "Leite nichts weiter.",
      "Sag klar: „Das geht gar nicht!“",
      "Steh der betroffenen Person bei: „Ich bin für dich da.“",
      "Hol Hilfe, mit anderen oder bei Erwachsenen."
    ],

    seiten: [

      // ---------- Teil 1: Einleitung ----------

      // 1. Wenn du es mitbekommst
      {
        typ: "info",
        titel: "So schützt du andere",
        text: "Manchmal bist du nicht selbst betroffen, aber du bekommst mit, wie jemand gemobbt wird. Zum Beispiel im Klassenchat. Auch dann kannst du viel tun:",
        abschnitte: [
          { symbol: "👀", titel: "Schau nicht weg", farbe: "blau",
            text: "Wenn alle still sind, macht die Person, die gemein ist, oft einfach weiter. Schweigen hilft ihr." },
          { symbol: "🛑", titel: "Leite nichts weiter", farbe: "rot",
            text: "Schick gemeine Nachrichten, Bilder oder Videos nicht weiter. Sonst machst du mit." },
          { symbol: "💬", titel: "Sag klar: „Das geht gar nicht!“", farbe: "gelb",
            text: "Schreib in die Gruppe, dass du das nicht in Ordnung findest." },
          { symbol: "🤗", titel: "Steh der betroffenen Person bei", farbe: "gruen",
            text: "Schreib ihr zum Beispiel: „Ich bin für dich da.“ Das hilft oft schon viel." },
          { symbol: "🤝", titel: "Hol Hilfe", farbe: "blau",
            text: "Zusammen mit anderen oder bei Erwachsenen, denen du vertraust. Zum Beispiel deine Eltern, eine Lehrerin oder ein Lehrer." }
        ]
      },

      // ---------- Teil 2: Gruppenchat ----------

      // 2. Chat, Abschnitt A
      {
        typ: "info",
        titel: "Ein Chat in der Klassengruppe",
        text: "Du bist auch in der Chatgruppe deiner Klasse. Lies, was passiert.",
        chat: chat(teilA)
      },

      // 3. Welche Form?
      {
        typ: "multiple-choice", thema: "Cybermobbing erkennen", stufe: 1,
        frage: "Welche Form von Cybermobbing ist das?",
        chat: chat(teilA),
        optionen: ["Schikane", "Verleumdung", "Bloßstellen", "Ausschluss"],
        richtig: 2,
        erklaerung: "Bernd erzählt vor der ganzen Gruppe etwas, das Lina peinlich ist. Das ist Bloßstellen."
      },

      // 4. Was schreibst du?
      {
        typ: "multiple-choice", thema: "Cybermobbing: anderen helfen", stufe: 1,
        frage: "Du merkst, dass Bernd Lina bloßstellt. Was könntest du im Chat schreiben?",
        chat: chat(teilA),
        optionen: [
          "„Bernd, das ist nicht okay. Hör auf damit.“",
          "„Bernd, du bist so ein Idiot!“",
          "„Lina, egal ob Letzte oder nicht: Du bist super!“",
          "„Bernd, du bist doch selber voll langsam!“"
        ],
        richtig: [0, 2],
        erklaerung: "Gut ist, Bernd klar zu sagen, dass das nicht okay ist, oder Lina beizustehen.\nWer Bernd beleidigt, ist selbst gemein. Dann wird der Streit nur größer."
      },

      // 5. Wie geht es weiter? (ganzer Chat)
      {
        typ: "quiz", thema: "Cybermobbing: anderen helfen", stufe: 1,
        titel: "Schauen wir, wie der Chat weitergeht",
        chat: chat(teilA.concat(teilB)),
        aufgaben: [
          { typ: "multiple-choice",
            frage: "Warum entschuldigt sich Bernd?",
            optionen: [
              "Mehrere Kinder sagen klar, dass es nicht okay ist.",
              "Lina hat ihn blockiert.",
              "Die Lehrerin hat den Chat gelesen."
            ],
            richtig: 0,
            erklaerung: "Lea, Max und Peter sagen klar, dass Bernd zu weit gegangen ist. Da merkt Bernd: Das findet niemand lustig." },
          { typ: "wahr-falsch",
            aussage: "Lea, Max und Peter hätten lieber nichts schreiben sollen. Es ging ja um Lina, nicht um sie.",
            richtig: false,
            erklaerung: "Gerade weil sie etwas geschrieben haben, hat Bernd aufgehört. Lina hat gemerkt: Ich bin nicht allein." }
        ]
      },

      // 6. Wenn du dich nicht traust (alle Antworten richtig, das Kind soll alle finden)
      {
        typ: "multiple-choice", thema: "Cybermobbing: anderen helfen", stufe: 2,
        frage: "Du würdest Lina gerne helfen. Aber du traust dich nicht, Bernd direkt etwas zu sagen, weil du Angst hast, dann selbst ausgelacht zu werden. Das ist okay! Was kannst du trotzdem tun?",
        optionen: [
          "Ich schreibe Lina privat: „Ich fand das gemein von Bernd. Ich bin für dich da.“",
          "Ich gehe in der Schule zu Lina und sage ihr persönlich, dass ich zu ihr halte.",
          "Ich erzähle es meinen Eltern oder meiner Lehrerin und zeige ihnen den Chat.",
          "Ich frage eine Freundin oder einen Freund, ob wir zusammen etwas schreiben.",
          "Ich schreibe allgemein in die Gruppe: „Denkt bitte an unsere Chatregeln. Hier sind wir nett zueinander.“"
        ],
        richtig: [0, 1, 2, 3, 4],
        erklaerung: "Alles davon hilft!\nDu musst dich nicht vor allen trauen. Auch eine private Nachricht, ein paar nette Worte in der Schule oder Hilfe von Erwachsenen helfen Lina sehr. Zu zweit traut man sich oft eher, etwas zu schreiben."
      },

      // 7. Warum ist es wichtig, etwas zu sagen? (alle Antworten richtig, das Kind soll alle finden)
      {
        typ: "multiple-choice", thema: "Cybermobbing: anderen helfen", stufe: 2,
        frage: "Warum ist es wichtig, im Gruppenchat etwas gegen Mobbing zu sagen, auch wenn es dich selbst nicht betrifft?",
        optionen: [
          "Wer etwas sagt, zeigt: In unserer Gruppe ist so etwas nicht okay.",
          "Die Klassengruppe soll ein Ort sein, an dem jede und jeder gern schreibt.",
          "Wer gemobbt wird, merkt: Ich bin nicht allein.",
          "Wer gemein ist, merkt: Das findet niemand lustig.",
          "Wenn einer etwas sagt, trauen sich oft auch andere.",
          "Nächstes Mal könnte es mich treffen. Dann wäre ich froh, wenn jemand hilft."
        ],
        richtig: [0, 1, 2, 3, 4, 5],
        erklaerung: "Alle Gründe stimmen!\nSo merken alle, was in der Gruppe gilt, und weniger trauen sich, gemein zu sein. Wenn Gemeinheiten einfach stehen bleiben, schreiben viele lieber gar nichts mehr.\nWer gemobbt wird, fühlt sich nicht allein. Und wer gemein ist, hat kein Publikum mehr, das mitlacht. Wenn einer anfängt, trauen sich oft auch andere."
      },

      // 8. Chatregeln für die Klasse
      {
        typ: "zuordnen", thema: "Chatregeln", stufe: 1, stil: "gruen-rot",
        anweisung: "Damit sich in eurem Klassenchat alle wohlfühlen, hilft es, schon vorher Chatregeln zu vereinbaren. Welche Regeln gehören dazu und welche nicht? Sortiere.",
        gruppen: ["Gehört in unsere Chatregeln", "Gehört nicht in unsere Chatregeln"],
        karten: [
          { text: "Wir schreiben freundlich miteinander.", gruppe: 0 },
          { text: "Wir lachen niemanden aus.", gruppe: 0 },
          { text: "Fotos von jemandem schicken wir nur, wenn wir vorher gefragt haben.", gruppe: 0 },
          { text: "Wenn jemand gemein ist, sagen wir: „Stopp!“", gruppe: 0 },
          { text: "Wir achten die Privatsphäre anderer: Private Dinge über andere geben wir nicht weiter.", gruppe: 0 },
          { text: "Wir schicken nur, was alle in der Gruppe interessiert.", gruppe: 0 },
          { text: "Peinliche Fotos von anderen sind okay, wenn sie lustig sind.", gruppe: 1,
            hinweis: "Lustig für wen? Wer auf dem Foto ist, findet es vielleicht gar nicht lustig." },
          { text: "Wer nicht sofort antwortet, fliegt aus der Gruppe.", gruppe: 1,
            hinweis: "Niemand muss immer online sein. Deshalb wirft man niemanden aus der Gruppe." },
          { text: "Jeder darf schreiben, was er will.", gruppe: 1,
            hinweis: "Gemeine Nachrichten und Beleidigungen sind auch im Chat nicht okay." }
        ],
        erklaerung: "Gute Chatregeln sorgen dafür, dass sich alle in der Gruppe wohlfühlen. Am besten überlegt ihr eure Regeln gemeinsam in der Klasse und schreibt sie auf."
      }
    ]
  });
})();
