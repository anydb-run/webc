# Ein einwählbares Dropdown-Menü, das nach Namen, Kurzcodes und Aliasen sucht

Geben Sie ein Schlüsselwort ein, um die Optionen zu filtern. Bestätigen Sie mit den Pfeiltasten und der Eingabetaste oder wählen Sie mit der Maus oder per Touchscreen aus. Mit Esc wird die Bearbeitung abgebrochen und die ursprüngliche Option wiederhergestellt. Beim Verlassen des Eingabefeldes wird ein vollständiger Treffer automatisch bestätigt. Das schwebende Panel wird über [dropPanel](https://webc.site/zh/ui/dropPanel) positioniert. Bei langen Listen wird der virtuelle Scrollbalken von [Scroll](https://webc.site/zh/ui/Scroll) wiederverwendet; die Höhe passt sich nach dem Filtern dem Inhalt an.

```js
const city = SelectSearch(form)
city.init('Stadt', [['tokyo', 'Tokio'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Flughafen', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokio', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` wird innerhalb von `dom` angehängt. Wenn der Benutzer eine neue Option bestätigt, wird `onChange(value)` aufgerufen. Das schwebende Panel hat standardmäßig die gleiche Breite wie das Eingabefeld; alternativ kann eine Zeile eines zusammengesetzten Formulars als Ausrichtungselement übergeben werden.
- `init(label, item_li, value?)` aktualisiert das Label und die Optionen direkt vor Ort. Jedes Element hat die Form `[eindeutiger Wert, Name, Kurzcode?, Aliasliste?]`. Alle Felder verwenden Zeichenketten; die Aliasliste ist ein Array von Zeichenketten. Der Name unterstützt Teilübereinstimmungen, während Kurzcode und Aliase Präfixübereinstimmungen unterstützen. Wird ein Kurzcode festgelegt, wird dieser nach der Auswahl angezeigt, während der Name darüber schwebt.
- Wird `value` weggelassen, bleibt die aktuelle Auswahl erhalten; bei ungültiger Eingabe wird das erste Element ausgewählt. Eine leere Liste deaktiviert das Eingabefeld. Beim Aktualisieren der Liste bleibt das bereits eingegebene Schlüsselwort erhalten.
- `input` ist das native Eingabefeld. `getVal()` gibt den bestätigten Wert zurück; bei einer leeren Liste wird eine leere Zeichenkette zurückgegeben. `isEditing()` gibt an, ob derzeit eine nicht bestätigte Eingabe vorliegt.
- `setVal(value, notify = false)` setzt die Option; standardmäßig wird kein Callback ausgelöst. Nicht existierende Werte werden ignoriert.
- `unmount()` schließt das schwebende Panel und bereinigt Knoten, Listener sowie Sprach-Abonnements.
