# Flüssigglas-Dropdown-Auswahlfeld

Ein rein funktionales, schwebendes Dropdown-Auswahlfeld mit Milchglas-Effekt, das dynamische Aktualisierungen der Optionstexte zur Laufzeit sowie die Umschaltung per Pfeiltasten und das Schließen durch externe Klicks unterstützt.

## Anwendungsbeispiel

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parameter und Rückgabewerte

- `dom`: Der zu befestigende Host-Node
- `opt_li`: Die Optionsliste, unterstützt ein String-Array oder ein zweidimensionales Array aus `[value, label]`
- `val`: Der standardmäßig ausgewählte Wert
- `onChange(val)`: Der Callback bei einer Änderung der Option
- Gibt `{ setVal, getVal, setOpts, unmount }` zurück: Funktionen zum Setzen und Abrufen von Werten, zum dynamischen Aktualisieren der Optionen sowie zum Deinstallieren und Bereinigen.
