# Flüssigglas-Dropdown-Auswahlfeld

Ein rein funktionales, schwebendes Dropdown-Auswahlfeld mit Milchglas-Effekt, das dynamische Aktualisierungen der Optionstexte zur Laufzeit sowie die Umschaltung per Pfeiltasten und das Schließen durch externe Klicks unterstützt.

## Schlüsselpunkte der Anbindung

Mit `[value, label, meta?]` wird ein Eintrag dargestellt. Nach der Auswahl durch den Benutzer wird `onChange(value)` ausgelöst. Ruft das Programm `setVal(value)` auf, erfolgt standardmäßig eine stille Aktualisierung; ist eine synchrone Benachrichtigung erforderlich, übergeben Sie `setVal(value, true)`. `init(opt_li, val?)` aktualisiert die Optionen und den ausgewählten Wert synchron. Wird der Wert weggelassen, bleibt die noch gültige Auswahl erhalten, andernfalls wird der erste Eintrag ausgewählt. Beim Entfernen wird `unmount()` aufgerufen.

## Anwendungsbeispiel

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parameter und Rückgabewerte

- `dom`: Der zu befestigende Host-Node
- `opt_li`: Liste von Optionstupeln `[[value, label, meta?], ...]`; `meta` ist dezent gesetzter Zusatztext rechts (z. B. Kapitelzahl), dargestellt in Monospace-Ziffern
- `val`: Der standardmäßig ausgewählte Wert
- Die Optionsknoten tragen `data-val` (Wert), `.OptTxt` (Beschriftung) und optional `.OptMeta` (Zusatztext), sodass sie nach dem Klonen anhand des DOMs rehydratiert werden können
- `onChange(val)`: Der Callback bei einer Änderung der Option
- `Select(dom, onChange?)` gibt `{ init, setVal, getVal, unmount }` zurück. `getVal()` liest den aktuellen Wert aus; `init` löst kein `onChange` aus.
