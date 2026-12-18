# Flüssigglas-Dropdown-Auswahlfeld

Ein rein funktionales, schwebendes Dropdown-Auswahlfeld mit Milchglas-Effekt, das dynamische Aktualisierungen der Optionstexte zur Laufzeit sowie die Umschaltung per Pfeiltasten und das Schließen durch externe Klicks unterstützt.

## Anwendungsbeispiel

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parameter und Rückgabewerte

- `dom`: Der zu befestigende Host-Node
- `opt_li`: Liste von Optionstupeln `[[value, label, meta?], ...]`; `meta` ist dezent gesetzter Zusatztext rechts (z. B. Kapitelzahl), dargestellt in Monospace-Ziffern
- `val`: Der standardmäßig ausgewählte Wert
- Die Optionsknoten tragen `data-val` (Wert), `.OptTxt` (Beschriftung) und optional `.OptMeta` (Zusatztext), sodass sie nach dem Klonen anhand des DOMs rehydratiert werden können
- `onChange(val)`: Der Callback bei einer Änderung der Option
- Gibt `{ setVal, getVal, setOpts, unmount }` zurück: Funktionen zum Setzen und Abrufen von Werten, zum dynamischen Aktualisieren der Optionen sowie zum Deinstallieren und Bereinigen.
