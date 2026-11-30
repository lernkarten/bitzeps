/*
 * Modul 13-IV – Cybermobbing: Hilfe finden
 *
 * Teil 1: Was Cybermobbing auslösen kann (Texte nach Vorlage der Lehrkraft, vorher in 13-I)
 *         und wo man Hilfe bekommt, auch online.
 * Teil 2: Geschichte mit Chat (Ole und Finn): die Hilfe-Schritte an einem Beispiel, Woran merkt man es,
 *         Schritte sortieren, kurzes Quiz.
 *
 * TODO Lehrkraft prüfen: Angaben zu den Hilfsangeboten vor der Veröffentlichung auf den
 *                        offiziellen Seiten nachsehen (Stand Recherche 29.11.2026):
 *   - Nummer gegen Kummer, Kinder- und Jugendtelefon: 116 111, kostenlos, anonym (Zeiten bewusst nicht genannt, können sich ändern);
 *     Online-Beratung per Mail/Chat auf nummergegenkummer.de
 *   - JUUUPORT: Online-Beratung von jungen Leuten für junge Leute (juuuport.de), kostenlos,
 *     auch anonym; richtet sich eher an Jugendliche (Präventionsangebote ab Klasse 5).
 *   Adressen bewusst nur als Text, keine Links (keine Verbindungen zu Dritten aus der Seite heraus).
 */
(function () {
// Chat Ole und Finn (neue Namen, damit es keine Verwechslung mit den anderen Übungen gibt)
var CHAT = {
  titel: "Privater Chat zwischen Ole und Finn",
  rechts: "Finn",
  nachrichten: [
    { von: "Ole", text: "Was ist das denn für eine Frisur? 😂" },
    { von: "Finn", text: "Lass mich in Ruhe." },
    { von: "Ole", text: "Du siehst aus wie ein Wischmopp 🤣" },
    { von: "Finn", text: "Hör auf, das geht nicht!" },
    { von: "Ole", text: "Mopp-Kopf! Mopp-Kopf! 😜" }
  ]
};

registerBlatt({
  id: "cybermobbing-hilfe-finden",
  nummer: "13-IV",
  titel: "Cybermobbing – Hilfe finden",
  beschreibung: "Was Cybermobbing auslösen kann und wo du Hilfe bekommst",

  seiten: [

    // ---------- Teil 1: Einleitung ----------

    // 1. Folgen
    {
      typ: "info",
      titel: "Was Cybermobbing auslösen kann",
      text: "Cybermobbing verletzt genauso wie Mobbing im echten Leben. Wer gemobbt wird, dem kann es so gehen:",
      stichpunkte: [
        "Du fühlst dich schlecht oder unsicher.",
        "Du hast Angst oder bist oft traurig.",
        "Die Schule fällt dir schwer.",
        "Du ziehst dich zurück."
      ],
      kasten: "Wenn dir das passiert: Du bist nicht schuld. Und du musst das nicht allein schaffen."
    },

    // 2. Hier findest du Hilfe – Schritt für Schritt
    {
      typ: "info",
      titel: "So holst du dir Hilfe",
      text: "Du musst das nicht allein schaffen. Geh Schritt für Schritt vor:",
      abschnitte: [
        { symbol: "1️⃣", titel: "Selbst klären", farbe: "blau",
          text: "Sag der Person klar: „Hör auf, das geht nicht!“ Bleib dabei ruhig und schreib nicht gemein zurück." },
        { symbol: "2️⃣", titel: "Eine Vertrauensperson suchen", farbe: "gruen",
          text: "Hört die Person nicht auf? Dann erzähl es jemandem, dem du vertraust. Das können deine Eltern sein, eine Lehrerin oder ein Lehrer, deine Trainerin oder dein Trainer. Einfach jemand, dem du vertraust." },
        { symbol: "3️⃣", titel: "Hilfe von außen holen", farbe: "gelb",
          text: "Du kannst mit niemandem aus deiner Umgebung sprechen? Dann hol dir Hilfe von außen, am Telefon oder im Internet. Bekannt ist zum Beispiel die Nummer gegen Kummer: 116 111. Dort kannst du kostenlos anrufen und musst deinen Namen nicht sagen. Es gibt aber auch viele andere Angebote, zum Beispiel JUUUPORT. Solche Angebote findest du im Internet ganz leicht." }
      ],
      kasten: "Du musst nicht warten, bis es richtig schlimm wird. Wenn dir etwas Sorgen macht, darfst du dir jederzeit Hilfe holen, auch gleich am Anfang. Hilfe holen ist mutig, nicht peinlich und kein Petzen."
    },

    // ---------- Teil 2: Finn und Ole – Schritt für Schritt Hilfe holen ----------

    // 3. Chat
    {
      typ: "info",
      titel: "Ein Chat zwischen Ole und Finn",
      text: "Ole und Finn gehen in dieselbe Klasse. Seit ein paar Tagen schreibt Ole Finn gemeine Nachrichten. Lies den Chat.",
      chat: CHAT
    },

    // 4. Nächster Schritt
    {
      typ: "multiple-choice", thema: "Cybermobbing: Hilfe holen", stufe: 1,
      frage: "Finn hat Ole schon klar gesagt, dass er aufhören soll. Was ist jetzt der nächste Schritt?",
      chat: CHAT,
      optionen: [
        "Finn erzählt es jemandem, dem er vertraut.",
        "Finn schreibt Ole noch gemeinere Sachen zurück.",
        "Finn wartet einfach ab. Das hört schon von allein auf."
      ],
      richtig: 0,
      erklaerung: "Finn hat Schritt 1 schon gemacht: Er hat klar gesagt, dass Ole aufhören soll. Ole macht trotzdem weiter. Jetzt ist Schritt 2 dran: Finn erzählt es jemandem, dem er vertraut. Gemein zurückschreiben macht es schlimmer, und von allein hört Cybermobbing oft nicht auf."
    },

    // 5. Hilfe von außen
    {
      typ: "multiple-choice", thema: "Cybermobbing: Hilfe holen", stufe: 1,
      frage: "Finn möchte mit niemandem aus seiner Familie oder seiner Schule darüber sprechen. Was kann er tun?",
      optionen: [
        "Er holt sich Hilfe von außen, zum Beispiel bei der Nummer gegen Kummer.",
        "Er behält alles für sich.",
        "Er schreibt in die Klassengruppe, dass Ole doof ist."
      ],
      richtig: 0,
      erklaerung: "Wenn Finn mit niemandem aus seiner Umgebung sprechen möchte, ist Schritt 3 dran: Hilfe von außen. Bei der Nummer gegen Kummer kann er kostenlos anrufen und muss seinen Namen nicht sagen. Alles für sich behalten hilft ihm nicht, und Ole in der Gruppe beleidigen wäre selbst gemein."
    },

    // 6. Woran merkt man es? (alle Antworten richtig, das Kind soll alle finden)
    {
      typ: "multiple-choice", thema: "Cybermobbing erkennen", stufe: 1,
      frage: "Seit ein paar Wochen ist Finn anders. Woran kannst du merken, dass es ihm vielleicht nicht gut geht?",
      optionen: [
        "Er ist oft traurig.",
        "Er spielt in der Pause nicht mehr mit.",
        "Er will nicht mehr gern in die Schule.",
        "Er wirkt unsicher und ängstlich.",
        "Er ist jetzt oft allein. Früher war das nicht so.",
        "Er kann sich im Unterricht schlecht konzentrieren.",
        "Er verbringt die Pausen jetzt gern und fröhlich mit anderen aus der Klasse."
      ],
      richtig: [0, 1, 2, 3, 4, 5],
      erklaerung: "Cybermobbing verletzt. Wer gemobbt wird, ist oft traurig, ängstlich, zieht sich zurück oder kann sich schlecht konzentrieren. Wenn Finn gern und fröhlich mit anderen spielt, ist das dagegen ein gutes Zeichen.\nWenn du so etwas bei jemandem bemerkst, frag nach: „Ist alles okay bei dir?“"
    },

    // 7. Die drei Schritte sortieren
    {
      typ: "zuordnen", thema: "Cybermobbing: Hilfe holen", stufe: 2,
      anweisung: "Zu welchem Schritt passt das? Sortiere.",
      gruppen: ["1. Selbst klären", "2. Vertrauensperson", "3. Hilfe von außen"],
      karten: [
        { text: "Ich schreibe: „Hör auf damit!“", gruppe: 0 },
        { text: "Ich sage ruhig: „Das will ich nicht.“", gruppe: 0 },
        { text: "Ich zeige den Chat meinem Papa.", gruppe: 1 },
        { text: "Ich erzähle es meiner Trainerin.", gruppe: 1 },
        { text: "Ich rufe die Nummer gegen Kummer an.", gruppe: 2 },
        { text: "Ich suche im Internet nach Hilfe bei Cybermobbing.", gruppe: 2 }
      ],
      erklaerung: "Zuerst sagst du selbst klar, dass die Person aufhören soll. Hilft das nicht, erzählst du es jemandem, dem du vertraust. Und wenn du mit niemandem aus deiner Umgebung sprechen kannst, holst du dir Hilfe von außen."
    },

    // 8. Kurzes Quiz
    {
      typ: "quiz", thema: "Cybermobbing: Hilfe holen", stufe: 1,
      titel: "Kurzes Quiz",
      aufgaben: [
        { typ: "wahr-falsch",
          aussage: "Bei der Nummer gegen Kummer muss ich meinen Namen sagen.",
          richtig: false,
          erklaerung: "Nein. Du musst deinen Namen nicht sagen." },
        { typ: "wahr-falsch",
          aussage: "Der Anruf bei der Nummer gegen Kummer kostet nichts.",
          richtig: true,
          erklaerung: "Stimmt. Der Anruf ist kostenlos." },
        { typ: "wahr-falsch",
          aussage: "Ich darf mir erst Hilfe holen, wenn es richtig schlimm ist.",
          richtig: false,
          erklaerung: "Nein. Du darfst dir jederzeit Hilfe holen, auch schon ganz am Anfang." },
        { typ: "wahr-falsch",
          aussage: "Wenn sich etwas nicht gut anfühlt, darf ich mir Hilfe holen.",
          richtig: true,
          erklaerung: "Stimmt. Du musst nicht warten, bis es schlimm wird." },
        { typ: "wahr-falsch",
          aussage: "Hilfe holen ist Petzen.",
          richtig: false,
          erklaerung: "Nein. Hilfe holen ist mutig. Du schützt dich damit." }
      ]
    }
  ]
});
})();
