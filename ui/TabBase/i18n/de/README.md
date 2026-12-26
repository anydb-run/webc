# Tab-Navigation mit anpassbarem Erscheinungsbild

[Tab](https://webc.site/zh/ui/Tab) und [TabLine](https://webc.site/zh/ui/TabLine) verwenden dieselbe Logik für den ausgewählten Zustand und die Tastaturbedienung. Sie können direkt verwendet werden, wenn nur eine Tab-Navigation benötigt wird.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Tag'], ['week', 'Woche']],
  'day',
  (value, keyboard) => show(value)
)
```

- Jeder Eintrag besteht nacheinander aus dem Wert, dem Label und einer optionalen `render(button, label)`-Funktion. Der Render-Callback kann eine Bereinigungsfunktion zurückgeben.
- Mit den Pfeiltasten links und rechts wird zyklisch umgeschaltet, `Home` und `End` wählen den ersten bzw. letzten Tab aus. Die Tab-Buttons verwenden `.TabBtn` und erhalten im ausgewählten Zustand zusätzlich `.A`.
- `setVal(value, false)` löst beim Umschalten den vierten Parameter `onChange(value, keyboard)` nicht aus. Der fünfte Parameter `onSelect(value, index, previous)` dient zur Synchronisierung der externen Ansicht und wird auch bei der Initialisierung sowie bei stummen Umschaltungen ausgeführt. Beim ersten Aufruf ist der Index des vorherigen Elements -1.
- Mit `setLabels(labels)` werden die Labels direkt aktualisiert; beim Entfernen wird `unmount()` aufgerufen.

## Parameter und Exporte

- `TabBase(dom, item_li, active_val, onChange, onSelect)` gibt `{ nav, setVal, setLabels, unmount }` zurück. Jeder Eintrag in `item_li` hat die Form `[value, label = '', render?]`, wobei `render(button, label)` eine Bereinigungsfunktion zurückgeben kann. Wenn `active_val` nicht vorhanden ist, wird das erste Element ausgewählt.
- `onChange(value, keyboard)` wird beim Umschalten durch den Benutzer ausgelöst; `keyboard` gibt an, ob über die Tastatur umgeschaltet wurde. `onSelect(value, index, previous)` wird nach der Initialisierung, bei Benutzerwechseln und nach stummen Umschaltungen ausgelöst. Bei der Initialisierung ist der Index des vorherigen Elements -1.
- `setVal(value, notify = true, keyboard = false)` aktualisiert den ausgewählten Wert; ist `notify` falsch, wird `onChange` nicht aufgerufen. `setLabels(label_li)` aktualisiert die Label-Texte anhand des Indexes; nicht angegebene Elemente bleiben unverändert.
