/*
 * Module – fassen die Übungen (Blätter) zu Themen zusammen.
 *
 * Ein Blatt landet automatisch im Modul, dessen Nummer vor dem Bindestrich steht:
 *   Blatt nummer: "12-IV"  →  Modul nummer: "12"
 * Neues Modul: einfach eine weitere registerModul(...)-Zeile ergänzen.
 * Blätter ohne passendes Modul erscheinen unter „Weitere Übungen“.
 */
registerModul({
  nummer: "12",
  titel: "Fotos von anderen",
  beschreibung: "Darf ich das Foto teilen? Das entscheidest du nicht allein."
});

registerModul({
  nummer: "13",
  titel: "Cybermobbing",
  beschreibung: "Wenn jemand im Internet immer wieder gemein ist: erkennen und richtig reagieren."
});

registerModul({
  nummer: "14",
  titel: "Urheberrecht",
  beschreibung: "Was du malst, schreibst oder filmst, gehört dir.",
  // Noch gesperrt (Schloss auf der Kachel). Freischalten: diese Zeile löschen oder auf false setzen.
  gesperrt: true
});
