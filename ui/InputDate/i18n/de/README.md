# Datum, Monat und Jahr können manuell eingegeben oder aus dem Kalender ausgewählt werden

Wählen Sie die gewünschte Genauigkeit. Für das Reisedatum verwenden Sie `InputDate`, für den Abrechnungsmonat `InputMonth` und für das Abschlussjahr `InputYear`. Bei Monat und Jahr werden keine fiktiven Tage bzw. Monate ergänzt.

```js
const departure = InputDate(form)
departure.init('Reisedatum')
```

## Eingabe und Auswahl

- Geben Sie `20280229`, `2028/2/29` oder `2028-2-29` ein. Nach Drücken der Eingabetaste oder Verlassen des Eingabefelds wird der Wert einheitlich als `2028-02-29` angezeigt. Ungültige Daten bleiben unverändert erhalten und es wird ein Hinweis angezeigt. Mit Esc wird der zuletzt gültige Wert wiederhergestellt.
- Klicken Sie auf den Kalender rechts oder drücken Sie im Eingabefeld ↓, um ihn anzuzeigen. Über die Jahres- oder Monatsbezeichnung oben können Sie direkt springen; mit den linken und rechten Schaltflächen blättern Sie durch die Monate. Jede Woche beginnt mit Montag.
- Bewegen Sie sich innerhalb der Datumsfelder mit den Pfeiltasten. Mit Page Up und Page Down blättern Sie durch die Monate. Mit Enter oder Leertaste wählen Sie ein Datum aus. Mit Esc wird der Kalender ausgeblendet; während der Ansicht bleibt der ausgewählte Wert unverändert.
- Unten können Sie den Wert löschen oder das aktuelle Datum, den aktuellen Monat bzw. das aktuelle Jahr gemäß der Systemeinstellung auswählen.

## Genauigkeit und Rückgabewerte

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Abrechnungsmonat')
bill.setVal('2026-06')
graduation.init('Abschlussjahr')
graduation.setVal('2024')
```

- Innerhalb desselben Moduls wird standardmäßig `InputDate` exportiert; benannte Exporte sind `InputMonth` und `InputYear`. Alle drei Einstiegspunkte akzeptieren ein Container-Element sowie einen optionalen `onChange(value)`-Callback.
- Die Werte lauten nacheinander `YYYY-MM-DD`, `YYYY-MM` und `YYYY`. Der zulässige Jahresbereich reicht von 0001 bis 9999. Bei einer Löschung lautet der Wert `''`. Eine Benachrichtigung erfolgt nur, wenn sich ein vom Benutzer übermittelter gültiger Wert ändert.
- `init(label)` aktualisiert das schwebende Label. Bei einem Sprachwechsel kann die Funktion erneut aufgerufen werden, wobei die Eingabe, die Auswahl und die aktuelle Ansicht erhalten bleiben.
- `setVal(text, notify = false)` schreibt den Wert und formatiert ihn. Bei Erfolg wird `true` zurückgegeben; bei ungültigen Eingaben bleibt der ursprüngliche Wert erhalten und `false` wird zurückgegeben. Übergeben Sie `true`, um bei einer Wertänderung eine Benachrichtigung auszulösen.
- `getVal()` gibt den zuletzt übermittelten gültigen Wert zurück. `input` ist das native Eingabefeld und unterstützt die Eigenschaften `name`, `required` und `disabled`. Den noch nicht übermittelten Originalwert lesen Sie über `input.value`.
- `unmount()` blendet den Kalender aus und entfernt die zugehörigen Knoten sowie die Event-Listener.
